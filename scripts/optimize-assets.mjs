// Builds public/media from the originals in media-src/:
//  - keeps only images the site references (anything else stays out of the deploy)
//  - resizes to ≤1400px and recompresses (JPEG/WebP; opaque PNGs become JPEG)
//  - re-encodes the two background videos small enough for fast mobile loads
// Usage: npm run assets:optimize   (needs ffmpeg on PATH for the videos)
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, stat } from "node:fs/promises";
import { dirname, extname, join, parse } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC_IMAGES = join(ROOT, "media-src/images");
const OUT = join(ROOT, "public/media");
// Largest on-screen image is ~580px wide (drawer, wide tiles) → 1200px covers 2× screens.
const MAX = 1200;
// Kept in their original format: social-share image (crawlers want JPEG),
// the <video> poster, and the logo (also the favicon source).
const KEEP_FORMAT = new Set([
  "AdobeStock_491496675_edited.jpg",
  "cover-video.jpg",
  "logo-pranic-healing-ubud.png",
]);

const videos = [
  // [source, output, width, crf, poster]
  ["file.mp4", "hero.mp4", 960, 32, null],
  ["file-1.mp4", "healing.mp4", 854, 31, "healing-poster.jpg"],
];

async function sourceText(dir) {
  let text = "";
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) text += await sourceText(p);
    else if (/\.(tsx?|css)$/.test(entry.name)) text += await readFile(p, "utf8");
  }
  return text;
}

const kb = (n) => `${Math.round(n / 1024)}KB`;

const code = await sourceText(join(ROOT, "src"));
// Every other image ships as WebP under its original name.
const outputName = (file) => (KEEP_FORMAT.has(file) ? file : `${parse(file).name}.webp`);
// Course photos are referenced as PRANIC-HEALING-COURSE${n}.webp.
const isUsed = (file) => code.includes(outputName(file)) || /^PRANIC-HEALING-COURSE\d\.jpg$/.test(file);

await mkdir(OUT, { recursive: true });
const written = new Set();
let before = 0;
let after = 0;

for (const file of (await readdir(SRC_IMAGES)).sort()) {
  if (!isUsed(file)) continue;
  const input = join(SRC_IMAGES, file);
  const ext = extname(file).toLowerCase();
  const image = sharp(input).rotate().resize(MAX, MAX, { fit: "inside", withoutEnlargement: true });
  const outName = outputName(file);

  if (outName.endsWith(".webp")) {
    await image.webp({ quality: 78, effort: 6 }).toFile(join(OUT, outName));
  } else if (ext === ".png") {
    await image.png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(join(OUT, outName));
  } else {
    await image.jpeg({ quality: 80, mozjpeg: true }).toFile(join(OUT, outName));
  }

  const a = (await stat(input)).size;
  const b = (await stat(join(OUT, outName))).size;
  before += a;
  after += b;
  written.add(outName);
}
console.log(`images: ${written.size} used, ${kb(before)} -> ${kb(after)}`);

for (const [src, out, width, crf, poster] of videos) {
  const input = join(ROOT, "media-src", src);
  if (!existsSync(input)) {
    console.warn(`skip ${out}: media-src/${src} missing (run assets:fetch)`);
    if (existsSync(join(OUT, out))) written.add(out);
    if (poster && existsSync(join(OUT, poster))) written.add(poster);
    continue;
  }
  const output = join(OUT, out);
  if (existsSync(output) && (await stat(output)).mtimeMs > (await stat(input)).mtimeMs) {
    written.add(out);
    if (poster) written.add(poster);
    console.log(`video ${out}: up to date (${kb((await stat(output)).size)})`);
    continue;
  }
  // Muted, faststart, 25fps — these only ever play as silent backgrounds.
  execFileSync("ffmpeg", [
    "-y", "-v", "error", "-i", input, "-an",
    "-vf", `scale=${width}:-2,fps=25`,
    "-c:v", "libx264", "-preset", "slow", "-crf", String(crf),
    "-profile:v", "high", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    output,
  ]);
  written.add(out);
  if (poster) {
    execFileSync("ffmpeg", ["-y", "-v", "error", "-ss", "1", "-i", join(OUT, out), "-frames:v", "1", "-q:v", "4", join(OUT, poster)]);
    written.add(poster);
  }
  console.log(`video ${out}: ${kb((await stat(join(OUT, out))).size)}`);
}

// Anything left in public/media from earlier runs is no longer referenced.
for (const file of await readdir(OUT)) {
  if (!written.has(file)) {
    await rm(join(OUT, file));
    console.log(`removed stale ${file}`);
  }
}

let total = 0;
for (const file of await readdir(OUT)) total += (await stat(join(OUT, file))).size;
console.log(`public/media total: ${kb(total)} in ${written.size} files`);

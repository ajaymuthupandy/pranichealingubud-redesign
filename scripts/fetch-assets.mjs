// Mirrors the original site assets into media-src/ (git- and Vercel-ignored);
// fonts go straight to src/app/fonts. Then run `npm run assets:optimize`
// to write the web-ready copies the site actually uses into public/media.
// Usage: npm run assets:fetch
import { mkdir, writeFile, access } from "node:fs/promises";
import { dirname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const UPLOADS = "https://www.pranichealinginubud.com/wp-content/uploads";

const fonts = [
  "2025/06/avenir-lt-w05_35-light.woff2",
  "2025/06/avenir-lt-w05_85-heavy.woff2",
  "2025/06/brandon-grot-w01-light.woff2",
];

const videos = ["2025/06/file.mp4", "2025/06/file-1.mp4"];

const images = [
  // Brand + global
  "2025/06/logo-pranic-healing-ubud.png",
  "2025/06/cover-video.jpg",
  "2025/06/AdobeStock_491496675_edited.jpg",
  "2025/12/Review-Google-1.webp",
  "2025/06/Ketut-Yoga-Bio.png",
  "2025/06/Radiantly20Alive202020-9310_edited_edi.jpg",
  "2025/06/Radiantly20Alive20202020-5637_edited_.jpg",
  "2025/06/Radiantly2520Alive25202020-9310_edited_edited.jpg",
  // Healers
  "2025/06/IMG-20250527-WA0007.jpg",
  "2026/02/komang-astra.jpeg",
  "2025/06/Nyoman-Darmika_edited.jpg",
  "2025/06/I-Kadek-Mertiani-New_edited.jpg",
  "2025/06/Artha-Pranic-Healing-Healer_edited_edite.jpg",
  "2025/06/Putu-Adi-Gunawan-1.jpg",
  "2025/12/agung-setya.jpeg",
  "2025/06/Jhaanavikaa_edited.jpg",
  "2025/06/Ida-Bagus-Aji.jpg",
  "2025/06/Yuni.jpg",
  "2025/06/Made-Shantika_edited.jpg",
  "2025/06/Wayan-Sumadi.jpg",
  // Service cards
  "2025/06/Acupuncture-1_edited.jpg",
  "2025/06/PH-51.jpg",
  "2025/06/Manual-Lymphatic-Massage_edited_edited_j.jpg",
  "2025/06/Ayurvedic-Therapeutic-Massage-1_edited_j.jpg",
  "2025/06/Balinese-Massage-1.jpg",
  "2025/06/Prenatal-Massage.jpeg",
  "2025/06/INDIAN-SCALP-MASSAGE.jpg",
  "2025/06/CUPPING-THERAPY_edited_edited.jpg",
  "2025/06/Chinese-Reflexology-2_edited.jpg",
  "2025/06/SOUND-HEALING-1_edited.jpg",
  "2025/06/Breathwork.jpeg",
  "2025/06/HYPNOTHERAPY_edited.jpg",
  "2025/06/Guidance-Card-Reading.jpg",
  "2025/06/Vedic-transformed.jpeg",
  "2025/06/Palm-Reading_edited.jpg",
  "2025/06/Deep-Emotion-Release2_edited.jpg",
  "2025/06/Intuitive-Touch_edited-1.jpg",
  "2025/06/Yoga-Thai-Massage_edited_edited.jpg",
  "2025/06/Silver-Age-Yoga_edited.jpg",
  "2025/06/Hatha-Yoga.jpg",
  "2026/09/PRANIC-HEALING-FOR-PETS.webp",
  // Service page images
  "2025/06/Pranic-Healing-Workshop_edited.jpg",
  "2025/06/a16b6d_b65dd92608cf450385b2dc83bf8157b5mv2.jpg",
  "2025/06/a16b6d_b3017a32c73746eca7a716d222b09e5fmv2.jpg",
  "2025/06/a16b6d_e35af516ea504f43a8a13ce30f5d9f46mv2.jpg",
  "2025/06/a16b6d_f4a42677ec804bf5afa51dab21147843mv2.jpg",
  "2025/06/a16b6d_fb53077ac07f4398a2ffb48d828501c0mv2.jpg",
  "2025/06/a16b6d_d621ecfbb2094357924c1e993f2680b1mv2.jpg",
  "2025/06/a16b6d_74d1765f8663401ebf22289dd717e3e6mv2.jpg",
  "2025/06/a16b6d_e7fa33236e0d458bbcb352e6f990abbfmv2.jpg",
  "2025/06/a16b6d_f50f22efbbff4b759685be5897814576mv2.jpg",
  "2025/06/a16b6d_d0fb8cd9f8584f8dae9b45359fb3076fmv2.jpg",
  "2025/06/a16b6d_ec0f81d51eb244a0840cded6b4430b02mv2.jpg",
  "2025/06/a16b6d_1097efe4bb53439f878da6aab0f77715mv2.jpg",
  "2025/06/a16b6d_2d313d788843443083adfde52a0556famv2.jpg",
  "2025/06/a16b6d_caecfc941c42439dad45ea1d81b874a2mv2.jpg",
  "2025/06/vedic-1.jpeg",
  "2025/06/Palm-Reading.jpg",
  "2025/06/a16b6d_b8dd63cad8204c0a906621325d3b047dmv2.jpg",
  "2025/06/Intuitive-Touch_edited-2.jpg",
  "2025/06/a16b6d_bba5297c613e41aba5c21b14d1e3aa37mv2.jpg",
  "2025/06/a16b6d_e5e00ab52d89432b811cc9538e4b4998mv2.jpg",
  "2025/06/a16b6d_9451ae16313843079970af48ebfaf7c6mv2.jpg",
  // Packages
  "2025/06/Pranic-Healing-and-Acupuncture1.jpg",
  "2025/06/Pranic-Healing-and-Acupuncture2.jpg",
  "2025/06/Pranic-Healing-and-Balinese-Massage1.jpg",
  "2025/06/Pranic-Healing-and-Balinese-Massage2.jpg",
  "2025/06/Acupuncture-and-Deep-Tissue-Massage1.jpg",
  "2025/06/Acupuncture-and-Deep-Tissue-Massage2.jpg",
  "2025/06/Acupuncture-and-Lymphatic-Drainage-Therapy1.jpg",
  "2025/06/Acupuncture-and-Lymphatic-Drainage-Therapy2.jpg",
  "2025/06/Cupping-Therapy-and-Acupuncture1.jpg",
  "2025/06/Cupping-Therapy-and-Acupuncture2.jpg",
  "2025/06/a16b6d_9d424218d7c34dd19b34cf3453259370mv2.jpg",
  "2025/06/a16b6d_64b084a62614428d814e24c063cfda74mv2.jpg",
  "2025/06/Balinese-Holistic-Package1.jpg",
  "2025/06/Balinese-Holistic-Package2.jpg",
  "2025/06/a16b6d_72df6a71d8c3438f8aad3ca6726b3641mv2.jpg",
  "2025/06/Abdominal-Massage-and-Reflexology1.jpg",
  "2025/06/Abdominal-Massage-and-Reflexology2.jpg",
  "2025/06/Indian-Scalp-Massage-and-Relaxing-Massage-1.jpg",
  "2025/06/Indian-Scalp-Massage-and-Relaxing-Massage-2.jpg",
  "2025/06/Melukat-or-Water-Purification1.jpg",
  "2025/06/Melukat-or-Water-Purification2.jpg",
  // Detox
  "2025/06/PRANIC-HEALING-ACUPUNCTURE-2_edited_.png",
  "2025/06/a16b6d_9644c4ebc8fa43049006e1f3695adb20mv2.png",
  "2025/06/a16b6d_12481bc0c69e4f0aa5f5310aa4b08d57mv2.png",
  "2025/06/a16b6d_bdb853ac3ead41f4b7a4dda232159849f001.jpg",
  "2025/06/Detox-Juices_edited.png",
  "2025/06/Green-Vegetables-Juice_edited.png",
  "2025/06/Meditation-Inspiration_-Two-Women-in-Vib.jpg",
  "2025/06/Abdominal-Massage-and-Reflexology-2_ed.jpg",
  "2025/06/download-2_edited_edited.jpg",
  "2025/06/Indian-Scalp-Massage-and-Relaxing-Massag.jpg",
  "2025/06/SOUND-HEALING.jpg",
  // Course + offering
  "2025/06/PRANIC-HEALING-COURSE1.jpg",
  "2025/06/PRANIC-HEALING-COURSE2.jpg",
  "2025/06/PRANIC-HEALING-COURSE3.jpg",
  "2025/06/PRANIC-HEALING-COURSE4.jpg",
  "2025/06/PRANIC-HEALING-COURSE5.jpg",
  "2025/06/PRANIC-HEALING-COURSE6.jpg",
  "2025/12/compassion.jpeg",
];

const jobs = [
  ...fonts.map((p) => [p, join(ROOT, "src/app/fonts", basename(p))]),
  ...videos.map((p) => [p, join(ROOT, "media-src", basename(p))]),
  ...images.map((p) => [p, join(ROOT, "media-src/images", basename(p))]),
];

const exists = (f) => access(f).then(() => true, () => false);

let failed = 0;
const queue = [...jobs];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const [path, dest] = queue.shift();
      if (await exists(dest)) continue;
      const res = await fetch(`${UPLOADS}/${path}`, { headers: { "user-agent": "Mozilla/5.0" } });
      if (!res.ok) {
        failed++;
        console.error(`FAIL ${res.status} ${path}`);
        continue;
      }
      await mkdir(dirname(dest), { recursive: true });
      await writeFile(dest, Buffer.from(await res.arrayBuffer()));
      console.log(`ok ${path}`);
    }
  }),
);
console.log(`\n${jobs.length - failed}/${jobs.length} assets ready`);
process.exitCode = failed ? 1 : 0;

import localFont from "next/font/local";

// The original site's self-hosted fonts.
export const avenir = localFont({
  src: [
    { path: "./fonts/avenir-lt-w05_35-light.woff2", weight: "400", style: "normal" },
    { path: "./fonts/avenir-lt-w05_85-heavy.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-avenir",
  display: "swap",
});

export const brandon = localFont({
  src: [{ path: "./fonts/brandon-grot-w01-light.woff2", weight: "400", style: "normal" }],
  variable: "--font-brandon",
  display: "swap",
});

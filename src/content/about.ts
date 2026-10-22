import type { Review } from "./types";

const m = (file: string) => `/media/${file}`;

export const founder = {
  name: "Ketut Yoga",
  image: m("Ketut-Yoga-Bio.webp"),
  intro:
    "Greetings, dear friends. I’m Ketut Yoga — born in Ubud into a family of holy priests and artists.",
  story:
    "After two decades with COMO Hotels & Resorts, I now bring my priesthood, healing practice and yoga teaching together as one.",
  credentials: [
    "~20 years with COMO Hotels & Resorts",
    "Ayurveda & yoga studies in Kerala, India",
    "GMCKS-certified Pranic Healer & Arhatic Yogi",
    "Trained in acupuncture",
  ],
};

export const course = {
  title: "Pranic Healing Course",
  tagline: "A fast, safe and simple method for a healthy, balanced and peaceful life.",
  learn: [
    "Scan auras and spot imbalances",
    "The 11 major chakras and their functions",
    "Distant, divine and self-healing",
    "Karma and character building",
    "Advanced breathing techniques",
    "Meditation for inner peace",
  ],
  options: [
    { label: "Regular course", price: "3.100.000 IDR", note: "2 days · per person · minimum 4 people" },
    { label: "Private course", price: "6.000.000 IDR", note: "2 days · per person · subject to availability" },
  ],
  images: [1, 2, 3, 4, 5, 6].map((n) => m(`PRANIC-HEALING-COURSE${n}.webp`)),
};

export const offerings = [
  {
    id: "twin-hearts",
    title: "Twin Hearts Meditation",
    tagline: "A sacred journey into stillness, compassion and inner light.",
    text: "Developed by Master Choa Kok Sui, this guided meditation activates the heart and crown chakras, then sends a group blessing to the Earth.",
    schedule: "Mondays & Fridays · 10:00",
    price: "By appointment",
    image: m("twin-hearts-meditation.webp"),
    note: "Not recommended during pregnancy or with glaucoma, serious heart conditions, high blood pressure or severe mental-health conditions.",
  },
  {
    id: "healing-with-heart",
    title: "Healing with Heart",
    tagline: "Healing should be accessible to everyone.",
    text: "Pranic Healing or acupuncture on a donation basis — no fixed fee. Give what feels right from your heart; your presence and intention matter most.",
    schedule: "Tue, Sat & Sun · 10:00–12:00",
    price: "Donation-based",
    image: m("Pranic-Healing-and-Acupuncture1.webp"),
    note: "Sessions by appointment only.",
  },
];

// Ordered as three columns of roughly equal height (see Reviews.tsx).
export const reviews: Review[] = [
  {
    name: "Bree McRae",
    text: "I had an absolutely incredible experience with Ketut whilst visiting Ubud. Without applying any physical touch he was able to move and release stored tension and emotion in a way that felt safe, gentle and deeply restorative. I left feeling incredibly lighter in both my body and my heart. I will return every time I come back to Bali.",
  },
  {
    name: "Giselle Locker",
    text: "Amazing experience. I had the Pranic Healing and acupuncture package and felt very different walking out. The staff were very professional and the room was very clean. I would highly recommend this place.",
  },
  {
    name: "Chu",
    text: "Really good. Feel the effect afterwards. Already recommended to a friend who had great effect also.",
  },
  {
    name: "Maria Kazantsidou",
    text: "I received an abdominal massage and felt incredibly safe and supported from the very first moment. He works with great awareness, presence and a very clear, loving energy. I experienced a strong energetic release and a deep sense of lightness afterwards — almost like being reborn.",
  },
  {
    name: "Marita",
    text: "I came for drainage massage and acupuncture, and after discussing my problems he suggested Pranic Healing as well. After a few days my body and mind felt lighter than I can remember. Very professional and kind.",
  },
  {
    name: "Liesbeth Kaitjilly",
    text: "I went here for the abdominal massage. You will receive a warm welcome — good guidance and massage by a very experienced therapist.",
  },
  {
    name: "Khala Gasser",
    text: "I went there for a Chi Nei Tsang and a Pranic Healing. After the abdominal massage my digestion was much better. After the Pranic Healing my heart felt so much lighter, relieved and more open. Ketut is very passionate and professional.",
  },
  {
    name: "Bianca Galli",
    text: "The Pranic Healing I had this time with Nyoman was amazing — I felt rested and refreshed, and appreciated the words of wisdom given to me. ❤️ Thank you for your kindness.",
  },
  {
    name: "Cath Herring",
    text: "Quite literally the best massage I have ever had! What an absolute surprise and pleasure — Nawa has magic hands, strength and that little bit extra you didn’t know you needed. 🙏",
  },
];

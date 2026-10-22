import type { Healer } from "./types";

const m = (file: string) => `/media/${file}`;

export const healers: Healer[] = [
  {
    slug: "made-nawa-healer",
    name: "I Made Nawa",
    specialty: "Detox, Pranic Healing & acupuncture",
    image: m("IMG-20250527-WA0007.webp"),
    bio: [
      "With more than 20 years in holistic healing, Made Nawa combines detox techniques, Pranic Healing, Traditional Chinese Medicine and formally trained acupuncture.",
      "His intuitive, personalised care focuses on restoring balance and long-term wellness.",
    ],
    services: ["pranic-healing-acupuncture", "copy-of-pranic-healing"],
  },
  {
    slug: "komang-astra",
    name: "Komang Astra",
    specialty: "Pranic Healing & acupuncture",
    image: m("komang-astra.webp"),
    bio: [
      "A certified Pranic Healer and trained acupuncturist, Komang is known for strong massage techniques and an energetic approach.",
      "His treatments focus on relaxation, recovery and attentive, caring support.",
    ],
    services: ["pranic-healing-acupuncture", "copy-of-pranic-healing"],
  },
  {
    slug: "nyomandarmika",
    name: "Nyoman Darmika",
    specialty: "Pranic Healing & healing massage",
    image: m("Nyoman-Darmika_edited.webp"),
    bio: [
      "A devoted Hare Krishna practitioner and vegan for over 25 years, Nyoman brings a calm, compassionate presence to every session.",
      "He is sought after for Pranic Healing, abdominal and intuitive massage, and deep-pressure therapeutic massage.",
    ],
    services: ["pranic-healing-acupuncture", "indianscalpmassage", "therapeutic-thai-massage"],
    youtube: "mgm3r1X4cKc",
  },
  {
    slug: "kadek-mertiani-healer",
    name: "I Kadek Mertiani",
    specialty: "Balinese massage specialist",
    image: m("I-Kadek-Mertiani-New_edited.webp"),
    bio: [
      "A Balinese massage specialist whose signature thumb technique releases tension in the deeper layers of the tissue.",
    ],
    services: ["balinese-healing-therapeutic-massage"],
    youtube: "A3ThlyqH_nY",
  },
  {
    slug: "artha",
    name: "Artha",
    specialty: "Guidance card reading",
    image: m("Artha-Pranic-Healing-Healer_edited_edite.webp"),
    bio: [
      "Artha developed his healing abilities through profound love and a wish to help others, learning energy, love and compassion as paths to healing.",
    ],
    services: ["guidancecardreading"],
  },
  {
    slug: "putu-adi-gunawan-healer",
    name: "Putu Adi Gunawan",
    specialty: "Ancestral healing & emotion release",
    image: m("Putu-Adi-Gunawan-1.webp"),
    bio: [
      "Putu carries healing knowledge passed down through generations of healers in his family.",
      "With a humble, compassionate approach, he channels his ancestors’ wisdom into each session.",
    ],
    services: ["deep-emotion-release"],
    youtube: "rm2O-Qkp45Y",
  },
  {
    slug: "agung-setya",
    name: "Agung Setya",
    specialty: "Spiritual herbal alchemist",
    image: m("agung-setya.webp"),
    focus: 100,
    bio: [
      "Born into a sacred lineage of Northern Bali, Agung Setya was initiated young into herbal alchemy and traditional Balinese bodywork.",
      "He guides those seeking physical healing, spiritual awakening and energetic realignment.",
    ],
    services: [],
    extra: {
      title: "BANI – The Sacred Trinity Oil",
      text: "Crafted with sacred botanicals, BANI unites Bayu (wind), Apah (water) and Gni (fire) — the three forces that also live within the body.",
      items: [
        "Warm a little between your palms",
        "Apply with intention where it’s needed",
        "Breathe deeply — pair with massage for deeper activation",
      ],
      note: "Available at our clinic.",
    },
  },
  {
    slug: "jhaanavikaa",
    name: "Jhaanavikaa",
    specialty: "Vedic astrology (Jyotisha)",
    image: m("Jhaanavikaa_edited.webp"),
    bio: [
      "Born into a Balinese Hindu high-priest family, Jhaanavikaa studied Jyotish with Vedic astrologer Mr. Pratreek in 2018 and has practised since 2020.",
      "Her readings cover your life path and your Ayurvedic dosha, with advice to balance it.",
    ],
    services: ["vedicastrology"],
  },
  {
    slug: "idabagusaji",
    name: "Ida Bagus Aji",
    specialty: "Pranic Healing",
    image: m("Ida-Bagus-Aji.webp"),
    bio: ["Ida Bagus Aji has felt a deep connection to spiritual energy and ancestral protection since childhood."],
    services: ["pranic-healing-acupuncture"],
  },
  {
    slug: "yuni",
    name: "Yuni",
    specialty: "Pranic crystal healing & intuitive massage",
    image: m("Yuni.webp"),
    bio: [
      "Yuni is a Pranic healer and intuitive massage therapist who blends Pranic crystal healing with intuitive massage.",
    ],
    services: ["pranic-healing-acupuncture"],
  },
  {
    slug: "madesantika",
    name: "Made Santika",
    specialty: "Abdominal massage & Reiki",
    image: m("Made-Shantika_edited.webp"),
    focus: 30,
    bio: [
      "From a Balinese family with a hospitality background, Made Santika specialises in abdominal massage and Reiki.",
    ],
    services: ["abdominal-massage"],
  },
  {
    slug: "wayan-sumandi",
    name: "Wayan Sumandi",
    specialty: "Intuitive touch & meditation",
    image: m("Wayan-Sumadi.webp"),
    focus: 75,
    bio: [
      "A devoted student of meditation and selfless service, Wayan reads imbalances through intuitive touch on the soles of the feet.",
      "He works to neutralise them and restore energetic balance.",
    ],
    services: ["intuitive-touch"],
    youtube: "tZtpCmMjwsI",
  },
];

export const healerBySlug = new Map(healers.map((h) => [h.slug, h]));

export const healersForService = (slug: string) => healers.filter((h) => h.services.includes(slug));

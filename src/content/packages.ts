import type { DetoxPackage, Package } from "./types";

const m = (file: string) => `/media/${file}`;

export const packages: Package[] = [
  {
    title: "Pranic Healing & Acupuncture",
    goal: "Calming and rebalancing",
    summary:
      "A short consultation, Pranic Healing to cleanse and replenish your energy, then acupuncture to restore flow and alignment.",
    duration: "75 min",
    price: "800.000 IDR",
    images: [m("Pranic-Healing-and-Acupuncture2.webp")],
    focus: "25% center",
  },
  {
    title: "Pranic Healing & Balinese Massage",
    goal: "Physical and psychological therapy",
    summary:
      "No-touch Pranic Healing cleanses the aura and chakras, followed by a soothing traditional Balinese full-body massage.",
    duration: "90 min",
    price: "800.000 IDR",
    images: [m("Pranic-Healing-and-Balinese-Massage1.webp"), m("Pranic-Healing-and-Balinese-Massage2.webp")],
    focus: "60% center",
  },
  {
    title: "Acupuncture & Deep Tissue Massage",
    goal: "Restore muscular problems",
    summary: "Two therapies that work together on prolonged injuries and chronic muscle pain.",
    duration: "120 min",
    price: "1.200.000 IDR",
    images: [m("Acupuncture-and-Deep-Tissue-Massage1.webp"), m("Acupuncture-and-Deep-Tissue-Massage2.webp")],
    focus: "40% center",
  },
  {
    title: "Acupuncture & Lymphatic Drainage",
    goal: "Unblock Chi and drain toxins",
    summary: "Acupuncture unblocks the flow of Chi, then a lymphatic massage drains and purifies toxins.",
    duration: "100 min",
    price: "1.000.000 IDR",
    images: [
      m("Acupuncture-and-Lymphatic-Drainage-Therapy1.webp"),
      m("Acupuncture-and-Lymphatic-Drainage-Therapy2.webp"),
    ],
    focus: "80% center",
  },
  {
    title: "Cupping Therapy & Acupuncture",
    goal: "Boost recovery",
    summary:
      "Acupuncture for energy flow and pain relief; cupping for circulation, detox and muscle relaxation.",
    duration: "100 min",
    price: "1.000.000 IDR",
    images: [m("Cupping-Therapy-and-Acupuncture1.webp"), m("Cupping-Therapy-and-Acupuncture2.webp")],
    focus: "35% center",
  },
  {
    title: "Cupping Therapy & Deep Tissue Massage",
    goal: "Chronic pain release",
    summary: "Cupping boosts circulation while deep tissue massage releases deep tension and restores mobility.",
    duration: "100 min",
    price: "1.000.000 IDR",
    images: [
      m("a16b6d_9d424218d7c34dd19b34cf3453259370mv2.webp"),
      m("a16b6d_64b084a62614428d814e24c063cfda74mv2.webp"),
    ],
    focus: "40% center",
  },
  {
    title: "Balinese Holistic Package",
    goal: "Wholeness healing",
    summary:
      "Pranic Healing, acupuncture and therapeutic Balinese massage in one session — energy, meridians and body in harmony.",
    duration: "120 min",
    price: "1.300.000 IDR",
    images: [m("Balinese-Holistic-Package1.webp"), m("Balinese-Holistic-Package2.webp")],
    focus: "65% center",
  },
  {
    title: "Chakra Healing & Intuitive Massage",
    goal: "Energy detox",
    summary: "Chakra healing balances your energy centres while intuitive massage brings deep relaxation.",
    duration: "90 min",
    price: "800.000 IDR",
    images: [m("a16b6d_72df6a71d8c3438f8aad3ca6726b3641mv2.webp")],
    focus: "60% center",
  },
  {
    title: "Abdominal Massage & Reflexology",
    goal: "Enhance natural healing",
    summary:
      "Abdominal massage releases tension held from negative emotions, then reflexology awakens the body’s own healing.",
    duration: "90 min",
    price: "800.000 IDR",
    images: [m("Abdominal-Massage-and-Reflexology1.webp"), m("Abdominal-Massage-and-Reflexology2.webp")],
    focus: "45% center",
  },
  {
    title: "Indian Scalp & Relaxing Massage",
    goal: "Deep relaxation",
    summary: "A seated head, neck and shoulder massage to release stress, then a full-body massage to cool and relax.",
    duration: "90 min",
    price: "800.000 IDR",
    images: [
      m("Indian-Scalp-Massage-and-Relaxing-Massage-1.webp"),
      m("Indian-Scalp-Massage-and-Relaxing-Massage-2.webp"),
    ],
    focus: "40% center",
  },
];

export const melukat = {
  title: "Melukat — Water Purification",
  goal: "Spiritual and body purification",
  summary:
    "A traditional Balinese purification ritual at a sacred temple near Tampak Siring, guided by a local facilitator. Release emotional burdens, clear stagnant energy and reconnect with yourself.",
  tiers: [
    { label: "Private", price: "1.000.000 IDR", note: "per person" },
    { label: "Regular", price: "700.000 IDR", note: "per person · max 2" },
    { label: "Group", price: "2.000.000 IDR", note: "3–5 people" },
  ],
  includes: "Sarong, entry ticket, offerings and a donation to the temple and Pemangku (priest).",
  images: [m("Melukat-or-Water-Purification1.webp"), m("Melukat-or-Water-Purification2.webp")] as [string, string],
};

export const detoxPackages: DetoxPackage[] = [
  {
    name: "Made Pure",
    days: "3-day detox",
    tagline: "Support your liver, kidneys and digestion to flush out toxins and restore natural vitality.",
    included: ["3 days’ accommodation", "Daily sunrise walk", "Fresh juice 5 times a day", "Daily Twin Hearts meditation"],
    treatments: [
      "Abdominal massage",
      "Pranic organic healing",
      "Pranic Healing",
      "Reflexology",
      "Acupuncture",
      "Lymphatic massage",
      "Healing massage",
      "Yoga",
    ],
    price: "8.000.000 IDR",
    images: [m("Meditation-Inspiration_-Two-Women-in-Vib.webp"), m("Abdominal-Massage-and-Reflexology-2_ed.webp")],
  },
  {
    name: "Return to Essence",
    days: "4-day detox",
    tagline: "Reconnect, realign and rediscover your true essence through meditation, energy healing and ritual.",
    included: ["4 days’ accommodation", "Daily sunrise walk", "Fresh juice 5 times a day", "Daily Twin Hearts meditation"],
    treatments: [
      "Pranic Healing",
      "Abdominal massage",
      "Acupuncture",
      "Indian scalp massage",
      "Relaxing massage",
      "Reflexology",
      "Yoga",
      "Melukat water purification",
    ],
    price: "11.000.000 IDR",
    images: [m("download-2_edited_edited.webp"), m("Indian-Scalp-Massage-and-Relaxing-Massag.webp")],
  },
  {
    name: "Gentle Trauma Release",
    days: "5-day detox",
    tagline: "Clear stored emotional energy with safe, gentle energy work — and reclaim your calm and clarity.",
    included: [
      "5 days’ accommodation",
      "Daily sunrise walk",
      "Fresh juice 5 times a day",
      "Daily Twin Hearts meditation",
      "Daily yoga & pranayama",
    ],
    treatments: [
      "Pranic psychotherapy",
      "Pranic organic healing",
      "Breathwork",
      "Acupuncture",
      "Abdominal massage",
      "Indian scalp massage",
      "Healing massage",
      "Reflexology",
      "Sound healing",
      "Melukat water purification",
    ],
    price: "15.000.000 IDR",
    images: [m("AdobeStock_491496675_edited.jpg"), m("SOUND-HEALING.webp")],
  },
];

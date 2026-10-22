export const site = {
  name: "Pranic Healing Ubud",
  title: "Pranic Healing Ubud — Pranic Healing in Ubud, Bali",
  url: "https://www.pranichealinginubud.com",
  description:
    "Pranic Healing, acupuncture, Balinese bodywork and yoga in Ubud, Bali — energy healing that balances body, mind and spirit, with 12 Balinese healers.",
  email: "pranichealingubud@gmail.com",
  whatsapp: "6285168960505",
  whatsappDisplay: "+62 851-6896-0505",
  facebook: "https://www.facebook.com/pranichealingubud/",
  instagram: "https://www.instagram.com/yoga_ketutputra/",
  reviewsUrl: "https://share.google/BILs0uFBFKgYOayPZ",
  rating: { score: "5.0", count: 100 },
  locations: [
    {
      label: "Ubud 1",
      place: "Nyuh Gading Restaurant & Accommodation",
      href: "https://g.co/kgs/Z1DN7vu",
    },
    {
      label: "Ubud 2",
      place: "Argasoka Bungalows",
      href: "https://www.google.com/maps/search/?api=1&query=Argasoka+Bungalows+Ubud+Bali",
    },
  ],
} as const;

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const telLink = `tel:+${site.whatsapp}`;

export const mailLink = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export type NavItem = { label: string; id: string };

export const navLeft: NavItem[] = [
  { label: "Home", id: "mainheader" },
  { label: "Services", id: "service" },
  { label: "Healers", id: "healers" },
  { label: "Offering", id: "compassion" },
];

export const navRight: NavItem[] = [
  { label: "Packages", id: "packages" },
  { label: "Detox", id: "detox" },
  { label: "Course", id: "course" },
  { label: "Contact", id: "contact" },
];

/** Sections without their own menu entry highlight the closest one. */
export const navAlias: Record<string, string> = {
  founder: "mainheader",
  online: "service",
  reviews: "contact",
};

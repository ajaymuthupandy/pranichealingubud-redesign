export type ServiceCategory = "energy" | "bodywork" | "readings" | "yoga" | "online";

export type Price = {
  amount: string;
  note?: string;
};

export type Video = { type: "mp4"; src: string; poster: string } | { type: "youtube"; id: string };

export type Service = {
  /** Original WordPress slug — also the panel deep link (/#slug). */
  slug: string;
  title: string;
  /** Shorter title for tiles, when the full one is long. */
  tileTitle?: string;
  subtitle?: string;
  category: ServiceCategory;
  card: string;
  /** CSS object-position for the tile photo when the default centre crop misses the subject. */
  cardFocus?: string;
  images: string[];
  summary: string;
  benefits: string[];
  prices: Price[];
  /** One-line price shown on tiles. */
  priceLine: string;
  video?: Video;
};

export type Healer = {
  slug: string;
  name: string;
  /** One line under the name on the card. */
  specialty: string;
  image: string;
  /** Vertical focal point (0 = top) so faces sit at a similar height in every crop. */
  focus?: number;
  bio: string[];
  services: string[];
  youtube?: string;
  extra?: {
    title: string;
    text: string;
    items: string[];
    note: string;
  };
};

export type Package = {
  title: string;
  goal: string;
  summary: string;
  duration: string;
  price: string;
  /** Second photo (optional) cross-fades in on hover. */
  images: [string] | [string, string];
  /** Horizontal focal point (CSS object-position) for the narrow photo column. */
  focus?: string;
};

export type DetoxPackage = {
  name: string;
  days: string;
  tagline: string;
  included: string[];
  treatments: string[];
  price: string;
  images: [string, string];
};

export type Review = {
  name: string;
  text: string;
};

import { healerBySlug, healers } from "./healers";
import { serviceBySlug, services } from "./services";
import { site } from "./site";

/** Every treatment and healer keeps its original WordPress URL: /<slug>. */
export const itemSlugs = [...services.map((s) => s.slug), ...healers.map((h) => h.slug)];

export const isItemSlug = (slug: string) => serviceBySlug.has(slug) || healerBySlug.has(slug);

export function itemTitle(slug: string) {
  const service = serviceBySlug.get(slug);
  if (service) return `${service.title} in Ubud — ${site.name}`;
  const healer = healerBySlug.get(slug);
  if (healer) return `${healer.name}, Balinese Healer — ${site.name}`;
  return site.title;
}

export function itemDescription(slug: string) {
  const service = serviceBySlug.get(slug);
  if (service) return `${service.summary} ${service.prices.map((p) => p.amount).join(" / ")}. Book on WhatsApp.`;
  const healer = healerBySlug.get(slug);
  if (healer) return `${healer.bio.join(" ")} Book a session at ${site.name}.`;
  return site.description;
}

export function itemImage(slug: string) {
  return serviceBySlug.get(slug)?.card ?? healerBySlug.get(slug)?.image ?? "/media/AdobeStock_491496675_edited.jpg";
}

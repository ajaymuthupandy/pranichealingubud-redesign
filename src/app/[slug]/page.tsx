import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/HomePage";
import { isItemSlug, itemDescription, itemImage, itemSlugs, itemTitle } from "@/content/items";

// Each treatment and healer keeps its original URL as a real, indexable page:
// the same one-page site, with that item's panel already open.
// Only one page is built ahead (Cache Components needs a sample); the rest render on
// their first visit and are then cached — keeping the deployment small.
export function generateStaticParams() {
  return [{ slug: itemSlugs[0] }];
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isItemSlug(slug)) return {};
  const title = itemTitle(slug);
  const description = itemDescription(slug);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/${slug}` },
    openGraph: { title, description, url: `/${slug}`, images: [itemImage(slug)] },
  };
}

export default async function ItemPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  if (!isItemSlug(slug)) notFound();
  return <HomePage initialSlug={slug} />;
}

import Image from "next/image";
import { reviews } from "@/content/about";
import { site } from "@/content/site";
import type { Review } from "@/content/types";
import { Icon } from "../Icon";
import { Section, cn } from "../ui";

function Stars() {
  return (
    <span className="flex gap-0.5 text-[#f2b01e]" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" className="size-4" />
      ))}
    </span>
  );
}

function ReviewCard({ review, className }: { review: Review; className?: string }) {
  return (
    <figure className={cn("reveal flex flex-col rounded-md bg-white p-5 text-ink", className)}>
      <Stars />
      <blockquote className="mt-3 text-base leading-relaxed">“{review.text}”</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 pt-4">
        <span className="grid size-9 place-items-center rounded-md bg-sage-light font-display text-lg text-brand">
          {review.name[0]}
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-bold">{review.name}</span>
          <span className="text-xs text-muted">Google review</span>
        </span>
      </figcaption>
    </figure>
  );
}

// Three explicit columns; the last card in each stretches so all columns end level.
const columns = [reviews.slice(0, 3), reviews.slice(3, 6), reviews.slice(6)];

export function Reviews() {
  const rating = (
    <a
      href={site.reviewsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 rounded-md bg-white/10 py-2 pr-4 pl-2 transition-colors hover:bg-white/15"
    >
      <Image
        src="/media/Review-Google-1.webp"
        alt="Google reviews"
        width={150}
        height={150}
        className="size-14 rounded-md bg-white object-contain p-1"
      />
      <span className="leading-tight">
        <span className="flex items-center gap-2">
          <span className="font-display text-3xl">{site.rating.score}</span>
          <Stars />
        </span>
        <span className="text-sm text-white/80">Based on {site.rating.count} Google reviews</span>
      </span>
    </a>
  );

  return (
    <Section id="reviews" tone="brand" title="Our Testimonials" aside={rating}>
      {/* Phones/tablets: one swipeable row. Desktop: 3 columns that end level. */}
      <div className="bleed-x flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
        {columns.map((col, ci) => (
          <div key={ci} className="contents lg:flex lg:flex-col lg:gap-4">
            {col.map((r, i) => (
              <ReviewCard
                key={r.name}
                review={r}
                className={cn(
                  "w-[85%] shrink-0 snap-center sm:w-[46%] lg:w-auto",
                  i === col.length - 1 && "lg:flex-1",
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </Section>
  );
}

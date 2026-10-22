"use client";

import { useState } from "react";
import { categories, studioServices } from "@/content/services";
import type { ServiceCategory } from "@/content/types";
import { Tile } from "../Tile";
import { Section, cn } from "../ui";

/**
 * The fill-grid stretches a short last row (2 / 3 / 4 columns by breakpoint),
 * so each tile asks for an image as wide as it will actually render.
 */
function sizesFor(index: number, count: number) {
  const width = (cols: number) => {
    const leftover = count % cols;
    const inLastRow = leftover > 0 && index >= count - leftover;
    return Math.round(100 / (inLastRow ? leftover : cols));
  };
  return `(min-width: 1024px) ${width(4)}vw, (min-width: 768px) ${width(3)}vw, ${width(2)}vw`;
}

export function Services() {
  const [filter, setFilter] = useState<ServiceCategory | "all">("all");
  const shown = filter === "all" ? studioServices : studioServices.filter((s) => s.category === filter);

  const tabs = (
    <div
      role="group"
      aria-label="Filter services"
      className="-mx-4 flex gap-1.5 overflow-x-auto pr-10 pb-1 pl-4 [mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)] [scrollbar-width:none] sm:mx-0 sm:px-0 sm:[mask-image:none]"
    >
      {categories.map((c) => {
        const count =
          c.id === "all" ? studioServices.length : studioServices.filter((s) => s.category === c.id).length;
        const active = filter === c.id;
        return (
          <button
            key={c.id}
            type="button"
            aria-pressed={active}
            onClick={() => setFilter(c.id)}
            className={cn(
              "flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-bold transition-colors",
              active ? "bg-brand text-white" : "bg-white/70 text-ink hover:bg-white",
            )}
          >
            {c.label}
            <span className={cn("text-xs tabular-nums", active ? "text-white/75" : "text-muted")}>{count}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <Section id="service" tone="sage" title="Our Services" aside={tabs}>
      <div className="fill-grid">
        {shown.map((s, i) => (
          <Tile
            key={s.slug}
            href={`/${s.slug}`}
            image={s.card}
            focus={s.cardFocus}
            title={s.tileTitle ?? s.title}
            meta={s.priceLine}
            sizes={sizesFor(i, shown.length)}
            className="h-44 sm:h-52 lg:h-60"
          />
        ))}
      </div>
    </Section>
  );
}

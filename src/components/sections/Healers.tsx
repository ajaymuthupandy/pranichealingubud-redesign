import Image from "next/image";
import { healers } from "@/content/healers";
import { Icon } from "../Icon";
import { Section } from "../ui";

export function Healers() {
  return (
    <Section id="healers" tone="sage" title="Our Balinese Healers">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {healers.map((h) => (
          <li key={h.slug} className="reveal">
            <a
              href={`/${h.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-md bg-white shadow-[0_1px_2px_rgb(11_58_47/0.08)] transition-shadow duration-300 hover:shadow-[0_14px_30px_-12px_rgb(11_58_47/0.35)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-sage-mist lg:aspect-square">
                {/* Decorative: the name is in the heading below, so it isn't read twice. */}
                <Image
                  src={h.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 768px) 33vw, 50vw"
                  style={{ objectPosition: `center ${h.focus ?? 0}%` }}
                  className="object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.05]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2.5 bottom-2.5 grid size-7 place-items-center rounded-full border border-white/60 bg-brand-deep/35 text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-brand sm:size-8"
                >
                  <Icon name="arrowRight" className="size-3.5 sm:size-4" />
                </span>
              </div>
              <div className="flex flex-1 flex-col items-center px-3 py-3.5 text-center">
                <h3 className="font-sans text-base font-bold text-ink sm:text-lg">{h.name}</h3>
                <p className="mt-0.5 text-sm leading-snug text-muted">{h.specialty}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

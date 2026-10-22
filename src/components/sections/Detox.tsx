import Image from "next/image";
import { detoxPackages } from "@/content/packages";
import { waLink } from "@/content/site";
import { Icon } from "../Icon";
import { InViewVideo } from "../InViewVideo";
import { Button } from "../ui";

export function Detox() {
  return (
    <section id="detox" aria-labelledby="detox-title" className="detox-bg section-y text-white">
      <div className="container-site">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_1.15fr] lg:gap-10">
          <div className="reveal">
            <h2
              id="detox-title"
              className="bg-[linear-gradient(90deg,#fff_0%,#cedfcb_60%,#8fc49f_100%)] bg-clip-text text-[clamp(2.6rem,1.6rem+4.2vw,5rem)] leading-[0.95] tracking-[0.06em] text-transparent uppercase"
            >
              Detox Packages
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-white/85">
              Three to five days of cleansing, healing and stillness — accommodation, fresh juices, Twin Hearts
              meditation and daily treatments included.
            </p>
          </div>
          <div className="reveal overflow-hidden rounded-md shadow-[0_24px_50px_-20px_rgb(0_0_0/0.5)]">
            <InViewVideo src="/media/healing.mp4" poster="/media/healing-poster.jpg" className="aspect-video w-full object-cover" />
          </div>
        </div>

        {/* Subgrid keeps each row (title, includes, treatments, price) aligned across the cards. */}
        {/* Below desktop the three packages become a swipeable row; cards keep their own height there. */}
        <div className="bleed-x mt-8 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto pb-1 [scrollbar-width:none] md:mt-10 lg:mx-0 lg:grid lg:grid-cols-3 lg:items-stretch lg:gap-x-4 lg:gap-y-0 lg:overflow-visible lg:px-0 lg:pb-0">
          {detoxPackages.map((p) => (
            <article
              key={p.name}
              className="reveal flex w-[85%] shrink-0 snap-center flex-col overflow-hidden rounded-md border border-white/15 bg-brand-deep/45 backdrop-blur-sm sm:w-[46%] lg:row-span-6 lg:grid lg:w-auto lg:grid-rows-subgrid lg:gap-y-0"
            >
              <div className="grid h-40 grid-cols-2 gap-px bg-white/15">
                {p.images.map((src, i) => (
                  <div key={src} className="relative">
                    <Image src={src} alt={i === 0 ? p.name : ""} fill sizes="(min-width: 1024px) 190px, 50vw" className="object-cover" />
                  </div>
                ))}
              </div>
              <div className="px-5 pt-5 sm:px-6">
                <p className="text-xs font-bold tracking-[0.16em] text-sage uppercase">{p.days}</p>
                <h3 className="heading-card mt-1 text-xl tracking-[0.05em]">{p.name}</h3>
              </div>
              <p className="px-5 pt-2 text-base leading-relaxed text-white/80 sm:px-6">{p.tagline}</p>

              <div className="px-5 pt-5 sm:px-6">
                <h4 className="font-sans text-xs font-bold tracking-[0.16em] text-white/80 uppercase">Includes</h4>
                <ul className="mt-2 space-y-1.5">
                  {p.included.map((item) => (
                    <li key={item} className="flex gap-2.5 text-base leading-snug">
                      <Icon name="leaf" className="mt-0.5 size-4 shrink-0 text-sage" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="px-5 pt-5 sm:px-6">
                <h4 className="font-sans text-xs font-bold tracking-[0.16em] text-white/80 uppercase">Treatments</h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {p.treatments.map((t) => (
                    <li key={t} className="rounded-full bg-white/10 px-2.5 py-1 text-sm leading-tight">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 px-5 pt-6 pb-5 sm:px-6 sm:pb-6 lg:mt-0 lg:self-end">
                <span className="inline-flex h-11 items-center rounded-full bg-white px-3.5 text-base font-bold tracking-[0.04em] whitespace-nowrap text-brand tabular-nums">
                  {p.price}
                </span>
                <Button
                  href={waLink(`Hello, I’d like to book the ${p.name} detox package (${p.days}).`)}
                  external
                  variant="sage"
                  icon="whatsapp"
                  className="px-4!"
                >
                  Book
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

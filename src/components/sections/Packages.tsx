import Image from "next/image";
import { melukat, packages } from "@/content/packages";
import { waLink } from "@/content/site";
import type { Package } from "@/content/types";
import { Button, Section } from "../ui";

function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <article className="reveal group grid grid-cols-[36%_1fr] overflow-hidden rounded-md bg-sage sm:grid-cols-[40%_1fr]">
      <div className="relative">
        <Image
          src={pkg.images[0]}
          alt={pkg.title}
          fill
          sizes="(min-width: 1024px) 240px, 40vw"
          style={pkg.focus ? { objectPosition: pkg.focus } : undefined}
          className="object-cover"
        />
        {/* Second original photo cross-fades in on hover */}
        {pkg.images[1] && (
          <Image
            src={pkg.images[1]}
            alt=""
            fill
            sizes="(min-width: 1024px) 240px, 40vw"
            style={pkg.focus ? { objectPosition: pkg.focus } : undefined}
            className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        )}
      </div>
      <div className="flex flex-col p-4 sm:p-5">
        <h3 className="heading-card text-base text-ink sm:text-xl">{pkg.title}</h3>
        <p className="mt-1 text-sm text-brand-deep italic">{pkg.goal}</p>
        {/* Phones keep the essentials only: title, goal, price, Book. */}
        <p className="mt-2.5 hidden text-base leading-relaxed sm:block md:hidden lg:block">{pkg.summary}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
          <div className="leading-tight">
            <span className="block text-lg font-bold tabular-nums">{pkg.price}</span>
            <span className="text-sm text-brand-deep">{pkg.duration}</span>
          </div>
          <Button
            href={waLink(`Hello, I’d like to book the ${pkg.title} package.`)}
            external
            size="sm"
            icon="whatsapp"
          >
            Book
          </Button>
        </div>
      </div>
    </article>
  );
}

export function Packages() {
  return (
    <Section id="packages" title="Packages">
      <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
        {packages.map((p) => (
          <PackageCard key={p.title} pkg={p} />
        ))}

        <article className="ring-light reveal grid overflow-hidden rounded-md bg-brand text-white md:col-span-2 md:grid-cols-[1.05fr_1fr]">
          <div className="grid grid-cols-2">
            {melukat.images.map((src, i) => (
              <div key={src} className="relative aspect-[4/5] md:aspect-auto">
                <Image
                  src={src}
                  alt={i === 0 ? melukat.title : ""}
                  fill
                  sizes="(min-width: 1024px) 300px, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <h3 className="heading-card text-2xl sm:text-3xl">{melukat.title}</h3>
            <p className="mt-1 text-sage-light italic">{melukat.goal}</p>
            <p className="mt-3 leading-relaxed text-white/90">{melukat.summary}</p>
            <ul className="mt-5 grid gap-px overflow-hidden rounded-md bg-white/15 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
              {melukat.tiers.map((t) => (
                <li key={t.label} className="bg-brand-dark px-4 py-3">
                  <span className="block text-xs font-bold tracking-[0.14em] text-sage-light uppercase">{t.label}</span>
                  <span className="mt-0.5 block text-lg font-bold tabular-nums">{t.price}</span>
                  <span className="text-sm text-white/75">{t.note}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/80">
              <span className="font-bold text-white">Includes:</span> {melukat.includes}
            </p>
            <div className="mt-auto pt-6">
              <Button href={waLink("Hello, I’d like to book the Melukat water purification.")} external variant="light" icon="whatsapp">
                Book Melukat
              </Button>
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}

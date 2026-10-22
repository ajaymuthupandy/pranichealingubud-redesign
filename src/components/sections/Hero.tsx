import { healers } from "@/content/healers";
import { studioServices } from "@/content/services";
import { site, waLink } from "@/content/site";
import { HeroVideo } from "../HeroVideo";
import { Icon } from "../Icon";
import { Button } from "../ui";

// `short` labels keep every fact on one line below desktop width.
const facts = [
  { value: String(studioServices.length), label: "Healing treatments", short: "Treatments" },
  { value: String(healers.length), label: "Balinese healers", short: "Healers" },
  { value: String(site.locations.length), label: "Locations in Ubud", short: "Locations" },
  { value: site.rating.score, label: `${site.rating.count} Google reviews`, short: "On Google", star: true },
];

export function Hero() {
  return (
    <section
      id="mainheader"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[clamp(560px,calc(100svh-var(--header-h)),820px)] flex-col overflow-hidden bg-brand-deep text-white"
    >
      <HeroVideo id="hero-video" src="/media/hero.mp4" poster="/media/cover-video.jpg" />
      {/* Dark on the text side only, so people in the footage keep natural colour. */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(8_34_28/0.84)_0%,rgb(8_34_28/0.52)_42%,rgb(8_34_28/0.06)_78%),linear-gradient(0deg,rgb(11_58_47/0.72)_0%,rgb(11_58_47/0)_40%)]" />

      <div className="container-site flex flex-1 flex-col justify-end pt-24 pb-10 md:pb-12">
        <h1
          id="hero-title"
          className="max-w-[13ch] text-[clamp(2.75rem,1.6rem+5vw,5.5rem)] leading-[1.02] tracking-[0.07em] uppercase"
        >
          Pranic Healing in Ubud
        </h1>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-white/90 md:text-xl">
          Universal life-force energy that balances body, mind and spirit — with Balinese healers in the heart of
          Ubud.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button href={waLink("Hello, I’d like to book a session.")} external variant="light" icon="whatsapp">
            Book on WhatsApp
          </Button>
          <Button href="#service" variant="ghostLight">
            Explore services
            <Icon name="arrowRight" className="size-4" />
          </Button>
        </div>
      </div>

      <div className="border-t border-white/15 bg-brand-deep/55 backdrop-blur-sm">
        <dl className="container-site grid grid-cols-2 md:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`flex items-baseline gap-3 py-4 md:justify-center md:py-5 ${i % 2 === 1 ? "pl-4 md:pl-0" : ""} ${i > 0 ? "md:border-l md:border-white/15" : ""} ${i % 2 === 1 ? "border-l border-white/15 md:border-l" : ""} ${i > 1 ? "border-t border-white/15 md:border-t-0" : ""}`}
            >
              <dt className="sr-only">{f.label}</dt>
              <dd className="flex items-baseline gap-2.5">
                <span className="font-display text-3xl leading-none whitespace-nowrap md:text-4xl">
                  {f.value}
                  {f.star && <Icon name="star" className="ml-1 inline size-5 -translate-y-1 text-[#f2b01e]" />}
                </span>
                <span className="text-xs font-bold tracking-[0.08em] whitespace-nowrap text-white/85 uppercase">
                  <span className="lg:hidden">{f.short}</span>
                  <span className="hidden lg:inline">{f.label}</span>
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

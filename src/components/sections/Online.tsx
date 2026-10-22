import { onlineServices } from "@/content/services";
import { waLink } from "@/content/site";
import { Tile } from "../Tile";
import { Button } from "../ui";

export function Online() {
  return (
    <section id="online" aria-labelledby="online-title" className="section-y bg-white">
      <div className="container-site grid gap-4 md:grid-cols-2 lg:grid-cols-[0.9fr_1fr_1fr] lg:gap-5">
        <div className="reveal flex flex-col justify-center md:col-span-2 lg:col-span-1 lg:pr-4">
          <h2 id="online-title" className="heading-section text-brand">
            Online Services
          </h2>
          <p className="mt-4 max-w-[38ch] text-lg leading-relaxed text-muted">
            Live sessions over WhatsApp video call — healing and yoga, wherever you are in the world.
          </p>
          <div className="mt-6">
            <Button href={waLink("Hello, I’d like to book an online session.")} external icon="whatsapp">
              Book an online session
            </Button>
          </div>
        </div>
        {onlineServices.map((s) => (
          <Tile
            key={s.slug}
            href={`/${s.slug}`}
            image={s.card}
            focus={s.cardFocus}
            title={s.title}
            subtitle={s.subtitle}
            meta={s.priceLine}
            sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
            className="h-72 sm:h-80 lg:h-[380px]"
            titleClassName="text-2xl sm:text-3xl"
          />
        ))}
      </div>
    </section>
  );
}

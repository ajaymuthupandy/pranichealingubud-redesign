import Image from "next/image";
import { offerings } from "@/content/about";
import { mailLink, waLink } from "@/content/site";
import { Icon } from "../Icon";
import { Button, Section } from "../ui";

export function Offering() {
  return (
    <Section id="compassion" tone="cream" title="Offering">
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {offerings.map((o) => (
          <article key={o.id} className="reveal flex flex-col overflow-hidden rounded-md bg-white">
            <div className="relative aspect-[16/9]">
              <Image src={o.image} alt={o.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="heading-card text-2xl text-brand">{o.title}</h3>
              <p className="mt-1 text-muted italic">{o.tagline}</p>
              <p className="mt-3 leading-relaxed">{o.text}</p>
              <dl className="mt-4 grid gap-px overflow-hidden rounded-md bg-sage-light sm:grid-cols-[1.5fr_1fr]">
                <div className="flex items-center gap-2.5 bg-sage-mist px-3.5 py-3">
                  <Icon name="clock" className="size-5 shrink-0 text-brand" />
                  <dt className="sr-only">Schedule</dt>
                  <dd className="text-base font-bold leading-tight">{o.schedule}</dd>
                </div>
                <div className="flex items-center gap-2.5 bg-sage-mist px-3.5 py-3">
                  <Icon name="tag" className="size-5 shrink-0 text-brand" />
                  <dt className="sr-only">Price</dt>
                  <dd className="text-base font-bold leading-tight">{o.price}</dd>
                </div>
              </dl>
              <p className="mt-3 text-sm leading-relaxed text-muted">{o.note}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-5">
                <Button href={waLink(`Hello, I’d like to book ${o.title}.`)} external icon="whatsapp">
                  Book on WhatsApp
                </Button>
                <Button href={mailLink(`I want to book ${o.title}`)} variant="outline" icon="mail">
                  Email
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

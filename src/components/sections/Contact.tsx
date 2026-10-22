import { mailLink, site, telLink, waLink } from "@/content/site";
import { Icon, type IconName } from "../Icon";
import { Button } from "../ui";

type Card = { icon: IconName; label: string; value: string; action: string; href: string; external?: boolean };

const cards: Card[] = [
  {
    icon: "whatsapp",
    label: "WhatsApp",
    value: site.whatsappDisplay,
    action: "Send a message",
    href: waLink("Hello, I have a question about a healing session."),
    external: true,
  },
  { icon: "mail", label: "Email", value: site.email, action: "Write to us", href: mailLink("Healing Inquiry") },
  ...site.locations.map((loc) => ({
    icon: "pin" as const,
    label: `Pranic Healing ${loc.label}`,
    value: loc.place,
    action: "Open in Google Maps",
    href: loc.href,
    external: true,
  })),
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y-even bg-sage-light">
      <div className="container-site grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div className="reveal">
          <h2 id="contact-title" className="heading-section text-brand">
            How can we help you?
          </h2>
          <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-muted">
            Message us to book a session, ask about a treatment or find the right healer for you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={waLink("Hello, I have a question about a healing session.")} external icon="whatsapp">
              WhatsApp
            </Button>
            <Button href={mailLink("Healing Inquiry")} variant="outline" icon="mail">
              Email
            </Button>
            <Button href={telLink} variant="outline" icon="phone">
              Call
            </Button>
          </div>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {cards.map((c) => (
            <li key={c.label} className="reveal">
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full items-start gap-3.5 rounded-md bg-white p-4 transition-shadow hover:shadow-[0_14px_30px_-14px_rgb(11_58_47/0.4)] sm:p-5"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage-light text-brand">
                  <Icon name={c.icon} className="size-5" />
                </span>
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="block text-xs font-bold tracking-[0.14em] text-brand uppercase">{c.label}</span>
                  <span
                    className={`mt-1 block font-display ${c.value.includes("@") ? "text-base tracking-tight" : "text-lg"}`}
                  >
                    {c.value}
                  </span>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-sm font-bold text-muted group-hover:text-brand">
                    {c.action} <Icon name="arrowRight" className="size-3.5" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

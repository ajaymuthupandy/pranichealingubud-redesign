import Image from "next/image";
import Link from "next/link";
import { navLeft, navRight, site, waLink } from "@/content/site";
import { Icon } from "./Icon";

// Kept static: Cache Components prerendering forbids `new Date()` in server components.
const YEAR = 2026;

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white/85">
      <div className="container-site grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr] lg:gap-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <Image src="/media/logo-pranic-healing-ubud.png" alt="" width={160} height={152} className="w-12 rounded-full" />
            <span className="font-display text-xl tracking-[0.12em] text-white uppercase">{site.name}</span>
          </div>
          <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-white/75">
            Pranic Healing, acupuncture, Balinese bodywork and yoga in the heart of Ubud, Bali.
          </p>
          <div className="mt-4 flex gap-2">
            {[
              { href: site.facebook, icon: "facebook" as const, label: "Facebook" },
              { href: site.instagram, icon: "instagram" as const, label: "Instagram" },
              { href: waLink(), icon: "whatsapp" as const, label: "WhatsApp" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-11 place-items-center rounded-full bg-white text-brand transition-colors hover:bg-sage"
              >
                <Icon name={s.icon} className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-xs font-bold tracking-[0.16em] text-white/75 uppercase">Explore</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-6 text-base">
            {[...navLeft, ...navRight].map((n) => (
              <li key={n.id}>
                <a href={`/#${n.id}`} className="block py-1 hover:text-white hover:underline pointer-coarse:py-2.5">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Email and phone live in the contact cards right above, so they aren't repeated here. */}
        <div>
          <h2 className="font-sans text-xs font-bold tracking-[0.16em] text-white/75 uppercase">Visit</h2>
          <ul className="mt-2 text-base">
            {site.locations.map((loc) => (
              <li key={loc.label}>
                <a
                  href={loc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-1 hover:text-white hover:underline pointer-coarse:py-2.5"
                >
                  {loc.label} · {loc.place}
                </a>
              </li>
            ))}
            <li>
              <Link href="/privacy-policy" className="block py-1 hover:text-white hover:underline pointer-coarse:py-2.5">
                Privacy policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex items-center justify-between gap-4 py-3 text-sm text-white/75">
          <p>
            © {YEAR} {site.name}
          </p>
          <a href="#top" className="group flex items-center gap-2.5 py-1 hover:text-white">
            Back to top
            <span className="grid size-9 place-items-center rounded-full bg-white text-brand transition-transform group-hover:-translate-y-0.5">
              <Icon name="arrowUp" className="size-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

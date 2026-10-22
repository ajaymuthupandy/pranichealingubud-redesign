"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { navAlias, navLeft, navRight, site, waLink, mailLink, type NavItem } from "@/content/site";
import { Icon } from "./Icon";
import { Button, cn } from "./ui";

const allNav = [...navLeft, ...navRight];
const trackedIds = [...allNav.map((n) => n.id), ...Object.keys(navAlias)];

function useActiveSection() {
  const [active, setActive] = useState("mainheader");
  useEffect(() => {
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        let best: string | null = null;
        let bestRatio = 0;
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            best = id;
            bestRatio = ratio;
          }
        }
        if (best) setActive(navAlias[best] ?? best);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0, 0.01, 0.25, 0.5, 0.75, 1] },
    );
    for (const id of trackedIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

function NavLinks({ items, active, align }: { items: NavItem[]; active: string; align: "start" | "end" }) {
  return (
    <ul className={cn("hidden items-center lg:flex", align === "end" ? "justify-end" : "justify-start")}>
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <li key={item.id}>
            <a
              href={`/#${item.id}`}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "relative block px-2.5 py-2.5 font-display text-sm uppercase tracking-[0.2em] text-white/85 transition-colors hover:text-white xl:px-3.5 xl:text-base xl:tracking-[0.28em]",
                "after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:bg-sage after:transition-transform after:duration-300 xl:after:inset-x-3.5",
                isActive && "text-white after:scale-x-100",
              )}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Header() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  const openMenu = () => {
    menuRef.current?.showModal();
    setMenuOpen(true);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return; // not on the home page: let the link load /#id
    e.preventDefault();
    menuRef.current?.close();
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "smooth" });
      history.pushState(history.state, "", `#${id}`);
    });
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-brand shadow-[0_1px_0_rgb(255_255_255/0.08)]">
        <nav aria-label="Main" className="container-site grid h-(--header-h) grid-cols-[1fr_auto_1fr] items-center">
          <NavLinks items={navLeft} active={active} align="end" />
          <a
            href={waLink("Hello, I’d like to book a session.")}
            target="_blank"
            rel="noopener noreferrer"
            className="-my-3 inline-flex items-center gap-1.5 justify-self-start py-3 pr-2 text-sm font-bold text-white lg:hidden"
          >
            <Icon name="whatsapp" className="size-[18px]" />
            Book
          </a>

          <Link
            href="/#mainheader"
            aria-label={`${site.name} — home`}
            className={cn(
              "relative z-10 mx-4 self-start transition-[translate,scale] duration-300 ease-(--ease-soft) lg:mx-6",
              scrolled ? "translate-y-1.5 scale-[0.62]" : "translate-y-2",
            )}
            style={{ transformOrigin: "top center" }}
          >
            <Image
              src="/media/logo-pranic-healing-ubud.png"
              alt=""
              width={160}
              height={152}
              preload
              className="h-auto w-[68px] rounded-full shadow-[0_6px_18px_rgb(11_58_47/0.35)] lg:w-[84px]"
            />
          </Link>

          <NavLinks items={navRight} active={active} align="start" />
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="-mr-2 grid size-11 place-items-center justify-self-end text-white lg:hidden"
          >
            <Icon name="menu" className="size-7" />
          </button>
        </nav>
      </header>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="menu-sheet lg:hidden"
        onClose={() => setMenuOpen(false)}
        onClick={(e) => e.target === e.currentTarget && menuRef.current?.close()}
      >
        <div className="flex min-h-full flex-col px-6 pt-5 pb-8">
          <div className="flex items-center justify-between">
            <Image src="/media/logo-pranic-healing-ubud.png" alt="" width={160} height={152} className="w-14 rounded-full" />
            <button
              type="button"
              onClick={() => menuRef.current?.close()}
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-md bg-sage text-white"
            >
              <Icon name="close" className="size-6" />
            </button>
          </div>
          <ul className="mt-6 overflow-hidden rounded-xl bg-sage">
            {allNav.map((item) => (
              <li key={item.id} className="border-b border-brand/10 last:border-0">
                <a
                  href={`/#${item.id}`}
                  onClick={(e) => goTo(e, item.id)}
                  className={cn(
                    "block py-3.5 text-center font-display text-xl uppercase tracking-[0.14em] text-ink transition-colors hover:bg-brand-dark hover:text-white",
                    active === item.id && "bg-brand-dark text-white",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Button href={waLink("Hello, I’d like to book a session.")} external variant="light" icon="whatsapp">
              WhatsApp
            </Button>
            <Button href={mailLink("Healing Inquiry")} variant="ghostLight" icon="mail">
              Email
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}

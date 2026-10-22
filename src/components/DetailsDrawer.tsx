"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { healerBySlug, healersForService } from "@/content/healers";
import { serviceBySlug } from "@/content/services";
import { itemTitle } from "@/content/items";
import { mailLink, site, waLink } from "@/content/site";
import type { Healer, Service } from "@/content/types";
import { Icon } from "./Icon";
import { LiteYouTube } from "./LiteYouTube";
import { Button } from "./ui";

const DEPTH_KEY = "phuDrawerDepth";
const CHANGE_EVENT = "phu:drawerchange";

const isItem = (slug: string) => serviceBySlug.has(slug) || healerBySlug.has(slug);
const clean = (value: string) => decodeURIComponent(value.replace(/^[/#]+|\/+$/g, ""));

// The open item lives in the URL: its original path (/copy-of-pranic-healing),
// or a legacy hash (/#copy-of-pranic-healing) from older links.
const getSlug = () => {
  const fromHash = clean(window.location.hash);
  if (isItem(fromHash)) return fromHash;
  const fromPath = clean(window.location.pathname);
  return isItem(fromPath) ? fromPath : null;
};

// How many history entries the drawer sits above the page. Stored on each entry,
// mirrored in memory for entries the browser created itself (typed URLs).
let lastDepth = 0;
let closingAll = false;
const depth = (): number => window.history.state?.[DEPTH_KEY] ?? (getSlug() ? lastDepth : 0);
const notify = () => window.dispatchEvent(new Event(CHANGE_EVENT));
const push = (slug: string) => {
  lastDepth = depth() + 1;
  window.history.pushState({ ...window.history.state, [DEPTH_KEY]: lastDepth }, "", `/${slug}`);
  notify();
};
const onPopState = () => {
  const d = window.history.state?.[DEPTH_KEY];
  if (closingAll) {
    // ✕ walked back past every panel; a landing page (/slug) then closes to "/".
    closingAll = false;
    lastDepth = 0;
    if (getSlug()) {
      window.history.replaceState({ ...window.history.state, [DEPTH_KEY]: 0 }, "", "/");
      notify();
    }
    return;
  }
  if (typeof d === "number") lastDepth = d;
  else if (getSlug()) {
    lastDepth += 1;
    window.history.replaceState({ ...window.history.state, [DEPTH_KEY]: lastDepth }, "");
  } else lastDepth = 0;
};

const subscribe = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
};

/**
 * One drawer for every service and healer. Links to an item's original URL open it
 * in place; Back/Esc/✕ close it. `initialSlug` renders it server-side on /<slug> pages.
 */
export function DetailsDrawer({ initialSlug = null }: { initialSlug?: string | null }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const slug = useSyncExternalStore(subscribe, getSlug, () => initialSlug);

  // Keep showing the last item while the drawer animates closed.
  const [shown, setShown] = useState(slug);
  if (slug && slug !== shown) setShown(slug);

  useEffect(() => {
    // Legacy /#slug links become the item's real URL.
    const fromHash = clean(window.location.hash);
    if (isItem(fromHash) && depth() === 0) {
      window.history.replaceState({ ...window.history.state, [DEPTH_KEY]: 0 }, "", "/");
      push(fromHash);
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin) return;
      const fromPath = clean(url.pathname);
      const fromLinkHash = url.pathname === window.location.pathname ? clean(url.hash) : "";
      const target = isItem(fromPath) ? fromPath : isItem(fromLinkHash) ? fromLinkHash : null;
      if (!target) return;
      e.preventDefault();
      if (target !== getSlug()) push(target);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (slug) {
      if (!dialog.open) dialog.showModal();
      // Focus the panel itself, so no focus ring appears on ✕ until the keyboard is used.
      bodyRef.current?.focus({ preventScroll: true });
      bodyRef.current?.scrollTo({ top: 0 });
    } else if (dialog.open) {
      dialog.close();
    }
    document.title = slug ? itemTitle(slug) : site.title;
  }, [slug]);

  const close = useCallback(() => {
    const d = depth();
    if (d > 0) {
      closingAll = true;
      window.history.go(-d);
    } else {
      window.history.replaceState({ ...window.history.state, [DEPTH_KEY]: 0 }, "", "/");
      notify();
    }
  }, []);

  const service = shown ? serviceBySlug.get(shown) : undefined;
  const healer = shown ? healerBySlug.get(shown) : undefined;
  const label = service?.title ?? healer?.name ?? "Details";

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      className="drawer"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div ref={bodyRef} tabIndex={-1} className="flex h-full flex-col overflow-y-auto overscroll-contain outline-none">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="fixed top-3 right-3 z-20 grid size-11 place-items-center rounded-full bg-white/95 text-ink shadow-md transition-colors hover:bg-brand hover:text-white"
        >
          <Icon name="close" className="size-5" />
        </button>
        {service && <ServicePanel service={service} />}
        {healer && <HealerPanel healer={healer} />}
      </div>
    </dialog>
  );
}

function PanelImages({ images, alt }: { images: string[]; alt: string }) {
  const [main, second] = images;
  return (
    <div className="relative">
      <div className="relative aspect-[4/3] bg-sage-light">
        <Image src={main} alt={alt} fill sizes="(min-width: 640px) 576px, 100vw" className="object-cover" />
      </div>
      {second && (
        <div className="absolute right-5 -bottom-10 aspect-square w-[34%] overflow-hidden rounded-md border-4 border-white shadow-lg">
          <Image src={second} alt="" fill sizes="200px" className="object-cover" />
        </div>
      )}
    </div>
  );
}

function BookBar({ whatsapp, subject }: { whatsapp: string; subject: string }) {
  return (
    <div className="sticky bottom-0 grid grid-cols-2 gap-3 border-t border-ink/10 bg-white/95 px-6 py-4 backdrop-blur sm:px-8">
      {/* Short labels on phones so each half of the bar fits its icon and text. */}
      <Button href={waLink(whatsapp)} external icon="whatsapp" className="px-3! sm:px-5!">
        <span className="sm:hidden">WhatsApp</span>
        <span className="hidden sm:inline">Book on WhatsApp</span>
      </Button>
      <Button href={mailLink(subject)} variant="outline" icon="mail" className="px-3! sm:px-5!">
        <span className="sm:hidden">Email</span>
        <span className="hidden sm:inline">Book by email</span>
      </Button>
    </div>
  );
}

function PanelBody({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-6 px-6 pt-8 pb-8 sm:px-8">{children}</div>;
}

function ServicePanel({ service }: { service: Service }) {
  const offeredBy = healersForService(service.slug);
  return (
    <>
      <PanelImages images={service.images} alt={service.title} />
      <PanelBody>
        <div className={service.images[1] ? "pr-[38%]" : undefined}>
          <h2 className="heading-section text-[clamp(1.6rem,1.2rem+1.6vw,2.2rem)] text-brand">{service.title}</h2>
          {service.subtitle && <p className="mt-1 text-muted italic">{service.subtitle}</p>}
        </div>

        <p className="text-lg leading-relaxed">{service.summary}</p>

        <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {service.benefits.map((b) => (
            <li key={b} className="flex gap-2.5 leading-snug">
              <Icon name="leaf" className="mt-0.5 size-[18px] shrink-0 text-brand" />
              {b}
            </li>
          ))}
        </ul>

        <div className="grid gap-px overflow-hidden rounded-md bg-sage sm:grid-cols-2">
          {service.prices.map((p, i, all) => (
            <div
              key={p.amount + p.note}
              className={`flex flex-col bg-sage-mist px-4 py-3 ${all.length % 2 === 1 && i === all.length - 1 ? "sm:col-span-2" : ""}`}
            >
              <span className="text-lg font-bold text-brand tabular-nums">{p.amount}</span>
              {p.note && <span className="text-sm text-muted">{p.note}</span>}
            </div>
          ))}
        </div>

        {service.video?.type === "mp4" && (
          <video
            src={service.video.src}
            poster={service.video.poster}
            controls
            muted
            playsInline
            preload="none"
            className="aspect-video w-full rounded-md bg-brand-deep object-cover"
          />
        )}
        {service.video?.type === "youtube" && <LiteYouTube id={service.video.id} title={service.title} />}

        {offeredBy.length > 0 && (
          <div>
            <h3 className="heading-card text-base text-brand">Healers who offer this</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {offeredBy.map((h) => (
                <li key={h.slug}>
                  <a
                    href={`/${h.slug}`}
                    className="flex items-center gap-2.5 rounded-full bg-sage-mist py-1 pr-4 pl-1 text-sm font-bold transition-colors hover:bg-sage"
                  >
                    <span className="relative size-9 overflow-hidden rounded-full">
                      <Image src={h.image} alt="" fill sizes="36px" style={{ objectPosition: `center ${h.focus ?? 0}%` }} className="object-cover" />
                    </span>
                    {h.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </PanelBody>
      <BookBar
        whatsapp={`Hello, I’d like to book ${service.title}.`}
        subject={`I want to book ${service.title}`}
      />
    </>
  );
}

function HealerPanel({ healer }: { healer: Healer }) {
  const offered = healer.services.map((s) => serviceBySlug.get(s)).filter((s): s is Service => Boolean(s));
  return (
    <>
      <div className="relative aspect-[4/3] bg-sage-light">
        <Image
          src={healer.image}
          alt={healer.name}
          fill
          sizes="(min-width: 640px) 576px, 100vw"
          style={{ objectPosition: `center ${healer.focus ?? 0}%` }}
          className="object-cover"
        />
      </div>
      <div className="-mt-6 px-6 sm:px-8">
        {/* The original profile's signature green heading box */}
        <h2 className="relative inline-block bg-brand px-4 py-1.5 font-display text-[clamp(1.4rem,1.1rem+1.4vw,2rem)] tracking-[0.04em] text-white">
          About {healer.name}
        </h2>
      </div>
      <PanelBody>
        <div className="-mt-3 space-y-3 text-lg leading-relaxed">
          {healer.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {healer.extra && (
          <div className="rounded-md bg-sage-mist p-5">
            <h3 className="heading-card text-lg text-brand">{healer.extra.title}</h3>
            <p className="mt-2 leading-relaxed">{healer.extra.text}</p>
            <ul className="mt-3 space-y-1.5">
              {healer.extra.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Icon name="leaf" className="mt-1 size-[18px] shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-3 font-bold text-brand">{healer.extra.note}</p>
          </div>
        )}

        {offered.length > 0 && (
          <div>
            <h3 className="heading-card text-base text-brand">Services offered</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2.5">
              {offered.map((s, i) => (
                <li key={s.slug} className={offered.length % 2 === 1 && i === offered.length - 1 ? "col-span-2" : undefined}>
                  <a href={`/${s.slug}`} className="group relative isolate flex h-28 overflow-hidden rounded-md text-white">
                    <Image src={s.card} alt="" fill sizes="280px" style={s.cardFocus ? { objectPosition: s.cardFocus } : undefined} className="-z-10 object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute inset-0 -z-10 bg-brand-deep/45" />
                    <span className="m-auto px-3 text-center">
                      <span className="heading-card tile-shadow block text-base">{s.tileTitle ?? s.title}</span>
                      <span className="mt-1 block text-xs font-bold text-white/90">{s.priceLine}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {healer.youtube && <LiteYouTube id={healer.youtube} title={`A glimpse of ${healer.name}’s offering`} />}
      </PanelBody>
      <BookBar whatsapp={`Hello, I’d like to book a session with ${healer.name}.`} subject={`Booking with ${healer.name}`} />
    </>
  );
}

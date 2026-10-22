import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");

const variants = {
  solid: "bg-brand text-white hover:bg-brand-dark",
  light: "bg-white text-brand hover:bg-cream",
  sage: "bg-sage text-ink hover:bg-white",
  outline: "border border-brand/40 text-brand hover:bg-brand hover:text-white hover:border-brand",
  ghostLight: "border border-white/60 text-white hover:bg-white hover:text-brand",
} as const;

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: keyof typeof variants;
  size?: "md" | "sm";
  icon?: IconName;
  external?: boolean;
};

/** Every call to action on the site is a link (WhatsApp, email, anchors). */
export function Button({
  variant = "solid",
  size = "md",
  icon,
  external,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
      className={cn(
        "inline-flex select-none items-center justify-center gap-2 rounded-lg font-bold tracking-[0.02em] whitespace-nowrap",
        "transition-[background-color,color,border-color,translate] duration-200 active:translate-y-px",
        // Small buttons grow to a 44px touch target on touch screens only.
        size === "md" ? "h-11 px-5 text-base" : "h-9 px-3.5 text-sm pointer-coarse:h-11",
        variants[variant],
        className,
      )}
    >
      {icon && <Icon name={icon} className={cn("shrink-0", size === "md" ? "size-[18px]" : "size-4")} />}
      {children}
    </a>
  );
}

const tones = {
  white: "bg-white",
  sage: "bg-sage-light",
  cream: "bg-cream",
  brand: "bg-brand text-white",
} as const;

type SectionProps = {
  id: string;
  title?: ReactNode;
  /** Content placed opposite the title on wide screens (filters, rating…). */
  aside?: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
};

/** Shared section shell: one padding rhythm, one heading style, no eyebrow labels. */
export function Section({ id, title, aside, tone = "white", className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={title ? `${id}-title` : undefined} className={cn("section-y", tones[tone], className)}>
      <div className="container-site">
        {title && (
          <div className="reveal mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-8">
            <h2 id={`${id}-title`} className={cn("heading-section", tone === "brand" ? "text-white" : "text-brand")}>
              {title}
            </h2>
            {aside}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function PriceTag({ amount, note, className }: { amount: string; note?: string; className?: string }) {
  return (
    <div className={cn("flex flex-col", className)}>
      <span className="font-bold tabular-nums">{amount}</span>
      {note && <span className="text-sm text-muted">{note}</span>}
    </div>
  );
}

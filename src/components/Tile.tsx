import Image from "next/image";
import { Icon } from "./Icon";
import { cn } from "./ui";

type TileProps = {
  href: string;
  image: string;
  title: string;
  subtitle?: string;
  meta?: string;
  sizes: string;
  /** CSS object-position when the centre crop misses the subject. */
  focus?: string;
  className?: string;
  titleClassName?: string;
};

/** The original site's signature card: full-bleed photo, centred white uppercase title. */
export function Tile({ href, image, title, subtitle, meta, sizes, focus, className, titleClassName }: TileProps) {
  return (
    <a
      href={href}
      className={cn(
        "reveal group relative isolate flex overflow-hidden rounded-md bg-brand-deep text-white",
        className,
      )}
    >
      <Image
        src={image}
        alt=""
        fill
        sizes={sizes}
        style={focus ? { objectPosition: focus } : undefined}
        className="-z-20 object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.06]"
      />
      {/* Overall tint plus a soft darker band where the title sits, so it reads on busy or bright photos. */}
      <span className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_48%_at_50%_50%,rgb(11_58_47/0.5),rgb(11_58_47/0)_100%),linear-gradient(180deg,rgb(11_58_47/0.2)_0%,rgb(11_58_47/0.3)_50%,rgb(11_58_47/0.62)_100%)] transition-colors duration-500 group-hover:bg-brand-deep/45" />
      <span className="m-auto flex flex-col items-center px-2 py-6 text-center sm:px-4">
        <span className={cn("heading-card tile-shadow text-lg sm:text-xl lg:text-2xl", titleClassName)}>{title}</span>
        {subtitle && <span className="tile-shadow mt-1 text-base text-white/90 italic">{subtitle}</span>}
        {meta && (
          // Price and duration stack on phones instead of wrapping mid-phrase.
          <span className="tile-shadow mt-2 text-sm leading-snug font-bold tracking-wide text-white/95 tabular-nums">
            {meta.split(" · ").map((part, i) => (
              <span key={part}>
                {i > 0 && <span className="hidden sm:inline"> · </span>}
                <span className="block sm:inline">{part}</span>
              </span>
            ))}
          </span>
        )}
      </span>
      {/* Small cue that the tile opens details */}
      <span
        aria-hidden="true"
        className="absolute right-2.5 bottom-2.5 grid size-7 place-items-center rounded-full border border-white/50 bg-brand-deep/30 text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-brand sm:right-3 sm:bottom-3 sm:size-8"
      >
        <Icon name="arrowRight" className="size-3.5 sm:size-4" />
      </span>
    </a>
  );
}

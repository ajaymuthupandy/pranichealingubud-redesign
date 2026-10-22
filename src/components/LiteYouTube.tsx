"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "./Icon";

/** Shows the thumbnail and only loads YouTube's player after a click. */
export function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-md bg-brand-deep">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 grid place-items-center"
          aria-label={`Play video: ${title}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 640px) 520px, 100vw"
            className="object-cover opacity-85 transition-opacity group-hover:opacity-100"
          />
          <span className="relative grid size-16 place-items-center rounded-full bg-white/95 text-brand shadow-lg transition-transform group-hover:scale-105">
            <Icon name="play" className="ml-1 size-7" />
          </span>
        </button>
      )}
    </div>
  );
}

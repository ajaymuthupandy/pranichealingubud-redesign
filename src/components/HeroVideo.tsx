"use client";

import { useEffect } from "react";

type NetworkInfo = { saveData?: boolean };

/**
 * Background video that only plays when the visitor hasn't asked for less motion
 * or less data; otherwise the poster stays and the video is never downloaded.
 */
export function HeroVideo({ id, src, poster }: { id: string; src: string; poster: string }) {
  useEffect(() => {
    const video = document.getElementById(id) as HTMLVideoElement | null;
    if (!video) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: NetworkInfo }).connection?.saveData;
    if (reduceMotion || saveData) return;
    video.play().catch(() => {});
  }, [id]);

  return (
    <video
      id={id}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
      className="absolute inset-0 -z-20 size-full object-cover"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

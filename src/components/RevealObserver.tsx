"use client";

import { useEffect } from "react";

/** Fades `.reveal` elements in as they enter the viewport (CSS lives in globals.css). */
export function RevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    const observeAll = () =>
      document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => observer.observe(el));
    observeAll();
    // Tiles re-render when the service filter changes.
    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);
  return null;
}

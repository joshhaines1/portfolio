"use client";

import { useEffect } from "react";

// Reveals [data-reveal] elements once as they scroll into view. GSAP is loaded after the page,
// only when motion is allowed, and nothing already on screen is ever hidden.
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let context: { revert: () => void } | undefined;

    Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("gsap/CustomEase"),
    ]).then(([{ gsap }, { ScrollTrigger }, { CustomEase }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger, CustomEase);
      // The same curve as --ease-out-strong in globals.css.
      const easeOut = CustomEase.create("out-strong", "0.23, 1, 0.32, 1");

      context = gsap.context(() => {
        const waiting = gsap.utils
          .toArray<HTMLElement>("[data-reveal]")
          .filter((element) => element.getBoundingClientRect().top > window.innerHeight * 0.9);
        if (!waiting.length) return;

        // Opacity, not visibility, so the text stays available to screen readers.
        gsap.set(waiting, { opacity: 0, y: 8 });
        ScrollTrigger.batch(waiting, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.3,
              ease: easeOut,
              stagger: 0.06,
              overwrite: true,
              clearProps: "opacity,transform",
            }),
        });
      });
    });

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);

  return null;
}

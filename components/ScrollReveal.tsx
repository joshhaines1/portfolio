"use client";

import { useEffect } from "react";

// Marks elements as they scroll into view. The motion itself is CSS transitions on transform and
// opacity (see globals.css), so it runs off the main thread. Nothing already on screen is hidden.
//   [data-reveal]  rises in once
//   [data-lines]   heading that slides up from behind a mask, once
//   [data-count]   number inside a [data-reveal] that counts up once
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal], [data-lines]")].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    const stopCounts: (() => void)[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (!isIntersecting) continue;
          const element = target as HTMLElement;
          observer.unobserve(element);
          // After a jump down the page, anything skipped over just appears.
          if (boundingClientRect.bottom < 0) {
            delete element.dataset.motion;
            continue;
          }
          const delay = order++ * 60;
          element.style.setProperty("--reveal-delay", `${delay}ms`);
          element.dataset.motion = "shown";
          const number = element.querySelector<HTMLElement>("[data-count]");
          if (number) stopCounts.push(countUp(number, delay + 150));
        }
      },
      // The tall top margin makes skipped elements count as seen.
      { rootMargin: "100000px 0px -10% 0px" },
    );

    for (const element of waiting) {
      element.dataset.motion = "waiting";
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      stopCounts.forEach((stop) => stop());
      for (const element of waiting) delete element.dataset.motion;
    };
  }, []);

  return null;
}

function countUp(element: HTMLElement, delay: number) {
  const text = element.textContent ?? "";
  const digits = text.match(/[\d,]+/)?.[0];
  if (!digits) return () => {};
  const total = Number(digits.replaceAll(",", ""));
  const start = performance.now() + delay;
  let frame = 0;

  function show(value: number) {
    const next = text.replace(digits!, Math.round(value).toLocaleString("en-US"));
    if (element.textContent !== next) element.textContent = next;
  }
  function step(now: number) {
    const progress = Math.min(1, Math.max(0, (now - start) / 1400));
    show(total * (1 - (1 - progress) ** 3));
    if (progress < 1) frame = requestAnimationFrame(step);
  }
  show(0);
  frame = requestAnimationFrame(step);

  return () => {
    cancelAnimationFrame(frame);
    element.textContent = text;
  };
}

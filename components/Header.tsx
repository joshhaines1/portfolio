"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "resume", label: "Experience" },
  { id: "portfolio", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [active, setActive] = useState("home");
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  // Slide the underline to the current link, and keep it there when the menu changes size.
  useEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    const link = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !indicator || !link) return;

    function place() {
      const from = list!.getBoundingClientRect();
      const to = link!.getBoundingClientRect();
      indicator!.style.transform = `translateX(${to.left - from.left}px) scaleX(${to.width})`;
    }
    place();
    // The first placement is instant; only later moves slide.
    const frame = requestAnimationFrame(() => indicator.setAttribute("data-ready", ""));
    const observer = new ResizeObserver(place);
    observer.observe(list);
    observer.observe(link);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [active]);

  useEffect(() => {
    // The current section is the last one whose top has passed the upper part of the screen.
    function update() {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const passed = links.filter((link) => {
        const section = document.getElementById(link.id);
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.35;
      });
      setActive(atBottom ? "contact" : (passed.at(-1)?.id ?? "home"));
    }
    // At most one measurement per frame while scrolling.
    let frame = 0;
    function schedule() {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
      }
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return (
    <header className="surface-dark sticky top-0 z-20">
      <nav aria-label="Sections" className="px-4 py-2">
        <ul ref={listRef} className="relative flex justify-center gap-x-1 text-[0.8125rem] min-[23rem]:gap-x-3 min-[23rem]:text-[0.9375rem] sm:gap-x-12">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                className="inline-flex min-h-11 min-w-11 items-center justify-center text-muted transition-colors hover:text-ivory aria-[current]:text-ivory"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li aria-hidden="true" className="contents">
            <span ref={indicatorRef} className="nav-indicator" />
          </li>
        </ul>
      </nav>
    </header>
  );
}

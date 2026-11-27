"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#features", id: "features", label: "FEATURES" },
  { href: "#how-it-works", id: "how-it-works", label: "HOW IT WORKS" },
  { href: "#pricing", id: "pricing", label: "PRICING" },
  { href: "#faq", id: "faq", label: "FAQ" },
];

export function SiteNav() {
  const [active, setActive] = useState("features");

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((node): node is HTMLElement => node !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.4] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Page" className="lg:absolute lg:left-1/2 lg:-translate-x-1/2">
      <ul className="flex w-max max-w-full gap-1 overflow-x-auto rounded-xl border border-line bg-white p-1">
        {links.map((link) => {
          const current = active === link.id;
          return (
            <li key={link.id}>
              <a
                href={link.href}
                aria-current={current ? "true" : undefined}
                className={`inline-flex min-h-11 items-center rounded-lg px-4 font-mono text-[12px] tracking-[0.04em] ${
                  current ? "bg-sand text-ink" : "text-ink"
                }`}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

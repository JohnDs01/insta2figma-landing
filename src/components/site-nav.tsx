"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const links = [
  { href: "#features", id: "features", label: "FEATURES" },
  { href: "#how-it-works", id: "how-it-works", label: "HOW IT WORKS" },
  { href: "#pricing", id: "pricing", label: "PRICING" },
  { href: "#faq", id: "faq", label: "FAQ" },
];

type GlassBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

function lensMap() {
  const width = 128;
  const height = 64;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  const pixels = context.createImageData(width, height);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const nx = (x / (width - 1)) * 2 - 1;
      const ny = (y / (height - 1)) * 2 - 1;
      const radius = Math.hypot(nx * 0.78, ny);
      const band = Math.min(1, Math.max(0, (radius - 0.42) / 0.38));
      const contain = Math.min(1, Math.max(0, (1 - radius) / 0.14));
      const falloff = band * band * contain;
      const offset = (y * width + x) * 4;
      pixels.data[offset] = Math.round(128 + nx * falloff * 34);
      pixels.data[offset + 1] = Math.round(128 + ny * falloff * 34);
      pixels.data[offset + 2] = 128;
      pixels.data[offset + 3] = 255;
    }
  }
  context.putImageData(pixels, 0, 0);
  return canvas.toDataURL();
}

export function SiteNav({ condensed = false }: { condensed?: boolean }) {
  const listRef = useRef<HTMLUListElement>(null);
  const placed = useRef(false);
  const [active, setActive] = useState("features");
  const [glass, setGlass] = useState<GlassBox | null>(null);
  const [glassReady, setGlassReady] = useState(false);
  const [refractionMap, setRefractionMap] = useState<string | null>(null);

  useEffect(() => {
    setRefractionMap(lensMap());
  }, []);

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

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || !condensed) {
      placed.current = false;
      setGlassReady(false);
      return;
    }

    const measure = () => {
      const current = list.querySelector<HTMLElement>('[aria-current="true"]');
      if (!current) return;
      const visibleStart = list.scrollLeft;
      const visibleEnd = visibleStart + list.clientWidth;
      const linkStart = current.offsetLeft;
      const linkEnd = linkStart + current.offsetWidth;
      if (
        current.offsetWidth <= list.clientWidth &&
        (linkStart < visibleStart - 1 || linkEnd > visibleEnd + 1)
      ) {
        list.scrollTo({
          left: Math.max(0, linkStart - (list.clientWidth - current.offsetWidth) / 2),
        });
      }
      setGlass({
        x: current.offsetLeft,
        y: current.offsetTop,
        width: current.offsetWidth,
        height: current.offsetHeight,
      });
    };

    let frame = 0;

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.addEventListener("scroll", measure, { passive: true });
    if (!placed.current) {
      placed.current = true;
      frame = requestAnimationFrame(() => setGlassReady(true));
    }

    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", measure);
      if (frame) {
        cancelAnimationFrame(frame);
        placed.current = false;
      }
    };
  }, [active, condensed]);

  return (
    <nav aria-label="Page" className="min-w-0">
      <ul ref={listRef} className="site-nav-list relative flex max-w-full gap-1 overflow-x-auto">
        {condensed && glass ? (
          <span
            className={`site-nav-glass${glassReady ? " is-ready" : ""}`}
            style={{
              width: glass.width,
              height: glass.height,
              transform: `translate3d(${glass.x}px, ${glass.y}px, 0)`,
            }}
            aria-hidden="true"
          >
            <span className="site-nav-glass-lens" />
            <span
              className={`site-nav-glass-rim${refractionMap ? " has-refraction" : ""}`}
              style={refractionMap ? { clipPath: "inset(0px round 9999px)" } : undefined}
            />
            <span className="site-nav-glass-highlight" />
          </span>
        ) : null}
        {refractionMap ? (
          <svg className="site-nav-glass-filter" aria-hidden="true" focusable="false">
            <filter id="liquid-refraction" x="0" y="0" width="100%" height="100%" filterUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
              <feImage result="map" preserveAspectRatio="none" href={refractionMap} />
              <feDisplacementMap in="SourceGraphic" in2="map" scale="7" xChannelSelector="R" yChannelSelector="G" edgeMode="duplicate" />
            </filter>
          </svg>
        ) : null}
        {links.map((link) => {
          const current = active === link.id;
          return (
            <li key={link.id}>
              <a
                href={link.href}
                aria-current={current ? "true" : undefined}
                className="site-nav-link inline-flex items-center font-mono tracking-[0.04em] text-ink"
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

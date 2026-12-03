"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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
  const [menuOpen, setMenuOpen] = useState(false);
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setRefractionMap(lensMap());
    setPortalReady(true);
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

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (media.matches) setMenuOpen(false);
    };
    closeOnDesktop();
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("menu-open");
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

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

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <nav aria-label="Page" className="site-nav-desktop min-w-0">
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

      <button
        type="button"
        className="site-menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="site-mobile-menu"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <CloseIcon /> : "Menu"}
      </button>

      {portalReady
        ? createPortal(
            <div
              id="site-mobile-menu"
              className={`site-mobile-menu${menuOpen ? " is-open" : ""}`}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              aria-hidden={menuOpen ? undefined : true}
              inert={menuOpen ? undefined : true}
            >
              <nav className="site-mobile-menu-nav" aria-label="Mobile">
                <ul className="site-mobile-menu-list">
                  {links.map((link) => {
                    const current = active === link.id;
                    return (
                      <li key={link.id}>
                        <a
                          href={link.href}
                          aria-current={current ? "true" : undefined}
                          className="site-mobile-menu-link"
                          onClick={closeMenu}
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="site-mobile-menu-actions">
                <a href="#" className="site-mobile-menu-cta" onClick={closeMenu}>
                  GET THE PLUGIN →
                </a>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
      <path d="M3.2 3.2 12.8 12.8M12.8 3.2 3.2 12.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { SiteNav } from "@/components/site-nav";

type HeaderTone = "clear" | "gray" | "night";

const ticker = [
  "INSTA2FIGMA ®",
  "FIGMA PLUGIN",
  "BY MAINNET DESIGN",
  "BRING ANY FEED INTO FIGMA. GET THE PLUGIN.",
  "INSTAGRAM → FIGMA",
] as const;

function TickerSequence({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className={`flex shrink-0 items-center ${hidden ? "meta-ticker-clone" : ""}`} aria-hidden={hidden || undefined}>
      {ticker.map((item) => {
        const hook = item.startsWith("BRING");
        return (
          <li key={item} className="flex items-center">
            <span className={`whitespace-nowrap px-8 ${hook ? "text-coral" : ""}`}>{item}</span>
            <span className="text-ink/30" aria-hidden="true">
              ·
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function MetaBar() {
  return (
    <div className="meta-ticker-mask overflow-hidden" aria-label="Insta2Figma highlights">
      <div className="meta-ticker flex w-max py-2 font-mono text-[10px] tracking-[0.08em] sm:text-[11px]">
        <TickerSequence />
        <TickerSequence hidden />
      </div>
    </div>
  );
}

function Header({ condensed }: { condensed: boolean }) {
  return (
    <header>
      <div className="site-chrome-bar">
        <a href="#top" className="site-chrome-brand">
          <Image
            src="/brand/logo.webp"
            alt=""
            width={30}
            height={30}
            priority
            className="site-chrome-logo"
          />
          <span className="site-chrome-wordmark">Insta2Figma</span>
        </a>
        <SiteNav condensed={condensed} />
        <a href="#" className="site-chrome-cta">
          <span className="site-chrome-cta-full" aria-hidden={condensed || undefined}>
            GET THE PLUGIN →
          </span>
          <span className="site-chrome-cta-short" aria-hidden={condensed ? undefined : true}>
            GET
          </span>
        </a>
      </div>
    </header>
  );
}

export function SiteChrome() {
  const chromeRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const condensedNow = useRef(false);
  const [condensed, setCondensed] = useState(false);
  const [tone, setTone] = useState<HeaderTone>("clear");

  useLayoutEffect(() => {
    const chrome = chromeRef.current;
    const spacer = spacerRef.current;
    if (!chrome || !spacer) return;
    const apply = () => {
      const height = chrome.offsetHeight;
      document.documentElement.style.setProperty("--site-chrome-height", `${height}px`);
      if (condensedNow.current) return;
      spacer.style.height = `${height}px`;
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(chrome);
    window.addEventListener("resize", apply);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", apply);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const toneNow = { current: "clear" as HeaderTone };
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const compactQuery = window.matchMedia("(max-width: 425px)");
    const sentinel = document.createElement("div");
    sentinel.className = "site-chrome-sentinel";
    sentinel.setAttribute("aria-hidden", "true");
    document.body.prepend(sentinel);

    let fadeTimer = 0;
    const reveal = () => {
      const chrome = chromeRef.current;
      if (!chrome) return;
      chrome.style.opacity = "1";
    };
    const syncCondensed = () => {
      const chrome = chromeRef.current;
      if (mobileQuery.matches && !compactQuery.matches) {
        if (fadeTimer !== 0) {
          window.clearTimeout(fadeTimer);
          fadeTimer = 0;
        }
        if (condensedNow.current) {
          condensedNow.current = false;
          setCondensed(false);
        }
        if (chrome) chrome.style.opacity = "1";
        return;
      }
      const nextCondensed = sentinel.getBoundingClientRect().top < 0;
      if (nextCondensed === condensedNow.current) return;
      condensedNow.current = nextCondensed;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!chrome || reduce) {
        setCondensed(nextCondensed);
        if (chrome) chrome.style.opacity = "1";
        return;
      }
      if (fadeTimer !== 0) return;
      chrome.style.opacity = "0";
      fadeTimer = window.setTimeout(() => {
        fadeTimer = 0;
        flushSync(() => {
          setCondensed(condensedNow.current);
        });
        window.setTimeout(reveal, 32);
      }, 120);
    };

    const update = () => {
      frame = 0;
      syncCondensed();
      const chrome = chromeRef.current;
      if (!chrome) return;
      const probe = chrome.getBoundingClientRect().bottom + 2;
      const nodes = document.querySelectorAll<HTMLElement>("[data-header-tone]");
      let nextTone: HeaderTone = "clear";
      for (const node of nodes) {
        const box = node.getBoundingClientRect();
        if (box.top <= probe && box.bottom > probe) {
          const value = node.dataset.headerTone;
          nextTone = value === "gray" || value === "night" ? value : "clear";
          break;
        }
      }
      if (nextTone !== toneNow.current) {
        toneNow.current = nextTone;
        setTone(nextTone);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mobileQuery.addEventListener("change", onScroll);
    compactQuery.addEventListener("change", onScroll);
    return () => {
      sentinel.remove();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mobileQuery.removeEventListener("change", onScroll);
      compactQuery.removeEventListener("change", onScroll);
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(fadeTimer);
    };
  }, []);

  return (
    <>
      <div ref={spacerRef} className="site-chrome-spacer" aria-hidden="true" />
      <div
        ref={chromeRef}
        data-tone={tone}
        className={`site-chrome${condensed ? " is-condensed" : " backdrop-blur-[22px] backdrop-saturate-150"}`}
      >
        <div className="site-chrome-ticker">
          <MetaBar />
        </div>
        <Header condensed={condensed} />
      </div>
    </>
  );
}

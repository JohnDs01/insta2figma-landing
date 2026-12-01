"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { brandPosts } from "@/data/site";
import type { DemoScene } from "@/data/demo";

const TILE = 62;
const GAP = 5;
const COLS = 3;
const CELLS = 9;
const gridW = COLS * TILE + (COLS - 1) * GAP;
const gridH = 3 * TILE + 2 * GAP;

const slides = [0, 1, 2, 3, 4].map((index) => brandPosts[index]);

function cellPosition(index: number) {
  const col = index % COLS;
  const row = Math.floor(index / COLS);
  return { x: col * (TILE + GAP), y: row * (TILE + GAP), col, row };
}

function flightFrom(index: number) {
  const { x, y, col } = cellPosition(index);
  return {
    x: x + (col - 1) * 14,
    y: y - 52,
    rotate: (col - 1) * 5,
    scale: 0.92,
    opacity: 1,
  };
}

export function FigmaStage({ scene }: { scene: DemoScene }) {
  const reduced = useReducedMotion();
  const [enterFlight] = useState(() => scene === "fly" && !reduced);
  const showCarousel = scene === "carousel";
  const showSelection = scene === "selected";
  const dim = scene === "favorites";

  return (
    <div
      className={`plugin-ui relative overflow-hidden rounded-[22px] border border-white/70 bg-[#ececee] shadow-[0_16px_40px_rgba(26,26,13,0.08)] md:h-full md:min-h-[460px] ${
        dim ? "opacity-80" : ""
      }`}
    >
      <div className="grid grid-cols-1 gap-2 rounded-2xl bg-[#f4f4f5] p-2 md:absolute md:inset-3 md:grid-cols-[168px_minmax(0,1fr)_150px]">
        <aside className="hidden flex-col rounded-xl bg-white p-2.5 text-[10px] text-[#1a1a1a] md:flex">
          <div className="flex items-center gap-1.5">
            <Image src="/brand/logo.webp" alt="" width={16} height={16} className="size-4 rounded" />
            <div>
              <p className="font-medium leading-none">Insta2Figma demo</p>
              <p className="text-[9px] text-[#8a8a8a]">Drafts</p>
            </div>
          </div>
          <div className="mt-3 flex gap-3 text-[10px]">
            <span className="border-b border-[#1a1a1a] pb-0.5">File</span>
            <span className="text-[#8a8a8a]">Assets</span>
          </div>
          <p className="mt-3 text-[9px] tracking-wide text-[#8a8a8a]">PAGES</p>
          <p className="mt-1">Page 1</p>
          <p className="mt-3 text-[9px] tracking-wide text-[#8a8a8a]">LAYERS</p>
          <p className={`mt-1 rounded px-1 py-0.5 ${showCarousel ? "" : "bg-[#e8f3ff]"}`}>
            # @mainnet.design · Feed
          </p>
          {brandPosts.map((_, index) => (
            <p key={index} className="mt-0.5 px-1 text-[#3a3a3a]">
              ☐ Post {index + 1}
            </p>
          ))}
          {showCarousel ? (
            <div className="mt-1 rounded bg-[#e8f3ff] px-1 py-0.5">
              <p># Post 1 · Carousel</p>
              {["Slide 1", "Slide 2", "Slide 3", "Slide 4", "Slide 5"].map((slide) => (
                <p key={slide} className="pl-2 text-[#3a3a3a]">
                  {slide}
                </p>
              ))}
            </div>
          ) : null}
        </aside>

        <div className="relative flex min-w-0 flex-col rounded-xl bg-[#e7e7ea] px-2 pt-2 pb-3 md:h-full md:px-0 md:pb-0">
          <p className="px-1 pt-1 text-[10px] text-[#6b6b6b] md:px-3 md:pt-2">@mainnet.design · Feed</p>
          <div className="relative mx-auto mt-4 md:mt-8" style={{ width: gridW, height: gridH }}>
            {Array.from({ length: CELLS }, (_, index) => {
              const src = brandPosts[index];
              const rest = cellPosition(index);
              const from = src
                ? flightFrom(index)
                : { x: rest.x, y: rest.y, rotate: 0, scale: 1, opacity: 1 };
              const stagger = rest.row * 0.07 + rest.col * 0.035;
              return (
                <motion.div
                  key={src ?? `empty-${index}`}
                  className="absolute top-0 left-0 overflow-hidden rounded-[3px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.16)]"
                  style={{ width: TILE, height: TILE }}
                  initial={enterFlight ? from : false}
                  animate={{ x: rest.x, y: rest.y, rotate: 0, scale: 1, opacity: 1 }}
                  transition={
                    enterFlight
                      ? {
                          duration: 0.72,
                          delay: stagger,
                          ease: [0.16, 1, 0.3, 1],
                        }
                      : { duration: 0 }
                  }
                >
                  {src ? (
                    <Image src={src} alt="" fill sizes="64px" className="object-cover" />
                  ) : null}
                </motion.div>
              );
            })}
            {showSelection ? (
              <motion.div
                className="pointer-events-none absolute rounded-[5px] ring-2 ring-[#0d99ff] ring-offset-2"
                style={{ inset: -2 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reduced ? 0 : 0.35 }}
              />
            ) : null}
          </div>

          {showCarousel ? (
            <motion.div
              className="mx-auto mt-3 w-max"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex gap-1 rounded-[3px] ring-2 ring-[#0d99ff] ring-offset-2">
                {slides.map((src) => (
                  <div key={src} className="relative h-14 w-[52px] overflow-hidden bg-white">
                    <Image src={src} alt="" fill sizes="52px" className="object-cover" />
                  </div>
                ))}
              </div>
              <p className="mx-auto mt-1 w-max rounded bg-[#0d99ff] px-1.5 py-0.5 text-[9px] text-white">
                336 × 80
              </p>
            </motion.div>
          ) : null}

          {scene === "selected" ? (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 px-2">
              <span className="rounded-full bg-[#ff4fa3] px-2 py-0.5 text-[10px] text-white">
                Bia wow, real images!
              </span>
              <span className="rounded-full bg-[#1f9d55] px-2 py-0.5 text-[10px] text-white">
                Leo ship it!
              </span>
              <span className="rounded bg-[#0d99ff] px-1.5 py-0.5 text-[9px] text-white">308 × 308</span>
            </div>
          ) : null}
          {showCarousel ? (
            <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 px-2">
              <span className="rounded-full bg-[#1f9d55] px-2 py-0.5 text-[10px] text-white">
                Leo swipe-ready
              </span>
              <span className="rounded-full bg-[#ff4fa3] px-2 py-0.5 text-[10px] text-white">
                Bia carousels too!?
              </span>
            </div>
          ) : null}

          {scene === "selected" ? (
            <p className="mx-auto mt-2 flex w-max items-center gap-1.5 rounded-full bg-[#1c1c1c] px-3 py-1.5 text-[10px] text-white">
              <span className="size-1.5 rounded-full bg-[#3ddc84]" />8 posts imported from @mainnet.design
            </p>
          ) : null}
          {showCarousel ? (
            <p className="mx-auto mt-2 flex w-max items-center gap-1.5 rounded-full bg-[#1c1c1c] px-3 py-1.5 text-[10px] text-white">
              <span className="size-1.5 rounded-full bg-[#3ddc84]" />
              Carousel imported · 5 slides as frames
            </p>
          ) : null}

          <div className="mx-auto mt-3 flex w-max items-center gap-2 rounded-xl bg-white px-2 py-1.5 text-[10px] shadow-sm md:absolute md:bottom-2 md:left-1/2 md:mt-0 md:-translate-x-1/2">
            <span className="grid size-5 place-items-center rounded bg-[#0d99ff] text-white">↖</span>
            <span>#</span>
            <span>□</span>
            <span>T</span>
            <span>○</span>
            <span className="rounded-md border border-[#e5e5e5] px-1.5 py-0.5">Actions</span>
          </div>
        </div>

        <aside className="hidden rounded-xl bg-white p-2.5 text-[10px] text-[#1a1a1a] md:block">
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              {["#ff5a8a", "#3ddc84", "#7aa2ff"].map((color) => (
                <span key={color} className="size-3.5 rounded-full" style={{ background: color }} />
              ))}
            </div>
            <span className="rounded-md bg-[#0d99ff] px-2 py-1 text-white">Share</span>
          </div>
          <div className="mt-3 flex gap-3">
            <span className="border-b border-[#1a1a1a] pb-0.5">Design</span>
            <span className="text-[#8a8a8a]">Prototype</span>
          </div>
          <p className="mt-3 text-[9px] text-[#8a8a8a]">Frame</p>
          <div className="mt-1 grid grid-cols-2 gap-1">
            <span className="rounded bg-[#f3f3f3] px-1.5 py-1">W {showCarousel ? 336 : 308}</span>
            <span className="rounded bg-[#f3f3f3] px-1.5 py-1">H {showCarousel ? 80 : 308}</span>
          </div>
          <p className="mt-2 text-[9px] text-[#8a8a8a]">Auto layout</p>
          <div className="mt-1 grid grid-cols-2 gap-1">
            <span className="rounded bg-[#f3f3f3] px-1.5 py-1">Gap 4</span>
            <span className="rounded bg-[#f3f3f3] px-1.5 py-1">{showCarousel ? "Row" : "Wrap"}</span>
          </div>
          <p className="mt-2 text-[9px] text-[#8a8a8a]">Fill</p>
          <p className="mt-1 rounded bg-[#f3f3f3] px-1.5 py-1">FFFFFF 100%</p>
          <p className="mt-2 text-[9px] text-[#8a8a8a]">Export +</p>
        </aside>
      </div>

    </div>
  );
}

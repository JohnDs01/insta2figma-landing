"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { brandPosts } from "@/data/site";
import type { DemoScene } from "@/data/demo";

const confetti = [
  { x: "12%", y: "28%", c: "#3b82f6", r: 18 },
  { x: "78%", y: "22%", c: "#ef4428", r: -12 },
  { x: "84%", y: "46%", c: "#22c55e", r: 24 },
  { x: "18%", y: "62%", c: "#f472b6", r: -20 },
  { x: "70%", y: "70%", c: "#fbbf24", r: 16 },
  { x: "46%", y: "18%", c: "#a855f7", r: -8 },
  { x: "30%", y: "74%", c: "#ef4428", r: 30 },
  { x: "88%", y: "64%", c: "#3b82f6", r: -16 },
];

function cellOffset(index: number) {
  const col = index % 3;
  const row = Math.floor(index / 3);
  return { x: (col - 1) * 74, y: (row - 1) * 74 - 10 };
}

export function FigmaStage({ scene }: { scene: DemoScene }) {
  const showCarousel = scene === "carousel";
  const showSelection = scene === "selected" || scene === "carousel";
  const showConfetti = scene === "landed";
  const dim = scene === "favorites";

  return (
    <div
      className={`plugin-ui relative h-full min-h-[460px] overflow-hidden rounded-[22px] border border-white/70 bg-[#ececee] shadow-[0_16px_40px_rgba(26,26,13,0.08)] ${
        dim ? "opacity-80" : ""
      }`}
    >
      <div className="absolute inset-3 grid grid-cols-[148px_minmax(0,1fr)_132px] gap-2 rounded-2xl bg-[#f4f4f5] p-2 sm:grid-cols-[168px_minmax(0,1fr)_150px]">
        <aside className="flex flex-col rounded-xl bg-white p-2.5 text-[10px] text-[#1a1a1a]">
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

        <div className="relative min-w-0 rounded-xl bg-[#e7e7ea]">
          <p className="px-3 pt-2 text-[10px] text-[#6b6b6b]">@mainnet.design · Feed</p>
          <div className="relative mx-auto mt-3 h-[250px] w-[230px]">
            {scene === "fly"
              ? brandPosts.map((src, index) => {
                  const target = cellOffset(index);
                  return (
                    <motion.div
                      key={src}
                      className="absolute top-1/2 left-1/2 size-[68px] overflow-hidden rounded-lg shadow-lg"
                      initial={{ x: target.x * 1.8, y: target.y * 1.6, rotate: index % 2 ? 28 : -24, scale: 0.7 }}
                      animate={{ x: target.x, y: target.y, rotate: index % 2 ? 8 : -6, scale: 1 }}
                      transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
                    >
                      <Image src={src} alt="" fill sizes="68px" className="object-cover" />
                    </motion.div>
                  );
                })
              : null}

            {scene !== "fly" ? (
              <div
                className={`absolute top-2 left-1/2 grid -translate-x-1/2 grid-cols-3 gap-1 ${
                  showCarousel ? "w-[150px]" : "w-[220px]"
                } ${showSelection && !showCarousel ? "ring-2 ring-[#0d99ff] ring-offset-2" : ""}`}
              >
                {Array.from({ length: 9 }, (_, index) => {
                  const src = brandPosts[index];
                  return src ? (
                    <div key={src} className="relative aspect-square overflow-hidden rounded-[3px]">
                      <Image src={src} alt="" fill sizes="72px" className="object-cover" />
                    </div>
                  ) : (
                    <div key={index} className="aspect-square rounded-[3px] bg-[#f4f4f5]" />
                  );
                })}
              </div>
            ) : null}

            {showCarousel ? (
              <div className="absolute right-0 bottom-2 left-0">
                <div className="mx-auto flex w-max gap-1 ring-2 ring-[#0d99ff] ring-offset-2">
                  {[0, 18, 36, 54, 72].map((position) => (
                    <div key={position} className="relative h-14 w-[52px] overflow-hidden bg-white">
                      <Image
                        src={brandPosts[0]}
                        alt=""
                        fill
                        sizes="52px"
                        className="object-cover"
                        style={{ objectPosition: `${position}% center` }}
                      />
                    </div>
                  ))}
                </div>
                <p className="mx-auto mt-1 w-max rounded bg-[#0d99ff] px-1.5 py-0.5 text-[9px] text-white">
                  336 × 80
                </p>
              </div>
            ) : null}
          </div>

          {scene === "selected" ? (
            <>
              <span className="absolute top-[46%] left-[58%] rounded-full bg-[#ff4fa3] px-2 py-0.5 text-[10px] text-white">
                Bia wow, real images!
              </span>
              <span className="absolute top-[62%] left-[34%] rounded-full bg-[#1f9d55] px-2 py-0.5 text-[10px] text-white">
                Leo ship it!
              </span>
              <span className="absolute top-[70%] left-[46%] rounded bg-[#0d99ff] px-1.5 py-0.5 text-[9px] text-white">
                308 × 308
              </span>
            </>
          ) : null}
          {showCarousel ? (
            <>
              <span className="absolute top-[58%] left-[28%] rounded-full bg-[#1f9d55] px-2 py-0.5 text-[10px] text-white">
                Leo swipe-ready
              </span>
              <span className="absolute right-2 bottom-16 rounded-full bg-[#ff4fa3] px-2 py-0.5 text-[10px] text-white">
                Bia carousels too!?
              </span>
            </>
          ) : null}
          {scene === "landed" || scene === "selected" ? (
            <span className="pointer-events-none absolute top-[18%] left-[8%] text-[11px] text-[#ff4fa3]">
              Bia
            </span>
          ) : null}
          {scene === "landed" || scene === "selected" || showCarousel ? (
            <span className="pointer-events-none absolute bottom-16 left-[22%] text-[11px] text-[#1f9d55]">
              Leo
            </span>
          ) : null}

          {scene === "selected" ? (
            <p className="absolute bottom-12 left-1/2 flex w-max -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#1c1c1c] px-3 py-1.5 text-[10px] text-white">
              <span className="size-1.5 rounded-full bg-[#3ddc84]" />8 posts imported from @mainnet.design
            </p>
          ) : null}
          {showCarousel ? (
            <p className="absolute bottom-3 left-1/2 flex w-max -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#1c1c1c] px-3 py-1.5 text-[10px] text-white">
              <span className="size-1.5 rounded-full bg-[#3ddc84]" />
              Carousel imported · 5 slides as frames
            </p>
          ) : null}

          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-white px-2 py-1.5 text-[10px] shadow-sm">
            <span className="grid size-5 place-items-center rounded bg-[#0d99ff] text-white">↖</span>
            <span>#</span>
            <span>□</span>
            <span>T</span>
            <span>○</span>
            <span className="rounded-md border border-[#e5e5e5] px-1.5 py-0.5">Actions</span>
          </div>
        </div>

        <aside className="rounded-xl bg-white p-2.5 text-[10px] text-[#1a1a1a]">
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

      {showConfetti
        ? confetti.map((piece) => (
            <motion.span
              key={`${piece.x}${piece.y}`}
              className="absolute size-2 rounded-[2px]"
              style={{ left: piece.x, top: piece.y, background: piece.c }}
              initial={{ opacity: 0, y: -12, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: piece.r }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          ))
        : null}
    </div>
  );
}

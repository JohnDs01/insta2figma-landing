"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import type { StepId } from "@/data/demo";

export type DemoPhase = {
  id: number;
  step: StepId;
  ms: number;
  label: string;
  view: "plugin" | "canvas" | "favorites";
  chars: number;
  found: boolean;
  count: number;
  posts: number;
  carousel: boolean;
  starred: boolean;
  hot: string;
  click?: boolean;
};

const handle = "framer";
const shots = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/posts/framer/0${n}.webp`);
const STAGE_W = 880;
const STAGE_H = 640;

export const demoPhases: DemoPhase[] = [
  { id: 1, step: 1, ms: 520, label: "TYPE A PROFILE", view: "plugin", chars: 0, found: false, count: 1, posts: 0, carousel: false, starred: false, hot: "input" },
  { id: 2, step: 1, ms: 220, label: "TYPE A PROFILE", view: "plugin", chars: 1, found: false, count: 1, posts: 0, carousel: false, starred: false, hot: "input" },
  { id: 3, step: 1, ms: 180, label: "TYPE A PROFILE", view: "plugin", chars: 2, found: false, count: 1, posts: 0, carousel: false, starred: false, hot: "input" },
  { id: 4, step: 1, ms: 180, label: "TYPE A PROFILE", view: "plugin", chars: 3, found: false, count: 1, posts: 0, carousel: false, starred: false, hot: "input" },
  { id: 5, step: 1, ms: 180, label: "TYPE A PROFILE", view: "plugin", chars: 4, found: false, count: 1, posts: 0, carousel: false, starred: false, hot: "input" },
  { id: 6, step: 1, ms: 180, label: "TYPE A PROFILE", view: "plugin", chars: 5, found: false, count: 1, posts: 0, carousel: false, starred: false, hot: "input" },
  { id: 7, step: 1, ms: 420, label: "TYPE A PROFILE", view: "plugin", chars: 6, found: false, count: 1, posts: 0, carousel: false, starred: false, hot: "input" },
  { id: 8, step: 1, ms: 900, label: "SEARCH", view: "plugin", chars: 6, found: false, count: 1, posts: 0, carousel: false, starred: false, hot: "search", click: true },
  { id: 9, step: 1, ms: 1200, label: "@FRAMER", view: "plugin", chars: 6, found: true, count: 1, posts: 0, carousel: false, starred: false, hot: "header" },
  { id: 10, step: 2, ms: 420, label: "HOW MANY POSTS", view: "plugin", chars: 6, found: true, count: 1, posts: 0, carousel: false, starred: false, hot: "slider" },
  { id: 11, step: 2, ms: 280, label: "HOW MANY POSTS", view: "plugin", chars: 6, found: true, count: 2, posts: 0, carousel: false, starred: false, hot: "slider" },
  { id: 12, step: 2, ms: 260, label: "HOW MANY POSTS", view: "plugin", chars: 6, found: true, count: 3, posts: 0, carousel: false, starred: false, hot: "slider" },
  { id: 13, step: 2, ms: 260, label: "HOW MANY POSTS", view: "plugin", chars: 6, found: true, count: 4, posts: 0, carousel: false, starred: false, hot: "slider" },
  { id: 14, step: 2, ms: 260, label: "HOW MANY POSTS", view: "plugin", chars: 6, found: true, count: 5, posts: 0, carousel: false, starred: false, hot: "slider" },
  { id: 15, step: 2, ms: 700, label: "6 POSTS", view: "plugin", chars: 6, found: true, count: 6, posts: 6, carousel: false, starred: false, hot: "slider" },
  { id: 16, step: 2, ms: 700, label: "CAROUSELS", view: "plugin", chars: 6, found: true, count: 6, posts: 6, carousel: false, starred: false, hot: "carousel" },
  { id: 17, step: 2, ms: 900, label: "CAROUSELS ON", view: "plugin", chars: 6, found: true, count: 6, posts: 6, carousel: true, starred: false, hot: "carousel", click: true },
  { id: 18, step: 3, ms: 1100, label: "IMPORT 10 IMAGES", view: "plugin", chars: 6, found: true, count: 6, posts: 6, carousel: true, starred: false, hot: "import", click: true },
  { id: 19, step: 3, ms: 2200, label: "ON THE CANVAS", view: "canvas", chars: 6, found: true, count: 6, posts: 6, carousel: true, starred: false, hot: "canvas" },
  { id: 20, step: 4, ms: 900, label: "FAVORITES", view: "favorites", chars: 6, found: true, count: 6, posts: 6, carousel: true, starred: false, hot: "favorites" },
  { id: 21, step: 4, ms: 1600, label: "SAVED", view: "favorites", chars: 6, found: true, count: 6, posts: 6, carousel: true, starred: true, hot: "star", click: true },
];

export function PluginDemo({ phase, reduced }: { phase: DemoPhase; reduced: boolean }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [cursor, setCursor] = useState({ x: 280, y: 250 });

  useLayoutEffect(() => {
    const node = outerRef.current;
    if (!node) return;
    const measure = () => setScale(Math.min(1, node.clientWidth / STAGE_W));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const target = stage?.querySelector<HTMLElement>(`[data-hot="${phase.hot}"]`);
    if (!stage || !target) return;
    const stageBox = stage.getBoundingClientRect();
    const targetBox = target.getBoundingClientRect();
    const unit = stageBox.width / stage.offsetWidth || 1;
    setCursor({
      x: (targetBox.left - stageBox.left) / unit + Math.min(26, (targetBox.width / unit) * 0.42),
      y: (targetBox.top - stageBox.top) / unit + (targetBox.height / unit) * 0.55,
    });
  }, [phase.id, phase.hot, phase.view, phase.posts, phase.starred, scale]);

  const inFigma = phase.view === "canvas";

  return (
    <div ref={outerRef} className="relative w-full" style={{ height: STAGE_H * scale }}>
      <div
        ref={stageRef}
        className={`absolute top-0 left-0 origin-top-left overflow-hidden rounded-2xl shadow-[0_16px_40px_rgba(26,26,13,0.14)] ${
          inFigma ? "bg-[#f5f5f5]" : "bg-white"
        }`}
        style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
      >
        {phase.view === "canvas" ? (
          <>
            <FigmaChrome />
            <FigmaCanvas reduced={reduced} />
            <Toolbar />
          </>
        ) : (
          <PluginWindow phase={phase} reduced={reduced} />
        )}
        {reduced ? null : <Cursor x={cursor.x} y={cursor.y} click={phase.click} id={phase.id} />}
      </div>
    </div>
  );
}

function PluginWindow({ phase, reduced }: { phase: DemoPhase; reduced: boolean }) {
  const typed = handle.slice(0, phase.chars);
  const typing = phase.hot === "input";
  const favorites = phase.view === "favorites";
  const importCount = phase.carousel ? 10 : phase.posts;
  const ready = phase.posts > 0;

  return (
    <div className="absolute inset-0 overflow-hidden bg-white">
      <div className="flex h-9 items-center gap-2 border-b border-[#ececee] px-3.5">
        <Image src="/brand/logo.webp" alt="" width={16} height={16} className="size-4 rounded-[4px]" />
        <span className="text-[12px] text-[#1a1a1a]">Insta 2 Figma | Import Instagram Images</span>
        <span className="ml-auto text-[16px] leading-none text-[#71717a]">×</span>
      </div>

      <div className="grid h-[calc(100%-76px)] grid-cols-[372px_minmax(0,1fr)]">
        <div className="flex min-h-0 flex-col border-r border-[#ececee]">
          <div className="flex items-center gap-2 px-4 pt-3.5 pb-3">
            <Image src="/brand/logo.webp" alt="" width={28} height={28} className="size-7 rounded-md" />
            <span className="text-[18px] font-semibold tracking-[-0.04em]">Insta2Figma</span>
            <span className="rounded-md bg-[#e5f8ee] px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#178a45]">
              FREE
            </span>
            <MenuIcon />
          </div>

          <div className="flex gap-4 border-b border-[#f0f0f2] px-4 text-[13px]">
            <Tab active={!favorites}>New Import</Tab>
            <Tab>History</Tab>
            <Tab active={favorites} hot="favorites">
              Favorites
            </Tab>
          </div>

          {favorites ? (
            <div className="px-4 pt-3">
              <div className="flex h-9 items-center gap-2 text-[13px] text-[#8a8a8a]">
                <SearchIcon />
                Search
              </div>
              <ProfileRow handle="@framer" src="/posts/framer/avatar.webp" hot="star" filled />
              <ProfileRow handle="@figma" src="/posts/figma/avatar.webp" filled />
            </div>
          ) : (
            <div className="px-4 pt-3">
              <p className="text-[13px] text-[#1a1a1a]">Insert an Instagram username</p>
              <div
                data-hot="input"
                className="mt-1.5 flex h-10 items-center gap-2.5 rounded-[10px] border border-[#e4e4e7] px-3 text-[15px] text-[#1a1a1a]"
              >
                <IgMark className="size-[18px] shrink-0 text-[#1a1a1a]" />
                <span>
                  {typed}
                  {typing ? <span className="ml-px inline-block h-4 w-px translate-y-0.5 bg-[#1a1a1a]" /> : null}
                </span>
              </div>
              <div
                data-hot="search"
                className="mt-2 flex h-10 items-center justify-center gap-2 rounded-lg bg-[#1c1c1c] text-[13px] text-white"
              >
                <SearchIcon />
                Search
              </div>
              {phase.found ? (
                <motion.p
                  initial={reduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 flex items-center gap-1.5 text-[12px] text-[#1f9d55]"
                >
                  <CheckIcon /> Username found
                </motion.p>
              ) : (
                <p className="mt-2 flex items-center gap-1.5 text-[12px] text-[#a1a1aa]">
                  <InfoIcon /> Insert a profile, then click Search
                </p>
              )}

              {phase.found ? (
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[13px]">
                    <span>How many posts?</span>
                    <span className="flex items-center gap-2 text-[12px] text-[#8a8a8a]">
                      Range
                      <span className="relative h-4 w-7 rounded-full bg-[#e4e4e7]">
                        <span className="absolute top-0.5 left-0.5 size-3 rounded-full bg-white shadow" />
                      </span>
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <div data-hot="slider" className="relative h-5 flex-1">
                      <div className="absolute top-1/2 right-0 left-0 h-0.5 -translate-y-1/2 rounded-full bg-[#e4e4e7]" />
                      <motion.span
                        className="absolute top-1/2 grid size-[18px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.18)]"
                        animate={{ left: `${((phase.count - 1) / 5) * 22}%` }}
                        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 24 }}
                      >
                        <span className="size-2 rounded-full bg-[#3dcc6d]" />
                      </motion.span>
                    </div>
                    <span className="grid h-8 w-11 place-items-center rounded-lg border border-[#e4e4e7] text-[13px] tabular-nums text-[#1a1a1a]">
                      {phase.count}
                    </span>
                  </div>
                  <p className="mt-2 text-[12px] text-[#71717a]">This Instagram has 554 posts</p>
                  <div data-hot="carousel" className="mt-3">
                    <CheckRow on={phase.carousel} label="Import carousel images" />
                  </div>
                  <div className="mt-2">
                    <CheckRow on={false} label="Ignore Reels" />
                  </div>
                  <div
                    data-hot="import"
                    className={`mt-4 flex h-11 items-center justify-center gap-2 rounded-full text-[14px] font-medium ${
                      ready ? "bg-[#1c1c1c] text-white" : "bg-[#f4f4f5] text-[#c4c4c8]"
                    }`}
                  >
                    <IgMark className="size-4" />
                    {ready ? `Import ${importCount} images` : "Select images to import"}
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        <Preview phase={phase} reduced={reduced} favorites={favorites} />
      </div>

      <div className="flex h-10 items-center justify-center gap-2 border-t border-[#f0f0f2] text-[12px] text-[#3f3f46]">
        <QuotaRing />
        Resets in 29 days
        <BoltIcon />
        Upgrade
      </div>
    </div>
  );
}

function Preview({ phase, reduced, favorites }: { phase: DemoPhase; reduced: boolean; favorites: boolean }) {
  const count = favorites ? 9 : phase.posts >= 6 ? 9 : phase.posts;
  const label = favorites ? "10 posts" : phase.posts > 0 ? `${phase.posts} posts` : "";

  return (
    <div className="relative min-w-0 px-4 pt-3.5">
      <div data-hot="header" className="flex items-center gap-2.5">
        {phase.found ? (
          <Image src="/posts/framer/avatar.webp" alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
        ) : (
          <span className="size-9 rounded-full bg-[#e4e4e7]" />
        )}
        <p className={`min-w-0 flex-1 truncate text-[15px] ${phase.found ? "font-medium" : "text-[#1a1a1a]"}`}>
          {phase.found ? "@framer" : "Enter an Instagram to appear here"}
        </p>
        <span className="flex items-center gap-1 text-[13px] text-[#6b6b6b]">
          <GridIcon /> {phase.found ? "554" : "0"}
        </span>
        <span className="flex items-center gap-1 text-[13px] text-[#6b6b6b]">
          <PhotoIcon /> {phase.found ? "1,362" : "0"}
        </span>
      </div>

      {phase.found ? (
        <div className="mt-3">
          <div className="relative w-[332px] pb-6">
            {count > 0 ? <Selection label={label} /> : null}
            <div data-hot="grid" className="grid grid-cols-3 gap-1">
              {shots.map((src, index) => {
                const on = index < count;
                const badge = index === 1 ? "1/12" : index === 5 || index === 8 ? "1/5" : null;
                return (
                  <motion.div
                    key={src}
                    className="relative aspect-square overflow-hidden bg-[#ececee]"
                    initial={false}
                    animate={{ opacity: 1 }}
                    transition={reduced ? { duration: 0 } : { duration: 0.35, delay: on ? index * 0.03 : 0 }}
                  >
                    {on ? (
                      <motion.div className="absolute inset-0" initial={reduced ? false : { opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}>
                        <Image src={src} alt="" fill sizes="110px" className="object-cover" />
                      </motion.div>
                    ) : null}
                    {badge ? (
                      <span className={`absolute top-1 right-1 rounded-full px-1 py-px text-[8px] ${on ? "bg-black/55 text-white" : "bg-[#d4d4d8] text-[#71717a]"}`}>
                        {badge}
                      </span>
                    ) : null}
                  </motion.div>
                );
              })}
            </div>
          </div>
          <div className="mt-3 flex justify-center">
            <span className="flex h-8 items-center gap-1.5 rounded-lg bg-[#1c1c1c] px-3 text-[12px] text-white">
              <span className="text-[10px]">↓</span> Load more
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FigmaChrome() {
  return (
    <>
      <div className="absolute inset-y-0 left-0 z-10 w-[168px] border-r border-[#e6e6e6] bg-white">
        <div className="flex items-center gap-2 border-b border-[#ececee] px-3 py-2.5">
          <Image src="/brand/logo.webp" alt="" width={16} height={16} className="size-4 rounded" />
          <div>
            <p className="text-[11px] font-medium leading-none text-[#1a1a1a]">Insta2Figma demo</p>
            <p className="mt-0.5 text-[9px] text-[#8a8a8a]">Drafts</p>
          </div>
        </div>
        <div className="flex gap-3 px-3 pt-2 text-[11px]">
          <span className="border-b border-[#1a1a1a] pb-0.5 font-medium">File</span>
          <span className="text-[#8a8a8a]">Assets</span>
        </div>
        <p className="mt-3 px-3 text-[9px] tracking-wide text-[#8a8a8a]">PAGES</p>
        <p className="mt-1 px-3 text-[11px]">Page 1</p>
        <p className="mt-3 px-3 text-[9px] tracking-wide text-[#8a8a8a]">LAYERS</p>
        <p className="mx-2 mt-1 rounded bg-[#e8f3ff] px-1.5 py-0.5 text-[11px]"># @framer · Feed</p>
        {Array.from({ length: 6 }, (_, index) => (
          <p key={index} className="mt-0.5 px-4 text-[11px] text-[#3a3a3a]">
            ☐ Post {index + 1}
          </p>
        ))}
      </div>
      <div className="absolute inset-y-0 right-0 z-10 w-[150px] border-l border-[#e6e6e6] bg-white">
        <div className="flex items-center justify-between px-2.5 pt-2.5">
          <div className="flex gap-1">
            {["#ff5a8a", "#3ddc84", "#7aa2ff"].map((color) => (
              <span key={color} className="size-3.5 rounded-full" style={{ background: color }} />
            ))}
          </div>
          <span className="rounded-md bg-[#0d99ff] px-2 py-1 text-[10px] text-white">Share</span>
        </div>
        <div className="mt-3 flex gap-3 px-2.5 text-[11px]">
          <span className="border-b border-[#1a1a1a] pb-0.5 font-medium">Design</span>
          <span className="text-[#8a8a8a]">Prototype</span>
        </div>
        <p className="mt-3 px-2.5 text-[9px] text-[#8a8a8a]">Frame</p>
        <div className="mt-1 grid grid-cols-2 gap-1 px-2.5">
          <span className="rounded bg-[#f3f3f3] px-1.5 py-1 text-[10px]">W 508</span>
          <span className="rounded bg-[#f3f3f3] px-1.5 py-1 text-[10px]">H 336</span>
        </div>
        <p className="mt-2 px-2.5 text-[9px] text-[#8a8a8a]">Auto layout</p>
        <div className="mt-1 grid grid-cols-2 gap-1 px-2.5">
          <span className="rounded bg-[#f3f3f3] px-1.5 py-1 text-[10px]">Gap 10</span>
          <span className="rounded bg-[#f3f3f3] px-1.5 py-1 text-[10px]">Wrap</span>
        </div>
        <p className="mt-2 px-2.5 text-[9px] text-[#8a8a8a]">Selection</p>
        <p className="mx-2.5 mt-1 rounded bg-[#e8f3ff] px-1.5 py-1 text-[10px]">6 posts</p>
      </div>
      <div className="absolute top-0 right-[150px] left-[168px] z-10 flex h-9 items-center gap-3 border-b border-[#e6e6e6] bg-white px-3 text-[11px] text-[#6b6b6b]">
        <span className="font-medium text-[#1a1a1a]">Untitled</span>
        <span>·</span>
        <span>18%</span>
        <span className="ml-auto rounded-md bg-[#0d99ff] px-2.5 py-1 text-white">Share</span>
      </div>
    </>
  );
}

function FigmaCanvas({ reduced }: { reduced: boolean }) {
  const frames = shots.slice(0, 6);
  return (
    <div data-hot="canvas" className="absolute inset-0 bg-[#e7e7ea]">
      <div className="absolute top-9 right-[150px] bottom-16 left-[168px] flex items-center justify-center">
        <div className="relative">
          <Selection label="6 posts" />
          <div className="grid grid-cols-3 gap-2.5">
            {frames.map((src, index) => (
              <motion.div
                key={src}
                className="relative size-[148px] overflow-hidden bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
                initial={reduced ? false : { opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 24, delay: 0.08 + index * 0.05 }}
              >
                <Image src={src} alt="" fill sizes="148px" className="object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Selection({ label }: { label: string }) {
  const handles = ["-top-[3px] -left-[3px]", "-top-[3px] -right-[3px]", "-bottom-[3px] -left-[3px]", "-bottom-[3px] -right-[3px]"];
  return (
    <>
      <span className="pointer-events-none absolute inset-0 z-10 border-2 border-[#0d99ff]" />
      {handles.map((place) => (
        <span key={place} className={`pointer-events-none absolute z-10 size-1.5 border border-[#0d99ff] bg-white ${place}`} />
      ))}
      <span className="pointer-events-none absolute top-full left-1/2 z-10 mt-1.5 -translate-x-1/2 rounded-[3px] bg-[#0d99ff] px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap text-white">
        {label}
      </span>
    </>
  );
}

function Tab({ active, children, hot }: { active?: boolean; children: ReactNode; hot?: string }) {
  return (
    <span
      data-hot={hot}
      className={`py-2 ${active ? "border-b-2 border-[#1a1a1a] font-semibold text-[#1a1a1a]" : "text-[#8a8a8a]"}`}
    >
      {children}
    </span>
  );
}

function ProfileRow({ handle: name, src, hot, filled }: { handle: string; src: string; hot?: string; filled: boolean }) {
  return (
    <div className="flex items-center gap-2.5 border-t border-[#f0f0f2] py-2.5">
      <Image src={src} alt="" width={28} height={28} className="size-7 rounded-full object-cover" />
      <span className="text-[13px]">{name}</span>
      <motion.span
        data-hot={hot}
        className="ml-auto"
        animate={{ scale: filled ? [1, 1.25, 1] : 1 }}
        transition={{ duration: 0.3 }}
      >
        <Star filled={filled} />
      </motion.span>
      <span className="text-[14px] text-[#8a8a8a]">×</span>
    </div>
  );
}

function CheckRow({ on, label }: { on: boolean; label: string }) {
  return (
    <div className="flex items-center gap-2 text-[13px]">
      <span className={`grid size-3.5 place-items-center rounded-[3px] border ${on ? "border-[#1a1a1a] bg-[#1a1a1a] text-white" : "border-[#d4d4d8]"}`}>
        {on ? <CheckIcon /> : null}
      </span>
      {label}
    </div>
  );
}

function Toolbar() {
  return (
    <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-0.5 rounded-xl bg-white px-1 py-1 shadow-[0_8px_24px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.05)]">
      <ToolButton active>
        <MoveIcon />
      </ToolButton>
      <ToolButton>
        <FrameIcon />
      </ToolButton>
      <ToolButton>
        <RectIcon />
      </ToolButton>
      <ToolButton>
        <PenIcon />
      </ToolButton>
      <ToolButton>
        <TypeIcon />
      </ToolButton>
      <ToolButton>
        <BraceIcon />
      </ToolButton>
      <ToolButton>
        <EllipseIcon />
      </ToolButton>
      <ToolButton>
        <PhotoIcon />
      </ToolButton>
      <span className="mx-1 h-5 w-px bg-[#ececee]" />
      <ToolButton>
        <DrawIcon />
      </ToolButton>
      <ToolButton>
        <DiamondIcon />
      </ToolButton>
      <ToolButton>
        <CodeIcon />
      </ToolButton>
    </div>
  );
}

function ToolButton({ active, children }: { active?: boolean; children: ReactNode }) {
  return (
    <span className={`grid size-7 place-items-center rounded-md ${active ? "bg-[#0d99ff] text-white" : "text-[#1a1a1a]"}`}>
      {children}
    </span>
  );
}

function Cursor({ x, y, click, id }: { x: number; y: number; click?: boolean; id: number }) {
  return (
    <motion.div
      className="pointer-events-none absolute top-0 left-0 z-30"
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 280, damping: 30 }}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="drop-shadow">
        <path d="M2 1.2 15.2 8.1 8.6 9.5 6.6 16.2Z" fill="#111" stroke="#fff" strokeWidth="1.2" />
      </svg>
      {click ? (
        <motion.span
          key={id}
          className="absolute top-1 left-1 size-3.5 rounded-full border-2 border-[#0d99ff]"
          initial={{ opacity: 0.9, scale: 0.3 }}
          animate={{ opacity: 0, scale: 1.8 }}
          transition={{ duration: 0.45 }}
        />
      ) : null}
    </motion.div>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 16 16" className="ml-auto size-4 text-[#3f3f46]" aria-hidden="true">
      <path d="M2 4.5h12M2 8h12M2 11.5h12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.2 10.2 13.5 13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function IgMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
      <path d="M2 6.2 4.6 8.8 10 3.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
      <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 5.4V8.6M6 3.6v.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <rect x="1.2" y="1.2" width="5.6" height="5.6" rx="0.8" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <rect x="9.2" y="1.2" width="5.6" height="5.6" rx="0.8" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <rect x="1.2" y="9.2" width="5.6" height="5.6" rx="0.8" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <rect x="9.2" y="9.2" width="5.6" height="5.6" rx="0.8" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function PhotoIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <rect x="1.4" y="2.4" width="13.2" height="11.2" rx="1.4" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="5.2" cy="6" r="1.1" fill="currentColor" />
      <path d="M2.2 12.4 6 8.4l2.2 2 2.1-2.2 3.5 4.2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
      <path d="M6.8 1 3 6.6h2.6L5 11l4.2-6H6.6L6.8 1Z" fill="currentColor" />
    </svg>
  );
}

function QuotaRing() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
      <circle cx="8" cy="8" r="5.5" fill="none" stroke="#e4e4e7" strokeWidth="2" />
      <path d="M8 2.5a5.5 5.5 0 0 1 4.8 2.8" fill="none" stroke="#f5b942" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-3.5 ${filled ? "text-[#1a1a1a]" : "text-[#c4c4c8]"}`} aria-hidden="true">
      <path
        d="M8 1.8 9.7 5.6l4.1.4-3.1 2.8.9 4L8 10.7 4.4 12.8l.9-4L2.2 6l4.1-.4L8 1.8Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MoveIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path d="M3 2.2 12.4 7.6 7.4 8.6 6.2 13.4Z" fill="currentColor" />
    </svg>
  );
}

function FrameIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path d="M2 5V2h3M11 2h3v3M14 11v3h-3M5 14H2v-3" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function RectIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <rect x="2.5" y="3.5" width="11" height="9" rx="0.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function PenIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path d="M3 11.5C5 8 7.5 6 13 3.2c.4 2.2-1 5-4.2 7.2L6 12.2 3 13.2Z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function TypeIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path d="M3 3.5h10M8 3.5V13M5.5 13h5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function BraceIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path d="M6 2.5H4.5C3.7 2.5 3 3.2 3 4v2.2c0 .5-.3.8-.8.8H2M6 13.5H4.5C3.7 13.5 3 12.8 3 12V9.8c0-.5-.3-.8-.8-.8H2M10 2.5h1.5c.8 0 1.5.7 1.5 1.5v2.2c0 .5.3.8.8.8H14M10 13.5h1.5c.8 0 1.5-.7 1.5-1.5V9.8c0-.5.3-.8.8-.8H14" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function EllipseIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function DrawIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path d="M3 12.5c2-4 3.2-6.2 4.2-6.2 1.2 0 .6 3.2 2 3.2 1.6 0 2.2-5 3.8-5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function DiamondIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path d="M8 2.2 13.2 8 8 13.8 2.8 8Z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path d="M6 4.5 3 8l3 3.5M10 4.5 13 8l-3 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

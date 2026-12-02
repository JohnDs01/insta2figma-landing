"use client";

import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { figmaPosts, framerPosts } from "@/data/site";

type PluginTab = "new" | "history" | "favorites";
type PluginPlan = "FREE" | "MAX";

type PluginWindowProps = {
  tab?: PluginTab;
  plan?: PluginPlan;
  typed?: string;
  inputFocused?: boolean;
  showAvatar?: boolean;
  handle?: string;
  avatar?: string;
  counter?: number;
  filled?: number;
  images?: readonly string[];
  ignoreReels?: boolean;
  carousels?: boolean;
  importLabel?: string;
  rowHot?: boolean;
  profilePosts?: number;
};

const rulerMarks = [0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500];

function InstagramMark({ size = 14 }: { size?: number }) {
  const gradientId = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="14" x2="14" y2="0">
          <stop stopColor="#f9ce34" />
          <stop offset="0.5" stopColor="#ee2a7b" />
          <stop offset="1" stopColor="#6228d7" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="12" height="12" rx="3.5" fill={`url(#${gradientId})`} />
      <circle cx="7" cy="7" r="2.6" fill="none" stroke="#fff" strokeWidth="1.1" />
      <circle cx="10.1" cy="3.9" r="0.7" fill="#fff" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="text-[#6b6b6b]">
      <path d="M3 4.5h10M3 8h10M3 11.5h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <circle cx="6" cy="6" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M8.6 8.6 12 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M6 5.2V8.4M6 3.6h.01" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function Ruler() {
  return (
    <div
      className="relative w-7 shrink-0 border-r border-[#e4e4e4] text-[8px] text-[#9a9a9a]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(-45deg,#f7f8fa,#f7f8fa 3px,#e7e9ee 3px,#e7e9ee 4px)",
      }}
    >
      <div className="absolute inset-y-2 right-0 flex flex-col justify-between">
        {rulerMarks.map((mark) => (
          <span key={mark} className="flex items-center justify-end gap-0.5 pr-0.5 leading-none">
            <span>{mark}</span>
            <span className="block h-px w-1.5 bg-[#b7b7b7]" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Check({ checked }: { checked: boolean }) {
  return (
    <span
      className={`grid size-3.5 place-items-center rounded-[3px] border text-[9px] leading-none text-white ${
        checked ? "border-[#1c1c1c] bg-[#1c1c1c]" : "border-[#d5d5d5] bg-white"
      }`}
    >
      {checked ? "✓" : null}
    </span>
  );
}

function GridStat() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M1.5 1.5h3.5v3.5H1.5zM7 1.5h3.5v3.5H7zM1.5 7h3.5v3.5H1.5zM7 7h3.5v3.5H7z" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function PluginWindow({
  tab = "new",
  plan = "FREE",
  typed = "",
  inputFocused = false,
  showAvatar = false,
  handle = "figma",
  avatar = "/posts/figma/avatar.webp",
  counter = 9,
  filled = 0,
  images = figmaPosts,
  ignoreReels = false,
  carousels = false,
  importLabel = "Import Feed",
  rowHot = false,
  profilePosts,
}: PluginWindowProps) {
  const ready = typed.trim().length > 0;
  const importing = importLabel.toLowerCase().includes("importing");
  const showGrid = showAvatar && filled > 0;
  const saved = [
    { handle: "figma", avatar: "/posts/figma/avatar.webp", images: figmaPosts, hot: rowHot },
    { handle: "framer", avatar: "/posts/framer/avatar.webp", images: framerPosts, hot: false },
  ];
  const activeSaved = saved.find((item) => item.hot) ?? saved[0];
  const gridImages = tab === "new" ? images : activeSaved.images;

  return (
    <div className="plugin-ui overflow-hidden rounded-[10px] border border-[#e3e3e3] bg-white text-[#1c1c1c] shadow-[0_18px_40px_rgba(26,26,13,0.12)]">
      <div className="flex h-8 items-center gap-2 border-b border-[#ececec] px-3 text-[11px]">
        <InstagramMark size={13} />
        <span className="truncate font-medium">Insta 2 Figma | Import Instagram Images</span>
        <span className="ml-auto grid size-4 place-items-center text-[#8a8a8a]">×</span>
      </div>
      <div className="flex min-h-[430px]">
        <Ruler />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-3 border-b border-[#efefef] px-3 py-2.5">
            <InstagramMark size={22} />
            <span className="text-[16px] font-semibold tracking-[-0.03em]">Insta2Figma</span>
            <span
              className={`rounded-md px-1.5 py-0.5 text-[9px] font-semibold tracking-wide ${
                plan === "MAX" ? "bg-[#f6e7d4] text-[#b26a2a]" : "bg-[#e7f6ee] text-[#1f8a4c]"
              }`}
            >
              {plan}
            </span>
            <MenuIcon />
            <div className="ml-auto flex min-w-0 items-center gap-2">
              {showAvatar ? (
                <Image src={avatar} alt="" width={32} height={32} className="size-8 rounded-full object-cover" />
              ) : (
                <span className="grid size-8 place-items-center rounded-full bg-[#ececec] text-[11px] text-[#9a9a9a]">○</span>
              )}
              <span className={`truncate text-[13px] ${showAvatar ? "font-medium text-[#1c1c1c]" : "text-[#9a9a9a]"}`}>
                {showAvatar ? `@${handle}` : "Enter an Instagram to appear here"}
              </span>
              {showAvatar && profilePosts ? (
                <span className="hidden items-center gap-2 text-[11px] text-[#8a8a8a] sm:flex">
                  <GridStat />
                  {profilePosts.toLocaleString("en-US")}
                </span>
              ) : null}
            </div>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <div className="border-r border-[#efefef] px-3 py-3">
              <div className="flex gap-3 text-[12px]">
                {(
                  [
                    ["new", "New Import"],
                    ["history", "History"],
                    ["favorites", "Favorites"],
                  ] as const
                ).map(([id, label]) => (
                  <span key={id} className={tab === id ? "font-semibold" : "text-[#8d8d8d]"}>
                    {label}
                  </span>
                ))}
              </div>

              {tab === "new" ? (
                <div className="mt-3">
                  <p className="text-[12px] font-medium">Insert an Instagram username</p>
                  <div
                    className={`mt-2 flex items-center gap-2 rounded-xl border px-3 py-2.5 ${
                      inputFocused ? "border-[#bdbdbd]" : "border-[#e4e4e4]"
                    }`}
                  >
                    <InstagramMark />
                    <span className={`truncate text-[12px] ${typed ? "text-[#1c1c1c]" : "text-[#b0b0b0]"}`}>
                      {typed || "@profile or instagram.com/..."}
                    </span>
                  </div>
                  <div
                    className={`mt-2 flex items-center justify-center gap-2 rounded-xl py-2.5 text-[13px] font-medium text-white ${
                      ready ? "bg-[#1c1c1c]" : "bg-[#d7d7d7]"
                    }`}
                  >
                    <SearchIcon />
                    Search
                  </div>
                  {showAvatar ? (
                    <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#1f8a4c]">
                      <span>✓</span> Username found
                    </p>
                  ) : (
                    <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#8a8a8a]">
                      <InfoIcon /> Insert a profile, then click Search
                    </p>
                  )}
                  {showAvatar ? (
                    <>
                      <div className="mt-3 flex items-center justify-between text-[12px]">
                        <span className="font-medium">How many posts?</span>
                        <span className="flex items-center gap-1.5 text-[11px] text-[#9a9a9a]">
                          Range
                          <span className="relative h-4 w-7 rounded-full bg-[#e4e4e4]">
                            <span className="absolute top-0.5 left-0.5 size-3 rounded-full bg-white shadow-sm" />
                          </span>
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="relative h-1 flex-1 rounded-full bg-[#ececec]">
                          <span
                            className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-[#3ddc84]"
                            style={{ left: `${Math.min(96, Math.max(0, ((counter / (profilePosts || 12)) * 100)))}%` }}
                          />
                        </span>
                        <span className="grid h-7 min-w-8 place-items-center rounded-md border border-[#e4e4e4] text-[12px]">
                          {counter}
                        </span>
                      </div>
                      <p className="mt-2 text-[11px] text-[#8a8a8a]">
                        {profilePosts
                          ? `This Instagram has ${profilePosts.toLocaleString("en-US")} posts`
                          : "This Instagram has posts ready to import"}
                      </p>
                      <label className="mt-2 flex items-center gap-2 text-[12px]">
                        <Check checked={carousels} /> Import carousel images
                      </label>
                      <label className="mt-1.5 flex items-center gap-2 text-[12px]">
                        <Check checked={ignoreReels} /> Ignore Reels
                      </label>
                      <div className="mt-3">
                        {importing ? (
                          <div>
                            <div className="h-8 overflow-hidden rounded-lg bg-[#ececec]">
                              <div className="h-full w-1/3 bg-[#1c1c1c]" />
                            </div>
                            <p className="mt-1 text-center text-[11px] text-[#8a8a8a]">Importing...</p>
                            <p className="text-center text-[10px] text-[#b0b0b0]">Still working — good things take time...</p>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-2 rounded-xl bg-[#1c1c1c] py-2.5 text-[13px] font-medium text-white">
                            <InstagramMark /> Import {counter} images
                          </div>
                        )}
                      </div>
                    </>
                  ) : null}
                </div>
              ) : (
                <div className="mt-3">
                  <div className="flex items-center gap-2 rounded-lg border border-[#e4e4e4] px-2.5 py-2 text-[12px] text-[#b0b0b0]">
                    <SearchIcon /> Search
                  </div>
                  <ul className="mt-2">
                    {saved.map((item) => (
                      <li
                        key={item.handle}
                        className={`flex items-center gap-2 border-b border-[#f2f2f2] px-1 py-2 text-[12px] ${
                          item.hot ? "bg-[#f7f7f7]" : ""
                        }`}
                      >
                        <Image src={item.avatar} alt="" width={22} height={22} className="size-5 rounded-full object-cover" />
                        <span className="font-medium">@{item.handle}</span>
                        <span className="ml-auto text-[13px]">{item.hot ? "★" : "☆"}</span>
                        <span className="text-[#b0b0b0]">×</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="relative flex flex-col bg-[#f6f6f6] p-3">
              {showGrid ? (
                <>
                  <div className="rounded-[2px] p-0.5 ring-2 ring-[#2f80ed]">
                    <div className="grid grid-cols-3 gap-0.5">
                      {Array.from({ length: Math.min(gridImages.length, filled) }, (_, index) => (
                        <div key={gridImages[index] ?? index} className="relative aspect-square overflow-hidden bg-[#ececec]">
                          {gridImages[index] ? (
                            <Image src={gridImages[index]} alt="" fill sizes="140px" className="object-cover" />
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                  <span className="mx-auto mt-2 rounded bg-[#2f80ed] px-1.5 py-0.5 text-[9px] font-medium text-white">
                    {counter} posts
                  </span>
                  <span className="mx-auto mt-3 inline-flex items-center gap-1 rounded-lg bg-[#1c1c1c] px-3 py-1.5 text-[11px] text-white">
                    ↓ Load more
                  </span>
                </>
              ) : (
                <div className="flex-1" />
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 border-t border-[#efefef] px-3 py-2 text-[10px] text-[#8a8a8a]">
            <span
              className={`size-3 rounded-full border-2 ${
                plan === "MAX" ? "border-[#d9d9d9]" : "border-[#f0b429] border-t-transparent"
              }`}
            />
            <span>Resets in {plan === "MAX" ? "24" : "26"} days</span>
            {plan === "FREE" ? (
              <span className="text-[#1c1c1c]">⚡ Sign-up and earn 50 more images</span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PluginFit({ children, width = 860 }: { children: ReactNode; width?: number }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ scale: 1, height: 480 });

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    const measure = () => {
      const width = outer.clientWidth;
      if (!width || !inner.offsetWidth) return;
      const scale = Math.min(1, width / inner.offsetWidth);
      setBox({ scale, height: inner.offsetHeight * scale });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={outerRef} className="relative w-full min-w-0 overflow-hidden" style={{ height: box.height }}>
      <div
        ref={innerRef}
        className="absolute top-0 left-0 origin-top-left"
        style={{ width, transform: `scale(${box.scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

export const demoPluginImages = figmaPosts;

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { demoFrames, stepGradients, type ChipId, type CursorTarget, type DemoFrame } from "@/data/demo";
import { howSteps } from "@/data/site";
import { FigmaStage } from "@/components/figma-stage";
import { demoPluginImages, PluginWindow } from "@/components/plugin-window";

const cursorClass: Record<CursorTarget, string> = {
  none: "hidden",
  input: "left-[38%] top-[36%]",
  minus: "left-[10%] top-[48%]",
  count: "left-[27%] top-[48%]",
  carousel: "left-[16%] top-[70%]",
  import: "left-[34%] top-[76%]",
  add: "left-[46%] top-[42%]",
  row: "left-[32%] top-[52%]",
};

const chipClass = {
  profile: "top-[42%] left-0 -translate-x-1/3",
  posts: "top-[16%] right-0 translate-x-1/4",
  reels: "top-[28%] right-0 translate-x-1/3",
  carousels: "top-[28%] right-0 translate-x-1/3",
  saved: "bottom-[18%] left-0 -translate-x-1/4",
} as const;

const chipLabel = {
  profile: "@MAINNET.DESIGN",
  posts: "8 POSTS",
  reels: "REELS IGNORED",
  carousels: "CAROUSELS ON",
  saved: "SAVED TO FAVORITES",
} as const;

function DemoChip({ chip, floating = false }: { chip: ChipId; floating?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] shadow-[0_10px_24px_rgba(24,24,27,0.12)] ${
        floating ? `absolute z-20 max-md:hidden ${chipClass[chip]}` : ""
      }`}
    >
      <span className="size-2 rounded-full bg-coral" />
      {chipLabel[chip]}
    </span>
  );
}

function lastFrameOf(step: DemoFrame["step"]) {
  const matches = demoFrames.filter((frame) => frame.step === step);
  return matches[matches.length - 1];
}

function Cursor() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="drop-shadow">
      <path d="M2 1.2 15.2 8.1 8.6 9.5 6.6 16.2Z" fill="#111" stroke="#fff" strokeWidth="1.2" />
    </svg>
  );
}

export function HowItWorks() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualStep, setManualStep] = useState<DemoFrame["step"] | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % demoFrames.length);
    }, demoFrames[index].duration);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduced]);

  const frame = reduced ? lastFrameOf(manualStep ?? 1) : demoFrames[index];
  const stepFrames = demoFrames.filter((item) => item.step === frame.step);
  const progress = (stepFrames.findIndex((item) => item.id === frame.id) + 1) / stepFrames.length;
  const showPlugin = frame.scene === "plugin" || frame.scene === "favorites" || frame.scene === "empty";
  const showFigma = frame.scene !== "plugin" && frame.scene !== "empty";

  function jumpTo(step: DemoFrame["step"]) {
    if (reduced) {
      setManualStep(step);
      return;
    }
    const next = demoFrames.findIndex((item) => item.step === step);
    if (next >= 0) setIndex(next);
  }

  return (
    <section id="how-it-works" data-header-tone="gray" ref={sectionRef} className="scroll-mt-6 px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid items-end gap-4 border-b border-[#e4e2da] pb-6 md:grid-cols-[280px_1fr] md:gap-10">
          <p className="font-mono text-[12px] tracking-[0.04em]">[03] HOW IT WORKS</p>
          <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em] md:text-[48px]">
            From profile to grid in four steps.
          </h2>
        </div>

        <div className="mt-8 grid items-start gap-4 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-5">
          <ol className="flex flex-col gap-3">
            {howSteps.map((step) => {
              const status = step.id < frame.step ? "done" : step.id === frame.step ? "active" : "idle";
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => jumpTo(step.id)}
                    aria-current={status === "active" ? "step" : undefined}
                    className={`w-full rounded-2xl px-4 py-4 text-left ${
                      status === "active"
                        ? "border border-[#e6e4dc] bg-white shadow-[0_8px_24px_rgba(24,24,27,0.04)]"
                        : "bg-[#efece6]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {status === "done" ? (
                        <span className="text-[15px]" aria-hidden>
                          ✓
                        </span>
                      ) : (
                        <span
                          className={`font-mono text-[13px] ${
                            status === "active" ? "text-coral" : "text-[#8d8c86]"
                          }`}
                        >
                          0{step.id}
                        </span>
                      )}
                      <span
                        className={`text-[16px] ${
                          status === "active" ? "font-medium text-ink" : "text-[#3f3f3c]"
                        }`}
                      >
                        {step.title}
                      </span>
                    </span>
                    {status === "active" ? (
                      <>
                        <p className="mt-2 text-[14px] leading-relaxed text-muted">{step.body}</p>
                        <span className="mt-4 block h-px w-full bg-[#e6e4dc]">
                          <span
                            className="block h-px bg-coral"
                            style={{
                              width: `${progress * 100}%`,
                              transition: reduced ? "none" : `width ${frame.duration}ms linear`,
                            }}
                          />
                        </span>
                      </>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ol>

          <div
            aria-hidden="true"
            className={`relative overflow-hidden rounded-[28px] p-4 sm:p-6 md:min-h-[560px] ${stepGradients[frame.step]}`}
          >
            <div className="flex items-start justify-between gap-3 font-mono text-[11px] tracking-[0.06em] text-ink/70">
              <span>FIG. 02 / LIVE DEMO</span>
              <span className="shrink-0">STEP 0{frame.step} OF 04</span>
            </div>

            {showFigma ? (
              <div
                className={`mt-4 ${
                  frame.scene === "favorites" ? "absolute inset-6 opacity-70 max-md:hidden" : ""
                }`}
              >
                <FigmaStage scene={frame.scene} />
              </div>
            ) : null}

            {showPlugin && frame.scene !== "empty" ? (
              <motion.div
                className={`relative mx-auto mt-4 w-full max-w-[560px] md:mt-6 ${
                  frame.scene === "favorites" ? "z-10" : ""
                }`}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={reduced ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative">
                  <PluginWindow
                    demo
                    mode={frame.scene === "favorites" ? "favorites" : "new"}
                    showAvatar={frame.showAvatar}
                    typed={frame.typed}
                    inputFocused={frame.inputFocused}
                    counter={frame.counter}
                    filled={frame.filled}
                    images={demoPluginImages}
                    ignoreReels={frame.ignoreReels}
                    carousels={frame.carousels}
                    importLabel={frame.importLabel}
                    favoriteTyped={frame.favoriteTyped}
                    favoriteAdded={frame.favoriteAdded}
                    rowHot={frame.rowHot}
                  />
                  {frame.chips.map((chip) => (
                    <DemoChip key={chip} chip={chip} floating />
                  ))}
                  <span
                    data-cursor={frame.cursor}
                    className={`demo-cursor pointer-events-none absolute z-30 ${cursorClass[frame.cursor]}`}
                  >
                    <Cursor />
                  </span>
                </div>
                {frame.chips.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-1.5 md:hidden">
                    {frame.chips.map((chip) => (
                      <DemoChip key={chip} chip={chip} />
                    ))}
                  </div>
                ) : null}
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { demoPhases, PluginDemo } from "@/components/plugin-demo";
import { stepGradients, type StepId } from "@/data/demo";
import { howSteps } from "@/data/site";

const stills = {
  1: demoPhases[8],
  2: demoPhases[16],
  3: demoPhases[18],
  4: demoPhases[20],
} as const;

export function HowItWorks() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualStep, setManualStep] = useState<StepId | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPaused(entry.intersectionRatio < 0.08),
      { threshold: [0, 0.08, 0.2, 0.4, 0.6, 0.8, 1] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % demoPhases.length);
    }, demoPhases[index].ms);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduced]);

  const frame = reduced ? stills[manualStep ?? 1] : demoPhases[index];
  const stepFrames = demoPhases.filter((item) => item.step === frame.step);
  const progress = (stepFrames.findIndex((item) => item.id === frame.id) + 1) / stepFrames.length;

  function jumpTo(step: StepId) {
    if (reduced) {
      setManualStep(step);
      return;
    }
    const next = demoPhases.findIndex((item) => item.step === step);
    if (next >= 0) setIndex(next);
  }

  return (
    <section id="how-it-works" data-header-tone="gray" ref={sectionRef} className="scroll-mt-6 overflow-x-hidden px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto site-frame max-w-[1344px]">
        <div className="grid items-end gap-4 border-b border-[#e4e2da] pb-6 md:grid-cols-[280px_1fr] md:gap-10">
          <p className="font-mono text-[12px] tracking-[0.04em]">[03] HOW IT WORKS</p>
          <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em] md:text-[48px]">
            From profile to grid in four steps.
          </h2>
        </div>

        <div className="mt-8 grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-5">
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
                        <span className={`font-mono text-[13px] ${status === "active" ? "text-coral" : "text-[#8d8c86]"}`}>
                          0{step.id}
                        </span>
                      )}
                      <span className={`text-[16px] ${status === "active" ? "font-medium text-ink" : "text-[#3f3f3c]"}`}>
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
                              transition: reduced ? "none" : `width ${frame.ms}ms linear`,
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

          <div className={`min-w-0 overflow-hidden rounded-[28px] p-4 sm:p-6 ${stepGradients[frame.step]}`}>
            <div className="flex items-start justify-between gap-3 font-mono text-[11px] tracking-[0.06em] text-ink/70">
              <span>FIG. 02 / LIVE DEMO</span>
              <span className="shrink-0">STEP 0{frame.step} OF 04</span>
            </div>
            <div className="mt-4">
              <PluginDemo phase={frame} reduced={!!reduced} />
            </div>
            <p className="mt-3 text-right font-mono text-[11px] tracking-[0.06em] text-ink/70">{frame.label}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

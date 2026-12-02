"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const steps = ["01 PASTE A PROFILE", "02 PICK YOUR POSTS", "03 IMPORT THE FEED"];
const posts = ["/posts/figma/01.webp", "/posts/figma/03.webp", "/posts/figma/05.webp"];

const LOOP = 15;
const ink = "#18181b";
const line = "#e2e1db";

export function StepsBand() {
  const reduced = useReducedMotion();

  return (
    <div data-header-tone="clear" className="overflow-x-hidden bg-sand">
      <div className="mx-auto flex site-frame max-w-[1440px] flex-wrap items-center gap-x-3 gap-y-3 px-6 py-4 md:px-12">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center">
            <Step label={step} index={index} reduced={!!reduced} />
            {index < steps.length - 1 && reduced ? (
              <span aria-hidden="true" className="px-3 text-ink/50">
                →
              </span>
            ) : null}
            {reduced ? null : <Scene index={index} />}
          </div>
        ))}
      </div>
    </div>
  );
}

function Step({ label, index, reduced }: { label: string; index: number; reduced: boolean }) {
  const play = reduced ? undefined : pillPlay(index);

  return (
    <motion.span
      className="inline-flex min-h-11 items-center rounded-full border bg-white px-4 font-mono text-[12px] tracking-[0.04em]"
      style={{ borderColor: line }}
      animate={play?.border}
      transition={play?.transition}
    >
      {label}
    </motion.span>
  );
}

function pillPlay(index: number) {
  const border =
    index === 0
      ? { borderColor: [ink, ink, line, line], times: [0, 0.3, 0.36, 1] }
      : index === 1
        ? { borderColor: [line, line, ink, ink, line, line], times: [0, 0.32, 0.38, 0.62, 0.68, 1] }
        : { borderColor: [line, line, ink, ink, line], times: [0, 0.64, 0.7, 0.94, 1] };

  return {
    border: { borderColor: border.borderColor },
    transition: { duration: LOOP, times: border.times, repeat: Infinity, ease: "linear" as const },
  };
}

function Scene({ index }: { index: number }) {
  if (index === 0) return <Paste />;
  if (index === 1) return <Pick />;
  return <Imported />;
}

function Paste() {
  return (
    <motion.div
      aria-hidden="true"
      className="overflow-hidden"
      animate={{ width: [0, 0, 124, 124, 0, 0], opacity: [0, 0, 1, 1, 0, 0] }}
      transition={{ duration: LOOP, times: [0, 0.02, 0.06, 0.3, 0.36, 1], repeat: Infinity, ease: "linear" }}
    >
      <span className="ml-3 inline-flex h-11 items-center rounded-full border border-line bg-white px-3 font-mono text-[13px] whitespace-nowrap">
        @figma
      </span>
    </motion.div>
  );
}

function Pick() {
  return (
    <motion.div
      aria-hidden="true"
      className="overflow-hidden"
      animate={{ width: [0, 0, 148, 148, 0, 0], opacity: [0, 0, 1, 1, 0, 0] }}
      transition={{ duration: LOOP, times: [0, 0.32, 0.38, 0.62, 0.68, 1], repeat: Infinity, ease: "linear" }}
    >
      <span className="ml-3 flex w-[136px] items-center gap-1.5">
        {posts.map((src, index) => (
          <span
            key={src}
            className={`block h-9 w-9 overflow-hidden rounded-md ${index === 1 ? "opacity-40" : "shadow-[0_0_0_2px_#ef4428]"}`}
          >
            <Image src={src} alt="" width={72} height={72} className="h-full w-full object-cover" />
          </span>
        ))}
      </span>
    </motion.div>
  );
}

function Imported() {
  return (
    <motion.div
      aria-hidden="true"
      className="overflow-hidden"
      animate={{ width: [0, 0, 152, 152, 0, 0], opacity: [0, 0, 1, 1, 0, 0] }}
      transition={{ duration: LOOP, times: [0, 0.64, 0.7, 0.94, 0.99, 1], repeat: Infinity, ease: "linear" }}
    >
      <span className="ml-3 flex h-[52px] w-[140px] items-center justify-center gap-1 rounded-xl border border-line bg-white px-1.5 shadow-[0_8px_20px_rgba(26,26,13,0.06)]">
        {posts.map((src) => (
          <span key={src} className="block h-9 w-9 overflow-hidden rounded-md">
            <Image src={src} alt="" width={72} height={72} className="h-full w-full object-cover" />
          </span>
        ))}
      </span>
    </motion.div>
  );
}

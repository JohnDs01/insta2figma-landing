"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { faqs } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Faq() {
  const [open, setOpen] = useState(0);
  const reduced = useReducedMotion();

  return (
    <section id="faq" data-header-tone="gray" className="scroll-mt-6 border-t border-[#e4e2da] px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto grid site-frame max-w-[1344px] gap-10 lg:grid-cols-[440px_minmax(0,1fr)] lg:items-start lg:gap-16">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.65, ease }}
        >
          <p className="font-mono text-[12px] tracking-[0.04em]">[08] FAQ</p>
          <h2 className="mt-4 text-[48px] leading-[0.95] font-medium tracking-[-0.05em] sm:text-[64px]">
            Questions,
            <br />
            answered.
          </h2>
        </motion.div>

        <div>
          {faqs.map((item, index) => {
            const expanded = open === index;
            return (
              <motion.div
                key={item.code}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: reduced ? 0 : index * 0.07, ease }}
                className="group relative isolate border-b border-[#e4e2da]"
              >
                <span
                  aria-hidden
                  className={`pointer-events-none absolute inset-y-1 -right-2 -left-3 -z-10 rounded-2xl bg-sand transition-opacity duration-500 ${
                    expanded ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />
                <h3 className="relative">
                  <button
                    type="button"
                    className="relative flex min-h-11 w-full items-center gap-4 py-5 text-left"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? -1 : index)}
                  >
                    {expanded ? (
                      <motion.span
                        layoutId={reduced ? undefined : "faq-rail"}
                        className="absolute top-1/2 -left-3 z-10 h-6 w-0.5 -translate-y-1/2 rounded-full bg-coral"
                        transition={{ type: "spring", stiffness: 460, damping: 36 }}
                      />
                    ) : null}
                    <motion.span
                      className="relative z-10 w-10 font-mono text-[12px] tracking-[0.06em]"
                      animate={{ color: expanded ? "#ef4428" : "rgba(24,24,27,0.45)" }}
                      transition={{ duration: reduced ? 0 : 0.3 }}
                    >
                      {item.code}
                    </motion.span>
                    <span className="relative z-10 flex-1 text-[18px] font-medium tracking-[-0.02em] transition-transform duration-300 ease-out group-hover:translate-x-1 sm:text-[22px]">
                      {item.question}
                    </span>
                    <motion.span
                      className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full"
                      animate={{
                        backgroundColor: expanded ? "#18181b" : "#efeee8",
                        color: expanded ? "#ffffff" : "#18181b",
                      }}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.9 }}
                      transition={{ duration: reduced ? 0 : 0.35, ease }}
                      aria-hidden
                    >
                      <span className="relative block size-3">
                        <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
                        <motion.span
                          className="absolute top-0 left-1/2 h-full w-px origin-center -translate-x-1/2 bg-current"
                          animate={{ scaleY: expanded ? 0 : 1, opacity: expanded ? 0 : 1 }}
                          transition={{ duration: reduced ? 0 : 0.28, ease }}
                        />
                      </span>
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {expanded ? (
                    <motion.div
                      key="answer"
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.42, ease }}
                      className="overflow-hidden"
                    >
                      <div className="pr-12 pb-5 pl-14">
                        <motion.span
                          aria-hidden
                          className="mb-3 block h-px w-7 origin-left bg-coral"
                          initial={reduced ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : 0.1, ease }}
                        />
                        <motion.p
                          className="max-w-[54ch] text-[16px] leading-relaxed text-muted"
                          initial={reduced ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : 0.08, ease }}
                        >
                          {item.answer}
                        </motion.p>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

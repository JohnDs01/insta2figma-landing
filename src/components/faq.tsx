"use client";

import { useState } from "react";
import { faqs } from "@/data/site";

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="scroll-mt-6 border-t border-[#e4e2da] px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto grid max-w-[1344px] gap-10 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="font-mono text-[12px] tracking-[0.04em]">[08] FAQ</p>
          <h2 className="mt-4 text-[48px] leading-[0.95] font-medium tracking-[-0.05em] sm:text-[64px]">
            Questions, answered.
          </h2>
        </div>
        <div>
          {faqs.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.code} className="border-b border-[#e4e2da] py-5">
                <h3>
                  <button
                    type="button"
                    className="flex min-h-11 w-full items-center gap-4 text-left"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? -1 : index)}
                  >
                    <span className="font-mono text-[12px] tracking-[0.06em] text-ink/45">{item.code}</span>
                    <span className="flex-1 text-[18px] font-medium tracking-[-0.02em] sm:text-[22px]">
                      {item.question}
                    </span>
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full text-[18px] ${
                        expanded ? "bg-ink text-white" : "bg-sand text-ink"
                      }`}
                      aria-hidden
                    >
                      {expanded ? "–" : "+"}
                    </span>
                  </button>
                </h3>
                {expanded ? (
                  <p className="pt-3 pr-12 pl-12 text-[16px] leading-relaxed text-muted">{item.answer}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

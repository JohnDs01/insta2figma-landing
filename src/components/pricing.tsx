"use client";

import { useState } from "react";
import { plans } from "@/data/site";

type Billing = "yearly" | "monthly";

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("yearly");
  const yearly = billing === "yearly";

  return (
    <section id="pricing" data-header-tone="gray" className="scroll-mt-6 px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto site-frame max-w-[1344px]">
        <div className="grid items-end gap-4 border-b border-[#e4e2da] pb-6 md:grid-cols-[280px_1fr] md:gap-10">
          <p className="font-mono text-[12px] tracking-[0.04em]">[07] PRICING</p>
          <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em] md:text-[48px]">
            Simple plans for every workflow.
          </h2>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-full bg-[#efece6] p-1" role="group" aria-label="Billing period">
            {(
              [
                ["yearly", "Yearly"],
                ["monthly", "Monthly"],
              ] as const
            ).map(([value, label]) => {
              const selected = billing === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setBilling(value)}
                  className={`min-h-10 rounded-full px-5 font-mono text-[13px] tracking-[0.04em] ${
                    selected ? "bg-white text-ink shadow-[0_1px_2px_rgba(26,26,13,0.08)]" : "text-ink/60"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          {yearly ? (
            <span className="rounded-full bg-[#e5f6ea] px-3 py-1 font-mono text-[12px] tracking-[0.04em] text-[#1f8a4c]">
              40% OFF
            </span>
          ) : null}
        </div>

        <ul className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
          {plans.map((plan) => {
            const price = yearly ? plan.yearly : plan.monthly;
            return (
              <li
                key={plan.name}
                className={`flex flex-col rounded-[28px] border p-8 sm:p-9 ${
                  plan.featured ? "border-ink bg-ink text-white" : "border-[#e7e4dc] bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[13px] tracking-[0.08em]">{plan.name}</p>
                  {plan.featured ? (
                    <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.08em]">
                      MOST POPULAR
                    </span>
                  ) : null}
                </div>
                <p className={`mt-3 text-[15px] ${plan.featured ? "text-white/70" : "text-muted"}`}>
                  {plan.audience}
                </p>
                <p className="mt-6 flex items-end gap-2">
                  <span className="text-[72px] leading-none font-medium tracking-[-0.05em]">${price}</span>
                  <span
                    className={`mb-2 font-mono text-[12px] tracking-[0.06em] ${plan.featured ? "text-white/60" : "text-ink/50"}`}
                  >
                    /MONTH
                  </span>
                </p>
                <ul
                  className={`mt-6 space-y-3 border-t pt-6 text-[15px] ${plan.featured ? "border-white/15" : "border-[#eceae4]"}`}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span aria-hidden="true">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#"
                  className={`mt-8 inline-flex min-h-12 items-center justify-center rounded-xl font-mono text-[13px] tracking-[0.04em] ${
                    plan.featured ? "bg-white text-ink" : "bg-ink text-white"
                  }`}
                >
                  {plan.cta}
                </a>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 max-w-[68ch] text-[15px] leading-relaxed text-ink/80">
          <span className="font-medium text-ink">We support PPP (up to 60% off).</span> If you are a student or
          live in a developing country, send your license or ID to{" "}
          <a href="mailto:marcus@mainnet.design" className="underline decoration-ink/30 underline-offset-4">
            marcus@mainnet.design
          </a>
          .
        </p>
      </div>
    </section>
  );
}

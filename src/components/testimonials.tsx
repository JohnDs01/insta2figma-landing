import Image from "next/image";
import { shouldShowTestimonials, testimonials } from "@/data/site";

export function Testimonials() {
  if (!shouldShowTestimonials()) return null;

  const columns = [
    [testimonials[0], testimonials[3]],
    [testimonials[1], testimonials[4]],
    [testimonials[2], testimonials[5]],
  ];

  return (
    <section className="px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid items-end gap-4 border-b border-[#e4e2da] pb-6 md:grid-cols-[280px_1fr] md:gap-10">
          <p className="font-mono text-[12px] tracking-[0.04em]">[06] LOVED BY DESIGNERS</p>
          <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em] md:text-[48px]">
            No more screenshotting feeds.
          </h2>
        </div>
        <p className="mt-8 inline-flex rounded-md border border-dashed border-[#e08a45] px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#d06a2a]">
          SAMPLE QUOTES · REPLACE WITH REAL USER REVIEWS BEFORE LAUNCH
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {columns.map((column, columnIndex) => (
            <ul key={columnIndex} className={`flex flex-col gap-4 ${columnIndex === 1 ? "lg:pt-10" : ""}`}>
              {column.map((item) => (
                <li key={item.role} className="rounded-[24px] border border-[#e7e4dc] bg-white p-7">
                  <p className="text-[16px] tracking-[0.12em] text-[#ef5b2a]" aria-label="5 stars">
                    ★★★★★
                  </p>
                  <blockquote className="mt-4 text-[16px] leading-relaxed">“{item.quote}”</blockquote>
                  <div className="mt-5 flex items-center gap-3">
                    {item.photo ? (
                      <Image
                        src={item.photo}
                        alt=""
                        width={40}
                        height={40}
                        className="size-10 rounded-full object-cover"
                      />
                    ) : (
                      <span className="size-10 rounded-full bg-sand" aria-hidden />
                    )}
                    <span>
                      <span className="block text-[15px] font-medium">{item.name}</span>
                      <span className="block text-[13px] text-muted">{item.role}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

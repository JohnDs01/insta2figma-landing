import Image from "next/image";
import { PluginWindow } from "@/components/plugin-window";

export function Hero() {
  return (
    <section data-header-tone="clear" className="px-6 py-12 md:px-12 md:py-16">
      <div className="@container mx-auto max-w-[1344px]">
        <div className="grid items-center gap-10 @min-[1180px]:grid-cols-[minmax(0,660px)_minmax(520px,1fr)]">
        <div className="max-w-[660px]">
          <p className="font-mono text-[12px] font-medium tracking-[0.04em]">
            [01] FIGMA PLUGIN BY MAINNET DESIGN
          </p>
          <h1 className="mt-6 max-w-[640px] text-[44px] font-medium leading-[0.98] tracking-[-0.05em] sm:text-[64px] lg:text-[84px]">
            Bring any Instagram feed into Figma in one click.
          </h1>
          <p className="mt-8 max-w-[540px] text-[17px] leading-[1.5] text-muted sm:text-[19px]">
            Paste a profile, choose how many posts, and get a ready-to-edit grid in your file. No
            screenshots, no manual downloads.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-ink px-6 font-mono text-[13px] tracking-[0.04em] text-white"
            >
              INSTALL ON FIGMA →
            </a>
            <a
              href="#how-it-works"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cfcec6] bg-cream px-6 font-mono text-[13px] tracking-[0.04em]"
            >
              SEE HOW IT WORKS
            </a>
          </div>
        </div>
        <div className="rounded-3xl bg-sand px-4 pt-8 pb-4 sm:px-7">
          <PluginWindow filled={9} ignoreReels carousels={false} />
          <div className="mt-3.5 flex items-center justify-between font-mono text-[11px] tracking-[0.06em] text-ink/80">
            <span>FIG. 01 / THE PLUGIN INSIDE FIGMA</span>
            <span>9 POSTS</span>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

export function StepsBand() {
  const steps = ["01 PASTE A PROFILE", "02 PICK YOUR POSTS", "03 IMPORT THE FEED"];
  return (
    <div data-header-tone="clear" className="bg-sand">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3 px-6 py-4 md:px-12">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-3">
            <span className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 font-mono text-[12px] tracking-[0.04em]">
              {step}
            </span>
            {index < steps.length - 1 ? <span aria-hidden="true">→</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function RealFeeds() {
  return (
    <section data-header-tone="gray" className="px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1344px]">
        <div className="grid items-end gap-4 border-b border-[#e4e2da] pb-6 md:grid-cols-[280px_1fr] md:gap-10">
          <p className="font-mono text-[12px] tracking-[0.04em]">[02] REAL FEEDS</p>
          <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em] md:text-[48px]">
            Real feeds, imported with Insta2Figma.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <FeedCard
            title="Personal profile"
            meta="9 POSTS · CHRONOLOGICAL"
            images={[1, 2, 3, 4, 5, 6, 7, 8, 9].map(
              (n) => `/posts/personal/${String(n).padStart(2, "0")}.webp`,
            )}
          />
          <FeedCard
            title="Brand profile"
            meta="8 POSTS · CHRONOLOGICAL"
            images={[1, 2, 3, 4, 5, 6, 7, 8].map(
              (n) => `/posts/brand/${String(n).padStart(2, "0")}.webp`,
            )}
            empty
          />
        </div>
      </div>
    </section>
  );
}

const photoStamps = ["REAL", "NO CROP", "IN FIGMA", "AS POSTED", "DROP IN", "NO SHOT"] as const;

function FeedCard({
  title,
  meta,
  images,
  empty = false,
}: {
  title: string;
  meta: string;
  images: string[];
  empty?: boolean;
}) {
  return (
    <article className="rounded-[28px] border border-[#e7e4dc] bg-white p-5 sm:p-7">
      <div className="mb-5 flex items-start justify-between gap-4">
        <h3 className="text-[22px] font-medium tracking-[-0.03em]">{title}</h3>
        <p className="pt-2 font-mono text-[11px] tracking-[0.06em] text-ink/70">{meta}</p>
      </div>
      <div className="feed-grid grid grid-cols-3 gap-1.5">
        {images.map((src, index) => (
          <div key={src} className="feed-photo relative aspect-[198/256]">
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              <Image
                src={src}
                alt={`${title} post ${index + 1}`}
                fill
                sizes="(max-width: 1024px) 30vw, 200px"
                className="feed-photo-img object-cover"
              />
            </div>
            <span className="feed-photo-stamp">{photoStamps[index % photoStamps.length]}</span>
          </div>
        ))}
        {empty ? <div className="aspect-[198/256] rounded-2xl bg-[#f3f1ea]" /> : null}
      </div>
    </article>
  );
}

import Image from "next/image";

export { StepsBand } from "@/components/steps-band";

export function Hero() {
  return (
    <section data-header-tone="clear" className="px-6 py-12 md:px-12 md:py-16">
      <div className="@container mx-auto site-frame max-w-[1344px]">
        <div className="site-hero grid items-center gap-10 @min-[1180px]:grid-cols-[minmax(0,520px)_minmax(0,1fr)]">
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
        <figure className="min-w-0">
          <Image
            src="/plugin/home-figma.webp"
            alt="Insta2Figma plugin inside Figma with the @figma profile loaded and 15 posts selected"
            width={2048}
            height={1974}
            priority
            className="h-auto w-full rounded-2xl shadow-[0_18px_40px_rgba(26,26,13,0.12)]"
          />
          <figcaption className="mt-3.5 flex items-center justify-between font-mono text-[11px] tracking-[0.06em] text-ink/80">
            <span>FIG. 01 / THE PLUGIN INSIDE FIGMA</span>
            <span>@FIGMA · 15 POSTS</span>
          </figcaption>
        </figure>
        </div>
      </div>
    </section>
  );
}

export function RealFeeds() {
  return (
    <section data-header-tone="gray" className="px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto site-frame max-w-[1344px]">
        <div className="grid items-end gap-4 border-b border-[#e4e2da] pb-6 md:grid-cols-[280px_1fr] md:gap-10">
          <p className="font-mono text-[12px] tracking-[0.04em]">[02] REAL FEEDS</p>
          <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em] md:text-[48px]">
            Real feeds, imported with Insta2Figma.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <FeedCard
            title="Figma"
            meta="@FIGMA · 9 POSTS"
            images={[1, 2, 3, 4, 5, 6, 7, 8, 9].map(
              (n) => `/posts/figma/${String(n).padStart(2, "0")}.webp`,
            )}
          />
          <FeedCard
            title="Framer"
            meta="@FRAMER · 9 POSTS"
            images={[1, 2, 3, 4, 5, 6, 7, 8, 9].map(
              (n) => `/posts/framer/${String(n).padStart(2, "0")}.webp`,
            )}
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

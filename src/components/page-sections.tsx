import Image from "next/image";
import { audiences, ctaPosts, features } from "@/data/site";

const featureIcons: Record<string, string> = {
  image:
    "M4 6.5A2.5 2.5 0 0 1 6.5 4h9A2.5 2.5 0 0 1 18 6.5v9a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 4 15.5v-9Zm3.2 8.2 2.1-2.4 1.6 1.7 2.4-3 3.5 3.7",
  list: "M7 7h10M7 11h10M7 15h10M4.5 7h.01M4.5 11h.01M4.5 15h.01",
  skip: "M5 5.5h11.5v11.5H5zM8 8.5h6.5v6.5H8z",
  stack: "M5 8.5 11 5.5l6 3-6 3-6-3Zm0 3.5 6 3 6-3M5 15.5l6 3 6-3",
  star: "M11 4.5 12.8 8.6 17.2 9.1 13.9 12.2 14.8 16.6 11 14.4 7.2 16.6 8.1 12.2 4.8 9.1 9.2 8.6 11 4.5z",
  frame: "M7 4.5h8.5V8H7zM4.5 10.5H17.5V17.5H4.5z",
};

export function Features() {
  return (
    <section id="features" data-header-tone="gray" className="scroll-mt-6 px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto site-frame max-w-[1344px]">
        <div className="grid items-end gap-4 border-b border-[#e4e2da] pb-6 md:grid-cols-[280px_1fr] md:gap-10">
          <p className="font-mono text-[12px] tracking-[0.04em]">[04] FEATURES</p>
          <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em] md:text-[48px]">
            Everything you need to mock up a feed.
          </h2>
        </div>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-[28px] border border-[#e7e4dc] bg-[#e7e4dc] md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <li key={feature.code} className="bg-white p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-sand">
                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                      <path
                        d={featureIcons[feature.icon]}
                        stroke="#18181b"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="font-mono text-[12px] tracking-[0.06em] text-ink/50">{feature.code}</span>
                </div>
                <h3 className="mt-6 text-[22px] font-medium tracking-[-0.03em]">{feature.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{feature.body}</p>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

export function WhoItsFor() {
  return (
    <section data-header-tone="night" className="bg-night px-6 py-16 text-white md:px-12 md:py-24">
      <div className="mx-auto site-frame max-w-[1344px]">
        <div className="grid items-end gap-4 border-b border-white/15 pb-6 md:grid-cols-[280px_1fr] md:gap-10">
          <p className="font-mono text-[12px] tracking-[0.04em] text-white/80">[05] WHO IT&apos;S FOR</p>
          <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em] md:text-[48px]">
            Made for people who design feeds.
          </h2>
        </div>
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {audiences.map((audience) => (
            <li key={audience.code} className="rounded-[28px] bg-[#242424] p-6 sm:p-7">
              <div className="grid grid-cols-3 gap-2">
                {audience.images.map((src) => (
                  <div key={src} className="relative aspect-square overflow-hidden rounded-2xl">
                    <Image src={src} alt="" fill sizes="140px" className="object-cover" />
                  </div>
                ))}
              </div>
              <p className="mt-6 font-mono text-[12px] tracking-[0.06em] text-white/55">{audience.code}</p>
              <h3 className="mt-3 text-[28px] font-medium tracking-[-0.03em]">{audience.title}</h3>
              <p className="mt-3 max-w-[36ch] text-[16px] leading-relaxed text-white/70">{audience.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function GetStarted() {
  return (
    <section data-header-tone="gray" className="overflow-hidden py-16 md:py-20">
      <div className="mx-auto site-frame max-w-[1344px] px-6 md:px-12">
        <p className="font-mono text-[12px] tracking-[0.04em]">[09] GET STARTED</p>
        <h2 className="site-display mt-4 max-w-[14ch] text-[48px] leading-[0.95] font-medium tracking-[-0.05em] sm:text-[72px] lg:text-[84px]">
          Your next feed starts in Figma.
        </h2>
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[18px] text-muted">Install the plugin and import your first grid today.</p>
          <a
            href="#"
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-ink px-6 font-mono text-[13px] tracking-[0.04em] text-white"
          >
            INSTALL ON FIGMA →
          </a>
        </div>
      </div>
      <div className="feed-pass-mask relative mt-12 py-4">
        <ul className="feed-pass flex w-max gap-3">
          {[0, 1].map((copy) =>
            ctaPosts.map((src, index) => (
              <li
                key={`${src}-${copy}-${index}`}
                className={`feed-tilt-${["a", "b", "c"][index % 3]} relative size-[104px] shrink-0 overflow-hidden rounded-[14px] sm:size-[122px] ${
                  copy === 1 ? "feed-pass-clone" : ""
                }`}
              >
                <Image src={src} alt="" fill sizes="122px" className="object-cover" />
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer data-header-tone="gray" className="border-t border-[#e4e2da] px-6 md:px-12">
      <div className="mx-auto grid site-frame max-w-[1344px] gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        <div className="flex items-center gap-2 lg:border-r lg:border-[#e4e2da] lg:py-6">
          <Image src="/brand/logo.webp" alt="" width={26} height={26} />
          <span className="text-[18px] font-semibold tracking-[-0.02em]">Insta2Figma</span>
        </div>
        <div className="lg:border-r lg:border-[#e4e2da] lg:px-7 lg:py-6">
          <p className="font-mono text-[12px] tracking-[0.08em] text-ink/50">SITE</p>
          <ul className="mt-3 space-y-2 font-mono text-[13px] tracking-[0.04em]">
            <li><a href="#features">FEATURES</a></li>
            <li><a href="#pricing">PRICING</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>
        <div className="lg:border-r lg:border-[#e4e2da] lg:px-7 lg:py-6">
          <p className="font-mono text-[12px] tracking-[0.08em] text-ink/50">FOLLOW US ON</p>
          <ul className="mt-3 space-y-2 font-mono text-[13px] tracking-[0.04em]">
            <li><a href="#">INSTAGRAM ↗</a></li>
            <li><a href="#">LINKEDIN ↗</a></li>
            <li><a href="#">X ↗</a></li>
          </ul>
        </div>
        <div className="lg:px-7 lg:py-6">
          <p className="font-mono text-[12px] tracking-[0.08em] text-ink/50">POWERED BY</p>
          <Image
            src="/brand/mainnet.png"
            alt="Mainnet"
            width={372}
            height={103}
            className="mt-3 h-9 w-auto"
            style={{ width: "auto", height: "2.25rem" }}
          />
        </div>
      </div>
      <div className="mx-auto flex site-frame max-w-[1344px] flex-col gap-3 border-t border-[#e4e2da] py-4 text-[13px] leading-relaxed text-muted sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-[820px] space-y-2">
          <p>
            Insta2Figma is an independent plugin by Mainnet Design. It is not affiliated with,
            endorsed by, or partnered with Instagram or any other social network. Names and marks
            belong to their owners.
          </p>
          <p>
            Privacy: the plugin only imports public profiles you ask for. Private accounts stay
            private. Images land in your Figma file, and you are responsible for using them in line
            with image rights and each platform&apos;s terms.
          </p>
        </div>
        <p className="shrink-0 font-mono text-[12px] tracking-[0.06em] text-ink">© 2026 MAINNET DESIGN</p>
      </div>
    </footer>
  );
}

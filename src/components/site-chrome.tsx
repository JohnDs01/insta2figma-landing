import Image from "next/image";
import { SiteNav } from "@/components/site-nav";

export function MetaBar() {
  return (
    <div className="bg-sand">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-y-1 px-6 py-2 font-mono text-[10px] tracking-[0.08em] sm:grid-cols-4 sm:text-[11px] md:px-12">
        <span>INSTA2FIGMA ®</span>
        <span className="sm:text-center">FIGMA PLUGIN</span>
        <span className="sm:text-center">BY MAINNET DESIGN</span>
        <span className="text-right">INSTAGRAM → FIGMA</span>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="border-b border-line bg-cream">
      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-3 px-6 py-4 md:px-12 lg:h-[82px] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5">
            <Image src="/brand/logo.webp" alt="" width={30} height={30} priority />
            <span className="text-[18px] font-semibold tracking-[-0.02em]">Insta2Figma</span>
          </a>
          <a
            href="#"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-ink px-5 font-mono text-[12px] tracking-[0.04em] text-white lg:hidden"
          >
            GET THE PLUGIN →
          </a>
        </div>
        <SiteNav />
        <a
          href="#"
          className="hidden min-h-12 items-center justify-center rounded-xl bg-ink px-6 font-mono text-[13px] tracking-[0.04em] text-white lg:inline-flex"
        >
          GET THE PLUGIN →
        </a>
      </div>
    </header>
  );
}

import Image from "next/image";
import { brandPosts, personalPosts } from "@/data/site";

type PluginWindowProps = {
  mode?: "new" | "favorites";
  profileText?: string;
  showAvatar?: boolean;
  typed?: string;
  inputFocused?: boolean;
  counter?: number;
  filled?: number;
  images?: readonly string[];
  ignoreReels?: boolean;
  carousels?: boolean;
  importLabel?: string;
  favoriteTyped?: string;
  favoriteAdded?: boolean;
  rowHot?: boolean;
  demo?: boolean;
};

function Mark({ src, size = 12, className }: { src: string; size?: number; className?: string }) {
  return <Image src={src} alt="" width={size} height={size} className={className} unoptimized />;
}

function CheckBox({ checked }: { checked: boolean }) {
  return (
    <span className="mt-0.5 grid size-3 shrink-0 place-items-center rounded-[2px] border border-[#d4d4d4] bg-white">
      {checked ? <span className="size-1.5 rounded-[1px] bg-[#1a1a1a]" /> : null}
    </span>
  );
}

export function PluginWindow({
  mode = "new",
  profileText = "Enter an Instagram to appear here",
  showAvatar = false,
  typed = "",
  inputFocused = false,
  counter = 9,
  filled = 9,
  images = personalPosts,
  ignoreReels = true,
  carousels = false,
  importLabel = "Import Feed",
  favoriteTyped = "",
  favoriteAdded = false,
  rowHot = false,
  demo = false,
}: PluginWindowProps) {
  const cells = Array.from({ length: 9 }, (_, index) => images[index] ?? null);

  return (
    <div className="plugin-ui overflow-hidden rounded-[8px] border border-[#d9d9d9] bg-white text-[#1a1a1a] shadow-[0_18px_40px_rgba(26,26,13,0.12)]">
      <div className="flex h-7 items-center gap-2 border-b border-[#e5e5e5] px-3">
        <Mark src="/icons/plugin-dev.svg" />
        <span className="text-[9px] font-medium">Insta2Figma</span>
        <Mark src="/icons/close.svg" size={9} className="ml-auto" />
      </div>
      <div className="flex">
        <div className="relative w-6 shrink-0 bg-white">
          <div
            className="absolute inset-x-0 top-0 h-14"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg,#f7f8fa,#f7f8fa 3px,#e6e8ee 3px,#e6e8ee 4px)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-12"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-45deg,#f7f8fa,#f7f8fa 3px,#e6e8ee 3px,#e6e8ee 4px)",
            }}
          />
          <div
            className="absolute inset-x-0 top-14 bottom-12"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, transparent 0 7px, #c9cdd3 7px 8px)",
            }}
          />
        </div>
        <div className="min-w-0 flex-1 px-3 pt-3 pb-2">
          <div
            className={
              demo
                ? "flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between"
                : "flex items-center justify-between gap-3"
            }
          >
            <div className="flex min-w-0 items-center gap-2">
              <Image
                src="/brand/logo.webp"
                alt=""
                width={36}
                height={36}
                className="size-8 rounded-[6px]"
              />
              <span className="truncate text-[18px] font-light tracking-[-0.03em] sm:text-[22px]">
                Insta2Figma
              </span>
            </div>
            {showAvatar ? (
              <div className="flex items-center gap-1.5">
                <Image
                  src="/brand/mainnet-profile.png"
                  alt=""
                  width={28}
                  height={28}
                  className="size-7 rounded-full"
                />
                <span className="text-[11px] whitespace-nowrap">@mainnet.design</span>
              </div>
            ) : (
              <p className="max-w-[140px] text-right text-[11px] leading-snug">{profileText}</p>
            )}
          </div>

          <div className="mt-3 flex gap-3 border-b border-[#e5e5e5] pb-2 text-[11px]">
            <span className={mode === "new" ? "text-[#1a1a1a]" : "text-[#9b9b9b]"}>New User</span>
            <span className={mode === "favorites" ? "text-[#1a1a1a]" : "text-[#9b9b9b]"}>
              Favorites
            </span>
          </div>

          <div className="mt-3 grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-3">
            {mode === "favorites" ? (
              <div className="min-w-0">
                <p className="text-[10px] leading-snug text-[#3a3a3a]">
                  Saved in this plugin. Open the Favorites tab and tap a row to load the profile
                  in New User.
                </p>
                <p className="mt-3 text-[11px]">Add new user</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <div
                    className={`flex h-7 min-w-0 flex-1 items-center rounded-md border px-2 text-[11px] ${
                      favoriteTyped ? "border-[#ef4428] text-[#1a1a1a]" : "border-[#e5e5e5] text-[#9b9b9b]"
                    }`}
                  >
                    <span className="truncate">
                      {favoriteTyped || "instagram.com/profile or @profile"}
                    </span>
                    {favoriteTyped ? (
                      <span className="ml-0.5 inline-block h-3 w-px bg-[#1a1a1a] motion-safe:animate-pulse" />
                    ) : null}
                  </div>
                  <span className="grid h-7 shrink-0 place-items-center rounded-md border border-[#e5e5e5] px-2 text-[11px]">
                    add+
                  </span>
                </div>
                {favoriteAdded ? (
                  <div
                    className={`mt-2 flex items-center gap-2 rounded-md px-2 py-1.5 ${
                      rowHot ? "bg-[#f2f2f2]" : ""
                    }`}
                  >
                    <Image
                      src="/brand/mainnet-profile.png"
                      alt=""
                      width={24}
                      height={24}
                      className="size-6 rounded-full"
                    />
                    <span className="truncate text-[11px]">@mainnet.design</span>
                    <span className="ml-auto text-[10px] text-[#9b9b9b]">▾</span>
                    <span className={rowHot ? "text-[#ef4428]" : "text-[#1a1a1a]"} aria-hidden>
                      ♥
                    </span>
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="min-w-0">
                <p className="text-[11px]">What user?</p>
                <div
                  className={`mt-1.5 flex h-7 items-center rounded-md border px-2 text-[11px] ${
                    inputFocused ? "border-[#ef4428]" : "border-[#e5e5e5]"
                  }`}
                >
                  {typed ? (
                    <span className="truncate text-[#1a1a1a]">
                      {typed}
                      <span className="ml-px inline-block h-3 w-px translate-y-px bg-[#1a1a1a] motion-safe:animate-pulse" />
                    </span>
                  ) : (
                    <span className="truncate text-[#9b9b9b]">instagram.com/profile or @profile</span>
                  )}
                </div>
                <p className="mt-2.5 text-[11px]">Import how many posts?</p>
                <div className="mt-1.5 grid h-7 grid-cols-3 items-center rounded-md border border-[#e5e5e5] px-3 text-[12px]">
                  <span>−</span>
                  <span className="text-center text-[11px]">{counter}</span>
                  <span className="text-right text-[#9b9b9b]">+</span>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-[9px] text-[#3a3a3a]">
                  <Mark src="/icons/info.svg" size={10} />
                  Posts will be imported chronologically
                </p>
                <p className="mt-2.5 text-[11px]">Preferences</p>
                <div className="mt-1.5 flex items-center gap-2 text-[11px]">
                  <CheckBox checked={ignoreReels} />
                  Ignore Reels
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[11px]">
                  <CheckBox checked={carousels} />
                  Import carousel images
                </div>
                <div className="mt-3 grid h-8 place-items-center rounded-md border border-[#0a0a0a] bg-gradient-to-b from-[#444] to-[#161616] text-[11px] text-white">
                  {importLabel}
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-1.5 self-start">
              {cells.map((src, index) =>
                src && index < filled ? (
                  <div key={src} className="relative aspect-square overflow-hidden rounded-[2px]">
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div key={`empty-${index}`} className="aspect-square rounded-[2px] bg-[#d5d5d5]" />
                ),
              )}
            </div>
          </div>

          <div className="mt-3 border-t border-[#e5e5e5] pt-2">
            <div className="flex items-center justify-between gap-2 text-[9px]">
              <p className="flex items-center gap-1">
                Follow us on
                <Mark src="/icons/instagram.svg" size={11} />
                <Mark src="/icons/linkedin.svg" size={11} />
                <Mark src="/icons/x.svg" size={11} />
              </p>
              <p className="flex items-center gap-1.5">
                Powered by
                <Image
                  src="/brand/mainnet.png"
                  alt="Mainnet"
                  width={372}
                  height={103}
                  className="h-3.5 w-auto"
                  style={{ width: "auto", height: "0.875rem" }}
                />
              </p>
            </div>
            <p className="mt-1 text-center text-[7px] leading-[1.35] text-[#3a3a3a]">
              Independent plugin. Not affiliated or partnered with Instagram or any other social
              network. Public profiles only; you are responsible for rights and each
              platform&apos;s terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export const heroPluginImages = personalPosts;
export const demoPluginImages = brandPosts;

import Image from "next/image";
import { ViewTransition, type CSSProperties } from "react";
import { cn } from "cn";
import type { Locale } from "@/i18n/config";
import type { Project, Shot } from "@/content/projects";

interface DeviceStageProps {
  project: Project;
  locale: Locale;
  preload?: boolean;
  /** "hero" stages span the page width, so they request larger images. */
  size?: "row" | "hero";
  className?: string;
}

const browserSizes = { row: "(min-width: 1024px) 640px, 90vw", hero: "(min-width: 1280px) 1100px, 92vw" };
const phoneSizes = { row: "(min-width: 1024px) 220px, 40vw", hero: "(min-width: 1024px) 320px, 45vw" };

/** Composes a project's cover shots into a browser, phone fan or browser + phone "duo". */
export function DeviceStage({ project, locale, preload = false, size = "row", className }: DeviceStageProps) {
  const browser = project.cover.find((shot) => shot.kind === "browser");
  const phones = project.cover.filter((shot) => shot.kind === "phone");
  const glow = { "--glow": project.brand } as CSSProperties;

  return (
    <ViewTransition name={`stage-${project.slug}`} share="morph" default="none">
      <div
        className={cn(
          "border-border bg-card before:via-foreground/15 relative isolate grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-2xl border before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:to-transparent",
          className,
        )}
        style={glow}
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(65%_60%_at_50%_70%,color-mix(in_oklch,var(--glow)_40%,transparent),transparent)]"
        />
        {browser && phones[0] ? (
          <Duo
            browser={browser}
            phone={phones[0]}
            url={project.links[0]?.label}
            locale={locale}
            preload={preload}
            size={size}
          />
        ) : browser ? (
          <BrowserFrame
            shot={browser}
            url={project.links[0]?.label}
            locale={locale}
            preload={preload}
            sizes={browserSizes[size]}
            className="w-[86%]"
          />
        ) : (
          <PhoneFan shots={phones} locale={locale} preload={preload} size={size} />
        )}
      </div>
    </ViewTransition>
  );
}

interface CompositionProps {
  locale: Locale;
  preload: boolean;
  size: "row" | "hero";
}

function Duo({
  browser,
  phone,
  url,
  locale,
  preload,
  size,
}: CompositionProps & { browser: Shot; phone: Shot; url?: string }) {
  return (
    <div className="relative w-[86%] -translate-x-[4%]">
      <BrowserFrame shot={browser} url={url} locale={locale} preload={preload} sizes={browserSizes[size]} />
      <PhoneFrame
        shot={phone}
        locale={locale}
        preload={preload}
        sizes={phoneSizes[size]}
        className="absolute -right-[10%] -bottom-[12%] w-[24%]"
      />
    </div>
  );
}

function PhoneFan({ shots, locale, preload, size }: CompositionProps & { shots: Shot[] }) {
  const [center, left, right] = shots;
  return (
    <div className="relative flex h-[92%] items-center justify-center">
      {left ? (
        <PhoneFrame
          shot={left}
          locale={locale}
          preload={preload}
          sizes={phoneSizes[size]}
          className="absolute h-[86%] -translate-x-[62%] -rotate-6 brightness-90"
        />
      ) : null}
      {right ? (
        <PhoneFrame
          shot={right}
          locale={locale}
          preload={preload}
          sizes={phoneSizes[size]}
          className="absolute h-[86%] translate-x-[62%] rotate-6 brightness-90"
        />
      ) : null}
      {center ? (
        <PhoneFrame
          shot={center}
          locale={locale}
          preload={preload}
          sizes={phoneSizes[size]}
          className="relative z-10 h-full"
        />
      ) : null}
    </div>
  );
}

export function BrowserFrame({
  shot,
  url,
  locale,
  preload = false,
  sizes = browserSizes.row,
  className,
}: {
  shot: Shot;
  url?: string;
  locale: Locale;
  preload?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "border-border bg-background overflow-hidden rounded-xl border shadow-2xl shadow-black/20",
        className,
      )}
    >
      <div className="border-border flex items-center gap-1.5 border-b px-3 py-2">
        <span className="bg-border size-2 rounded-full" />
        <span className="bg-border size-2 rounded-full" />
        <span className="bg-border size-2 rounded-full" />
        {url ? <span className="text-muted-foreground ml-3 truncate font-mono text-[10px]">{url}</span> : null}
      </div>
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt[locale]}
        preload={preload}
        sizes={sizes}
        className="block h-auto w-full"
      />
    </figure>
  );
}

export function PhoneFrame({
  shot,
  locale,
  preload = false,
  sizes = phoneSizes.row,
  className,
}: {
  shot: Shot;
  locale: Locale;
  preload?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "aspect-[9/19.5] overflow-hidden rounded-[1.6rem] border-[5px] border-neutral-900 bg-neutral-900 shadow-2xl ring-1 shadow-black/30 ring-white/10",
        className,
      )}
    >
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt[locale]}
        preload={preload}
        sizes={sizes}
        className="size-full rounded-[1.2rem] object-cover object-top"
      />
    </figure>
  );
}

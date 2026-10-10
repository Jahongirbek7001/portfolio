import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { profile } from "@/content/profile";
import { FadeUp, LineReveal } from "@/components/line-reveal";
import { LocalTime } from "@/components/local-time";
import { Magnetic } from "@/components/magnetic";
import { Accent } from "@/components/section-heading";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary["hero"] }) {
  return (
    <section className="container-page flex min-h-[88svh] flex-col justify-end pt-28 pb-14 md:min-h-svh md:pb-20">
      <FadeUp>
        <p className="text-kicker text-muted-foreground">{dict.kicker}</p>
      </FadeUp>

      <h1 className="text-display mt-6">
        <LineReveal lines={["Jahongir", "Xannazarov"]} startMs={120} />
      </h1>

      <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
        <FadeUp delayMs={420} className="md:col-span-7">
          <p className="text-foreground/90 max-w-xl text-xl leading-snug text-balance md:text-2xl">
            {dict.taglineBefore} <Accent>{dict.taglineAccent}</Accent> {dict.taglineAfter}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link
                href={`/${locale}#contact`}
                className="bg-primary text-primary-foreground inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-medium transition-[filter] hover:brightness-110"
              >
                {dict.getInTouch}
                <ArrowUpRight className="size-4" />
              </Link>
            </Magnetic>
            <Link
              href={`/${locale}#work`}
              className="border-border hover:bg-secondary inline-flex h-11 items-center gap-2 rounded-full border px-6 text-sm font-medium transition-colors"
            >
              {dict.viewWork}
              <ArrowDown className="size-4" />
            </Link>
          </div>
        </FadeUp>

        <FadeUp delayMs={560} className="md:col-span-5 md:justify-self-end">
          <dl className="text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs md:grid md:grid-cols-2 md:gap-x-8 md:text-right">
            <dt className="uppercase">{dict.localTime}</dt>
            <dd className="text-foreground">
              <LocalTime timeZone={profile.timeZone} locale={locale} /> · UTC+5
            </dd>
            <dt className="sr-only">Status</dt>
            <dd className="text-foreground flex basis-full items-center gap-2 md:col-span-2 md:justify-end">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {dict.status}
            </dd>
          </dl>
        </FadeUp>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "cn";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { localizedPath } from "@/i18n/routing";
import { useCommandMenu } from "@/components/providers";
import { ThemeToggle } from "@/components/theme-toggle";
import { ShortcutKey } from "@/components/shortcut-key";

interface SiteNavProps {
  locale: Locale;
  otherLocale: Locale;
  labels: Dictionary["nav"];
}

export function SiteNav({ locale, otherLocale, labels }: SiteNavProps) {
  const pathname = usePathname();
  const { setOpen } = useCommandMenu();
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setCompact(y > 120 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: `/${locale}#work`, label: labels.work },
    { href: `/${locale}#about`, label: labels.about },
    { href: `/${locale}#contact`, label: labels.contact },
  ];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="border-border bg-background/70 ease-out-expo pointer-events-auto flex items-center gap-1 rounded-full border p-1 shadow-lg shadow-black/5 backdrop-blur-xl transition-all duration-300"
      >
        <Link
          href={`/${locale}`}
          className="hover:text-primary rounded-full px-3 py-1.5 font-mono text-xs font-medium tracking-tight transition-colors"
        >
          JX<span className="sr-only"> — {labels.home}</span>
        </Link>

        <div
          className={cn(
            "ease-out-expo flex items-center gap-1 overflow-hidden transition-all duration-300",
            compact ? "max-w-0 opacity-0" : "max-w-[24rem] opacity-100",
          )}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground rounded-full px-2 py-1.5 text-[13px] whitespace-nowrap transition-colors sm:px-3 sm:text-sm"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <span aria-hidden className={cn("bg-border mx-1 hidden h-4 w-px sm:block", compact && "sm:hidden")} />

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="text-muted-foreground hover:bg-secondary hover:text-foreground flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm transition-colors"
        >
          <Search className="size-3.5 sm:hidden" />
          <span className="hidden font-mono text-xs sm:inline">
            <ShortcutKey /> K
          </span>
          <span className="sr-only">{labels.openMenu}</span>
        </button>

        <Link
          href={localizedPath(pathname, otherLocale)}
          hrefLang={otherLocale}
          title={labels.language}
          className="text-muted-foreground hover:bg-secondary hover:text-foreground rounded-full px-2.5 py-1.5 font-mono text-xs transition-colors"
          scroll={false}
        >
          {labels.languageShort}
          <span className="sr-only"> — {labels.language}</span>
        </Link>

        <ThemeToggle label={labels.theme} />
      </nav>
    </header>
  );
}

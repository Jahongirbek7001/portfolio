import type { Dictionary } from "@/i18n/dictionary";
import { ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";
import { ShortcutKey } from "@/components/shortcut-key";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="container-page border-border border-t py-10">
      <div className="text-muted-foreground flex flex-col gap-4 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2026 {profile.name} · {dict.footer.built}
        </p>
        <div className="flex items-center gap-6">
          <p className="hidden items-center gap-1.5 md:flex">
            {dict.footer.pressHint}
            <kbd className="border-border bg-card text-foreground rounded border px-1.5 py-0.5">
              <ShortcutKey /> K
            </kbd>
            {dict.footer.toOpen}
          </p>
          <a
            href="#main"
            className="text-foreground hover:text-primary inline-flex items-center gap-1.5 transition-colors"
          >
            {dict.footer.backToTop}
            <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/** Theme switch that reveals the new theme as a circle growing from the cursor. */
export function useThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();

  return (origin?: { x: number; y: number }) => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduceMotion) {
      setTheme(next);
      return;
    }

    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? window.innerHeight / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 600, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch((error: unknown) => {
        // A skipped transition still applies the theme; nothing to recover.
        if (error instanceof DOMException && error.name === "AbortError") return;
        throw error;
      });
  };
}

export function ThemeToggle({ label }: { label: string }) {
  const switchTheme = useThemeSwitch();

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(event) => switchTheme({ x: event.clientX, y: event.clientY })}
      className="text-muted-foreground hover:bg-secondary hover:text-foreground relative grid size-8 place-items-center rounded-full transition-colors"
    >
      <Sun className="size-4 scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute size-4 scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0" />
    </button>
  );
}

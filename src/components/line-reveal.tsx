import type { CSSProperties, ReactNode } from "react";
import { cn } from "cn";

type Delayed = CSSProperties & { "--delay": string };

const delay = (ms: number): Delayed => ({ "--delay": `${ms}ms` });

/** Each line rises from behind a clip once on load. Pure CSS, so it never waits for hydration. */
export function LineReveal({
  lines,
  className,
  startMs = 0,
}: {
  lines: string[];
  className?: string;
  startMs?: number;
}) {
  return (
    <span className={className}>
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-[0.08em]">
          <span className="intro-line block" style={delay(startMs + index * 80)}>
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}

export function FadeUp({
  children,
  delayMs = 0,
  className,
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  return (
    <div className={cn("intro-fade", className)} style={delay(delayMs)}>
      {children}
    </div>
  );
}

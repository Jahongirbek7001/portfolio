"use client";

import type { PointerEvent, ReactNode } from "react";

const MAX_DEGREES = 3;

function lean(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const px = (event.clientX - rect.left) / rect.width - 0.5;
  const py = (event.clientY - rect.top) / rect.height - 0.5;
  el.style.setProperty("--rx", `${(-py * MAX_DEGREES * 2).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(px * MAX_DEGREES * 2).toFixed(2)}deg`);
}

function reset(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--rx");
  event.currentTarget.style.removeProperty("--ry");
}

/** Leans its content toward a mouse pointer by at most 3°. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`motion-tilt ${className ?? ""}`} onPointerMove={lean} onPointerLeave={reset}>
      {children}
    </div>
  );
}

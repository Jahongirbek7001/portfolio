"use client";

import type { PointerEvent, ReactNode } from "react";

const STRENGTH = 0.25;

function pull(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${((event.clientX - rect.left - rect.width / 2) * STRENGTH).toFixed(1)}px`);
  el.style.setProperty("--my", `${((event.clientY - rect.top - rect.height / 2) * STRENGTH).toFixed(1)}px`);
}

function release(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--mx");
  event.currentTarget.style.removeProperty("--my");
}

/** Pulls its child gently toward a mouse pointer. Touch and keyboard are unaffected. */
export function Magnetic({ children }: { children: ReactNode }) {
  return (
    <div className="motion-magnetic inline-block" onPointerMove={pull} onPointerLeave={release}>
      {children}
    </div>
  );
}

"use client";

import { useRef, type ReactNode } from "react";
import * as m from "motion/react-m";
import { useMotionValue, useSpring } from "motion/react";

const spring = { stiffness: 260, damping: 30, mass: 0.6 };

/** Pulls its child gently toward the pointer. Pointer-only; touch and keyboard are unaffected. */
export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  return (
    <m.div
      ref={ref}
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * strength);
        y.set((event.clientY - rect.top - rect.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </m.div>
  );
}

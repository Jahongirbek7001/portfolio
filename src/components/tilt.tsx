"use client";

import type { ReactNode } from "react";
import * as m from "motion/react-m";
import { useMotionValue, useSpring } from "motion/react";

const spring = { stiffness: 260, damping: 30, mass: 0.6 };
const MAX_DEGREES = 3;

/** Leans its content toward a mouse pointer by at most 3°. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const rotateX = useSpring(useMotionValue(0), spring);
  const rotateY = useSpring(useMotionValue(0), spring);

  return (
    <m.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        rotateY.set(px * MAX_DEGREES * 2);
        rotateX.set(-py * MAX_DEGREES * 2);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      {children}
    </m.div>
  );
}

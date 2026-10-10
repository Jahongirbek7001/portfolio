"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useCommandMenu } from "@/components/providers";
import type { CommandPaletteProps } from "@/components/command-palette";

const CommandPalette = dynamic(() => import("@/components/command-palette"), { ssr: false });

/** Listens for ⌘K / Ctrl K and loads the palette's code only once it is first opened. */
export function CommandMenu(props: CommandPaletteProps) {
  const { open, setOpen } = useCommandMenu();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  if (open && !loaded) setLoaded(true);

  return loaded ? <CommandPalette {...props} /> : null;
}

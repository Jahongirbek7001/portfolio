"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";

interface CommandMenuState {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const CommandMenuContext = createContext<CommandMenuState | null>(null);

export function useCommandMenu(): CommandMenuState {
  const state = useContext(CommandMenuContext);
  if (!state) throw new Error("useCommandMenu must be used inside <Providers>");
  return state;
}

export function Providers({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const commandMenu = useMemo(() => ({ open, setOpen }), [open]);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <CommandMenuContext.Provider value={commandMenu}>
        {children}
        <Toaster position="bottom-center" />
      </CommandMenuContext.Provider>
    </ThemeProvider>
  );
}

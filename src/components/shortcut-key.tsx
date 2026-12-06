"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** "⌘" on Apple platforms, "Ctrl" elsewhere. */
export function ShortcutKey() {
  const isApple = useSyncExternalStore(
    subscribe,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => true,
  );
  return <>{isApple ? "⌘" : "Ctrl"}</>;
}

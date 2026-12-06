"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

/** Live clock in a fixed time zone. Renders a placeholder on the server. */
export function LocalTime({ timeZone, locale }: { timeZone: string; locale: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat(locale === "uz" ? "uz-UZ" : "en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(Date.now()),
    () => "--:--",
  );

  return (
    <time suppressHydrationWarning className="tabular-nums">
      {time}
    </time>
  );
}

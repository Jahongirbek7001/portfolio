import type { Metadata } from "next";
import { NotFoundView } from "@/components/not-found-view";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false },
};

/** Static localized 404. The proxy rewrites unknown URLs here with a 404 status. */
export default function LostPage() {
  return <NotFoundView />;
}

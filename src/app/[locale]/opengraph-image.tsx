import { ImageResponse } from "next/og";
import { getDictionaryFor } from "@/i18n/dictionary";
import { profile } from "@/content/profile";

export const alt = profile.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const dict = await getDictionaryFor((await params).locale);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "radial-gradient(70% 80% at 80% 100%, #0f3b40 0%, #0e1014 60%)",
        color: "#f2f3f5",
      }}
    >
      <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, color: "#8f96a3", textTransform: "uppercase" }}>
        {dict.hero.kicker}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 112,
          fontWeight: 600,
          letterSpacing: -5,
          lineHeight: 0.95,
        }}
      >
        <span>Jahongir</span>
        <span>Xannazarov</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#5fd7dd" }}>
        <span>Steppe Venture Builders</span>
        <span style={{ color: "#8f96a3" }}>Next.js · React · Expo</span>
      </div>
    </div>,
    size,
  );
}

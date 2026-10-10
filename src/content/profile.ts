export const profile = {
  name: "Jahongir Xannazarov",
  shortName: "Jahongir",
  email: "xannazarovjahongir@gmail.com",
  timeZone: "Asia/Tashkent",
  resume: "/resume.pdf",
  portrait: "/jahongir.jpg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  socials: [
    { label: "Telegram", handle: "@jahongir7001", href: "https://t.me/jahongir7001" },
    { label: "GitHub", handle: "Jahongirbek7001", href: "https://github.com/Jahongirbek7001" },
  ],
} as const;

export type SkillGroupKey = "web" | "mobile" | "backend" | "tooling";

export const skillGroups: Record<SkillGroupKey, string[]> = {
  web: [
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "TanStack Query",
    "TanStack Router",
    "Zustand",
    "Motion",
    "Vite",
  ],
  mobile: ["React Native", "Expo", "Expo Router", "Reanimated", "MMKV", "LiveKit", "Push notifications", "EAS"],
  backend: ["Django", "DRF", "FastAPI", "PostgreSQL", "Celery", "Redis", "LLM APIs"],
  tooling: ["Git", "Vitest", "Playwright", "Docker", "Vercel", "Figma"],
};

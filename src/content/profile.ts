export const profile = {
  name: "Jahongir Xannazarov",
  shortName: "Jahongir",
  email: "xannazarovjahongir@gmail.com",
  timeZone: "Asia/Tashkent",
  resume: "/resume.pdf",
  portrait: "/jahongir-portrait.jpg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  socials: [
    { label: "Telegram", handle: "@jahongir7001", href: "https://t.me/jahongir7001" },
    { label: "GitHub", handle: "Jahongirbek7001", href: "https://github.com/Jahongirbek7001" },
    {
      label: "LinkedIn",
      handle: "jahongir-xannazarov",
      href: "https://www.linkedin.com/in/jahongir-xannazarov-338805301",
    },
  ],
} as const;

export type SkillGroupKey = "web" | "mobile" | "backend" | "tooling";

export const skillGroups: Record<SkillGroupKey, string[]> = {
  web: [
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "shadcn/ui",
    "TanStack Query",
    "TanStack Router",
    "Zustand",
    "React Hook Form + Zod",
    "PWA & Web Push",
    "Vite",
  ],
  mobile: [
    "React Native",
    "Expo",
    "Expo Router",
    "Reanimated",
    "Skia",
    "MMKV",
    "LiveKit",
    "In-app purchases",
    "Push notifications",
    "EAS",
  ],
  backend: [
    "Python",
    "Django",
    "DRF",
    "FastAPI",
    "PostgreSQL",
    "pgvector",
    "Redis",
    "Celery",
    "Telegram bots",
    "Gemini & Vertex AI",
    "LLM APIs",
  ],
  tooling: ["Git", "GitHub Actions", "Docker", "Vitest", "Playwright", "Sentry", "PostHog", "Vercel", "Figma"],
};

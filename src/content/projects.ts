import type { Localized } from "@/i18n/config";

export type Platform = "web" | "mobile" | "web-mobile";

export type ShotKind = "phone" | "browser" | "square";

export interface Shot {
  src: string;
  width: number;
  height: number;
  kind: ShotKind;
  alt: Localized<string>;
}

export interface Decision {
  title: string;
  body: string;
}

export interface ProjectCopy {
  tagline: string;
  summary: string;
  role: string;
  period: string;
  problem: string;
  contributions: string[];
  decisions: Decision[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  name: string;
  year: string;
  platform: Platform;
  /** Brand colour used only for the soft glow behind the device stage. */
  brand: string;
  stack: string[];
  links: ProjectLink[];
  cover: Shot[];
  gallery: Shot[];
  copy: Localized<ProjectCopy>;
}

const phone = (slug: string, name: string, en: string, uz: string): Shot => ({
  src: `/work/${slug}/${name}.webp`,
  width: 720,
  height: 1280,
  kind: "phone",
  alt: { en, uz },
});

const browser = (slug: string, name: string, en: string, uz: string): Shot => ({
  src: `/work/${slug}/${name}.webp`,
  width: 1600,
  height: 1000,
  kind: "browser",
  alt: { en, uz },
});

const maryamScreens: Shot[] = [
  phone(
    "maryam",
    "screen-your-path",
    "Maryam onboarding: choosing a learning goal",
    "Maryam onboarding: o‘qish maqsadini tanlash",
  ),
  phone("maryam", "screen-ai-tutor", "Maryam AI tutor chat", "Maryam AI tutor suhbati"),
  phone(
    "maryam",
    "screen-private-session",
    "Maryam live private session with a teacher",
    "Maryam: ustoz bilan jonli shaxsiy dars",
  ),
  phone("maryam", "screen-your-teacher", "Maryam teacher match screen", "Maryam: ustoz tanlash ekrani"),
  phone("maryam", "screen-progress", "Maryam progress and streaks", "Maryam: natijalar va ketma-ket kunlar"),
  phone("maryam", "screen-welcome", "Maryam welcome screen", "Maryam kirish ekrani"),
];

const bunyodScreens: Shot[] = [
  phone(
    "bunyod",
    "screen-home",
    "Bunyod home: daily mission, XP and leaderboard",
    "Bunyod bosh sahifa: kunlik vazifa, XP va reyting",
  ),
  phone("bunyod", "screen-olim-ai", "Bunyod Olim AI mentor chat", "Bunyod: Olim AI mentor suhbati"),
  phone("bunyod", "screen-education", "Bunyod education tracks", "Bunyod ta’lim yo‘nalishlari"),
  phone("bunyod", "screen-leaderboard", "Bunyod national leaderboard", "Bunyod milliy reytingi"),
  phone("bunyod", "screen-startup", "Bunyod startup builder", "Bunyod: startap qurish bo‘limi"),
  phone("bunyod", "screen-welcome", "Bunyod welcome screen", "Bunyod kirish ekrani"),
];

const ieltsScreens: Shot[] = [
  browser("ieltsneon", "web-home", "IELTSNeon landing page", "IELTSNeon bosh sahifasi"),
  browser("ieltsneon", "web-features", "IELTSNeon feature overview", "IELTSNeon imkoniyatlari"),
  browser("ieltsneon", "web-steps", "IELTSNeon how it works", "IELTSNeon qanday ishlaydi"),
  browser(
    "ieltsneon",
    "web-compare",
    "IELTSNeon compared with traditional tutoring",
    "IELTSNeon va an’anaviy repetitorlik taqqoslovi",
  ),
];

const ieltsMobile: Shot = {
  src: "/work/ieltsneon/mobile-home.webp",
  width: 720,
  height: 1558,
  kind: "phone",
  alt: { en: "IELTSNeon on mobile", uz: "IELTSNeon mobil ko‘rinishi" },
};

const bridgeWeb = browser(
  "bridge-ai",
  "web-login",
  "Bridge AI executive dashboard sign-in",
  "Bridge AI boshqaruv paneliga kirish",
);

const bridgeMobile: Shot = {
  src: "/work/bridge-ai/mobile-login.webp",
  width: 720,
  height: 1558,
  kind: "phone",
  alt: { en: "Bridge AI on mobile", uz: "Bridge AI mobil ko‘rinishi" },
};

const bridgeBrand: Shot = {
  src: "/work/bridge-ai/brand-mockup.webp",
  width: 1600,
  height: 1067,
  kind: "square",
  alt: { en: "Bridge AI brand identity", uz: "Bridge AI brend identifikatsiyasi" },
};

const manzeelPhotos: Shot[] = [
  phone("manzeel", "photo-madina", "Manzeel onboarding: Madinah", "Manzeel onboarding: Madina"),
  phone("manzeel", "photo-dubai", "Manzeel onboarding: Dubai", "Manzeel onboarding: Dubay"),
  phone("manzeel", "photo-coast", "Manzeel onboarding: the coast", "Manzeel onboarding: dengiz sohili"),
];

const manzeelLogo: Shot = {
  src: "/work/manzeel/brand-logo.webp",
  width: 1200,
  height: 1200,
  kind: "square",
  alt: { en: "Manzeel logo — travel and booking platform", uz: "Manzeel logotipi — sayohat va bron platformasi" },
};

export const projects: Project[] = [
  {
    slug: "maryam",
    name: "Maryam",
    year: "2026",
    platform: "web-mobile",
    brand: "#c98a8f",
    stack: [
      "Expo",
      "React Native",
      "TypeScript",
      "LiveKit",
      "Reanimated",
      "Zustand",
      "Django",
      "Channels",
      "Stripe",
      "TanStack",
    ],
    links: [],
    cover: [maryamScreens[0], maryamScreens[1], maryamScreens[2]],
    gallery: maryamScreens,
    copy: {
      en: {
        tagline: "Arabic for women, with a teacher and an AI tutor.",
        summary:
          "A personal learning path, a matched teacher, a 24/7 AI tutor and live classes — one mobile app, one teacher portal, one API.",
        role: "Lead contributor across mobile, admin and API",
        period: "Jun 2026 — present",
        problem:
          "Women learning Arabic from zero rarely get a path built around them. Group courses move at one speed, and private teachers are hard to find and schedule. Maryam had to combine a personal plan, a verified teacher and always-on practice in a single product — and ship it to the App Store and Google Play.",
        contributions: [
          "Built the first complete backend from the PRD, then the mobile app and the admin and teacher panel on top of it.",
          "Live classroom end to end: LiveKit tokens and webhooks in the API, the learner’s mobile room, the teacher’s web portal, and automatic rejoin when the connection drops.",
          "Arabic A0 alphabet module with flashcards and write-by-hand steps that send the learner’s handwriting to her teacher.",
          "AI tutor with Uzbek support, session continuity and token-thrifty history; AI-generated quiz questions from pasted text or a .docx.",
          "Auth hardening: fixed a refresh-token deadlock on logout, iOS base64 padding and Apple sign-in verification.",
          "Store readiness: AI data-sharing consent gate and a remote paywall flag for App Review.",
        ],
        decisions: [
          {
            title: "Live video that survives bad networks",
            body: "Mobile connections in Uzbekistan drop often. Instead of sending the learner home when the room disconnects, the app keeps retrying and rejoins the same class, so a 10-second outage costs 10 seconds, not the lesson.",
          },
          {
            title: "AI that knows its budget",
            body: "Each learner has a daily token budget, and the tutor sends a compact history instead of the full chat. The backend also refuses to boot in production if the AI provider would silently fall back to a test stub.",
          },
          {
            title: "Store assets generated from code",
            body: "Play Store screenshots are SVG recreations of real screens, built from the app’s design tokens and rendered to PNG — one source for phone and tablet sizes, with right-to-left Arabic handled explicitly.",
          },
        ],
      },
      uz: {
        tagline: "Ayollar uchun arab tili — ustoz va AI tutor bilan.",
        summary:
          "Shaxsiy o‘quv yo‘li, mos ustoz, 24/7 AI tutor va jonli darslar — bitta mobil ilova, bitta ustoz portali, bitta API.",
        role: "Mobil, admin va API bo‘yicha asosiy ishlab chiquvchi",
        period: "2026-yil iyun — hozir",
        problem:
          "Arab tilini noldan o‘rganayotgan ayollarga kamdan-kam hollarda shaxsan ular uchun tuzilgan yo‘l taklif qilinadi. Guruh kurslari bir xil tezlikda yuradi, shaxsiy ustoz topish va vaqt kelishish esa qiyin. Maryam shaxsiy reja, tasdiqlangan ustoz va doimiy mashqni bitta mahsulotda birlashtirishi — va App Store hamda Google Play’ga chiqishi kerak edi.",
        contributions: [
          "PRD asosida birinchi to‘liq backend’ni, so‘ng uning ustida mobil ilova va admin/ustoz panelini qurdim.",
          "Jonli dars to‘liq: API’da LiveKit tokenlari va webhook’lar, o‘quvchining mobil xonasi, ustozning veb portali va aloqa uzilganda avtomatik qayta ulanish.",
          "Arab alifbosi A0 moduli: flashcard’lar va qo‘lda yozish bosqichlari — o‘quvchining yozuvi ustozga yuboriladi.",
          "O‘zbek tilini qo‘llaydigan, sessiyani davom ettiradigan va tokenlarni tejaydigan AI tutor; matn yoki .docx dan AI orqali test savollari yaratish.",
          "Autentifikatsiyani mustahkamlash: logout’dagi refresh-token deadlock’i, iOS base64 padding va Apple sign-in tekshiruvi tuzatildi.",
          "Store’ga tayyorlash: AI ma’lumot almashinuviga rozilik oynasi va App Review uchun masofadan boshqariladigan paywall.",
        ],
        decisions: [
          {
            title: "Yomon internetga chidaydigan jonli video",
            body: "O‘zbekistonda mobil aloqa tez-tez uziladi. Xona uzilganda o‘quvchini bosh sahifaga qaytarish o‘rniga ilova qayta urinib, o‘sha darsga qaytadan ulanadi — 10 soniyalik uzilish darsni emas, 10 soniyani yo‘qotadi.",
          },
          {
            title: "Byudjetini biladigan AI",
            body: "Har bir o‘quvchining kunlik token limiti bor, tutor esa butun suhbatni emas, ixcham tarixni yuboradi. Production’da AI provayder sezdirmay test stub’ga o‘tib qolsa, backend umuman ishga tushmaydi.",
          },
          {
            title: "Koddan yaratilgan store rasmlari",
            body: "Play Store skrinshotlari — ilovaning dizayn tokenlaridan yig‘ilgan real ekranlarning SVG nusxalari, PNG’ga render qilinadi. Telefon va planshet o‘lchamlari uchun bitta manba, arabcha o‘ngdan-chapga matn alohida hisobga olingan.",
          },
        ],
      },
    },
  },
  {
    slug: "ieltsneon",
    name: "IELTSNeon",
    year: "2026",
    platform: "web",
    brand: "#e5322d",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Motion",
      "Django",
      "Celery",
      "LLM APIs",
    ],
    links: [{ label: "ieltsneon.uz", href: "https://ieltsneon.uz" }],
    cover: [ieltsScreens[0], ieltsMobile],
    gallery: [...ieltsScreens, ieltsMobile],
    copy: {
      en: {
        tagline: "IELTS and CEFR exam prep, scored by AI.",
        summary:
          "Real-format practice tests and full mock exams with AI grading, AI explanations and a voiced AI coach — for students across Uzbekistan.",
        role: "Top contributor on the web app and admin dashboard",
        period: "Jul 2026 — present",
        problem:
          "IELTS candidates in Uzbekistan pay per hour for tutors and wait days for writing feedback. IELTSNeon needed to recreate the real exam — every question type, the timing, the audio — and grade Writing and Speaking with AI that students and teachers can trust.",
        contributions: [
          "Exam runtimes for all four skills: matching matrices, drag-and-drop word lists, flow-chart and table completion, text sizing, copy protection and a watermark.",
          "The Uzbek national Multilevel CEFR exam, end to end — from admin authoring in the API to the four-section student flow.",
          "AI results: root-cause analysis, slip-vs-gap badges and an error taxonomy; real AI grading wired into mock exam results.",
          "AI Coach: wrote the backend spec and built both ends — a voiced, step-by-step review of every wrong Reading and Listening answer.",
          "Payme and Click checkout, the landing page and auth flows.",
          "Admin dashboard: AI-assisted question import and a per-section AI model editor.",
        ],
        decisions: [
          {
            title: "Let the server find the quote",
            body: "LLMs miscount character offsets. The AI returns the quoted evidence, and the server finds its position in the passage before highlighting — so highlights land on the right sentence every time.",
          },
          {
            title: "The answer key is the source of truth",
            body: "AI explains answers; it never decides them. Correct answers come from the database, each section can route to a different model, and an auditor pass marks a result as provisional when a component is missing.",
          },
          {
            title: "A coach that is cheap to replay",
            body: "One LLM call per wrong answer, cached by question, answer, language, prompt version and source hash; text-to-speech per segment with prefetching and a text fallback.",
          },
        ],
      },
      uz: {
        tagline: "AI baholaydigan IELTS va CEFR tayyorgarligi.",
        summary:
          "Haqiqiy formatdagi mashq testlari va to‘liq mock imtihonlar — AI baholash, AI tushuntirish va ovozli AI coach bilan, butun O‘zbekiston talabalari uchun.",
        role: "Veb ilova va admin panelda eng ko‘p hissa qo‘shgan ishlab chiquvchi",
        period: "2026-yil iyul — hozir",
        problem:
          "O‘zbekistondagi IELTS nomzodlari repetitorga soatbay pul to‘laydi va writing bo‘yicha fikr-mulohazani kunlab kutadi. IELTSNeon haqiqiy imtihonni — har bir savol turini, vaqtni, audioni — qayta yaratishi va Writing hamda Speaking’ni talaba va ustozlar ishonadigan AI bilan baholashi kerak edi.",
        contributions: [
          "To‘rt ko‘nikma uchun imtihon muhiti: matching matritsalari, drag-and-drop so‘z ro‘yxatlari, flow-chart va jadval to‘ldirish, shrift o‘lchami, nusxa olishdan himoya va watermark.",
          "O‘zbekiston milliy Multilevel CEFR imtihoni to‘liq — API’dagi admin kontent kiritishdan to‘rt bo‘limli talaba oqimigacha.",
          "AI natijalari: xatoning asl sababi tahlili, “tasodifiy xato / bilim bo‘shlig‘i” belgilari va xatolar taksonomiyasi; mock natijalariga haqiqiy AI baholash ulandi.",
          "AI Coach: backend spetsifikatsiyasini yozdim va ikkala tomonini qurdim — Reading va Listening’dagi har bir xato javobni ovozli, bosqichma-bosqich tahlil qilish.",
          "Payme va Click orqali to‘lov, landing sahifa va autentifikatsiya.",
          "Admin panel: AI yordamida savollarni import qilish va har bir bo‘lim uchun AI model tanlash.",
        ],
        decisions: [
          {
            title: "Iqtibosni server topsin",
            body: "LLM’lar belgilar o‘rnini noto‘g‘ri sanaydi. AI iqtibos keltiradi, server esa uni matndan topib, keyin belgilaydi — shuning uchun highlight har doim to‘g‘ri gapga tushadi.",
          },
          {
            title: "To‘g‘ri javob — bazadan",
            body: "AI javobni tushuntiradi, lekin hal qilmaydi. To‘g‘ri javoblar bazadan olinadi, har bir bo‘lim alohida modelga yo‘naltirilishi mumkin, auditor bosqichi esa biror qism yetishmasa natijani “dastlabki” deb belgilaydi.",
          },
          {
            title: "Qayta ko‘rish arzon bo‘lgan coach",
            body: "Har bir xato javobga bitta LLM chaqiruvi — savol, javob, til, prompt versiyasi va manba hash’i bo‘yicha keshlanadi; nutq sintezi bo‘laklab, oldindan yuklab olinadi, matnli zaxira variant ham bor.",
          },
        ],
      },
    },
  },
  {
    slug: "bridge-ai",
    name: "Bridge AI",
    year: "2026",
    platform: "web-mobile",
    brand: "#1e9bf0",
    stack: [
      "React 19",
      "Vite",
      "TypeScript",
      "TanStack Router",
      "PWA",
      "Web Push",
      "Expo",
      "Reanimated",
      "FlashList",
      "FastAPI",
    ],
    links: [{ label: "bridge-ai.io", href: "https://www.bridge-ai.io" }],
    cover: [bridgeWeb, bridgeMobile],
    gallery: [bridgeBrand, bridgeWeb, bridgeMobile],
    copy: {
      en: {
        tagline: "Business intelligence with an AI copilot.",
        summary:
          "POS and finance data, inventory and staff attendance in one bilingual dashboard and mobile app — with an AI copilot that explains what happened and what to do next.",
        role: "Main author of the dashboard; sole author of the mobile app",
        period: "Jun — Sep 2026",
        problem:
          "Owners of multi-branch businesses juggle POS exports, spreadsheets and paper attendance sheets. Bridge AI had to put sales, finance, stock and people on one screen, in English and Arabic, and answer “what should I do about it?” — not just show charts.",
        contributions: [
          "Designed and built the executive dashboard: business health, needs-attention list, branch performance and hand-built SVG charts with draw-in animation.",
          "AI Copilot at the centre: streamed answers with sources and follow-ups; suggested actions open pre-filled forms for alerts, schedules and exports.",
          "Attendance: a real camera QR scanner that works on iOS Safari, geofenced check-in, a live roster and shift-end push reminders.",
          "Installable PWA with offline caching and Web Push.",
          "The entire Expo mobile app: real-time roster, daily hours, weekly and monthly attendance.",
          "Reorganised 39 flat screen files into feature modules and split the API layer by domain.",
        ],
        decisions: [
          {
            title: "Honest numbers over pretty ones",
            body: "We removed fake trend arrows and demo figures. The Data Sources screen shows last sync and records received separately — which is how the team discovered a POS feed had been empty for days.",
          },
          {
            title: "AI suggests, people decide",
            body: "The copilot never writes data. Its recommended actions only pre-fill a form, so a person always reviews and confirms.",
          },
          {
            title: "Streaming that survives split chunks",
            body: "Copilot answers arrive over server-sent events. A line-buffered parser handles payloads split across network reads, with tests that cut messages at every boundary.",
          },
        ],
      },
      uz: {
        tagline: "AI kopilotli biznes-analitika.",
        summary:
          "POS va moliya ma’lumotlari, ombor va xodimlar davomati bitta ikki tilli dashboard va mobil ilovada — nima bo‘lganini va keyin nima qilish kerakligini tushuntiradigan AI kopilot bilan.",
        role: "Dashboard’ning asosiy muallifi; mobil ilovaning yagona muallifi",
        period: "2026-yil iyun — sentyabr",
        problem:
          "Ko‘p filialli biznes egalari POS eksportlari, jadvallar va qog‘oz davomat varaqlari orasida qoladi. Bridge AI savdo, moliya, ombor va xodimlarni bitta ekranga, ingliz va arab tillarida jamlashi hamda faqat grafik ko‘rsatish emas, “endi nima qilay?” degan savolga javob berishi kerak edi.",
        contributions: [
          "Boshqaruv dashboard’ini loyihalab qurdim: biznes salomatligi, e’tibor talab qiladigan holatlar, filiallar natijasi va animatsiyali qo‘lda yozilgan SVG grafiklar.",
          "Markazda AI Kopilot: manbalari va keyingi savollari bilan oqimli javoblar; tavsiya qilingan amallar ogohlantirish, jadval va eksport uchun oldindan to‘ldirilgan formalarni ochadi.",
          "Davomat: iOS Safari’da ham ishlaydigan kamera QR skaneri, geozona bo‘yicha check-in, jonli ro‘yxat va smena tugashi haqida push eslatmalar.",
          "O‘rnatiladigan PWA — oflayn kesh va Web Push bilan.",
          "Butun Expo mobil ilovasi: real vaqtdagi ro‘yxat, kunlik soatlar, haftalik va oylik davomat.",
          "39 ta tartibsiz ekran faylini funksional modullarga ajratdim va API qatlamini domenlar bo‘yicha bo‘ldim.",
        ],
        decisions: [
          {
            title: "Chiroyli emas, halol raqamlar",
            body: "Soxta trend strelkalari va demo raqamlarni olib tashladik. Data Sources ekrani oxirgi sinxronlash va qabul qilingan yozuvlarni alohida ko‘rsatadi — jamoa POS oqimi bir necha kundan beri bo‘sh ekanini aynan shu orqali bildi.",
          },
          {
            title: "AI taklif qiladi, odam hal qiladi",
            body: "Kopilot hech qachon ma’lumot yozmaydi. Uning tavsiyalari faqat formani to‘ldiradi — tasdiqlashni har doim odam qiladi.",
          },
          {
            title: "Bo‘linib kelgan oqimga chidamli",
            body: "Kopilot javoblari server-sent events orqali keladi. Satrlarni buferlaydigan parser tarmoqda bo‘linib kelgan ma’lumotni to‘g‘ri yig‘adi — testlar xabarni har bir chegarada kesib tekshiradi.",
          },
        ],
      },
    },
  },
  {
    slug: "manzeel",
    name: "Manzeel",
    year: "2026",
    platform: "web-mobile",
    brand: "#ff6600",
    stack: [
      "Expo",
      "Expo Router",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "MMKV",
      "React",
      "TanStack Table",
      "Django",
      "Sentry",
    ],
    links: [],
    cover: manzeelPhotos,
    gallery: [manzeelLogo, ...manzeelPhotos],
    copy: {
      en: {
        tagline: "A travel marketplace, from search to boarding pass.",
        summary:
          "Independent tour operators list packages; travellers find, book, pay in parts and manage their trips — with a multi-tenant admin panel behind it.",
        role: "Co-developer across the mobile app, admin panel and API",
        period: "Jun — Sep 2026",
        problem:
          "Booking a tour in Uzbekistan still means phone calls, cash and documents passed around in messengers. Manzeel had to let dozens of independent operators sell on one platform — each seeing only their own data — while travellers book, pay and receive tickets in one app.",
        contributions: [
          "Travel documents across all three repos: operators issue tickets and documents, travellers see them inside the trip.",
          "Payments: a balance plan for paying in parts, referral bonus opt-in, payment deadlines, and the refund amount shown before a cancellation.",
          "Rebuilt the admin dashboard with the new orange design system and full Uzbek, Russian and English localisation.",
          "Promo codes, broadcasts, referral ledger and the document queue — admin UI and API.",
          "Closed 82 dependency audit findings and added real per-operator data scoping.",
          "Persisted rotated refresh tokens and stopped network failures from hiding behind a generic error.",
        ],
        decisions: [
          {
            title: "Show the refund before the cancel button",
            body: "Travellers see exactly how much they get back before they confirm, instead of discovering it afterwards. Fewer support tickets, fewer surprises.",
          },
          {
            title: "Tenancy by default",
            body: "Every operator query goes through the same scoping layer, so a new admin page cannot accidentally show another firm’s bookings.",
          },
          {
            title: "Schemas that bend, not break",
            body: "The API evolved weekly. Zod schemas tolerate nullable and newly added enum values, so a backend change degrades a field instead of crashing a page.",
          },
        ],
      },
      uz: {
        tagline: "Qidiruvdan bortga chiqish taloniga qadar — sayohat marketpleysi.",
        summary:
          "Mustaqil turoperatorlar paketlarni joylaydi; sayohatchilar topadi, bron qiladi, bo‘lib to‘laydi va safarlarini boshqaradi — ortida multi-tenant admin panel.",
        role: "Mobil ilova, admin panel va API bo‘yicha hammuallif",
        period: "2026-yil iyun — sentyabr",
        problem:
          "O‘zbekistonda tur bron qilish hamon qo‘ng‘iroqlar, naqd pul va messenjerlarda yuborilgan hujjatlardan iborat. Manzeel o‘nlab mustaqil operatorlarga bitta platformada sotish imkonini berishi — har biri faqat o‘z ma’lumotini ko‘rishi — va sayohatchilar bitta ilovada bron qilib, to‘lab, chipta olishlari kerak edi.",
        contributions: [
          "Uchala repoda sayohat hujjatlari: operatorlar chipta va hujjat beradi, sayohatchi ularni safar ichida ko‘radi.",
          "To‘lovlar: bo‘lib to‘lash rejasi, referal bonus, to‘lov muddatlari va bekor qilishdan oldin qaytariladigan summani ko‘rsatish.",
          "Admin dashboard’ni yangi to‘q sariq dizayn tizimi va to‘liq o‘zbek, rus, ingliz lokalizatsiyasi bilan qayta qurdim.",
          "Promokodlar, ommaviy xabarlar, referal hisobi va hujjatlar navbati — admin UI va API.",
          "82 ta bog‘liqlik zaifligini yopdim va operatorlar bo‘yicha haqiqiy ma’lumot ajratishni qo‘shdim.",
          "Yangilangan refresh token saqlanadigan qilindi; tarmoq xatolari umumiy xabar ortida yashirinmaydigan bo‘ldi.",
        ],
        decisions: [
          {
            title: "Qaytariladigan summa — bekor qilish tugmasidan oldin",
            body: "Sayohatchi qancha pul qaytishini tasdiqlashdan oldin aniq ko‘radi, keyin emas. Kamroq murojaat, kamroq kutilmagan holat.",
          },
          {
            title: "Standart bo‘yicha tenancy",
            body: "Har bir operator so‘rovi bitta umumiy filtr qatlamidan o‘tadi — yangi admin sahifa tasodifan boshqa firmaning bronlarini ko‘rsata olmaydi.",
          },
          {
            title: "Sinmaydigan, egiluvchan sxemalar",
            body: "API har hafta o‘zgarib turdi. Zod sxemalari null va yangi enum qiymatlarni ko‘taradi — backend o‘zgarishi sahifani buzmaydi, faqat bitta maydonga ta’sir qiladi.",
          },
        ],
      },
    },
  },
  {
    slug: "bunyod",
    name: "Bunyod",
    year: "2026",
    platform: "mobile",
    brand: "#d4a24c",
    stack: [
      "Expo",
      "React Native",
      "TypeScript",
      "Expo Router",
      "TanStack Query",
      "Zustand",
      "expo-video",
      "Django",
      "Gemini",
    ],
    links: [],
    cover: [bunyodScreens[0], bunyodScreens[1], bunyodScreens[3]],
    gallery: bunyodScreens,
    copy: {
      en: {
        tagline: "A gamified school for young founders.",
        summary:
          "Video lessons, XP and levels, a national leaderboard, an AI mentor called Olim and tools to build a real startup — in Uzbek, on your phone.",
        role: "Co-developer on the mobile app, with API work",
        period: "Jun — Aug 2026",
        problem:
          "Young people in Uzbekistan who want to start a business have few places to learn by doing. Bunyod turns entrepreneurship into a daily habit — missions, streaks and a mentor in your pocket — and had to pass App Store review with payments and AI on board.",
        contributions: [
          "Rolled out the new design across home, profile and edit-profile screens.",
          "Wired sponsor donations to real Click and Payme checkout.",
          "App Store compliance: pricing hidden on iOS via a remote flag, account deletion, and precise permission purpose strings.",
          "Video lessons from YouTube, Vimeo or uploads; quizzes unlock only after the video.",
          "Gemini-based AI layer, community moderation and quiz localisation on the API.",
        ],
        decisions: [
          {
            title: "Where should the AI run?",
            body: "We moved AI calls to the client for speed, measured the trade-off — an exposed API key — and moved them back behind the backend. Documented in a playbook so the next product starts from the right answer.",
          },
          {
            title: "Fixing review rejections at the source",
            body: "Permission purpose strings are defined once in the app config, so they cannot drift between builds; unused permissions were removed instead of explained.",
          },
        ],
      },
      uz: {
        tagline: "Yosh tadbirkorlar uchun o‘yin shaklidagi maktab.",
        summary:
          "Video darslar, XP va darajalar, milliy reyting, Olim ismli AI mentor va haqiqiy startap qurish vositalari — o‘zbek tilida, telefoningizda.",
        role: "Mobil ilova bo‘yicha hammuallif, API’da ham ishlaganman",
        period: "2026-yil iyun — avgust",
        problem:
          "O‘zbekistonda biznes boshlamoqchi bo‘lgan yoshlar amalda o‘rganadigan joy kam. Bunyod tadbirkorlikni kundalik odatga aylantiradi — vazifalar, ketma-ket kunlar va cho‘ntakdagi mentor — va to‘lovlar hamda AI bilan App Store tekshiruvidan o‘tishi kerak edi.",
        contributions: [
          "Bosh sahifa, profil va profilni tahrirlash ekranlariga yangi dizaynni joriy qildim.",
          "Homiylik xayriyalarini haqiqiy Click va Payme to‘loviga uladim.",
          "App Store talablari: iOS’da narxlar masofaviy flag orqali yashiriladi, akkauntni o‘chirish va aniq ruxsat izohlari.",
          "YouTube, Vimeo yoki yuklangan videodan darslar; test faqat videodan keyin ochiladi.",
          "API’da Gemini asosidagi AI qatlami, hamjamiyat moderatsiyasi va testlar lokalizatsiyasi.",
        ],
        decisions: [
          {
            title: "AI qayerda ishlashi kerak?",
            body: "Tezlik uchun AI chaqiruvlarini klientga ko‘chirdik, narxini o‘lchadik — ochiq qolgan API kalit — va yana backend ortiga qaytardik. Keyingi mahsulot to‘g‘ri javobdan boshlashi uchun hammasi playbook’da yozilgan.",
          },
          {
            title: "Review rad etishlarini ildizidan tuzatish",
            body: "Ruxsat izohlari ilova konfiguratsiyasida bir marta yoziladi, shuning uchun build’lar orasida farq qilmaydi; ishlatilmaydigan ruxsatlar izohlanmadi — olib tashlandi.",
          },
        ],
      },
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

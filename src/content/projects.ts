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

/** Store screenshots exported at 1284×2778, scaled to the 720px phone frame. */
const tallPhone = (slug: string, name: string, en: string, uz: string): Shot => ({
  src: `/work/${slug}/${name}.webp`,
  width: 720,
  height: 1558,
  kind: "phone",
  alt: { en, uz },
});

/** Captures at 360×780 CSS px, 2× density. */
const capturedPhone = (slug: string, name: string, en: string, uz: string): Shot => ({
  src: `/work/${slug}/${name}.webp`,
  width: 720,
  height: 1560,
  kind: "phone",
  alt: { en, uz },
});

const doctrProWeb = browser(
  "doctr",
  "web-pro",
  "Doctr Pro landing with a live demo of the doctor app",
  "Doctr Pro landing sahifasi va shifokor ilovasining jonli demosi",
);
const doctrOneWeb = browser(
  "doctr",
  "web-one",
  "Doctr One landing: family medications in one app",
  "Doctr One landing sahifasi: butun oila dorilari bitta ilovada",
);
const doctrScreens: Shot[] = [
  tallPhone(
    "doctr",
    "screen-today",
    "Doctr One today: adherence and dose schedule",
    "Doctr One: bugungi qabul va dori jadvali",
  ),
  tallPhone("doctr", "screen-medications", "Doctr One medication list", "Doctr One dorilar ro‘yxati"),
  tallPhone("doctr", "screen-sos", "Doctr One SOS alert to the family", "Doctr One: oilaga SOS xabari"),
  tallPhone(
    "doctr",
    "screen-doctor",
    "Doctr One: summaries from my doctor",
    "Doctr One: shifokorimdan kelgan xulosalar",
  ),
];

const doctrExpertScreens: Shot[] = [
  capturedPhone(
    "doctr-expert",
    "screen-answer",
    "DOCTR.EXPERT answer with world and Uzbekistan standards and cited sources",
    "DOCTR.EXPERT javobi: jahon va O‘zbekiston standarti, manbalar bilan",
  ),
  capturedPhone(
    "doctr-expert",
    "screen-home",
    "DOCTR.EXPERT web app: scenarios and new case",
    "DOCTR.EXPERT veb ilovasi: ssenariylar va yangi holat",
  ),
];

const contentorScreens: Shot[] = [
  browser("contentor", "web-home", "Contentor AI landing page", "Contentor AI bosh sahifasi"),
  browser(
    "contentor",
    "web-formats",
    "Contentor AI video formats and credit prices",
    "Contentor AI video turlari va kredit narxlari",
  ),
];

const sokinScreens: Shot[] = [
  capturedPhone(
    "sokin",
    "screen-home",
    "Sokin home: attention score and screen time",
    "Sokin bosh sahifa: diqqat balli va ekran vaqti",
  ),
  capturedPhone("sokin", "screen-summary", "Sokin daily summary", "Sokin kunlik xulosasi"),
  capturedPhone("sokin", "screen-choose-mode", "Sokin: choosing a focus mode", "Sokin: fokus rejimini tanlash"),
  capturedPhone("sokin", "screen-welcome", "Sokin welcome screen", "Sokin kirish ekrani"),
];

const tradebridgeScreens: Shot[] = [
  browser("tradebridge", "web-dashboard", "TradeBridge buyer procurement dashboard", "TradeBridge xaridor dashboard’i"),
  browser(
    "tradebridge",
    "web-deal-room",
    "TradeBridge deal room with a nine-step settlement pipeline",
    "TradeBridge deal room: to‘qqiz bosqichli bitim jarayoni",
  ),
  browser(
    "tradebridge",
    "web-offers",
    "TradeBridge offer comparison and deal scoring",
    "TradeBridge takliflarni solishtirish va baholash",
  ),
];

export const projects: Project[] = [
  {
    slug: "doctr",
    name: "Doctr",
    year: "2026",
    platform: "web-mobile",
    brand: "#1f6b45",
    stack: [
      "Expo",
      "React Native",
      "TypeScript",
      "Next.js 16",
      "TanStack Query",
      "Django",
      "Celery",
      "Gemini",
      "Skia",
      "StoreKit 2",
      "Sentry",
    ],
    links: [
      { label: "doctr.pro", href: "https://doctr.pro" },
      { label: "doctr.one", href: "https://doctr.one" },
      { label: "App Store", href: "https://apps.apple.com/us/app/doctr-one-pill-reminder/id6774884026" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.doctrone.app" },
    ],
    cover: [doctrProWeb, doctrScreens[0]],
    gallery: [doctrProWeb, doctrOneWeb, ...doctrScreens],
    copy: {
      en: {
        tagline: "An AI scribe for doctors and a medication companion for families.",
        summary:
          "Doctr Pro listens to the visit and drafts the medical record; Doctr One reminds patients to take their medicine, tracks vitals and alerts the family — two apps, a doctor cabinet, an admin panel and one API.",
        role: "Core engineer across the mobile app, doctor cabinet, admin and API",
        period: "Sep 2026 — present",
        problem:
          "Doctors in Uzbekistan spend a large part of every visit typing notes instead of looking at the patient, and patients — often elderly — forget doses at home. Doctr had to turn a spoken conversation into a signed record in Uzbek, Russian or English, deliver the doctor’s plan to the patient’s phone and keep the family in the loop, then pass App Store and Google Play review with subscriptions on board.",
        contributions: [
          "Visit recording with checkpoints: new audio is transcribed once and the draft is rebuilt while the doctor is still talking; after each checkpoint the AI asks about the parts of the record that are still empty.",
          "Records written in the language of the conversation, and a patient summary built from the signed note in the patient’s own app language — shareable as a picture.",
          "Doctr One patient app: medication cards with stock and low-stock alerts, a full-screen alarm that waits out a phone call, Take and Skip from a locked phone with offline sync, vitals with a blood-pressure diary and statistics.",
          "Billing end to end: App Store subscriptions with StoreKit 2 and Server Notifications V2, card payments for recording minutes through Via with an SMS code, checked by webhook and every five minutes.",
          "Doctor cabinet in Next.js: live visit panel, record template editor, patient pages with charts and missed doses, connected devices with remote sign-out; Uzbek documents ready to copy into DMED.",
          "Admin panel: AI cost per visit in dollars and sums with a daily exchange-rate history, model prices refreshed from the public price list, finance journal, feature flags and named audit logs.",
        ],
        decisions: [
          {
            title: "Draft while the doctor is still talking",
            body: "Instead of transcribing an hour of audio at the end, the recording is cut into checkpoints. Each one transcribes only the new audio and updates the draft, so the record is almost ready when the visit ends.",
          },
          {
            title: "Charge only for what was delivered",
            body: "Minutes are taken when the final draft is ready and never when it fails. Purchases are confirmed against the payment provider twice — by webhook and by a five-minute check — so a lost callback never loses a doctor’s money.",
          },
          {
            title: "An alarm that respects real life",
            body: "The medication alarm holds during a phone call and rings afterwards, and Take/Skip is saved before the alarm closes over a locked screen — then synced with retries when the phone is back online.",
          },
        ],
      },
      uz: {
        tagline: "Shifokorlar uchun AI yozuvchi va oilalar uchun dori yordamchisi.",
        summary:
          "Doctr Pro qabul suhbatini tinglab, tibbiy hujjat qoralamasini yozadi; Doctr One bemorga dori ichishni eslatadi, hayotiy ko‘rsatkichlarni kuzatadi va oilani ogohlantiradi — ikki ilova, shifokor kabineti, admin panel va bitta API.",
        role: "Mobil ilova, shifokor kabineti, admin va API bo‘yicha asosiy muhandis",
        period: "2026-yil sentyabr — hozir",
        problem:
          "O‘zbekistonda shifokorlar qabul vaqtining katta qismini bemorga emas, klaviaturaga qarab o‘tkazadi, uydagi bemorlar — ko‘pincha keksalar — esa dorini unutadi. Doctr og‘zaki suhbatni o‘zbek, rus yoki ingliz tilida imzolangan hujjatga aylantirishi, shifokor rejasini bemor telefoniga yetkazishi, oilani xabardor qilishi va obunalar bilan App Store hamda Google Play tekshiruvidan o‘tishi kerak edi.",
        contributions: [
          "Checkpoint’li qabul yozuvi: yangi audio bir marta transkripsiya qilinadi va shifokor gapirib turgan paytda qoralama qayta quriladi; har bir checkpoint’dan keyin AI hujjatning bo‘sh qismlari haqida savol beradi.",
          "Hujjat suhbat tilida yoziladi, bemor xulosasi esa imzolangan hujjatdan bemorning ilova tilida tuziladi — rasm sifatida ulashish mumkin.",
          "Doctr One bemor ilovasi: zaxira va “tugayapti” ogohlantirishli dori kartalari, telefon qo‘ng‘irog‘i tugashini kutadigan to‘liq ekranli signal, qulflangan telefondan Ichdim/O‘tkazdim va oflayn sinxronlash, qon bosimi kundaligi va statistika.",
          "To‘lovlar to‘liq: StoreKit 2 va Server Notifications V2 bilan App Store obunalari, Via orqali SMS kodli karta to‘lovi bilan yozuv daqiqalarini sotib olish — webhook va har 5 daqiqalik tekshiruv bilan.",
          "Next.js’da shifokor kabineti: jonli qabul paneli, hujjat shabloni muharriri, grafik va o‘tkazib yuborilgan dozalar bilan bemor sahifasi, ulangan qurilmalar va masofadan chiqarish; o‘zbekcha hujjatni DMED’ga nusxalash.",
          "Admin panel: har bir qabulning AI narxi dollar va so‘mda, kunlik kurs tarixi, ochiq narxlar ro‘yxatidan yangilanadigan model narxlari, moliya jurnali, feature flag’lar va ismli audit log.",
        ],
        decisions: [
          {
            title: "Shifokor gapirayotganda qoralama tayyor",
            body: "Bir soatlik audioni oxirida transkripsiya qilish o‘rniga yozuv checkpoint’larga bo‘linadi. Har biri faqat yangi audioni o‘girib, qoralamani yangilaydi — qabul tugaganda hujjat deyarli tayyor bo‘ladi.",
          },
          {
            title: "Faqat bajarilgan ish uchun to‘lov",
            body: "Daqiqalar yakuniy qoralama tayyor bo‘lganda yechiladi, xato bo‘lsa — yechilmaydi. Xaridlar to‘lov provayderi bilan ikki marta tekshiriladi — webhook va 5 daqiqalik tekshiruv — shuning uchun yo‘qolgan callback shifokor pulini yo‘qotmaydi.",
          },
          {
            title: "Hayotni hisobga oladigan signal",
            body: "Dori signali telefon suhbati paytida kutib turadi va keyin chaladi; Ichdim/O‘tkazdim signal qulflangan ekranda yopilishidan oldin saqlanadi va internet qaytganda qayta urinib sinxronlanadi.",
          },
        ],
      },
    },
  },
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
    slug: "doctr-expert",
    name: "DOCTR.EXPERT",
    year: "2026",
    platform: "web-mobile",
    brand: "#0f766e",
    stack: [
      "FastAPI",
      "Python",
      "aiogram 3",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Vertex AI",
      "Gemini",
      "Next.js",
      "TypeScript",
      "WeasyPrint",
    ],
    links: [{ label: "Telegram bot", href: "https://t.me/doctr_expert_bot" }],
    cover: doctrExpertScreens,
    gallery: doctrExpertScreens,
    copy: {
      en: {
        tagline: "Evidence-based medicine in a doctor’s pocket.",
        summary:
          "A clinical decision support assistant for doctors — a Telegram bot and a web app that answer clinical questions from PubMed, Europe PMC, OpenFDA and other open sources, with every claim linked to its evidence.",
        role: "Sole engineer — API, Telegram bot and web app (freelance)",
        period: "Nov 2026 — present",
        problem:
          "Doctors in Central Asia rarely have time to search the literature during a shift, and general chatbots answer confidently without sources. DOCTR.EXPERT had to give a fast, cited answer in Uzbek or Russian, respect the national standard where it differs from the world one, and never send a patient’s identity to an outside AI.",
        contributions: [
          "Answer pipeline over open sources — PubMed, Europe PMC, OpenFDA, Semantic Scholar, NCBI Bookshelf and Crossref — with routing by complexity and per-task model chains editable from the admin panel.",
          "Thirteen deterministic clinical calculators whose results join the answer as cited evidence, with physician-approved interpretation bands.",
          "Uzbekistan regional standard as a cited, versioned item next to the world answer, deterministic Central Asia safety checks and an evaluation suite of trap cases.",
          "Web app: threads with history and follow-up questions, scenario forms and live answer streams that resume after a dropped connection; installable as a PWA and covered by end-to-end tests.",
          "A4 PDF artefacts — patient handouts and clinical forms — rendered with WeasyPrint and delivered as signed downloads in both the bot and the web app.",
          "Four languages including Uzbek Cyrillic across the bot, web, PDFs and scenarios, with a one-tap translation of any answer.",
        ],
        decisions: [
          {
            title: "Patient data never leaves the server",
            body: "A local anonymiser strips names, phones, addresses and other identifiers before anything reaches the language model. Only the cleaned question goes to Gemini, and only an anonymous English query goes to the sources.",
          },
          {
            title: "Numbers come from code, not the model",
            body: "Clinical scores are computed by deterministic calculators, doses in the answer are checked against the sources, and a claim without a source is removed rather than shown.",
          },
          {
            title: "Streams that survive a bad connection",
            body: "Answers stream over server-sent events with event ids. When a phone drops off, the web app reconnects and resumes after the last event instead of starting the answer again.",
          },
        ],
      },
      uz: {
        tagline: "Shifokor cho‘ntagidagi dalillarga asoslangan tibbiyot.",
        summary:
          "Shifokorlar uchun klinik qarorlarni qo‘llab-quvvatlash yordamchisi — PubMed, Europe PMC, OpenFDA va boshqa ochiq manbalar asosida javob beradigan Telegram bot va veb ilova; har bir da’vo o‘z manbasiga bog‘langan.",
        role: "Yagona muhandis — API, Telegram bot va veb ilova (freelance)",
        period: "2026-yil noyabr — hozir",
        problem:
          "Markaziy Osiyodagi shifokorlarda navbatchilik paytida ilmiy adabiyot qidirishga vaqt kam, oddiy chatbotlar esa manbasiz, ishonch bilan javob beradi. DOCTR.EXPERT o‘zbek yoki rus tilida tez va manbali javob berishi, milliy standart jahon standartidan farq qilsa buni ko‘rsatishi va bemorning shaxsini tashqi AI’ga hech qachon yubormasligi kerak edi.",
        contributions: [
          "Ochiq manbalar ustidagi javob pipeline’i — PubMed, Europe PMC, OpenFDA, Semantic Scholar, NCBI Bookshelf va Crossref — murakkablik bo‘yicha yo‘naltirish va admin paneldan o‘zgartiriladigan model zanjirlari bilan.",
          "O‘n uchta deterministik klinik kalkulyator — natijalari javobga manbali dalil sifatida qo‘shiladi, izohlar shifokor tomonidan tasdiqlangan.",
          "O‘zbekiston mintaqaviy standarti jahon javobi yonida manbali va versiyali band sifatida, Markaziy Osiyo uchun deterministik xavfsizlik tekshiruvlari va “tuzoq” holatlardan iborat baholash to‘plami.",
          "Veb ilova: tarixli ish oqimlari va qo‘shimcha savollar, ssenariy formalari va uzilgandan keyin davom etadigan jonli javob oqimi; PWA sifatida o‘rnatiladi va end-to-end testlar bilan qoplangan.",
          "A4 PDF hujjatlar — bemor uchun eslatmalar va klinik blankalar — WeasyPrint bilan yaratiladi va botda ham, vebda ham imzolangan havola orqali yuklanadi.",
          "To‘rt til, jumladan o‘zbek kirill yozuvi — bot, veb, PDF va ssenariylarda; istalgan javobni bir bosishda tarjima qilish.",
        ],
        decisions: [
          {
            title: "Bemor ma’lumoti serverdan chiqmaydi",
            body: "Lokal anonimayzer ism, telefon, manzil va boshqa identifikatorlarni til modeliga yetib borishidan oldin olib tashlaydi. Gemini’ga faqat tozalangan savol, manbalarga esa faqat anonim inglizcha so‘rov boradi.",
          },
          {
            title: "Raqamlarni model emas, kod hisoblaydi",
            body: "Klinik ballar deterministik kalkulyatorlarda hisoblanadi, javobdagi dozalar manbalarga solishtiriladi, manbasiz da’vo esa ko‘rsatilmaydi — olib tashlanadi.",
          },
          {
            title: "Yomon internetga chidaydigan oqim",
            body: "Javoblar event id’li server-sent events orqali keladi. Telefon uzilib qolsa, veb ilova qayta ulanib, javobni boshidan emas, oxirgi hodisadan davom ettiradi.",
          },
        ],
      },
    },
  },
  {
    slug: "contentor",
    name: "Contentor AI",
    year: "2026",
    platform: "web",
    brand: "#c6f432",
    stack: [
      "FastAPI",
      "aiogram 3",
      "arq",
      "PostgreSQL",
      "Redis",
      "Next.js 16",
      "TypeScript",
      "TanStack Query",
      "Veo",
      "Gemini",
      "Docker",
    ],
    links: [{ label: "contentor.wtf", href: "https://contentor.wtf" }],
    cover: [contentorScreens[0]],
    gallery: contentorScreens,
    copy: {
      en: {
        tagline: "Send a selfie, get a finished video.",
        summary:
          "A Telegram bot, mini app and website that sell AI-generated videos — trend clips, talking avatars and 30-second ad series in Uzbek and Russian — for prepaid credits.",
        role: "Sole engineer — backend, bot, website and admin (freelance)",
        period: "Nov 2026",
        problem:
          "Small businesses and creators in Uzbekistan want short vertical videos but cannot write prompts or pay a studio. Contentor had to hide the AI behind a one-photo flow in Telegram, take local and international payments, and stay profitable on expensive video models.",
        contributions: [
          "Built the backend from scratch: FastAPI, an aiogram 3 bot, an arq worker and PostgreSQL with a credit ledger and a model gateway over Google’s video, image, music and language models.",
          "Three products: 8-second trend videos from a selfie, talking videos in Uzbek or Russian, and a 3×10-second series for sales and promos — with original music only.",
          "Payments: Telegram Stars inside the bot, Payme and Click on the website, referral and promo codes.",
          "Telegram mini app with initData authentication: trend catalogue, trend page and profile.",
          "Next.js 16 website and admin cabinet: trend editor with preview and music, customers, generations with refund and re-run, prices, bonuses and a dashboard.",
          "Production deployment with Docker Compose behind the server’s nginx, monitoring, rate limits and off-server backups.",
        ],
        decisions: [
          {
            title: "A balance that is derived, never stored",
            body: "Credits are the sum of an append-only ledger minus active holds. A generation places a hold, success turns it into a spend, and a failed or safety-blocked video is refunded automatically with an apology.",
          },
          {
            title: "Idempotent payments",
            body: "Every payment webhook is keyed by the provider’s transaction id, so a retried callback can never credit the same purchase twice.",
          },
          {
            title: "Models behind a gateway",
            body: "Which model renders which product is configuration, not code. Prices, packs, trends and routing change from the admin cabinet without a deploy.",
          },
        ],
      },
      uz: {
        tagline: "Selfi yuboring — tayyor video oling.",
        summary:
          "AI yaratgan videolarni — trend kliplar, gapiradigan avatarlar va 30 soniyalik reklama seriyalarini o‘zbek va rus tilida — oldindan to‘langan kreditga sotadigan Telegram bot, mini app va sayt.",
        role: "Yagona muhandis — backend, bot, sayt va admin (freelance)",
        period: "2026-yil noyabr",
        problem:
          "O‘zbekistondagi kichik biznes va kontent yaratuvchilarga qisqa vertikal videolar kerak, lekin ular prompt yozolmaydi yoki studiyaga pul to‘lay olmaydi. Contentor AI’ni Telegram’dagi bitta rasmli oqim ortiga yashirishi, mahalliy va xalqaro to‘lovlarni qabul qilishi va qimmat video modellar bilan ham foydali bo‘lishi kerak edi.",
        contributions: [
          "Backend’ni noldan qurdim: FastAPI, aiogram 3 bot, arq worker va kredit daftari hamda Google’ning video, rasm, musiqa va til modellari ustidagi model gateway’li PostgreSQL.",
          "Uchta mahsulot: selfidan 8 soniyalik trend video, o‘zbek yoki rus tilida gapiradigan video va sotuv hamda promo uchun 3×10 soniyalik seriya — faqat original musiqa bilan.",
          "To‘lovlar: bot ichida Telegram Stars, saytda Payme va Click, referal va promokodlar.",
          "initData autentifikatsiyali Telegram mini app: trendlar katalogi, trend sahifasi va profil.",
          "Next.js 16 sayt va admin kabinet: preview va musiqali trend muharriri, mijozlar, qaytarish va qayta ishga tushirish imkoni bilan generatsiyalar, narxlar, bonuslar va dashboard.",
          "Docker Compose bilan server nginx’i ortida production deploy, monitoring, so‘rov limitlari va serverdan tashqari backup.",
        ],
        decisions: [
          {
            title: "Balans saqlanmaydi — hisoblanadi",
            body: "Kreditlar faqat qo‘shiladigan daftar yig‘indisidan faol band qilinganlar ayirmasi. Generatsiya kreditni band qiladi, muvaffaqiyat uni sarfga aylantiradi, xato yoki xavfsizlik bo‘yicha bloklangan video esa uzr xabari bilan avtomatik qaytariladi.",
          },
          {
            title: "Idempotent to‘lovlar",
            body: "Har bir to‘lov webhook’i provayderning tranzaksiya id’si bo‘yicha kalitlanadi — qayta kelgan callback bitta xaridni ikki marta hisoblay olmaydi.",
          },
          {
            title: "Modellar gateway ortida",
            body: "Qaysi mahsulotni qaysi model yaratishi — kod emas, sozlama. Narxlar, paketlar, trendlar va yo‘naltirish admin kabinetdan deploy’siz o‘zgaradi.",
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
  {
    slug: "sokin",
    name: "Sokin",
    year: "2026",
    platform: "mobile",
    brand: "#5f7f63",
    stack: [
      "Expo",
      "React Native",
      "TypeScript",
      "Expo Router",
      "Zustand",
      "Reanimated",
      "Screen Time API",
      "RevenueCat",
      "i18next",
    ],
    links: [{ label: "getsokin.app", href: "https://getsokin.app" }],
    cover: [sokinScreens[0], sokinScreens[1], sokinScreens[2]],
    gallery: sokinScreens,
    copy: {
      en: {
        tagline: "Take back your focus — calmly, as a family.",
        summary:
          "A screen-time and digital-wellbeing app: an attention score, focus sessions, app limits, family streaks and an AI coach — on iOS and Android.",
        role: "Contributor on the mobile app",
        period: "Jul — Aug 2026",
        problem:
          "Most screen-time apps shame people with charts. Sokin had to read real usage on two very different platforms — iOS Screen Time and Android usage stats — turn it into a gentle daily picture, and get through App Store review with Apple’s strict Family Controls rules.",
        contributions: [
          "Android usage tracking and the iOS activity report, plus per-app limits on iOS.",
          "In-app notification history and a round of iOS and Android UI and data fixes.",
          "Aligned the client with the backend contract for auth, usage and family sync.",
          "AI coach reliability: keyboard-aware input and unused camera, storage and audio permissions removed.",
          "Documented the Family Controls entitlement as the cause of an App Store rejection, so the next submission avoids it.",
        ],
        decisions: [
          {
            title: "Keep the AI behind the server",
            body: "We tried running the coach fully on the client to save a round-trip, then reverted: shipping a model key inside the app costs more than the latency it saves.",
          },
          {
            title: "Ask only for what you use",
            body: "Permissions the app did not need were removed instead of explained — fewer review questions and less to justify to users.",
          },
        ],
      },
      uz: {
        tagline: "Diqqatingizni qaytarib oling — xotirjam, butun oila bilan.",
        summary:
          "Ekran vaqti va raqamli farovonlik ilovasi: diqqat balli, fokus sessiyalari, ilova limitlari, oilaviy streak’lar va AI coach — iOS va Android’da.",
        role: "Mobil ilova bo‘yicha ishtirokchi",
        period: "2026-yil iyul — avgust",
        problem:
          "Ko‘pchilik ekran vaqti ilovalari odamlarni grafiklar bilan uyaltiradi. Sokin ikki xil platformada — iOS Screen Time va Android foydalanish statistikasida — haqiqiy foydalanishni o‘qishi, uni yumshoq kunlik manzaraga aylantirishi va Apple’ning qat’iy Family Controls qoidalari bilan App Store tekshiruvidan o‘tishi kerak edi.",
        contributions: [
          "Android’da foydalanishni kuzatish va iOS faollik hisoboti, iOS’da har bir ilova uchun limitlar.",
          "Ilova ichidagi bildirishnomalar tarixi va iOS hamda Android’dagi UI va ma’lumot xatolarini tuzatish.",
          "Klientni auth, foydalanish va oilaviy sinxronlash bo‘yicha backend kontraktiga moslashtirish.",
          "AI coach barqarorligi: klaviaturaga moslashadigan input, ishlatilmaydigan kamera, xotira va audio ruxsatlari olib tashlandi.",
          "App Store rad etishining sababi — Family Controls entitlement’ini hujjatlashtirdim, keyingi topshirishda takrorlanmasligi uchun.",
        ],
        decisions: [
          {
            title: "AI server ortida qoladi",
            body: "Bitta so‘rovni tejash uchun coach’ni to‘liq klientda ishlatib ko‘rdik, keyin qaytardik: model kalitini ilova ichida tarqatish tejalgan millisekundlardan qimmatroq.",
          },
          {
            title: "Faqat kerakli ruxsatni so‘rash",
            body: "Ilovaga kerak bo‘lmagan ruxsatlar izohlanmadi — olib tashlandi: review’da kamroq savol, foydalanuvchiga kamroq tushuntirish.",
          },
        ],
      },
    },
  },
  {
    slug: "tradebridge",
    name: "TradeBridge",
    year: "2026",
    platform: "web",
    brand: "#1d4ed8",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui", "React Router", "Vercel"],
    links: [],
    cover: [tradebridgeScreens[0]],
    gallery: tradebridgeScreens,
    copy: {
      en: {
        tagline: "An institutional B2B trade platform for the Gulf.",
        summary:
          "A clickable product prototype for cross-border B2B trade: requests for quotation, offer comparison with AI deal scoring, negotiation inbox, deal room and a verified trade passport.",
        role: "Sole author of the web prototype",
        period: "Sep 2026",
        problem:
          "Cross-border buyers in the GCC still run procurement through email, PDFs and phone calls. Before building a backend, the founders needed a realistic product they could put in front of buyers and suppliers to test the flow from RFQ to delivery.",
        contributions: [
          "Built the full front end: buyer dashboard, liquidity hub, RFQs and RFQ creation, marketplace, offer comparison, inbox, deal room, trade passport and profile.",
          "Deal room with a nine-milestone settlement pipeline — from RFQ to escrow, inspection and port delivery.",
          "Offer comparison matrix with landed cost, lead time, Incoterms and an AI matching and scoring step.",
          "Integrated shadcn/ui across the platform, tightened typography and layout, and deployed the SPA on Vercel.",
        ],
        decisions: [
          {
            title: "A prototype that feels real",
            body: "Every screen runs on typed mock data with real-looking deals, so stakeholders click through the whole journey instead of reading a slide deck.",
          },
          {
            title: "One shell, two personas",
            body: "A persona switch flips the same app between buyer and supplier, so both sides of a deal are shown without building two products.",
          },
        ],
      },
      uz: {
        tagline: "Fors ko‘rfazi uchun institutsional B2B savdo platformasi.",
        summary:
          "Transchegaraviy B2B savdo uchun bosiladigan mahsulot prototipi: narx so‘rovlari (RFQ), AI baholash bilan takliflarni solishtirish, muzokara inbox’i, deal room va tasdiqlangan trade passport.",
        role: "Veb prototipning yagona muallifi",
        period: "2026-yil sentyabr",
        problem:
          "Ko‘rfaz davlatlaridagi xaridorlar hamon xaridlarni email, PDF va telefon orqali olib boradi. Backend qurishdan oldin asoschilarga RFQ’dan yetkazib berishgacha bo‘lgan jarayonni xaridor va yetkazib beruvchilarda sinash uchun real ko‘rinadigan mahsulot kerak edi.",
        contributions: [
          "To‘liq frontend’ni qurdim: xaridor dashboard’i, liquidity hub, RFQ’lar va RFQ yaratish, marketpleys, takliflarni solishtirish, inbox, deal room, trade passport va profil.",
          "To‘qqiz bosqichli bitim jarayoniga ega deal room — RFQ’dan escrow, tekshiruv va portga yetkazib berishgacha.",
          "Yakuniy narx, yetkazish muddati, Incoterms va AI orqali moslash hamda baholash bosqichi bilan takliflar matritsasi.",
          "Butun platformaga shadcn/ui’ni joriy qildim, tipografiya va layout’ni tartibga soldim va SPA’ni Vercel’ga deploy qildim.",
        ],
        decisions: [
          {
            title: "Haqiqiydek prototip",
            body: "Har bir ekran real ko‘rinishdagi bitimlar bilan tiplangan mock ma’lumotlarda ishlaydi — manfaatdor tomonlar slaydlarni o‘qimaydi, butun yo‘lni o‘zlari bosib ko‘radi.",
          },
          {
            title: "Bitta qobiq, ikki rol",
            body: "Persona almashtirgich bitta ilovani xaridor va yetkazib beruvchi o‘rtasida almashtiradi — ikki mahsulot qurmasdan bitimning ikkala tomoni ko‘rsatiladi.",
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

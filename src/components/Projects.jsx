import React from 'react'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Vinetki.uz',
    description:
      'Raqamli vizit kartochkalar platformasi — foydalanuvchilar o\'z shaxsiy kontakt sahifalarini yaratib, ulashadi.',
    tags: ['React', 'CSS', 'Netlify'],
    year: '2023',
    link: 'https://myvinetki.netlify.app/',
  },
  {
    title: 'Unity Test',
    description:
      'IT sohasidagi bilimlarni tekshirish uchun onlayn test platformasi. Bir nechta mavzuda testlar o\'tkaziladi.',
    tags: ['React', 'JavaScript'],
    year: '2023',
    link: 'https://unity-test-project.netlify.app/',
  },
  {
    title: 'Basic Calculator',
    description:
      'TypeScript asosida yozilgan zamonaviy kalkulyator ilovasi. Aniq tipizatsiya va toza interfeys.',
    tags: ['TypeScript', 'CSS', 'Netlify'],
    year: '2022',
    link: 'https://basic-calculator-typescript.netlify.app',
  },
  {
    title: 'Essential Vocabulary',
    description:
      'Interaktiv lug\'at o\'yin ilovasi. Takrorlash usuli bilan inglizcha so\'zlarni samarali o\'rgating.',
    tags: ['React', 'JavaScript', 'Vercel'],
    year: '2023',
    link: 'https://essential-vocabulary-game.vercel.app/',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        {/* Section header */}
        <div className="flex items-baseline justify-between mb-12">
          <div className="flex items-baseline gap-5">
            <span className="text-xs font-mono text-muted-foreground">02</span>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Tanlangan ishlar
            </h2>
          </div>
          <span className="text-xs text-muted-foreground hidden sm:block">
            {projects.length} ta loyiha
          </span>
        </div>

        {/* Project list */}
        <div className="divide-y divide-border">
          {projects.map((p, i) => (
            <article
              key={i}
              className="group grid grid-cols-[auto_1fr] sm:grid-cols-[3rem_1fr_auto] gap-x-8 gap-y-2 py-8 items-start"
            >
              {/* Number */}
              <span className="text-xs font-mono text-muted-foreground pt-1 col-start-1">
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Content */}
              <div className="col-start-2">
                <div className="flex items-start gap-3 mb-2">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold group-hover:text-accent transition-colors duration-200">
                    {p.title}
                  </h3>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label={`${p.title} ni ochish`}
                  >
                    <ArrowUpRight size={18} className="text-accent" />
                  </a>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-xl">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 bg-muted rounded-full text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Year */}
              <span className="text-xs font-mono text-muted-foreground pt-1 col-start-2 sm:col-start-3 row-start-1">
                {p.year}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

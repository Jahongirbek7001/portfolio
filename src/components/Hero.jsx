import React from 'react'
import { ArrowRight, Download } from 'lucide-react'
import resumeCV from '../assets/resume.pdf'

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col border-b border-border"
    >
      {/* Main area */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 lg:px-12 pt-36 pb-16 flex flex-col justify-end">
        {/* Tag line */}
        <p className="text-sm font-medium text-muted-foreground tracking-widest uppercase mb-6 font-sans">
          Frontend Developer / Toshkent, O'zbekiston
        </p>

        {/* Display name */}
        <h1 className="font-display font-bold leading-[0.88] tracking-tight mb-10 text-foreground"
          style={{ fontSize: 'clamp(56px, 11vw, 152px)' }}
        >
          JAHONGIR
          <br />
          <span className="text-muted-foreground">XANNAZAROV</span>
        </h1>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <p className="text-base text-muted-foreground max-w-xs leading-relaxed">
            Zamonaviy web ilovalar yarataman. React, TypeScript va
            Next.js asosida tez, qulay interfeyslarga ixtisoslashganman.
          </p>

          <div className="flex items-center gap-4 flex-shrink-0">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 text-sm font-medium text-foreground border-b border-foreground pb-0.5 hover:text-accent hover:border-accent transition-colors"
            >
              Loyihalarni ko'rish
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={resumeCV}
              download="Jahongir_CV.pdf"
              className="inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 bg-foreground text-background rounded-full hover:bg-accent transition-colors"
            >
              <Download size={14} />
              CV
            </a>
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <span>TSTU · Dasturiy ta'minot · 2021–hozir</span>
            <span>Vinetki.uz · Designer · 2023–2024</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Ishga ochiq
          </div>
        </div>
      </div>
    </section>
  )
}

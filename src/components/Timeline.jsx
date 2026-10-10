import React, { useState } from 'react'
import { cn } from '@/lib/utils'

const education = [
  {
    period: '2019 – 2021',
    title: 'TUIT Academic Lyceum',
    place: 'Toshkent',
    desc: 'Texnik fanlar va dasturlash asoslarini o\'rgandim.',
  },
  {
    period: '2022',
    title: 'Frontend · React.js',
    place: 'ItUnity Academy, Toshkent',
    desc: 'React.js va zamonaviy frontend ekotizimini chuqur o\'zgandim.',
  },
  {
    period: '2021 – hozir',
    title: 'Dasturiy ta\'minot muhandisligi',
    place: 'TSTU, Toshkent',
    desc: 'Bakalavriat dasturi — algoritmlar, ma\'lumotlar bazasi, web dasturlash.',
  },
]

const experience = [
  {
    period: '2023 – 2024',
    title: 'Designer',
    place: 'Vinetki.uz, Toshkent',
    desc: 'Raqamli vizit kartochkalar platformasi uchun UI/UX dizayn. Foydalanuvchi tajribasini yaxshilash va komponentlar loyihalash.',
  },
]

function Row({ item, accent }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-8 py-7 border-b border-border last:border-b-0 group">
      <span className="text-xs font-mono text-muted-foreground pt-0.5 leading-relaxed">
        {item.period}
      </span>
      <div>
        <h4 className={cn(
          'font-display font-semibold text-base mb-0.5 transition-colors',
          accent && 'group-hover:text-accent'
        )}>
          {item.title}
        </h4>
        <p className="text-sm text-muted-foreground mb-2">{item.place}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
      </div>
    </div>
  )
}

export default function Timeline() {
  const [tab, setTab] = useState('education')

  return (
    <section id="experience" className="border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        {/* Section header */}
        <div className="flex items-baseline gap-5 mb-12">
          <span className="text-xs font-mono text-muted-foreground">03</span>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Ta'lim & Tajriba
          </h2>
        </div>

        {/* Tab switcher */}
        <div className="flex gap-1 mb-10 border border-border rounded-full p-1 w-fit">
          {[
            { id: 'education', label: 'Ta\'lim' },
            { id: 'experience', label: 'Tajriba' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                'px-5 py-1.5 text-sm rounded-full transition-all duration-200 font-medium',
                tab === t.id
                  ? 'bg-foreground text-background'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="max-w-2xl">
          {tab === 'education' &&
            education.map((item, i) => <Row key={i} item={item} accent />)}
          {tab === 'experience' &&
            experience.map((item, i) => <Row key={i} item={item} accent />)}
        </div>
      </div>
    </section>
  )
}

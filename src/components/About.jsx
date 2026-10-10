import React from 'react'
import profileImg from '../assets/jahongir.jpg'

const skills = [
  'HTML', 'CSS', 'JavaScript', 'TypeScript',
  'React', 'Next.js', 'Tailwind CSS', 'Bootstrap',
  'Node.js', 'PHP', 'SQL',
  'Git', 'GitHub', 'Figma', 'VS Code',
]

export default function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        {/* Section header */}
        <div className="flex items-baseline gap-5 mb-12">
          <span className="text-xs font-mono text-muted-foreground">01</span>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Men haqimda
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-16 items-start">
          {/* Left: text content */}
          <div>
            <p className="text-2xl sm:text-3xl font-display font-medium leading-snug text-foreground mb-8 max-w-xl">
              Men Jahongir — Toshkentda yashovchi
              Frontend dasturchi va TSTU 3-kurs talabasiman.
            </p>

            <p className="text-base text-muted-foreground leading-relaxed mb-10 max-w-lg">
              Dasturiy ta'minot muhandisligi yo'nalishida o'qiyman. Zamonaviy
              texnologiyalar bilan murakkab muammolarga oddiy, chiroyli
              yechimlar topishga ishtiyoqim bor. Foydalanuvchi tajribasini
              birinchi o'ringa qo'yaman.
            </p>

            {/* Skills */}
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4 font-medium">
                Texnologiyalar
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="text-sm px-3.5 py-1.5 border border-border rounded-full text-foreground hover:border-accent hover:text-accent transition-colors cursor-default"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: photo */}
          <div className="relative">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-muted">
              <img
                src={profileImg}
                alt="Jahongir Xannazarov"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            {/* Floating info card */}
            <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl px-5 py-4 shadow-sm">
              <p className="text-xs text-muted-foreground mb-1">Mutaxassislik</p>
              <p className="text-sm font-semibold font-display">Frontend Developer</p>
              <p className="text-xs text-muted-foreground mt-0.5">TSTU · Toshkent</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

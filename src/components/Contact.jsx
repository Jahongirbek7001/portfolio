import React from 'react'
import { ArrowRight, Github, Send, Mail } from 'lucide-react'

const socials = [
  {
    icon: Mail,
    label: 'Email',
    value: 'xannazarovjahongir@gmail.com',
    href: 'mailto:xannazarovjahongir@gmail.com',
  },
  {
    icon: Send,
    label: 'Telegram',
    value: '@jahongir7001',
    href: 'https://t.me/jahongir7001',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'Jahongirbek7001',
    href: 'https://github.com/Jahongirbek7001',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        {/* Section header */}
        <div className="flex items-baseline gap-5 mb-16">
          <span className="text-xs font-mono text-muted-foreground">04</span>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Bog'lanish
          </h2>
        </div>

        {/* Big CTA email */}
        <a
          href="mailto:xannazarovjahongir@gmail.com"
          className="group block mb-20"
        >
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4 font-medium">
            Yozing
          </p>
          <div className="flex items-end gap-4">
            <span
              className="font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300 break-all"
              style={{ fontSize: 'clamp(24px, 4vw, 56px)', lineHeight: 1 }}
            >
              xannazarovjahongir
              <wbr />
              @gmail.com
            </span>
            <ArrowRight
              className="text-muted-foreground group-hover:text-accent group-hover:translate-x-2 transition-all duration-300 flex-shrink-0 mb-1"
              size={28}
            />
          </div>
        </a>

        {/* Social links */}
        <div className="flex flex-wrap gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              <div className="w-9 h-9 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:text-accent transition-colors">
                <s.icon size={15} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                  {s.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

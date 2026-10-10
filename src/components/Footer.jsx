import React from 'react'

export default function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <a
          href="#home"
          className="font-display text-lg font-bold hover:text-accent transition-colors"
        >
          JX.
        </a>

        <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-foreground transition-colors">Haqimda</a>
          <a href="#projects" className="hover:text-foreground transition-colors">Loyihalar</a>
          <a href="#experience" className="hover:text-foreground transition-colors">Tajriba</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Aloqa</a>
        </div>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Jahongir Xannazarov
        </p>
      </div>
    </footer>
  )
}

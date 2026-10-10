# Jahongir Xannazarov — Portfolio

Personal portfolio website of Jahongir Xannazarov, Frontend Developer based in Tashkent.

## Stack

- React 18 + Vite 5
- Tailwind CSS 3
- lucide-react icons

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Structure

```
index.html            Vite entry
src/
  main.jsx            React root
  App.jsx             Page composition
  index.css           Tailwind layers + theme tokens
  components/         Page sections (Header, Hero, Projects, About, Timeline, Contact, Footer)
  lib/utils.js        cn() class-name helper
  assets/             Profile photo, resume
```

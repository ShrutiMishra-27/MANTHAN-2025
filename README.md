# MANTHAN 2025 — React + Vite + Tailwind (Vercel + Google Forms)

A modern, fast, and mobile‑first website for your annual tech fest. Registrations are handled via Google Forms.

## ✨ Features
- Hero with countdown to Oct 4, 2025
- About, Events, Schedule, Sponsors, Committee, Contact
- Glassmorphism + gradient accents
- Smooth scrolling
- Fully responsive (Tailwind)

## 🚀 Quick Start
```bash
npm install
npm run dev
# open http://localhost:5173
```

## 📝 Setup
1. Edit `src/data/config.js` — put your Google Form links and contact info.
2. Update `src/data/events.js`, `src/data/schedule.js`, `src/data/sponsors.js`, `src/data/team.js`.
3. Replace logos in `/public` if you have sponsor assets.
4. Customize texts in components as needed.

## 🌐 Deploy to Vercel (Free)
1. Push this folder to a GitHub repo.
2. Go to https://vercel.com → New Project → Import your repo.
3. Framework Preset: **Vite**. Build command: `npm run build`. Output dir: `dist`.
4. Add domain (optional): Settings → Domains → add `manthan2025.com` and `www.manthan2025.com`.
5. Update DNS at your domain provider (CNAME `www` → `cname.vercel-dns.com`).

## 📄 License
Free for your fest use.
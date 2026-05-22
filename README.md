# The Senate Floor: Election Night 🏛️

A political deduction game. 24 senators in scarlet robes. One holds a majority of 13+ votes. Find them.

**Gameplay:** Click the senator you believe won the presidential vote. One chance. Choose wisely.

---

## Local Setup

```bash
npm install
npm run dev
# → http://localhost:5173
```

## Deploy

```bash
# Push to GitHub, then import on Vercel — auto-detects Vite, deploys in 60s.
git init && git add . && git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/senate-floor.git
git branch -M main && git push -u origin main
```

## Stack
- React 18 + Vite 5
- Cinzel + Crimson Text (Google Fonts)
- Pure CSS animations — no game engine, no Tailwind
- SVG senator avatars generated entirely in code

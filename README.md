# Halvin Wijaya Sutanto — Portfolio

A professional developer portfolio built with **React + Vite + Tailwind CSS**.

## Tech Stack
- ⚡ Vite 5
- ⚛️ React 18
- 🎨 Tailwind CSS 3
- 📦 shadcn/ui compatible (Badge, Button, Card utilities)
- 🔤 Fira Code + Inter fonts
- 💡 lucide-react icons

## Getting Started

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build    # outputs to /dist
npm run preview  # preview production build
```

### Deploy to Vercel
1. Push to GitHub
2. Import repo on vercel.com
3. Framework: **Vite** (auto-detected)
4. Click **Deploy** ✅

## Customize

Edit `src/data.js` to update all content:
- Your name, bio, email, links
- Skills, projects, experience, testimonials
- Blog posts

### Add your photo
Replace the placeholder in `About.jsx`:
```jsx
<img src="/avatar.jpg" alt="Halvin" className="w-full h-full object-cover" />
```
Place `avatar.jpg` in `/public/`.

### Add your CV
Place `cv-halvin.pdf` in `/public/`.

### Add shadcn components
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add badge
```

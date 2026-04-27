# Mirai — Modern IT Solutions Website

A premium, multi-page **Next.js 14 (App Router) + Bootstrap 5** site for Mirai — an IT services brand offering cloud, security, networking and data-center solutions.

## ✨ Features
- **Next.js 14** with App Router and TypeScript
- **Bootstrap 5** + Bootstrap Icons for layout / components
- **Glassmorphism dark theme** with neon-blue gradient accents
- **Sticky glass navbar** that blurs on scroll
- **Animated hero** with floating gradient blobs and grid background
- **Scroll-reveal animations** and hover lift / glow on cards
- **Per-page SEO** (title, meta description, Open Graph)
- **9 pages**: Home, About, Cloud, Networking, Security, Data Center, Products, Contact, Privacy

## 🚀 Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 🏗️ Build for production

```bash
npm run build
npm run start
```

## 📁 Structure

```
app/
  layout.tsx          # Root layout: navbar + footer + Bootstrap import
  globals.css         # Mirai design tokens, glass utilities, animations
  page.tsx            # Home
  about/page.tsx
  services/
    cloud/page.tsx
    networking/page.tsx
    security/page.tsx
    data-center/page.tsx
  products/page.tsx
  contact/page.tsx
  privacy/page.tsx
components/
  Navbar.tsx          # Sticky glass navbar (client component)
  Footer.tsx
  Hero.tsx            # Reusable hero section
  ServiceCard.tsx     # Glass card with hover lift
  CtaBanner.tsx       # Gradient call-to-action block
```

## 🎨 Design tokens (in `app/globals.css`)
- `--mirai-bg: #0B0F1A`
- `--mirai-accent: #4F8CFF`
- `--mirai-gradient: linear-gradient(135deg, #4F8CFF, #8B5CF6)`

Edit those CSS variables to rebrand the entire site.

## 📦 Deploy
Push to GitHub and import into Vercel — zero configuration required.

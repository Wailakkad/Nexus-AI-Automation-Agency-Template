<div align="center">
  <img width="1200" height="475" alt="Nexus AI Banner" src="https://res.cloudinary.com/dhkyla1rv/image/upload/v1781813187/nmsmm8hgadlz3hyhvp7y.jpg" />
</div>

<h1 align="center">Nexus AI — Automation Agency Template</h1>

<p align="center">
  <strong>A premium, production-ready React + TypeScript website template for AI automation agencies.</strong>
  <br />
  14 pages · Motion animations · Tailwind CSS v4 · Fully responsive
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript" alt="TypeScript 5.8" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Motion-12-0055FF" alt="Motion 12" />
</p>

---

## Overview

Nexus AI is a complete, customizable website template designed for AI automation agencies, consulting firms, and SaaS startups. It ships with 14 pre-built pages, multiple layout variants, scroll-triggered animations, and a modern dark cyberpunk aesthetic.

Whether you're launching a new agency or rebranding an existing one, Nexus AI gives you a professional online presence out of the box.

---

## Features

- **14 Pages** — Home, About, Services (×3 layouts), Case Studies (×3 layouts), Blog, Pricing, FAQ, Contact, Careers, Privacy Policy, Terms of Service, 404
- **3 Hero Variants** — Linear, Ambient, Grid (toggle-ready)
- **3 Service Layouts** — Bento grid, Cards, Tabs
- **3 Case Study Layouts** — Featured, Timeline, Grid
- **Scroll-Reveal Animations** — Powered by Motion (Framer Motion) with variants: fade-up, fade-down, fade-left, fade-right, zoom-in, zoom-out, flip, rotate-in, scale-up
- **Stagger Containers** — Animate groups of elements in sequence
- **Premium CSS Animations** — Float, shimmer, breathe, marquee, gradient-shift, border-dance
- **Fully Responsive** — Desktop, tablet, and mobile breakpoints
- **Dark Theme** — Cyberpunk-inspired dark UI with accent gradients
- **No Backend Required** — All data is in a single mock data file; swap in your own content

---

## Tech Stack

| Layer          | Technology                                      |
| -------------- | ----------------------------------------------- |
| Framework      | React 19                                        |
| Language       | TypeScript 5.8                                  |
| Build Tool     | Vite 6                                          |
| Styling        | Tailwind CSS v4                                 |
| Animations     | Motion 12 (Framer Motion)                       |
| Icons          | Lucide React                                    |
| Server (opt.)  | Express (for production deployment)             |
| AI (opt.)      | Google GenAI SDK (for server-side AI features)  |

---

## Quick Start

### Prerequisites

- **Node.js** ≥ 20.x
- npm, yarn, or pnpm

### Install & Run

```bash
# Clone the repository
git clone https://github.com/your-username/nexus-ai.git
cd nexus-ai

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app opens at **http://localhost:3000**.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── App.tsx                  # Main app shell, page routing
├── main.tsx                 # Entry point
├── index.css                # Global styles + Tailwind + keyframe animations
├── types.ts                 # Shared TypeScript types
├── data/
│   └── mockData.ts          # All content data (services, cases, blog, FAQ, pricing)
├── components/
│   ├── Navbar.tsx           # Fixed top navigation with glass scroll effect
│   ├── Footer.tsx           # Minimal single-row footer
│   ├── ScrollReveal.tsx     # Scroll-triggered animation wrapper
│   └── StaggerContainer.tsx # Staggered children animation container
├── pages/
│   ├── Home.tsx             # 14-section landing page
│   ├── About.tsx            # Team & about page
│   ├── Services.tsx         # Services page (bento/cards/tabs)
│   ├── CaseStudies.tsx      # Case studies (featured/timeline/grid)
│   ├── Blog.tsx             # Blog listing
│   ├── BlogPost.tsx         # Single blog post
│   ├── Pricing.tsx          # Pricing plans
│   ├── FAQ.tsx              # FAQ accordion
│   ├── Contact.tsx          # Contact form
│   ├── Careers.tsx          # Careers listing
│   ├── Privacy.tsx          # Privacy policy
│   ├── Terms.tsx            # Terms of service
│   └── NotFound.tsx         # 404 page
```

---

## Customization

### 1. Content

Edit **`src/data/mockData.ts`** — this single file holds all services, case studies, blog posts, FAQs, pricing plans, team members, and navigation items.

### 2. Branding

Update colors, fonts, and theme tokens in **`src/index.css`** under the `@theme` directive:

```css
@theme {
  --color-primary: #3b82f6;
  --color-accent: #8b5cf6;
  --color-dark: #0a0a0f;
  /* ... */
}
```

### 3. Logo & Favicon

Replace the logo in the Navbar component (`src/components/Navbar.tsx`) and update favicon links in **`index.html`**.

### 4. Layout Variants

Toggle between layout variants by changing the state variables in **`src/App.tsx`**:

```tsx
const [heroVariant, setHeroVariant] = useState<'linear' | 'ambient' | 'grid'>('linear');
const [servicesLayout, setServicesLayout] = useState<'bento' | 'cards' | 'tabs'>('bento');
const [caseStudiesLayout, setCaseStudiesLayout] = useState<'featured' | 'timeline' | 'grid'>('featured');
```

### 5. Animations

Wrap any section with `ScrollReveal` for scroll-triggered animations:

```tsx
import { ScrollReveal } from '../components/ScrollReveal';

<ScrollReveal variant="fade-up">
  <YourSection />
</ScrollReveal>
```

Available variants: `fade-up`, `fade-down`, `fade-left`, `fade-right`, `zoom-in`, `zoom-out`, `flip`, `rotate-in`, `scale-up`.

For staggered child animations, use `StaggerContainer`:

```tsx
import { StaggerContainer } from '../components/StaggerContainer';

<StaggerContainer>
  {items.map(item => <Child key={item.id} />)}
</StaggerContainer>
```

---

## Deployment

### Vercel

```bash
npm i -g vercel
vercel
```

### Netlify

Connect your repository or drag the `dist/` folder after running `npm run build`.

### Docker (Express server included)

```bash
npm run build
node server.js
```

The Express server serves the built static files and optionally handles Gemini AI API calls server-side.

---

## Environment Variables

| Variable         | Description                          | Required |
| ---------------- | ------------------------------------ | -------- |
| `GEMINI_API_KEY` | Google Gemini AI API key             | No*      |
| `APP_URL`        | Public URL of the deployed app       | No       |

\* Required only if using the optional server-side AI chat feature.

Copy `.env.example` to `.env.local` and fill in values.

---

## License

This template is available for both personal and commercial use. See the LICENSE file for details.

---

<p align="center">
  Built with React 19 · Vite 6 · TypeScript · Tailwind CSS v4 · Motion
  <br />
  <sub>Nexus AI — Automate. Scale. Dominate.</sub>
</p>

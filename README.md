# Mohammad Wasif Ahad — AI Engineer Portfolio

A quiet, high-precision technical editorial portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, focused on production LLM systems, agentic workflows, evaluation infrastructure, and security-first backends.

🔗 **Live:** [https://www.wasif23ahad.me/](https://www.wasif23ahad.me/)

---

## Architecture & Highlights

- **Editorial Design System** — Matte dark palette (`#0D1117`, `#141922`, `#232A36`) with a single restrained signal-emerald accent (`#34D399`), hairline 1px dividers, and zero visual bloat.
- **Typography** — `Space Grotesk` (display/headings), `IBM Plex Sans` (body/labels), and `JetBrains Mono` (metadata, dates, stacks) self-hosted via `next/font/google`.
- **Selected Systems & Archive Case Studies** — Flagship AI engineering systems (`AgentGuard`, `EvalFlow`, `ShohojFlow ERP`, `RAG Document Pipeline`) plus an expandable archive (`Planora`, `FoodHub`, `ParkSmart`), each opening a focused case study modal.
- **Static Resume PDF Handling** — Direct download and preview of the master resume PDF from `public/Resume/MohammadWasifAhad_Resume.pdf`, plus one-click email copy.
- **Server-First Next.js App Router** — Static sections (`ExperienceSection`, `TechnicalStackSection`) render as Server Components while interactive modals, scroll-spy navigation, and the hydration-safe `Asia/Dhaka` (`GMT+6`) footer clock run in minimal Client Components.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **UI Runtime** | [React 19](https://react.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## Project Structure

```
public/
├── ProfilePicture/                  # Reserved profile image assets
└── Resume/
    └── MohammadWasifAhad_Resume.pdf # Master AI Engineer resume PDF

src/
├── app/
│   ├── favicon.ico
│   ├── globals.css                  # Tailwind v4 @theme design tokens
│   ├── layout.tsx                   # Fonts, dark root, SEO metadata
│   └── page.tsx                     # RSC entry composing PortfolioShell
├── components/
│   ├── PortfolioShell.tsx           # Client state orchestrator
│   ├── Header.tsx                   # Sticky nav with scroll-spy & mobile menu
│   ├── HeroSection.tsx              # Identity, actions & monospaced status ledger
│   ├── SelectedSystemsSection.tsx   # Flagship systems & clickable archive
│   ├── ExperienceSection.tsx        # Experience ledger & education (RSC)
│   ├── TechnicalStackSection.tsx    # 3-column typographic stack (RSC)
│   ├── Footer.tsx                   # Contact links & live GMT+6 Dhaka clock
│   ├── CaseStudyModal.tsx           # Flagship & archive case study dialog
│   └── ResumeModal.tsx              # CV preview & static PDF download/view
└── data/
    └── portfolioData.ts             # Single source of truth for content
```

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio locally.

### Production Build & Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

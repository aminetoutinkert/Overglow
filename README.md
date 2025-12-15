# Agadir Agency - High-Performance Digital Solutions

![Agadir Agency Banner](https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop)

**Agadir Agency** is a premium, high-performance web development and digital marketing agency platform built for the modern web. Designed with a focus on aesthetics, speed, and user experience, it serves as a powerful boilerplate for creative agencies looking to establish a world-class digital presence.

## 🚀 Tech Stack

Built with the latest cutting-edge technologies:

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/) (Radix UI)
- **Internationalization**: [next-intl](https://next-intl-docs.vercel.app/) (En/Fr/Ar)
- **Deployment**: [Vercel](https://vercel.com/)

## ✨ Key Features

- **🎨 Premium Design System**: A "Modern Clean" aesthetic with glassmorphism, dark mode first, and fluid animations.
- **🌍 Multi-Language Support**: Complete internationalization for English, French, and Arabic (RTL support).
- **⚡ High Performance**: Optimized images, server-side rendering, and dynamic imports for lightning-fast loads.
- **📱 Fully Responsive**: Mobile-first design that looks stunning on every device.
- **💼 Dynamic Portfolio**: Filterable project showcase with detailed case study views.
- **💰 Project Estimator**: Interactive tool for clients to estimate project costs in real-time.
- **📍 Interactive Locations**: Visual office locators and team availability status.

## 🛠️ Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📄 Documentation

For a detailed deep-dive into the architecture, design system, and component structure, please refer to the [In-Depth Documentation](./indepth_description.md).

---

© 2025 Agadir Agency. All rights reserved.


# Agadir Agency - Technical Documentation & Architecture Deep Dive

## 1. Executive Summary

**Agadir Agency** is a state-of-the-art digital agency platform engineered to deliver a premium user experience. It combines the performance of Next.js Server Components with the interactive capabilities of React Client Components to create a seamless, app-like experience on the web. The platform is designed to be scalable, maintainable, and fully internationalized to serve a global audience with a specific focus on the Moroccan market.

## 2. Architecture Overview

The project uses the **Next.js 15 App Router** architecture, leveraging the latest React features for optimal performance and SEO.

### Directory Structure

```
agency/
├── app/                    # App Router routes
│   └── [locale]/           # Internationalized routes (en/fr/ar)
│       ├── page.tsx        # Home page
│       ├── portfolio/      # Portfolio listing & details
│       ├── contact/        # Contact page with sophisticated forms
│       └── services/       # Services listing
├── components/             # React components
│   ├── ui/                 # Reusable UI primitives (buttons, cards)
│   └── sections/           # Large page sections (Hero, Features)
├── lib/                    # Utilities and static data
├── messages/               # Translation files (JSON)
└── public/                 # Static assets (images, icons)
```

## 3. Design System

The platform follows a strict "Modern Clean" design language, inspired by industry leaders like Linear and Vercel.

### 🎨 Color Palette

- **Primary Background**: `bg-zinc-950` (Rich black/dark grey)
- **Primary Text**: `text-zinc-50` (Off-white)
- **Accents**: `blue-600` to `indigo-600` gradients.
- **Glassmorphism**: Extensive use of `backdrop-blur-md` and semi-transparent borders (`border-white/10`) to create depth and layering.

### ✒️ Typography

- **Font**: `Geist` or `Inter` (sans-serif)
- **Headings**: `tracking-tight` for a modern, compact feel.
- **Body**: `leading-relaxed` for readability.

### 🧩 Core UI Patterns

- **Bento Grids**: Content organized in grid-based, card-like containers.
- **Micro-interactions**: Hover states (`whileHover={{ scale: 1.02 }}`) on all interactive elements.
- **Motion**: Smooth entry animations using `Framer Motion` for all page sections.

## 4. Key Modules Detailed

### 4.1. Internationalization (i18n)

The app uses `next-intl` middleware to handle routing and locale detection.

- **Structure**: `/` (detects locale) -> `/[locale]/` (e.g., `/en`, `/fr`).
- **RTL Support**: Automatic layout adjustment for Arabic (`dir="rtl"`).
- **Translation Files**: Located in `messages/*.json`. Namespaced for modularity (e.g., `faq`, `contact`, `hero`).

### 4.2. Portfolio System

A dynamic showcase of case studies handled via `portfolio.ts` data.

- **Features**:
  - Category Filtering (Web Dev, Marketing, etc.).
  - Dynamic Routing (`/portfolio/[id]`).
  - Rich Media Support (Images, Galleries, Video).
  - Data-Driven: All project details (metrics, team, timeline) are strictly typed.

### 4.3. Contact & Estimator

Advanced forms with client-side validation using `Zod` and `React Hook Form`.

- **Contact Form**: Validates Moroccan phone numbers (+212).
- **Project Estimator**: A logic-based calculator that updates estimated cost in real-time based on selected services and project scale.

## 5. Performance Optimization

- **Images**: All images use `next/image` for automatic compilation to WebP/AVIF and responsive sizing.
- **Fonts**: `next/font` for zero layout shift.
- **Code Splitting**: Automatic route-based splitting.
- **Lazy Loading**: Heavy components (like maps or complex charts) are lazy-loaded.

## 6. Deployment Strategy

The project is optimized for deployment on **Vercel**.

- **Zero Configuration**: automatic framework detection.
- **Analytics**: Vercel Analytics integration for performance monitoring.
- **Speed Insights**: Real-time Core Web Vitals tracking.

## 7. Future Roadmap

- **CMS Integration**: Connect to Sanity.io or Contentful for blog and portfolio management.
- **Authentication**: Add client portal for project tracking.
- **Payment Gateway**: Integrate Stripe/CMI for service deposits.












This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

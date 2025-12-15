# Implementation Plan: Additional Pages (Estimator, Blog, FAQ)

## Overview

Add three new pages to the Agadir Digital Agency website as separate routes with navigation links in the Header.

---

## 📋 Pages to Implement

### 1. Project Estimator (`/estimator`)

**Purpose**: AI-powered interactive project cost calculator
**Route**: `/[locale]/estimator`
**File**: `app/[locale]/estimator/page.tsx`

### 2. Blog (`/blog`)

**Purpose**: Content marketing and thought leadership
**Route**: `/[locale]/blog` and `/[locale]/blog/[slug]`
**Files**:

- `app/[locale]/blog/page.tsx` (blog list)
- `app/[locale]/blog/[slug]/page.tsx` (blog post)
- `content/blog/*.mdx` (blog posts)

### 3. FAQ (`/faq`)

**Purpose**: Answer common questions about services, workflow, pricing
**Route**: `/[locale]/faq`
**File**: `app/[locale]/faq/page.tsx`

---

## 🎯 Phase 1: Project Estimator Page

### Dependencies to Install

```bash
npm install canvas-confetti
npm install @types/canvas-confetti --save-dev
```

### Features

- **Input Fields**:
  - Project Type (dropdown): E-commerce, SaaS, Corporate, Portfolio, Blog
  - Industry (dropdown): Retail, Tourism, Hospitality, Technology, etc.
  - Features (checkboxes): Payment Gateway, User Auth, Real-time Data, AI Integration, Multilingual, Analytics Dashboard
  - Timeline (slider): 4-24 weeks
  - Team Size (slider): 2-10 members
- **Output**:
  - Estimated cost range (MAD)
  - Team composition breakdown
  - Timeline phases (Discovery, Design, Development, Testing, Launch)
  - ROI projection
  - Risk assessment
  - Recommendations
- **Actions**:
  - Calculate button (with confetti animation)
  - Share estimate (Web Share API)
  - Download PDF (future enhancement)
  - Save to localStorage

### UI Components Needed

- Select (from shadcn/ui)
- Checkbox (from shadcn/ui)
- Slider (already installed)
- Progress (from shadcn/ui)
- Card (already installed)

### Translations Needed

```json
{
  "estimator": {
    "title": "Project Cost Estimator",
    "subtitle": "Get an instant estimate for your project",
    "projectType": "Project Type",
    "industry": "Industry",
    "features": "Features",
    "timeline": "Timeline",
    "teamSize": "Team Size",
    "calculate": "Calculate Estimate",
    "results": "Your Estimate",
    "share": "Share Estimate",
    "recommendations": "Recommendations"
  }
}
```

---

## 📝 Phase 2: Blog Page (MDX)

### Dependencies to Install

```bash
npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx
npm install gray-matter reading-time
npm install rehype-highlight rehype-slug rehype-autolink-headings
npm install remark-gfm
```

### File Structure

```
app/
  [locale]/
    blog/
      page.tsx              # Blog list page
      [slug]/
        page.tsx            # Individual blog post
content/
  blog/
    en/
      getting-started.mdx
      web-development-trends-2025.mdx
    fr/
      demarrage.mdx
      tendances-developpement-web-2025.mdx
lib/
  blog.ts                   # Blog utilities (get posts, parse MDX)
```

### Blog Post Features

- **Frontmatter**:
  - title
  - description
  - date
  - author
  - tags
  - image
  - readingTime (auto-calculated)
- **Blog List Page**:
  - Grid of blog cards
  - Filter by tags
  - Search functionality
  - Pagination (if many posts)
  - Featured post highlight
- **Blog Post Page**:
  - Hero image
  - Reading time
  - Author info
  - Table of contents
  - Syntax highlighting for code
  - Share buttons
  - Related posts
  - Comments (future: Giscus/Disqus)

### Sample MDX Post

````mdx
---
title: "Web Development Trends in Morocco 2025"
description: "Explore the latest web development trends shaping the Moroccan digital landscape"
date: "2025-01-15"
author: "Agadir Agency Team"
tags: ["web-development", "trends", "morocco"]
image: "/blog/trends-2025.jpg"
---

# Web Development Trends in Morocco 2025

Morocco's digital landscape is evolving rapidly...

## Key Trends

1. **Mobile-First Development**
2. **Progressive Web Apps**
3. **AI Integration**

```tsx
// Example code with syntax highlighting
export default function Component() {
  return <div>Hello Morocco!</div>;
}
```
````

````

### Translations Needed
```json
{
  "blog": {
    "title": "Blog & Insights",
    "subtitle": "Latest news and insights from our team",
    "readMore": "Read More",
    "readingTime": "min read",
    "publishedOn": "Published on",
    "tags": "Tags",
    "relatedPosts": "Related Posts",
    "backToBlog": "Back to Blog"
  }
}
````

---

## ❓ Phase 3: FAQ Page

### Content Categories

1. **General Questions**
   - What services do you offer?
   - Where are you located?
   - What industries do you serve?
2. **Project Workflow**
   - What is your development process?
   - How long does a typical project take?
   - How do you handle revisions?
3. **Pricing & Payment**
   - How do you calculate project costs?
   - What payment methods do you accept?
   - Do you offer payment plans?
4. **Technical Questions**
   - What technologies do you use?
   - Do you provide hosting?
   - Do you offer maintenance?
5. **Support & Communication**
   - How can I contact you?
   - What are your working hours?
   - Do you offer post-launch support?

### UI Features

- **Accordion Component** (from shadcn/ui)
- **Search/Filter** functionality
- **Category tabs** or sections
- **Smooth scroll** to questions
- **Copy link** to specific question

### Data Structure

```typescript
interface FAQ {
  id: string;
  category: "general" | "workflow" | "pricing" | "technical" | "support";
  question: string;
  answer: string;
  tags?: string[];
}
```

### Sample FAQs

```typescript
const faqs: FAQ[] = [
  {
    id: "services-offered",
    category: "general",
    question: "What services does Agadir Agency offer?",
    answer:
      "We offer comprehensive digital services including web development, mobile app development, digital marketing, SEO optimization, UI/UX design, and ongoing maintenance and support.",
    tags: ["services", "general"],
  },
  {
    id: "project-timeline",
    category: "workflow",
    question: "How long does a typical web development project take?",
    answer:
      "Project timelines vary based on complexity. A simple website takes 4-6 weeks, while complex e-commerce platforms or custom applications can take 12-16 weeks. We provide detailed timelines during our initial consultation.",
    tags: ["timeline", "workflow"],
  },
  // ... more FAQs
];
```

### Translations Needed

```json
{
  "faq": {
    "title": "Frequently Asked Questions",
    "subtitle": "Find answers to common questions about our services",
    "searchPlaceholder": "Search questions...",
    "categories": {
      "general": "General",
      "workflow": "Workflow",
      "pricing": "Pricing",
      "technical": "Technical",
      "support": "Support"
    },
    "noResults": "No questions found",
    "stillHaveQuestions": "Still have questions?",
    "contactUs": "Contact Us"
  }
}
```

---

## 🔗 Phase 4: Header Navigation Updates

### Update Header Component

Add new navigation items:

```typescript
const navItems = [
  { label: t("nav.home"), href: "#hero" },
  { label: t("nav.services"), href: "#services" },
  { label: t("nav.portfolio"), href: "#portfolio" },
  { label: t("nav.estimator"), href: "/estimator" }, // NEW
  { label: t("nav.blog"), href: "/blog" }, // NEW
  { label: t("nav.faq"), href: "/faq" }, // NEW
  { label: t("nav.contact"), href: "#contact" },
];
```

### Mobile Menu

- Ensure new links work in mobile hamburger menu
- Add active state for current page
- Update routing logic for locale switching

---

## 📦 Dependencies Summary

### To Install

```bash
# Project Estimator
npm install canvas-confetti @types/canvas-confetti

# Blog (MDX)
npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx
npm install gray-matter reading-time
npm install rehype-highlight rehype-slug rehype-autolink-headings remark-gfm

# UI Components (if not already installed)
npx shadcn@latest add select
npx shadcn@latest add checkbox
npx shadcn@latest add progress
npx shadcn@latest add accordion
```

---

## 🎨 Design Consistency

### All Pages Must Include

- ✅ Light/Dark mode support
- ✅ Responsive design (mobile-first)
- ✅ Framer Motion animations
- ✅ Consistent color scheme (indigo/violet gradients)
- ✅ Proper meta tags for SEO
- ✅ Breadcrumb navigation
- ✅ Back to home link

---

## 📅 Implementation Order

### Step 1: Setup & Dependencies (30 min)

- Install all required packages
- Add shadcn/ui components
- Update next.config.ts for MDX support

### Step 2: FAQ Page (1 hour)

- Create FAQ data structure
- Build FAQ page component
- Add accordion UI
- Add search/filter
- Add translations

### Step 3: Project Estimator (2 hours)

- Create estimator page
- Implement calculation logic
- Add confetti animation
- Add share functionality
- Add translations

### Step 4: Blog Setup (2 hours)

- Configure MDX
- Create blog utilities
- Build blog list page
- Build blog post page
- Create sample blog posts
- Add translations

### Step 5: Header Updates (30 min)

- Update navigation items
- Test routing
- Update mobile menu
- Add active states

### Step 6: Testing & Polish (1 hour)

- Test all pages
- Verify light/dark mode
- Test locale switching
- Mobile responsiveness
- SEO verification

**Total Estimated Time: 7 hours**

---

## 🚀 Next Steps

1. **Approve this plan**
2. **Start with FAQ** (quickest win)
3. **Then Estimator** (high value)
4. **Finally Blog** (content foundation)
5. **Update Header** (tie it all together)

---

## 📝 Notes

- All pages will use the same design system
- All pages will support EN/FR locales
- All pages will have proper SEO metadata
- Blog posts can be added incrementally
- FAQ can be expanded over time
- Estimator calculations based on real market rates

---

**Ready to proceed?** Let me know if you'd like to start implementation or if you want to adjust the plan!

# GLD Corporate Website - Project Structure

## Overview
This is a Next.js 14 corporate website with TypeScript, microCMS integration, and GSAP animations.

## Directory Structure

### Root Files
- `package.json` - Project dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `next.config.js` - Next.js configuration
- `.gitignore` - Git ignore rules
- `.eslintrc.json` - ESLint configuration
- `README.md` - Project documentation

### src/app/ - App Router
Next.js 14 App Router structure with route groups:

#### (marketing)/ - Marketing Pages Layout Group
- `layout.tsx` - Marketing layout wrapper
- `page.tsx` - Homepage
- `about/page.tsx` - About page
- `services/` - Service pages
  - `garden-lifestyle/page.tsx`
  - `archviz/page.tsx`
  - `dx-development/page.tsx`
- `works/` - Portfolio/Works
  - `page.tsx` - Works listing
  - `[slug]/page.tsx` - Work detail page
- `news/` - News/Blog
  - `page.tsx` - News listing
  - `[slug]/page.tsx` - News detail page
- `contact/page.tsx` - Contact page

#### (legal)/ - Legal Pages Layout Group
- `privacy/page.tsx` - Privacy policy
- `terms/page.tsx` - Terms of service
- `specified-commercial-transactions/page.tsx` - Commercial transactions

#### api/ - API Routes
- `contact/route.ts` - Contact form submission
- `preview/route.ts` - Preview mode for CMS
- `revalidate/route.ts` - ISR revalidation

#### Root App Files
- `layout.tsx` - Root layout
- `sitemap.ts` - Sitemap generation
- `robots.ts` - Robots.txt generation
- `manifest.ts` - PWA manifest

### src/components/
Organized by purpose:

#### common/ - Common Components
- `Header/` - Site header
- `Footer/` - Site footer
- `Navigation/` - Navigation component
- `SEO/` - SEO utilities

#### features/ - Feature Components
- `Hero/` - Hero section
- `AxisShowcase/` - Showcase component
- `WorksGrid/` - Works grid layout
- `WorkCard/` - Work card component
- `NewsCard/` - News card component
- `ContactForm/` - Contact form
- `Gallery/` - Image gallery

#### animations/ - Animation Components
- `ScrollTrigger/` - GSAP scroll triggers
- `ParallaxSection/` - Parallax effects
- `FadeIn/` - Fade in animations

#### ui/ - UI Components
- `Button.tsx` - Button component
- `Input.tsx` - Input component
- `Card.tsx` - Card component

### src/lib/ - Utilities & Configuration
- `microcms/` - microCMS client configuration
- `gsap/` - GSAP setup and configuration
- `utils/` - Utility functions
- `constants/` - Application constants

### src/hooks/ - Custom React Hooks
- `useScrollAnimation.ts` - Scroll animation hook
- `useMediaQuery.ts` - Media query hook
- `useIntersectionObserver.ts` - Intersection observer hook

### src/types/ - TypeScript Definitions
- `microcms.d.ts` - microCMS type definitions
- `global.d.ts` - Global type definitions

### src/styles/ - Styles
- `globals.css` - Global styles

### public/ - Static Assets
- `images/` - Image assets
- `videos/` - Video assets
- `fonts/` - Font files

### docs/ - Documentation
- Documentation files

### tests/ - Tests
- Test files

### scripts/ - Build Scripts
- Build and utility scripts

## Technology Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **CMS**: microCMS
- **Animations**: GSAP
- **Styling**: CSS Modules / Tailwind CSS (ready for integration)

## Getting Started
1. Install dependencies: `npm install`
2. Set up environment variables (see `.env.example`)
3. Run development server: `npm run dev`
4. Open http://localhost:3000

## Project Status
✅ Directory structure created
✅ Basic files and placeholders added
✅ Configuration files set up
🚧 Implementation pending for individual components and pages


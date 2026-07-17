# WebArchitects - Blueprint to Building

This is the flagship landing page for WebArchitects, built with Next.js (App Router), React, TypeScript, Tailwind CSS, and Framer Motion. It acts as a professional storefront designed to convert small businesses in Assam and across India.

## Tech Stack
- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS (with custom tokens)
- Animation: Framer Motion
- Icons: Lucide React

## Content Management
The content for the site is deliberately kept separate from the layout code. You can easily update the core sections by editing the files in the `src/data/` directory:

- **Portfolio (`src/data/portfolio.ts`)**: Add or remove client projects. They will automatically render in the "Blueprint Register" section.
- **Testimonials (`src/data/testimonials.ts`)**: Update client quotes and reviews.
- **Pricing (`src/data/pricing.ts`)**: Modify tiers, prices, and features.
- **Services (`src/data/services.ts`)**: Update the grid of services offered.
- **FAQ (`src/data/faq.ts`)**: Manage the frequently asked questions.

## Running Locally

1. Install dependencies: `npm install`
2. Run the development server: `npm run dev` (run in background if needed)
3. Open http://localhost:3000 with your browser to see the result.

## Important Note on Hosting (Vercel)

If you plan to host this site on Vercel, please note that their free "Hobby" tier is restricted to **non-commercial** use. Because this landing page is selling client work (a commercial service), it violates those terms of service.

**Recommendation:** While pre-launch testing on the free tier is generally fine, budget for Vercel Pro (~$20/month) or consider an alternative host (like Cloudflare Pages or a traditional VPS) before officially taking paying orders through the site.

## Design System Notes
This site uses a specific token-based design system defined in `src/app/globals.css`.
- **Colors:** Derived from `Ink Navy`, `Blueprint Teal`, `Brass`, `Paper`, `Slate`, and `Signal Green`.
- **Typography:** Uses `Space Grotesk` (Display), `IBM Plex Sans` (Body), and `IBM Plex Mono` (Utility).
- **Aesthetic:** "Blueprint to Building" — minimal, technical, structural, avoiding generic AI templates.

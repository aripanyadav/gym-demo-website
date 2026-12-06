# Forgehaus Fitness — Premium Gym Website

A production-style, fully responsive single-page website for a fictional premium gym in Kathmandu. Built as a portfolio project with React, TypeScript and hand-written CSS — no UI framework, no template shortcuts.

![Forgehaus Fitness](public/og-cover.jpg)

## Highlights

- **Dark, premium visual system** with a lime accent, custom type scale and spacing tokens
- **Mobile-first responsive layout** across mobile, tablet and desktop
- **Sticky navbar** with smooth scrolling, active-section highlighting and a full-screen mobile menu
- **Booking modal** with plan pre-selection, validation, focus trap and success state
- **Interactive class timetable** with day tabs and Strength / Cardio / Yoga filters
- **BMI calculator** with range validation, category result, healthy weight range and animated gauge
- **Testimonial carousel** with autoplay, pause-on-hover, dots, arrows and keyboard support
- **Contact form** with inline validation, success state and a Google Maps embed
- **FAQ accordion** with accessible `aria-expanded` / `aria-controls` wiring
- **Scroll reveal animations**, preloader, marquee and scroll-to-top progress ring
- **Accessibility**: skip link, semantic landmarks, labelled forms, visible focus states, `prefers-reduced-motion` support
- **SEO**: descriptive metadata, Open Graph / Twitter cards, JSON-LD `HealthClub` schema, semantic heading order and alt text

## Tech stack

| Layer      | Choice                                      |
| ---------- | ------------------------------------------- |
| UI         | React 19 + TypeScript                       |
| Build      | Vite 8                                      |
| Styling    | Hand-written CSS with custom properties     |
| Icons      | Inline SVG sprite component (no icon lib)   |
| Linting    | ESLint 10 + typescript-eslint               |
| Fonts      | Space Grotesk (display) + Inter (body)      |

## Getting started

```bash
cd gym-website
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it in your browser.

### Scripts

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Start the dev server with HMR             |
| `npm run build`   | Type-check and build for production       |
| `npm run preview` | Preview the production build locally      |
| `npm run lint`    | Run ESLint across the project             |

## Project structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx / .css        # sticky nav, mobile menu, active link
│   │   └── Footer.tsx / .css        # links, contact, socials, watermark
│   ├── ui/
│   │   ├── Icon.tsx                 # typed inline SVG icon set
│   │   ├── SectionHeading.tsx       # reusable eyebrow + h2 + lead
│   │   ├── BookingModal.tsx / .css  # plan enquiry modal
│   │   ├── Preloader.tsx / .css
│   │   ├── ScrollToTop.tsx / .css
│   │   └── Marquee.tsx / .css
│   └── sections/
│       ├── Hero.tsx / .css
│       ├── About.tsx / .css
│       ├── Services.tsx / .css
│       ├── Plans.tsx / .css
│       ├── Trainers.tsx / .css
│       ├── Schedule.tsx / .css
│       ├── Transformations.tsx / .css
│       ├── Testimonials.tsx / .css
│       ├── BmiCalculator.tsx / .css
│       ├── Contact.tsx / .css
│       └── Faq.tsx / .css
├── data/content.ts                  # all copy, pricing, trainers, timetable, FAQs
├── hooks/
│   ├── useActiveSection.ts
│   └── useScrollReveal.ts
├── App.tsx
├── main.tsx
└── index.css                        # design tokens, reset, utilities
```

## Customising

- **Copy, prices, trainers, timetable, FAQs** — edit `src/data/content.ts`.
- **Colours, spacing, radii, fonts** — edit the custom properties in `src/index.css`.
- **Images** — replace files in `public/images/` (keep the same filenames). Update `public/og-cover.jpg` for social previews.
- **Contact details / address / hours** — the `brand` object in `src/data/content.ts`.

## Images

All photography is **CC0 / public domain** and shows no identifiable people, stored locally in `public/images/` so the site works offline.

| File | Source | License |
| ---- | ------ | ------- |
| `hero.jpg`, `og-cover.jpg` | “Gym 01 16k Panorama” — Sergej Majboroda via Poly Haven (Wikimedia Commons) | CC0 |
| `about.jpg` | “Wrestling gym panorama” — Poly Haven (Wikimedia Commons) | CC0 |
| `about-2.jpg` | “01 Wrestling gym” — Poly Haven (Wikimedia Commons) | CC0 |

No member, trainer or before/after photos are used — trainer and member visuals are CSS-generated monograms/stat panels. Replace with your own licensed brand photography before a commercial launch.

## Notes

- The forms are **front-end only** (no backend). Submissions show a success state but are not delivered anywhere. Wire them to Formspree, Netlify Forms or your own API before going live.
- **Prices are in NPR**; map, social, contact and booking details are placeholders for a **fictional** business.
- Contact phone/email are intentionally non-working placeholders (`+977 00 000 000`, `hello@example.com`).
- Test with `npm run build` before deploying. The output in `dist/` can be hosted on Netlify, Vercel, GitHub Pages or any static host.

---

Designed and built as a portfolio project. Content is fictional.

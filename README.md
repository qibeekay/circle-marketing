# Circle — CircleHQCompany

Marketing, brand strategy, production, podcast, paid media, and live event agency website for **CircleHQCompany** (`CircleHq`), built with React 19, TypeScript, Tailwind CSS v4, GSAP, and Vite.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** GSAP + ScrollTrigger & HTML5 Canvas 3D wireframes
- **Icons:** Lucide React

## Project Structure

```text
circle-marketing/
├── public/
│   ├── circle_logo.png             # Official Circle brand logo
│   └── favicon.png                 # Official Circle favicon
├── src/
│   ├── assets/
│   │   └── images/                 # Bundled photography & campaign imagery
│   ├── components/
│   │   ├── layout/                 # Header, footer, full-screen menu, loader, cursor
│   │   ├── sections/               # Interactive page sections, carousels, modals
│   │   ├── ui/                     # Reusable UI primitives (logo, clock, buttons, images)
│   │   └── visuals/                # Interactive 3D continuous-line canvas sculptures
│   ├── context/                    # ThemeProvider & hash RouterProvider
│   ├── data/                       # Brand configuration, services, playbooks & studio notes
│   ├── pages/                      # Route page views (Home, Services, ServiceDetail, Work, About, Contact)
│   ├── styles/                     # Global styles, theme tokens & Tailwind entry
│   ├── types/                      # Shared TypeScript interfaces & types
│   ├── utils/                      # Canvas & procedural animation helpers
│   ├── App.tsx                     # Root application shell & route switch
│   └── main.tsx                    # React DOM entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Type-check and build for production:**
   ```bash
   npm run build
   ```

4. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

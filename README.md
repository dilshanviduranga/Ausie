# RC Crawler Experience – Angular

This project is a **fully Angular** single-page application (converted from React/Vite). It showcases the RC Crawler Experience with sections for pricing, tracks, vehicles, safety, gallery, and a multi-step booking flow.

## Tech stack

- **Angular 18** (standalone components, reactive patterns)
- **Tailwind CSS** (theme and utilities)
- **TypeScript**
- **Angular Router** (home + 404)

## Getting started

### Prerequisites

- Node.js 18+
- npm

### Install and run

1. **Install dependencies** (use a clean install if you had a previous React/Vite setup):

   ```sh
   # Optional: remove old node_modules for a clean install
   # rm -rf node_modules package-lock.json   (Unix)
   # rmdir /s /q node_modules & del package-lock.json   (Windows)

   npm install
   ```

2. **Serve the app**:

   ```sh
   npm start
   ```

   Or:

   ```sh
   npx ng serve
   ```

   Open **http://localhost:4200**.

3. **Build for production**:

   ```sh
   npm run build
   ```

### Tailwind CSS

Tailwind is configured in `tailwind.config.ts` and `postcss.config.js`. If styles don’t apply after install, run:

```sh
npx ng add tailwindcss
```

and follow the prompts.

### Assets

Place these in `src/assets/` so images load correctly:

- `hero-bg.jpg`
- `vehicle-rc.png`
- `track-boulder.jpg`, `track-night.jpg`, `track-jungle.jpg`
- `action-family.png`, `action-climb.png`

## Project structure

- `src/app/app.component.ts` – root component with router outlet
- `src/app/app.routes.ts` – routes (home, 404)
- `src/app/pages/` – index (main landing), not-found (404)
- `src/app/components/` – navbar, hero, badges, pricing, tracks, vehicles, safety, action, CTA, booking, footer
- `src/styles.css` – global styles and Tailwind
- `src/index.html` – entry HTML
- `angular.json` – Angular workspace and build config

## Scripts

| Command        | Description                |
|----------------|----------------------------|
| `npm start`    | Dev server (ng serve)      |
| `npm run build`| Production build           |
| `npm run build:dev` | Development build     |
| `npm run test` | Run unit tests (Karma)     |

## Features

- **Single-page layout**: Navbar, hero, badges, pricing, tracks, vehicles, safety, action gallery, CTA, booking, footer
- **Booking flow**: 5 steps (date/time → vehicle → track → duration + terms → payment)
- **Routing**: `/` → index, `**` → 404
- **Responsive layout** and existing Tailwind theme (Bebas Neue + Inter, dark theme, amber primary)

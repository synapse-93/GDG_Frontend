# GDG on Campus — RV College of Engineering

A frontend-only community website for **GDG on Campus RVCE** covering campus workshops, technical tracks, and the chapter core team.

[**Live Demo**](https://gdgfrontend-jet.vercel.app) &middot; [**Design Note**](./DESIGN_NOTE.md) &middot; [**Events**](https://gdgfrontend-jet.vercel.app/events) &middot; [**Team**](https://gdgfrontend-jet.vercel.app/team)

---

## Screenshots

### Home (`/`)

| Light Mode (`1440×900`) | Dark Mode (`1440×900`) |
| :---: | :---: |
| ![Home Desktop Light](public/screenshots/home-desktop-light.png) | ![Home Desktop Dark](public/screenshots/home-desktop-dark.png) |

### Events Directory (`/events`)

| Light Mode (`1440×900`) | Dark Mode (`1440×900`) |
| :---: | :---: |
| ![Events Desktop Light](public/screenshots/events-desktop-light.png) | ![Events Desktop Dark](public/screenshots/events-desktop-dark.png) |

### Event Detail (`/events/linux-and-systems-night`)

| Light Mode (`1440×900`) | Dark Mode (`1440×900`) |
| :---: | :---: |
| ![Event Detail Desktop Light](public/screenshots/event-detail-desktop-light.png) | ![Event Detail Desktop Dark](public/screenshots/event-detail-desktop-dark.png) |

### Team Directory (`/team`)

| Light Mode (`1440×900`) | Dark Mode (`1440×900`) |
| :---: | :---: |
| ![Team Desktop Light](public/screenshots/team-desktop-light.png) | ![Team Desktop Dark](public/screenshots/team-desktop-dark.png) |

<details>
<summary>View Mobile Screens</summary>

<br />

| Home Light | Home Dark |
| :---: | :---: |
| ![Home Mobile Light](public/screenshots/home-mobile-light.png) | ![Home Mobile Dark](public/screenshots/home-mobile-dark.png) |

| Events Light | Events Dark |
| :---: | :---: |
| ![Events Mobile Light](public/screenshots/events-mobile-light.png) | ![Events Mobile Dark](public/screenshots/events-mobile-dark.png) |

| Event Detail Light | Event Detail Dark |
| :---: | :---: |
| ![Event Detail Mobile Light](public/screenshots/event-detail-mobile-light.png) | ![Event Detail Mobile Dark](public/screenshots/event-detail-mobile-dark.png) |

| Team Light | Team Dark |
| :---: | :---: |
| ![Team Mobile Light](public/screenshots/team-mobile-light.png) | ![Team Mobile Dark](public/screenshots/team-mobile-dark.png) |

</details>

---

## Key Features

- **Warm Paper Light Default & Circular Theme Switch:** Opens in a warm paper Light theme (`#F6F4EE`) with deep ink text (`#151513`), and switches to Dark mode (`#101113`) via a 3D tactile navbar switch powered by the native circular `document.startViewTransition` API.
- **2-Column Editorial Hero (`/`):** Pairs a single-line `Bricolage Grotesque` headline, primary CTAs (`Explore Events` and `Quick Search ⌘K`), and an inline Next Session strip (`Linux & Systems Night` with a static `tabular-nums` countdown) on the left with a fanned 3D interactive Track Deck and cursor-tracking cubic-Bézier `BendingIndicator` wave rail on the right.
- **Events Directory (`/events`):** Supports FLIP `Posters ↔ Schedule` layout morphing, URL-synced filters (`?track=&status=&view=`), and keyboard shortcuts (`/` to search, `G` / `L` to toggle views, `0`–`4` for tracks). All 3 upcoming sessions (`Linux & Systems Night`, `Autonomous AI Agents Workshop`, and `Web Performance & Edge Architecture`) feature interactive flat-geometric M3 `EventArtwork` mascots (`Tux-Bot`, `Agent-Bot`, `Edge-Bot`) on both Home and `/events`, while real campus workshop photography is reserved exclusively for past recaps.
- **Interactive Event Detail (`/events/[slug]`):** Includes a client-side Lab Prep Checklist with a live progress bar, an expandable session agenda with 1-click copyable CLI snippets, working `.ics` calendar file export, and speaker chips that deep-link to `/team?member=<slug>`.
- **Team Directory (`/team`):** Features 6 Core Team 3D-flip lanyard passes—hanging on an SVG wire on desktop and presented as a horizontal swipeable 3D-flip carousel on mobile—each carrying an interactive `MascotBot` SVG with 60fps cursor eye-tracking, idle blink, and click-to-jump motion.
- **Global Interactions:** `⌘K` / `Ctrl K` Command Palette, floating frosted-glass mobile bottom dock, Lenis smooth scroll on desktop, cursor-bending `ElasticDivider` hairlines, `MagneticButton` CTAs, and CSS scroll-driven parallax on recap photography.

---

## Tech Stack & Setup

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, static generation) & TypeScript (strict mode) |
| **Styling** | Tailwind CSS v4 (`@theme inline` + class-based dark mode) |
| **Motion** | `motion` (`motion/react` + `<LazyMotion strict>` + `motion/react-m`), native View Transitions API |
| **Smooth Scroll** | `lenis` (desktop pointer scroll) |
| **Theming** | `next-themes` (`attribute="class"`, Light default) |
| **Icons** | `lucide-react` (ISC License) |
| **Fonts** | `Bricolage Grotesque`, `Plus Jakarta Sans`, and `JetBrains Mono` via `next/font/google` |

```bash
npm install
npm run dev
npm run build
```

---

## Performance & Guardrails

- **PageSpeed & Stability:** Static prerendered routes, `0` Cumulative Layout Shift (CLS), `0` React hydration warnings, `0px` horizontal overflow across `375px` mobile and `1440px` desktop, and 95+ PageSpeed scores across Desktop and Mobile.
- **Challenge Guardrails:**
  - Zero backend, zero analytics scripts, and zero tracking pixels.
  - Zero RSVP counters, attendee counts, or attendee lists.
  - Zero comment sections, reactions, or live chat widgets.
  - 100% synthetic student names, handles, and demo links.
  - WCAG AA text contrast in both Light and Dark themes (strict `#111827` dark ink on Google Yellow).
  - Full `prefers-reduced-motion` support across Motion springs, CSS View Transitions, and scroll animations.

---

## Credits & Disclaimer

- **Photography (`public/images/campus/`):** Past event recap photos via Unsplash (Unsplash License) by [Teemu Paananen](https://unsplash.com/photos/bzdhc5b3Bxs) (`recap-1.jpg`), [NESA by Makers](https://unsplash.com/photos/IgUR1iX0mqM) (`recap-2.jpg`), and [Annie Spratt](https://unsplash.com/photos/QckxruozjRg) (`recap-3.jpg`).
- **Fonts & Icons:** Google Fonts (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`) and [Lucide Icons](https://lucide.dev/) (`lucide-react`, ISC License). All `MascotBot` and `EventArtwork` illustrations are original inline SVGs.

This is an independent student community chapter website and is not an official Google product.

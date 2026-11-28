# Design Note — GDG on Campus RV College of Engineering

## 1. Visual Direction & Theme System
The site pairs an editorial grid with Material 3 Expressive color surfaces instead of defaulting to a dark SaaS template. First-time visitors land on a warm paper Light theme (`#F6F4EE`) with deep ink text (`#151513`) and hairline borders, with a full Dark mode (`#101113`) one click away in the top navbar.

The circular Light ↔ Dark switch uses the native `document.startViewTransition` API to expand the new theme radially from the button's coordinates, while falling back cleanly when `prefers-reduced-motion` is enabled.

## 2. Typography
Three Google Fonts divide roles clearly across the interface:
- **`Bricolage Grotesque`** for display headlines and section titles so campus posters and hero headings carry strong visual presence.
- **`Plus Jakarta Sans`** for body copy, event descriptions, and bios.
- **`JetBrains Mono`** (`tabular-nums`) strictly for dates, venues, keyboard shortcuts, CLI lab commands, and the live countdown.

## 3. Home Hero Balance
The Home Hero uses a 2-column desktop layout aligned with the navbar container (`max-w-[1440px]`) so the fanned 3D interactive Track Deck serves as the single bold color focal point on the right. The left column stays calm and readable: headline, short intro, `Explore Events` and `Quick Search ⌘K` actions, an inline Next Session strip (`Linux & Systems Night` + static `tabular-nums` countdown chips), and a single metadata line linking to `/team`.

## 4. Google Brand Colors & Visual Split
The four Google brand colors—Blue (`#1A73E8`), Green (`#188038`), Red (`#D93025`), and Yellow (`#F9AB00`)—are used functionally to code the chapter's four tracks (`Web`, `AI / ML`, `Cloud`, and `Android`), lanyard passes, and upcoming event cards rather than as decorative gradients.

To keep the visual hierarchy clear between upcoming and past sessions:
- **Upcoming Events & Team (`/events`, `/team`):** Use flat-geometric M3 mascot illustrations (`EventArtwork` for `Tux-Bot`, `Agent-Bot`, `Edge-Bot`, and `MascotBot` on `/team` passes) with 60fps cursor eye-tracking, idle blink, and click-to-jump spring motion.
- **Past Recaps (`/`, `/events`, `/events/[slug]`):** Use real campus workshop photography (credited via Unsplash) paired with CSS scroll-driven parallax.

## 5. Desktop vs. Mobile Interaction Patterns
Interactions adapt to the input device rather than forcing hover effects onto touchscreens:
- **Desktop (`lg` and up):** Hanging SVG-wire 3D-flip lanyard passes on `/team`, cursor-tracking cubic-Bézier `BendingIndicator` wave rail on the Hero Track Deck, `ElasticDivider` hairlines, `MagneticButton` CTAs, `⌘K` Command Palette, and Lenis smooth scroll.
- **Mobile (`< lg`):** Floating frosted-glass bottom navigation dock, horizontally swipeable Track Deck and 3D-flip Team carousels, and a sticky Register bar on Event Detail pages.

## 6. Event Utilities & Motion Architecture
Motion runs on `motion/react` wrapped in async `<LazyMotion strict>` (`domMax`) and `<MotionConfig reducedMotion="user">`, animating only GPU-composited properties (`transform`, `opacity`, and view-transition `clip-path`).

- **`/events`:** Shared-element FLIP morphing (`Posters ↔ Schedule`), URL-synced filters (`?track=&status=&view=`), and keyboard shortcuts (`/`, `G`, `L`, `0`–`4`).
- **`/events/[slug]`:** Client-side Lab Prep Checklist with live progress tracking, expandable agenda with 1-click copyable CLI snippets, working RFC 5545 `.ics` calendar export, and deep-linked speaker chips to `/team?member=<slug>`.

## 7. Accessibility & Guardrails
Both themes meet WCAG AA contrast across all text and controls, including dark `#111827` ink on Google Yellow surfaces and visible `#4285F4` focus rings. The GDG bracket logo keeps clean clear space, the footer carries the required independent student chapter disclaimer, and the codebase contains zero backend endpoints, zero analytics or tracking, zero RSVP/attendee counts, zero comments or chat widgets, and 100% synthetic student data.

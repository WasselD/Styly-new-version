# Styly — Redesigned Landing Experience

A modern Next.js App Router redesign of **Styly** (Personal Style Assistant), built with bold editorial typography (`Syne` + `Space Grotesk`), Tailwind CSS, and Framer Motion.

> **Version:** `2.0.0` (Redesign by [Wassel Dridi](https://github.com/wasselD) · [LinkedIn](https://www.linkedin.com/in/wasseldridi/))

---

## What Changed in This Version

### Architecture & Tech Stack
- **Full JSX & App Router Migration**: Converted legacy static HTML/CSS/JS pages into modular React `.jsx` pages and components under `app/components/` and `app/content/`.
- **Pure Tailwind CSS + Framer Motion**: Removed external Bootstrap CDN dependencies; styled with Tailwind CSS utility tokens, custom dot-grid backgrounds, and `#ff4f76` → `#ff8438` brand gradients on `#0d0b0c` / `#fafafa` surfaces.
- **Bold Typography**: Replaced thin weights with `Syne` (600–800) for display headings and `Space Grotesk` (500–700) for body copy.

### UI & Interactive Features
- **Floating Glassmorphic Navbar (`SiteHeader`)**: Sticky pill header with animated active-route indicator, top scroll-progress bar, mobile drawer, and **Download the App** menu linking directly to the [App Store](https://apps.apple.com/us/app/styly-app/id6760997988) and [Google Play](https://play.google.com/store/apps/details?id=com.stylistanetwork.styly&pli=1).
- **Hero & Phone Mockups**: Left and right tilted transparent phone mockups flanking centered typography, user avatar social proof, and a responsive 3-phone showcase on mobile.
- **Kinetic Marquee & Bento Mode Switcher**: Infinite marquee banner and an animated `Everyday` / `Creators` / `Brands` mode switcher.
- **Cascading Sticky Steps (`StickySteps`)**: Scroll-docked 3-step cards that stack cleanly into view.
- **3-Row Reviews Marquee (`ReviewsMarquee`)**: Infinite horizontal community reviews loop.
- **Floating Back-to-Top (`BackToTop`)**: Responsive scroll-to-top button across desktop and mobile viewports.

### Contact Form Security & Rate Limiting
- **Fixed Form UX**: Disabled `autoComplete` on contact inputs and fixed the message textarea size (`resize-none`).
- **Server & Client Protection (`/api/contact` + `PageEnhancements`)**:
  - IP-based sliding-window rate limiting (`3` requests per `5` minutes, `30s` cooldown) + `localStorage` client cooldown.
  - Honeypot field (`_honey`), minimum form-fill timing check, same-origin validation, and input sanitization.

---

## Routes

- `/` — Home
- `/about` — Our Story
- `/how-it-work` — How It Works
- `/service` — For Brands / Services
- `/contact` — Contact
- `/create-account` — Create Account
- `/api/contact` — Rate-limited Contact API (`POST`)

---

## Run Locally

```bash
npm install
npm run dev
```

For production:

```bash
npm run build
npm start
```

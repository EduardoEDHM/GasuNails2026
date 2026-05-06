# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Server

```bash
python -m http.server 8080
```

Open `http://localhost:8080` in the browser. No build step — changes to HTML/CSS/JS are reflected on reload.

## Architecture

Static HTML/CSS/JS site. No framework, no bundler, no package manager.

**Script load order in `index.html` matters:**
1. `js/constants.js` — defines globals `SALON_INFO`, `SERVICES`, `TESTIMONIALS`, `GALLERY_IMAGES`
2. `js/smooth-scroll.js` — initializes Lenis
3. `js/navbar.js` — hamburger toggle, scroll class
4. `js/animations.js` — reads the globals above; renders services, gallery, testimonials via `innerHTML`; IntersectionObserver for fade-in
5. `js/gallery.js` — lightbox
6. `js/floating-button.js` — floating chat menu
7. `js/main.js` — performance monitoring, prefetch

**CSS is per-section:** `styles.css` holds design tokens and shared components; each section has its own file (`navbar.css`, `hero.css`, etc.).

## Design System

All design tokens live in `css/styles.css` `:root`. Key values:
- `--color-primary: #e75480` — brand pink (used on eyebrow labels, accents, CTAs)
- `--font-primary: 'DM Sans'` — all body/UI text
- `--font-accent: 'Playwrite BR'` — eyebrow labels (`.eyebrow-script`), prices, footer tagline
- `--spacing-2xl: 5rem` — standard section padding

Shared section pattern: `.section-header` > `.eyebrow-script` (Playwrite BR, pink, with SVG wave underline via `::after`) + `h2` + `.section-subtitle`.

## Content Updates

All dynamic content is in `js/constants.js` — edit this file to change salon info, services list, testimonials, or gallery image paths. Gallery images live in `assets/`.

To enable PDF download, update `animations.js`:
```js
document.getElementById('download-services').addEventListener('click', () => {
  window.location.href = 'documents/servicios.pdf'; // replace alert()
});
```

## Critical Constraints

**Lenis + CSS transforms conflict:** Lenis runs a `requestAnimationFrame` loop that overrides CSS `transform` transitions on `position: fixed` elements. For the mobile fullscreen menu this means:
- Do NOT use `transform: translateY` transitions for show/hide — Lenis resets them every frame
- Use `display: none` ↔ `display: flex` toggled by the `.active` class, with `@keyframes` (opacity only) for animation

**`backdrop-filter` breaks fixed positioning:** Any non-`none` value for `backdrop-filter` on a parent element makes that parent the containing block for `position: fixed` children (CSS spec side-effect). The base `.navbar` intentionally omits `backdrop-filter`; it's only added on `.navbar.scrolled`.

**`html { scroll-behavior: auto }`** is intentional — Lenis handles smooth scrolling. Setting `scroll-behavior: smooth` would conflict.

**Smooth scroll offset:** Use `lenis.scrollTo(target, { offset: -70 })` for navbar-compensated anchor jumps (navbar height = 70px).

## Mobile Menu

The mobile menu (`≤768px`) is fullscreen pink:
- Opens/closes via JS toggling `.active` on `#navbar-menu` and `#navbar-toggle`
- `:has(.navbar-toggle.active)` CSS selector turns the navbar bar pink when menu is open
- Hamburger → X animation: `translateY(8px) rotate(45deg)` on span 1, `translateY(-8px) rotate(-45deg)` on span 3

## Deployment

Deployed to Vercel. Push to connected GitHub repo — no build command needed, publish directory is root `/`.

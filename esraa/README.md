# Studio® — Portfolio Template

A one-page, playful designer-portfolio template built with plain **HTML**, **Sass**, and **Tailwind CSS** (no framework, no bundler beyond the Tailwind/Sass CLIs). Structure and vibe are modeled after a reference portfolio site: hero, about/stats, projects, services, reviews, FAQ, CTA, and footer — all with placeholder copy and CSS-only placeholder art, ready for you to swap in your real content.

## Structure

```
index.html                 → all markup, references dist/css/style.css + dist/js/main.js
src/scss/
  main.scss                → entry point (Tailwind directives + all partials)
  _variables.scss          → color tokens, radii, shadows, easing
  _base.scss                → resets, headings, eyebrow tag, containers
  _decor.scss               → stickers, dots, corner-fold, float animation
  _buttons.scss             → .btn variants
  _nav.scss                 → sticky header + mobile menu
  _hero.scss                 → hero scene (CSS sky/hills/cloud), headline, gallery strip
  _about.scss                → about copy + stat cards
  _projects.scss             → dark projects section + browser-mockup cards
  _services.scss             → pastel service rows
  _reviews.scss               → testimonial cards
  _faq.scss                   → accordion
  _cta.scss                    → closing call-to-action
  _footer.scss                 → footer
  _animations.scss             → [data-reveal] scroll-in helpers
src/js/main.js               → nav scroll state, mobile menu, FAQ accordion, IntersectionObserver reveal
dist/                          → built CSS/JS (generated — see Build below)
tailwind.config.js
postcss.config.js
```

## Customizing

- **Colors/fonts**: edit the palette in `tailwind.config.js` and `src/scss/_variables.scss` (keep both in sync — the Sass variables mirror the Tailwind theme for use inside custom component classes).
- **Copy**: everything in `index.html` is placeholder — profile name/role, headline, stats, the five project cards, services, testimonials, FAQ answers, and footer links.
- **Images**: project thumbnails and the hero/CTA backdrops are pure CSS gradients (`.media--1` … `.media--5` in `_projects.scss`, `.hero__scene` / `.cta` in their partials) so there are zero external asset dependencies. Swap any of them for a real `<img>` or `background-image` whenever you have real screenshots.
- **Avatars**: testimonial and profile avatars are colored initials circles (`.review-card__avatar`, `.hero__avatar`) — replace with real photos if you want.

## Build

Requires Node.js.

```bash
npm install        # installs tailwindcss + sass (dev dependencies only)
npm run build       # compiles Sass → runs Tailwind CLI → copies JS into dist/
```

Then just open `index.html` in a browser (no server required).

For local development with auto-rebuild while editing Sass:

```bash
npm run watch:sass   # terminal 1
npm run watch:css    # terminal 2
```

(`watch:css` needs `dist/css/_pre-tailwind.css` to exist first — run `npm run build` once before starting the watchers.)

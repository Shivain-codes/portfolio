# Folira portfolio recreation

Run `npm install` and `npm run dev`, then open http://localhost:3000. `npm run build` creates the production build; `npm start` serves it.

The homepage, About, Works, Blog, six case studies, and six articles use local media in `public/folira`. Content and imagery are drawn from https://folira.framer.media.

## Motion

- Lenis 1.1.9 provides the reference's one-second smooth wheel scrolling, with native touch scrolling.
- Desktop opening: pinned scene, cards separate by 500px per viewport, then fade at 1,000px while the work carousel scales from 0.5 to 1. The carousel uses manual arrows and swiping, not scroll-driven project switching.
- Mobile/tablet: shrinking hero behind a vertical project list; horizontally scrollable process cards on phones.
- Scroll-linked word color, spring entrances, heading word stagger, sticky process cards shrinking to 0.8, split photo revealing pricing, contact scale reveal, perspective testimonial carousel, rolling hover text, logo marquee, About role rotation, counters, and experience reveals.
- Reduced-motion preferences disable smooth scrolling and major movement while preserving content and navigation.

## Forms

Contact and newsletter forms are local demos. They do not send email or create subscriptions. Replace their submit handlers with your preferred service before publishing.

## Validation

Production build and TypeScript pass. All 16 content routes return HTTP 200, and referenced local assets exist. Desktop and 390px mobile layouts, navigation, carousel controls, article filters, FAQ disclosure, and menu dismissal were checked in the browser.

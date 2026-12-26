# Portfolio

**Live site:** https://shivain-portfolio.shivaingupta999.workers.dev/

Personal portfolio of Shivain Gupta, built with Next.js (App Router), Tailwind CSS, and Framer Motion, and deployed on Cloudflare Workers.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Contact form

The "Get in touch" form posts to `/api/contact`, which emails the message to the site owner through [Resend](https://resend.com). Replies go straight to the visitor's address.

Create `.env.local` (git-ignored) from `.env.example`:

```
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=you@example.com
```

Never commit real keys. The endpoint validates input, drops bot submissions through a hidden honeypot field, and rate-limits repeat senders. The newsletter form in the footer is still a local demo and does not subscribe anyone.

## Deploy to Cloudflare Workers

The Cloudflare setup uses [vinext](https://github.com/cloudflare/vinext) (beta), which runs the Next.js app on Workers. The normal `next dev` and `next build` commands still work.

```bash
npm run build:vinext     # build for Workers
npm run start:vinext     # preview the Worker locally
npm run deploy:vinext    # deploy to Cloudflare
```

Set the production secrets on Cloudflare (not in the repo):

```bash
npx cf workers secrets --help   # add RESEND_API_KEY and CONTACT_TO_EMAIL
```

## Motion

- Lenis provides smooth wheel scrolling, with native touch scrolling.
- Desktop opening: pinned scene, cards separate on scroll, then the work carousel scales in. The carousel uses manual arrows and swiping.
- Mobile and tablet: shrinking hero behind a vertical project list; horizontally scrollable process cards on phones.
- Scroll-linked word color, spring entrances, heading word stagger, sticky process cards, split photo revealing the collaboration section, contact scale reveal, perspective testimonial carousel, rolling hover text, logo marquee, About role rotation, counters, and experience reveals.
- Reduced-motion preferences disable smooth scrolling and major movement while keeping content and navigation.

## Credits

Layout and motion are inspired by the Folira Framer template (https://folira.framer.media). Content, project work, and the testimonials shown are the owner's own.

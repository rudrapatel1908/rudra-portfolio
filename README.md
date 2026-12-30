# Rudra Patel · Developer portfolio

![I build systems. Software engineering, AI and cybersecurity.](public/rudra-social.jpg)

[Résumé](public/Rudra-Patel-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/rudra-patel-7000a7324/) · [GitHub](https://github.com/rudrapatel1908) · [Run locally](#run-locally)

I’m Rudra, a Computer Science undergraduate at SRM University AP. I’m interested in how software decides what to trust. For a Hindi voice search tool, that meant deciding when the evidence was too weak to answer. For an image verification tool, it meant finding where a photo appeared and keeping a record of the evidence.

I built this portfolio to show those projects and let visitors explore how I got here.

## Project sketchbook

![Four illustrated scenes from the sketchbook showing TRACE, Safe Marg, Shravan and ID Forge in reading order](public/sketchbook/edition/art.webp)

| Project | What it does | Interface |
| --- | --- | --- |
| **TRACE** | Compares an image with public sources and records an evidence fingerprint on Polygon Amoy. | [Preview TRACE](public/sketchbook/edition/trace.webp) |
| **Safe Marg** | Detects road damage in photos, maps hazards and tracks repairs. I built it with two teammates. | [Preview Safe Marg](public/sketchbook/edition/safe-marg.webp) |
| **Shravan** | Combines keyword and semantic search for spoken or typed Hindi questions. It declines to answer when the sources offer too little support. | [Preview Shravan](public/sketchbook/edition/shravan.webp) |
| **ID Forge** | Turns a photo, name and team details into a personalised event pass. | [Preview ID Forge](public/sketchbook/edition/id-forge.webp) |

## Try these interactions

- **About** · Hover over my portrait to reveal the ASCII version. Drag the letters and watch the weave settle back into place.
- **Work** · Flip through the illustrated pages or jump directly to a project. Select Replay to see the opening sequence again.
- **Journey** · Scroll to guide a paper plane through the milestones. At the final stop, tap the dial to switch between my age and the countdown to my next birthday.
- **Contact** · Flip the postage stamp, choose a topic and write a note.

The portfolio uses Next.js App Router, React and TypeScript. Three.js and React Three Fiber render the opening network. GSAP, SVG and Canvas handle motion across the site. A server-side route sends contact messages through Resend.

## Run locally

I used Node.js 24 and npm for development.

```sh
git clone https://github.com/rudrapatel1908/rudra-portfolio.git
cd rudra-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). You can explore the portfolio without an email API key.

### Contact and deployment settings

Set these in a local `.env.local` file or in your hosting provider’s environment settings. Keep credentials out of Git.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-side key for sending messages through the contact form. |
| `CONTACT_FROM` | Sender address authorised for your Resend account. |
| `CONTACT_TO` | Destination inbox. Set your own address before testing a fork. |
| `PORTFOLIO_URL` | Public HTTPS origin for the canonical URL, sharing image and sitemap. Set it before building for a custom domain. |

When `PORTFOLIO_URL` is unset, the site uses `VERCEL_PROJECT_PRODUCTION_URL` if available. With neither value configured, the local build omits the canonical URL and leaves the sitemap empty.

### Production checks

```sh
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Where to find the code

| Path | Contents |
| --- | --- |
| [src/app](src/app) | Page, layout, metadata and global styles |
| [src/components](src/components) | Hero, About, Work, Journey, Contact, lighting controls and shared UI |
| [src/hooks](src/hooks) | Portfolio scrolling behaviour |
| [src/app/api/contact](src/app/api/contact) | Contact form handler |
| [public](public) | Project artwork, fonts, résumé and social preview |

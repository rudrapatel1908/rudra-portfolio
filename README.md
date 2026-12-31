[![Rudra Patel — I build systems. Software engineering, AI and cybersecurity.](public/rudra-social.jpg)](https://rudrapatel-pink.vercel.app/)

<p align="center">
  <a href="https://rudrapatel-pink.vercel.app/"><img alt="Visit portfolio" src="https://img.shields.io/badge/Visit_portfolio-096B69?style=for-the-badge"></a>
  <a href="https://rudrapatel-pink.vercel.app/Rudra-Patel-Resume.pdf"><img alt="View résumé (PDF)" src="https://img.shields.io/badge/View_r%C3%A9sum%C3%A9-342721?style=for-the-badge"></a>
  <a href="https://www.linkedin.com/in/rudra-patel-7000a7324/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-155D87?style=for-the-badge"></a>
</p>

# Rudra Patel · Interactive portfolio

I’m Rudra, a Computer Science undergraduate at SRM University AP. I’m interested in how software decides what to trust. For a Hindi voice search tool, that meant deciding when the evidence was too weak to answer. For an image verification tool, it meant finding where a photo appeared and keeping a record of the evidence.

[Open the project sketchbook](https://rudrapatel-pink.vercel.app/#work) · [Follow my journey](https://rudrapatel-pink.vercel.app/#journey-school) · [Get in touch](https://rudrapatel-pink.vercel.app/#contact)

## Selected work

![Four illustrated scenes from the sketchbook showing TRACE, Safe Marg, Shravan and ID Forge in reading order](public/sketchbook/edition/art.webp)

| Project | What I built | Tools |
| --- | --- | --- |
| [**TRACE**](public/sketchbook/edition/trace.webp) | Compares online sources for an image and records an evidence fingerprint on Polygon Amoy. | Python, Solidity, web3.py |
| [**Safe Marg**](public/sketchbook/edition/safe-marg.webp) | Our three-person team built a road damage detector that maps hazards and makes repair records verifiable. | React, FastAPI, YOLOv8, Avalanche Fuji |
| [**Shravan**](public/sketchbook/edition/shravan.webp) | Combines keyword and semantic search for Hindi questions. Across 49 offline test queries, median retrieval time was 43 ms. | Python, FAISS, BM25 |
| [**ID Forge**](public/sketchbook/edition/id-forge.webp) | Turns a participant’s photo, name and team into a personalized event pass. | Badge design and image composition |

Select a project name to see its interface. [Run the portfolio locally](#run-locally) to explore the implementation.

## Try it in the browser

| Interaction | How it works |
| --- | --- |
| [Change the lighting](https://rudrapatel-pink.vercel.app/) | Open Studio lighting, choose Moonlit and drag the network. The scene and page share the same lighting controls. |
| [Pull the portrait](https://rudrapatel-pink.vercel.app/#about) | Switch to ASCII, then drag the letters. The renderer samples the portrait’s brightness and a Verlet mesh lets the letters stretch and settle. |
| [Turn a page](https://rudrapatel-pink.vercel.app/#work) | Drag a page or select a project. The title changes halfway through the turn. Hover over the settled title to scramble it. |
| [Fly the timeline](https://rudrapatel-pink.vercel.app/#journey-school) | Scroll in either direction to move the paper plane. Each stop has a shareable URL. Tap the final dial to switch between age and birthday countdown. |
| [Flip the stamp](https://rudrapatel-pink.vercel.app/#contact) | Turn over the stamp to reveal my signature. The footer ticket shows this browser’s number and the total issued. |

## How the site fits together

![Next.js](https://img.shields.io/badge/Next.js-16-252525) ![React](https://img.shields.io/badge/React-19-155D87) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3169A4) ![Three.js](https://img.shields.io/badge/Three.js-WebGL-096B69) ![GSAP](https://img.shields.io/badge/GSAP-3-49752A)

```mermaid
flowchart TD
  A["Next.js App Router"] --> B["Portfolio in the browser"]
  B --> C["Studio lighting and 3D network"]
  B --> D["Portrait, sketchbook and timeline"]
  B --> E["Contact form and visitor ticket"]
  E --> F["POST /api/contact"]
  E --> G["POST /api/visitor"]
  F --> H["Resend"]
  G --> I["Upstash Redis"]
```

- **Rendering.** The homepage is prerendered. React Three Fiber loads the 3D scene in the browser. The intro waits at 95% for scene readiness, with a timeout and a skip button.
- **Motion.** GSAP and Lenis coordinate scrolling. The network switches to on-demand rendering when it leaves the viewport. The portrait prepares its canvas layers near the About section.
- **Visitor counting.** Redis assigns a number and the browser saves it locally. While the footer is visible, it checks the total every minute. A new browser profile or cleared site data can generate a new ticket, so the total counts tickets issued. For example, **#0003** with **12 total** means this browser received the third ticket and nine more have been issued since.

### Project structure

| Path | Responsibility |
| --- | --- |
| [src/app](src/app) | Page, metadata, sitemap, robots and API routes |
| [hero](src/components/hero) · [studio](src/components/studio) | Intro, 3D network, lighting and typography |
| [about](src/components/about) · [work](src/components/work) | ASCII portrait, cloth simulation and page turns |
| [journey](src/components/journey) · [contact](src/components/contact) | Flight path, timepiece, contact form and ticket |
| [ui](src/components/ui) · [hooks](src/hooks) | Shared controls, text effects and scroll behavior |
| [public](public) | Artwork, fonts, résumé and sharing image |

## Run locally

I used Node.js 24 and npm. The portfolio loads without email or Redis credentials.

```sh
git clone https://github.com/rudrapatel1908/rudra-portfolio.git
cd rudra-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To test integrations, create an untracked `.env.local` in the project root and restart the dev server.

| Variable | Use |
| --- | --- |
| `PORTFOLIO_URL` | Public HTTPS origin for canonical links, sharing and sitemap generation. Falls back to `VERCEL_PROJECT_PRODUCTION_URL`. Without either value, the build omits the canonical URL and leaves the sitemap empty. |
| `RESEND_API_KEY` | Server-side email credential. Without it, delivery is unavailable. |
| `CONTACT_FROM` and `CONTACT_TO` | Set your own authorized sender and recipient before testing delivery. The route includes portfolio-specific defaults. |
| `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` | Redis REST endpoint and write-capable token. Leave both unset locally to avoid issuing production tickets. Without these settings, the visitor endpoint returns 503 and the footer hides the ticket. |

Keep secrets out of Git and client-side variables. Use a separate development database if you want to test ticket issuance locally.

### Validate and deploy

```sh
npm run lint
npx tsc --noEmit
npm run build
npm start
```

For Vercel, import the repository with the Next.js preset, configure production environment variables and deploy from `main`. Verify the résumé, social image, sitemap, contact delivery and visitor ticket on the production domain. The visitor route is disabled on Vercel preview deployments.

## Lighthouse snapshot · 31 December 2026

[Mobile report](https://pagespeed.web.dev/analysis/https-rudrapatel-pink-vercel-app/gtr3hxrl0jrbfc6ge2xrj1?form_factor=mobile) · [Desktop report](https://pagespeed.web.dev/analysis/https-rudrapatel-pink-vercel-app/gtr3hxrl0jrbfc6ge2xrj1?form_factor=desktop)

| Lab run | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 96 | 100 | 100 | 100 |
| Desktop | 95 | 100 | 100 | 100 |

These results predate the WebP signature and Journey optimizations in [`df40732`](https://github.com/rudrapatel1908/rudra-portfolio/commit/df40732). Lighthouse measured the intro heading as the largest visible element. The time until the interactive network appears is a separate measure.

---

Designed and built by [Rudra Patel](https://github.com/rudrapatel1908) · [Portfolio](https://rudrapatel-pink.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/rudra-patel-7000a7324/)

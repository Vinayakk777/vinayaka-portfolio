# U Vinayaka Prabhu — Portfolio

Single-page personal portfolio for **U Vinayaka Prabhu**, AI/ML Developer and Full Stack Developer. Built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and Lucide React, following the RawBlock design system in [`rawblock-DESIGN.md`](./rawblock-DESIGN.md): pure black and white, blue reserved for hyperlinks, 0px radius everywhere, no shadows, 3px/5px borders for hierarchy, Archivo Black headlines, Work Sans body, and Space Mono for labels and metadata.

## Quick start

Requirements: Node.js 20.9 or newer (developed on Node 24) and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

### Other scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Editing content

Everything a visitor reads lives in one file: [`src/data/site.ts`](./src/data/site.ts).

| What to change | Where |
| --- | --- |
| Name, title, location, email, site URL | `siteConfig` |
| GitHub / LinkedIn URLs | `siteConfig.links` |
| Hero stats and focus areas | `heroStats`, `aboutFocus` |
| Skill groups | `skillGroups` |
| Experience entries | `experience` |
| Projects (summary, badges, features, tech, dates, links) | `projects` |
| Certifications | `certifications` |
| Education | `education` |

Project links are intentionally explicit about what is missing:

- `githubUrl` — repository URL, or `null` to show a "GitHub — coming soon" placeholder.
- `liveUrl` — deployed demo URL, or `null` to show "Live demo — not published".
- `liveNote` — short explanation shown instead of a live link (for example, that the project runs locally).

Links currently in `site.ts` (GitHub profile, repositories, LinkedIn, certification pages) were taken from the hyperlinks embedded in the resume. No live demo URLs exist yet, so they are set to `null` rather than invented.

Page structure lives in [`src/app/page.tsx`](./src/app/page.tsx). Each section is a component in `src/components/sections/`.

## Contact form

The form at `#contact` validates on the client and on the server using the same rules in [`src/lib/contact.ts`](./src/lib/contact.ts): name 2–80 characters, valid email, optional subject up to 120 characters, message 20–2,000 characters, plus a hidden honeypot field. The API route [`src/app/api/contact/route.ts`](./src/app/api/contact/route.ts) adds a simple in-memory rate limit (5 requests per IP per 10 minutes).

Delivery has two modes:

1. **Email delivery (recommended for production).** Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`. Messages are sent through the [Resend](https://resend.com) REST API to `CONTACT_TO_EMAIL` (defaults to the address in `siteConfig.email`) with `reply_to` set to the visitor's email. `CONTACT_FROM_EMAIL` defaults to Resend's sandbox sender `Portfolio Contact <onboarding@resend.dev>`; for real use, verify your sending domain in Resend and change it.
2. **Mailto fallback (zero configuration).** Without `RESEND_API_KEY`, the route validates the message and returns a prefilled `mailto:` link. The visitor sees a "One last step" panel and clicks **Open email draft** to send it from their own email app. Nothing is transmitted automatically.

Environment variables (all optional):

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for canonical, Open Graph, sitemap, and robots | `http://localhost:3000` |
| `RESEND_API_KEY` | Enables email delivery through Resend | unset (mailto fallback) |
| `CONTACT_TO_EMAIL` | Inbox that receives messages | `pvinayakk@gmail.com` |
| `CONTACT_FROM_EMAIL` | Verified sender for Resend | `Portfolio Contact <onboarding@resend.dev>` |

The rate limiter is in-memory and per server instance, which is enough to deter casual form spam on a personal site. For multi-instance deployments, swap it for a shared store such as Upstash Redis.

## Project structure

```
src/
  app/
    api/contact/route.ts   Contact form endpoint (validation, honeypot, rate limit, Resend / mailto)
    globals.css            RawBlock design system and base styles
    layout.tsx             Fonts, SEO metadata, Open Graph, JSON-LD, header/footer shell
    page.tsx               Single-page composition
    not-found.tsx          Custom 404
    icon.svg               Favicon
    manifest.ts            Web app manifest
    robots.ts              robots.txt
    sitemap.ts             sitemap.xml
  components/
    contact/               Contact form and copy-email button
    layout/                Sticky header with scroll-spy and mobile menu, marquee, footer
    projects/              Project list and accessible details dialog
    sections/              Hero, About, Skills, Experience, Projects, Credentials, Contact
    ui/                    ActionLink, chips, section heading, reveal animation
  data/site.ts             All editable content and links
  lib/
    contact.ts             Shared contact form types, limits, and validation
    utils.ts               Class name helper
public/og.png              1200×630 social share image
```

## Design and accessibility notes

- **RawBlock system:** black and white surfaces, blue (`#0000FF`) only on hyperlinks, green/orange/red only for status, `border-radius: 0` enforced globally, no shadows, and 3px/5px borders for hierarchy. Icons are limited to functional controls (menu, close, arrows, check, copy).
- **Motion:** section reveals and staggered project cards use Framer Motion with `whileInView`; hero text, the marquee, and hover states use CSS. All motion is disabled or reduced under `prefers-reduced-motion`.
- **Accessibility:** skip link, semantic landmarks, one `h1`, labelled sections, visible `:focus-visible` outlines, keyboard-accessible project dialog (focus trap, Escape to close, focus restored to trigger), mobile menu with Escape and scroll lock, labelled form fields with `aria-invalid` and `aria-describedby`, and a live status region after submission.
- **SEO:** full metadata, canonical URL, Open Graph and Twitter cards, `Person` JSON-LD, `robots.txt`, `sitemap.xml`, and a web manifest.

## Deploy on Render

**Live site:** https://vinayaka-portfolio-arlp.onrender.com

The repo includes [`render.yaml`](./render.yaml), a Render Blueprint that provisions everything as a single Node **Web Service** (not a Static Site, because the contact form needs the `/api/contact` server route). The Blueprint is already deployed in the `My Workspace` workspace; every push to `main` that changes the service config triggers a redeploy automatically, and pushes that change app code deploy via auto-deploy.

### Fresh Blueprint deploy (e.g. a fork or another account)

1. Push this project to a GitHub repository.
2. In the [Render Dashboard](https://dashboard.render.com), choose **New → Blueprint** and select the repository.
3. Render reads `render.yaml` and shows the `vinayaka-portfolio-arlp` web service. Leave `RESEND_API_KEY` empty if you want the mailto fallback, or paste a Resend key to enable direct email delivery. Click **Deploy Blueprint**.
4. Wait for the first build to finish. Render serves the site at `https://<service-name>.onrender.com` (here `https://vinayaka-portfolio-arlp.onrender.com`). If the plain name is already taken, Render appends a random suffix to the actual service name and subdomain automatically — leave the `name` values in `render.yaml` untouched, because the Blueprint keeps tracking the service under the name written in the file. Renaming it in the file after creation would make Render create a duplicate service.

### What the Blueprint configures

| Setting | Value |
| --- | --- |
| Blueprint service name | `vinayaka-portfolio-arlp` (live at `vinayaka-portfolio-arlp.onrender.com`) |
| Service type | Web Service, Node runtime, free plan, Singapore region |
| Build command | `npm ci --include=dev && npm run build` |
| Start command | `npm run start` (`next start` binds to Render's `PORT`) |
| Node version | `24.24.0` via `NODE_VERSION` |
| Health check | `/` |
| `NEXT_PUBLIC_SITE_URL` | Automatically wired to Render's `RENDER_EXTERNAL_URL` via a self-referencing `fromService` env var, so canonical, Open Graph, sitemap, and robots URLs match the live `onrender.com` address |
| `RESEND_API_KEY` | Optional; empty means the contact form uses the mailto fallback |
| `CONTACT_TO_EMAIL` | `pvinayakk@gmail.com` |
| `CONTACT_FROM_EMAIL` | `Portfolio Contact <onboarding@resend.dev>` (change after verifying a domain in Resend) |

### Notes

- **Free plan cold starts:** Render's free web services spin down after a period of inactivity, so the first visit after a quiet spell can take 30–60 seconds. Upgrade the plan in the dashboard if you want the site always warm.
- **Custom domain:** Add the domain in the Render service's *Settings → Custom Domains*, then set `NEXT_PUBLIC_SITE_URL` to `https://your-domain.com` in *Environment* and trigger a redeploy (it is inlined at build time).
- **Manual setup without the Blueprint:** Create a new Web Service from the repo with build command `npm ci --include=dev && npm run build`, start command `npm run start`, and set `NODE_VERSION=24.24.0` plus `NEXT_PUBLIC_SITE_URL` to your service URL.
- **No Git repo?** Render can also deploy from a Dockerfile, but this project is set up for the Node runtime path above.

Before your first deploy, confirm `npm run build` passes locally (it does in this repo).

# Abdullah Saleem, personal portfolio

Source of [abdullahsaleem.dev](https://www.abdullahsaleem.dev). A Next.js 15 site for a **full-stack developer and computer vision engineer** in Islamabad: platforms and ERP-style systems, business sites, automation, and real-time vision that runs on real hardware. Open to full-time roles and select freelance work.

Full-stack leads because most of the shipped work is full-stack. Computer vision is the differentiator that sits alongside it, not the whole practice.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build        # prerenders every route
npm start            # serve the production build
```

Do not run `npm run build` while `npm run dev` is live. They share `.next/` and corrupt each other's cache, which surfaces as phantom 400s on CSS chunks. `next build` also fetches the fonts from Google at build time, so it needs a network connection.

## What is on the site

| Route | What it is |
|---|---|
| `/` | Cinematic hero, intro and availability, selected work, experience, client feedback, tools, writing, about, contact |
| `/work`, `/work/[slug]` | Every project, grouped; a case study for each (role, problem, build, outcome, what I learned, links) |
| `/writing`, `/writing/[slug]` | Short technical write-ups from real projects |
| `/hire` | What I build, how a project runs, and the questions a client asks |
| `/resume` | The résumé as a page. It prints cleanly and is the source of the downloadable PDF |
| `/llms.txt` | A plain-text briefing for AI assistants, stating which Abdullah Saleem this is |

## Where the content lives

| File | Holds |
|---|---|
| `lib/site.ts` | Identity, location, links, email, `resumeUrl`, CTA, availability |
| `lib/projects.ts` | The case studies, and `FEATURED_ORDER` (the eight on the home page) |
| `lib/experience.ts` | Work history, education, awards, skills. Feeds the home timeline, `/resume` and the PDF |
| `lib/writing.ts` | The articles |
| `lib/testimonials.ts` | Client quotes, verbatim, keyed to the project they back |
| `lib/capabilities.ts` | Tools, each tied to the projects that used it |
| `lib/schema.ts` | Structured data (Person, WebSite, ProfilePage, CreativeWork, BlogPosting) and `contentUpdated` |

Every headline metric is either a hard number or a truthful qualitative label. Where a real number exists but is not in hand, the headline stays qualitative and a `TODO` marks it. Pictures that are sample output or demo data say so in their caption. Nothing is invented. Products I built myself are marked `kind: "product"` and never carry client results.

### Testimonials

Most of this work was delivered with a team, and several source quotes name the team's brand. Rewriting a client's words would fabricate a quote, so those are excluded. The ones kept already say "they" or "the team" and appear unedited. `site.proofNote` discloses that some work was delivered with a team.

## Assets and scripts

| Command | Does |
|---|---|
| `npm run portrait` | Cuts the portrait out of its wall: `assets/source/portrait-2026.webp` to `public/portrait-cutout.webp`. Python 3 with torch, transformers, pymatting, opencv-python and Pillow |
| `npm run shots` | Regenerates project screenshots as sized WebP. Needs `STUDIO_PROJECTS` pointing at the folder with the privacy-cleaned copies; the outputs are committed, so day-to-day builds never need it |
| `npm run cv` | Prints `/resume` to `public/abdullah-saleem-cv.pdf` with headless Chrome or Edge. Run `npm run build && npm start` first |

**Regenerate the CV whenever `lib/experience.ts` or the résumé page changes.** The PDF is committed, so it will not update itself.

The portrait script models the wall (a smooth gradient) and matts against it, which keeps individual hairs and invents no colour; there is no download and no segmentation model. People in screenshots are blurred and usernames redacted in the committed images.

## Deploy to Vercel

Every page is prerendered; the only server route is `POST /api/contact`.

1. **Import**: [vercel.com/new](https://vercel.com/new), pick the repo. Framework detects as Next.js. Leave every build setting alone.
2. **Environment variables** (Project, Settings, Environment Variables), names in `.env.example`:
   - `RESEND_API_KEY` from [resend.com/api-keys](https://resend.com/api-keys). Until it is set the contact form returns a clear 503 and the UI falls back to the mailto link, so nothing is silently dropped, but nothing is delivered either.
   - `CONTACT_FROM` once a sender domain is verified on Resend.

   Redeploy after adding either one.
3. **Domain** (Project, Settings, Domains): add `abdullahsaleem.dev` and `www.abdullahsaleem.dev`, set `www` as the canonical host and redirect the apex to it (308). `site.url` in `lib/site.ts` is `https://www.abdullahsaleem.dev` and drives canonical tags, OG URLs, `robots.txt`, the sitemap and structured data. If the canonical host ever changes, change that line too.
4. **Analytics** (Project, Analytics, Enable). `@vercel/analytics` is already in the layout and does nothing until this is switched on. Locally it logs a 404 for `/_vercel/insights/script.js`; that is expected.
5. **Search**: verify the property in Google Search Console and Bing Webmaster Tools, then submit `https://www.abdullahsaleem.dev/sitemap.xml`.

## Design

The identity is the **Vision Console**: cool teal-graphite structure with exactly one warm colour on a cool page, spent on actions. Full detail in [DESIGN.md](DESIGN.md) and the contrast contract in `.tastemaker/style-lock.md`. Light and dark are both first-class (`data-theme` on `<html>`, set before paint by `components/theme-script.tsx`).

- Fonts: **Bricolage Grotesque** (display, `swap`), **Hanken Grotesk** (body, `optional`) and **DM Mono** (data only). Each has a metric-matched fallback, so layout shift stays at 0. See the note in `app/layout.tsx` for why the two differ.
- The hero is a full-screen sequence that plays itself: the name and designation resolve in CSS (so they paint on the first frame), the portrait blooms, a detection box locks on, and on desktop it docks left while an ERP dashboard slides in. Any scroll, click or key fast-forwards it. On phones the portrait is on screen from the first frame and scroll is never locked. Reduced motion renders the settled composition at once.
- Scroll reveals are plain CSS transitions plus one `IntersectionObserver` (`components/ui/use-in-view.ts`). There is no animation library apart from GSAP in the hero.
- Printing: `@media print` in `globals.css` resets the colour tokens to ink on white in either theme, so `/resume` never prints light on light.

Decisions, and the measurements behind them, are logged in `.tastemaker/decisions.log`.

## Search and discoverability

- One canonical host (`www`), one sitemap with real `lastmod` dates, `robots.txt` that keeps `/api/` out.
- Structured data hangs off two stable ids (the person and the site) so the home page, case studies and articles all resolve to the same Abdullah Saleem. The name is a common one, so this graph and `llms.txt` are what separate this person from the others.
- Every case study and article has its own title and description in the words a buyer or recruiter would type, and its own share image (`opengraph-image.tsx`).
- `sameAs` in the structured data points at the LinkedIn, GitHub and Fiverr profiles, which should say the same thing as the site. If the positioning here changes, change those too.

## Measured

Lighthouse against `npm start`, mobile (simulated slow 4G, 4x CPU) and desktop. Mobile varies by several points run to run on a busy machine.

| | Performance | Accessibility | Best practices | SEO | CLS |
|---|---|---|---|---|---|
| Desktop | 99 to 100 | 96 | 100 | 100 | 0 |
| Mobile | 83 to 90 | 96 | 100 | 100 | 0 |

Accessibility is 96, not 100, for one deliberate reason: the oversized, 7%-opacity wordmark in the footer is purely decorative, hidden from assistive technology, and axe still reports its colour contrast. Reaching 3:1 would need roughly 45% opacity, at which it stops being a background mark. WCAG 1.4.3 exempts incidental text.

Mobile LCP is the portrait, which is now honestly on screen from the first frame; an earlier, better-looking number came from hiding it until after the measurement window.

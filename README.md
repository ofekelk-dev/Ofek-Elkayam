# Ofek Elkayam — Portfolio

The source code for [ofekelkayam.com](https://www.ofekelkayam.com): a React + TypeScript + Vite + Tailwind CSS site, migrated from Figma Make so it can be hosted anywhere (set up here for Vercel) with no dependency on Figma.

- **No external runtime requests.** Fonts, images, videos and the CV are all served from this site — nothing loads from Google Fonts, Figma or any CDN. This keeps it working on locked-down corporate networks.
- **Same design as the original.** Layouts, type, colors, spacing, animations and interactions were ported from the Figma Make export and checked against the live site at desktop, tablet and mobile widths.

---

## 1. Run it on your computer

You need **Node.js 20 or newer** ([download](https://nodejs.org)). Then, in a terminal, from this folder:

```bash
npm install      # first time only
npm run dev      # starts a local server, usually http://localhost:5173
```

The page reloads automatically when you save a file.

Other commands:

| Command             | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `npm run build`     | Type-checks and builds the production site into `dist/`         |
| `npm run preview`   | Serves the built `dist/` folder locally to check the real build |
| `npm run typecheck` | Checks TypeScript only                                          |
| `npm run build:preview` | Builds a portable copy into `dist-preview/` (uses `#/` URLs, works from any folder or file host) |

---

## 2. Where things live

```
├── index.html                  Page shell (SEO tags are injected at build time)
├── site.config.ts              Site URL, default title/description, search-engine indexing on/off
├── vite.config.ts              Build config + per-page SEO HTML, sitemap.xml, robots.txt
├── vercel.json                 Vercel hosting settings (caching, security headers)
├── public/
│   ├── Ofek-Elkayam-Resume-2026.pdf   The CV linked from the footer
│   └── og/                     Link-preview images (LinkedIn, Slack, etc.)
├── src/
│   ├── content/                ← EDIT TEXT HERE
│   │   ├── site.ts             Name, email, LinkedIn, CV link, nav items, footer text
│   │   ├── home.ts             All homepage section copy (hero, speaking, about, feedback, experience…)
│   │   ├── projects.ts         Project titles, headlines, tags, card copy, SEO descriptions, accent colors
│   │   └── projectImages.ts    Which images appear on the project cards
│   ├── case-studies/           ← EDIT CASE STUDIES HERE (one folder each)
│   │   ├── unified-filters/        UnifiedFiltersPage.tsx + FilterDemo.tsx (interactive prototype)
│   │   ├── feature-discovery/      FeatureDiscoveryPage.tsx + FeatureDiscoveryDemo.tsx
│   │   └── playbook-loops/         PlaybookLoopsPage.tsx + PlaybookLoopsDemo.tsx + theme.ts
│   ├── components/
│   │   ├── layout/             Navigation (with Work dropdown), Footer (contact), RootLayout
│   │   ├── home/               Homepage sections
│   │   └── ui/                 Shared pieces: FadeIn, Img, Lightbox
│   ├── pages/                  Home, Work and 404 pages
│   ├── assets/                 Images, videos and fonts (organised per case study)
│   ├── theme/tokens.ts         Design tokens: colors, fonts, layout widths, easing
│   ├── styles/                 Global CSS + self-hosted font declarations
│   ├── hooks/                  useBreakpoint (responsive), usePageMeta (page titles)
│   └── routes.tsx              URL → page mapping
└── archive/                    Not part of the website (see section 7)
```

---

## 3. Editing content

### Text on the homepage, navigation or footer
Open the matching file in `src/content/` and change the text between the quotes. Save — the dev server updates instantly.

- Email used by the **Get in touch** (copy-to-clipboard) button → `src/content/site.ts` → `email`
- LinkedIn link → `src/content/site.ts` → `linkedInUrl`
- Project card text and tags → `src/content/projects.ts`

### Text inside a case study
Open `src/case-studies/<project>/<Project>Page.tsx`. The page reads top-to-bottom in the same order as the website; each section is marked with a comment such as `{/* ── 01 The Challenge ── */}`. Find the sentence (Ctrl/Cmd + F) and edit it. Only change the words — leave the surrounding `<p …>` / `style={{…}}` code as it is.

> Headline, title and tags at the top of each case study come from `src/content/projects.ts`.

### Replacing an image or video
1. Put the new file in the right folder under `src/assets/` (e.g. `src/assets/playbook-loops/`).
2. Either give it the **same name** as the file it replaces, or update the `import … from "@/assets/…"` line at the top of the page that uses it.

Tip: export screenshots as **WebP** (or PNG) around 1600–2400 px wide. Large PNGs (several MB) slow the site down — the originals were converted to WebP at the same pixel size.

### Replacing the CV
Replace `public/Ofek-Elkayam-Resume-2026.pdf` with the new PDF. If you change the file name, also update `cvUrl` in `src/content/site.ts`.

### Colors and fonts
- Shared colors, widths and easing: `src/theme/tokens.ts` (mirrored as CSS variables in `src/styles/index.css`).
- Each project's accent color: `accent` / `accentLight` in `src/content/projects.ts` (Feature Discovery and Playbook Loops also have page-level accents at the top of their page/theme files).
- Font: Google Sans, self-hosted in `src/assets/fonts/` and declared in `src/styles/fonts.css`.

> Note: the site uses a **14px root font size** (inherited from the original), so `1rem` = 14px in all component styles.

### Adding a new case study
1. Add an entry to `PROJECTS` in `src/content/projects.ts` (and images in `src/content/projectImages.ts`).
2. Create `src/case-studies/<slug>/<Name>Page.tsx` (copying an existing page is the easiest start).
3. Add the route in `src/routes.tsx`. Navigation, the /work page, the sitemap and SEO tags pick it up automatically from `projects.ts`.

---

## 4. Put it on GitHub

1. Create a new, empty repository on [github.com/new](https://github.com/new) (no README/licence, so it stays empty).
2. In a terminal in this folder:

```bash
git init
git add .
git commit -m "Portfolio migrated from Figma Make"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

---

## 5. Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. **Add New… → Project**, pick the repository and click **Import**.
3. Vercel detects Vite automatically (settings are also pinned in `vercel.json`: build command `npm run build`, output `dist`). Click **Deploy**.
4. You get a `*.vercel.app` URL in about a minute. Every `git push` to `main` redeploys; pushes to other branches get their own preview URL.

### Connect your domain (ofekelkayam.com)

1. In Vercel, open the project → **Settings → Domains** → add `ofekelkayam.com` and `www.ofekelkayam.com`. Choose `www.ofekelkayam.com` as the primary domain and let the other redirect to it (the canonical/SEO URLs in `site.config.ts` use `www`).
2. Vercel shows the DNS records to create. At your domain registrar's DNS settings:
   - **Apex** `ofekelkayam.com` → `A` record to the IP Vercel shows (currently `76.76.21.21`).
   - **www** → `CNAME` to the value Vercel shows. Each project gets its own target (for example `d1d4fc829fe7bc7c.vercel-dns-017.com`), so copy it from the domain card.
   - Delete any `AAAA` records on the apex.
   - Remove the old records that point the domain to Figma's hosting.
   - *Alternative:* switch the domain's nameservers to Vercel's, and Vercel manages DNS for you.
3. Wait for DNS to update (minutes to a few hours). Vercel issues the HTTPS certificate automatically.
4. Once the domain shows the new site, you can disconnect the domain in Figma Make and cancel the subscription.

If you ever change the domain, update `url` in `site.config.ts`.

---

## 6. SEO, performance and accessibility

- Each page gets its own static HTML with title, description, canonical URL and link-preview image (`dist/work/<slug>/index.html`), plus `sitemap.xml` and `robots.txt` — generated at build time by `vite.config.ts`.
- **Search indexing:** the Figma Make site was published as `noindex, nofollow` (hidden from Google). This version is set to **indexable**. To hide it again, set `allowIndexing: false` in `site.config.ts`.
- Images are WebP and lazy-loaded below the fold; case studies are split into separate JS files and prefetched when the browser is idle; hashed assets are cached for a year by Vercel.
- Keyboard: a "Skip to content" link appears on Tab; the image lightbox closes with Esc; the Work dropdown opens on focus.
- Builds target browsers back to Chrome/Edge 87, Firefox 78 and Safari 14.

---

## 7. The `archive/` folder

Kept for reference only and not part of this repository (it's in the project zip). None of it is deployed:

- `archive/figma-make-source/` — the original Figma Make source (components, pages and styles) as exported.
  It includes `PlaybooksSimulator.tsx`, a draft case study that was never linked on the live site.
- `archive/unused-assets/` — images and a CV PDF that were in the Figma project but not used on the live site.

You can delete the folder at any time without affecting the website.

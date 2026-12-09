# Preston Hill — personal services website

Three static pages for tutoring and web development, built with Astro and TypeScript and ready for Netlify:

| Page | URL | Source |
| --- | --- | --- |
| Home | `/` | `src/pages/index.astro` |
| Tutoring | `/tutoring/` | `src/pages/tutoring/index.astro` |
| Web development | `/web-development/` | `src/pages/web-development/index.astro` |

## Local setup

Use Node 24 LTS. `.nvmrc` records the agreed version, `24.22.3`. npm is included with Node. On Windows, use Git Bash. From the repository folder:

```sh
git pull --ff-only
npm ci
npm run dev
```

Open the address printed by Astro, normally http://localhost:4321/. The development server runs in the background, following the repository's `AGENTS.md`. You can close the terminal and keep viewing the site. Changes to source files update the development preview.

```sh
npm run dev:status
npm run dev:logs
npm run dev:stop
```

If an older foreground server is still running, stop it with Ctrl+C before starting the new background server. If port 4321 is occupied, use the address Astro prints.

## Check and test

```sh
npm run check
npm test
```

`check` checks Astro and TypeScript files. `test` checks types, builds the production site, and checks all three generated pages for navigation, correct active links, distinct titles, valid local links/assets/anchors, and Netlify form markup. It also checks that the retired chef service is no longer advertised or generated.

To view the production build:

```sh
npm run dev:stop
npm run build
npm run preview
```

Open the address printed by the preview command. Production preview uses the most recent build; rebuild after source changes. Ctrl+C stops the production preview.

Manually review all three pages at phone and desktop sizes. Check the main navigation, keyboard Tab/Enter use, skip link, inquiry anchors, required fields, and email validation. All navigation stays visible on small screens, including without JavaScript.

## Design and editing

The shared stylesheet is `src/styles/global.css`. Its CSS variables contain the palette:

| Variable | Color | Use |
| --- | --- | --- |
| `--color-beige` | `#D3D2C5` | Base background |
| `--color-pink` | `#DBA9C0` | Accent surfaces |
| `--color-orange` | `#EEB472` | Accent surfaces and highlights |
| `--color-green` | `#32533E` | Dark surfaces and buttons |
| `--color-ink` | `#161616` | Black text on light surfaces |
| `--color-white` | `#FFFFFF` | White text on dark surfaces |

`src/layouts/SiteLayout.astro` owns the page shell and metadata. Shared navigation, footer, illustrations, and forms live in `src/components/`. Service titles and homepage summaries live in `src/data/services.ts`.

The site uses system fonts, inline SVG illustrations, and a supplied portrait. Astro generates responsive WebP images for the portrait and case study. React can be added when a specific interactive feature warrants it.

The homepage uses `src/assets/preston-hill-headshot-edited.png`, a restrained color-balance and clarity edit of the supplied `6O8A9317.jpg`. The original is retained as `src/assets/preston-hill-headshot.jpg`; the page keeps the same framing and portrait-shaped display. Astro generates optimized WebP variants with enough resolution for that display. The Tamfooderie case-study screenshots were captured from the published [meal builder](https://tamfooderie.com/pages/build-your-meal-order) and [Christmas preorder page](https://tamfooderie.com/pages/christmas-pre-orders) on December 8, 2026. Their original JPEGs live in `src/assets/`; the page links to full-size versions. Retake these images when the featured ordering interfaces change.

Service details reflect the supplied subjects, teaching experience, $30/hour tutoring rate, online and Athens–Tyler formats, and current Wednesday/Thursday/Sunday availability. Keep availability and project status current. Development scope, price, and timing are agreed after an inquiry. The site does not invent testimonials, credentials, or sales results.

The homepage provides direct links to each service. Mobile service introductions omit decorative artwork so practical details appear sooner. Form inputs use 16px text and labels use 14px text at the default browser size. The Tamfooderie case study links both to full-size screenshots and the corresponding live ordering pages; personal software projects carry clear status labels.

## Contact forms

Each service page has its own form name and a hidden service identifier. Forms include required name/email/message fields, an optional context field, and a honeypot. Without JavaScript, the HTML form can submit through Netlify's normal form handling. With JavaScript, it displays submission feedback on the current page.

Development mode and production previews on localhost prevent submissions and show a clear preview message. No local test inquiry is sent. Without JavaScript, local servers do not process form submissions.

The forms are prepared for Netlify; delivery is not configured by simply running Astro. On Netlify, enable form detection **before a fresh deploy**, verify both service forms appear, and configure email notifications to your chosen address. Send a test inquiry on the deployed site and verify both the stored submission and the email before treating the forms as ready. No recipient email address is embedded in the source.

## Eventual Netlify deployment

Connect this repository as one Netlify project. The tracked `netlify.toml` supplies:

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: read from `.nvmrc`

All three pages are generated as HTML. No server adapter is required. Review feature branches in Deploy Previews and merge finished changes to the production branch when ready. Final form delivery needs a deployed-site check as described above.

The retired `/private-chef/` URL redirects permanently to the homepage on Netlify. This rule lives in `netlify.toml` and also covers the path without a trailing slash. Astro's local server does not apply Netlify redirect rules.

After choosing the final public domain, add Astro's `site` configuration and domain-specific canonical URLs/sitemap. GitHub source changes alone do not create or configure a Netlify account/project.

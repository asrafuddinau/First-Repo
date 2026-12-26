# Asraf Uddin — Digital marketing portfolio

A dependency-light, original, multi-page static website built for Cloudflare Workers. All pages are generated as complete HTML for search engines; JavaScript is only used for navigation and optional UI enhancements.

## Run locally

```sh
npm install
npm run build
npm run dev
```

## Deploy on Cloudflare

Connect this repository in Workers & Pages → Create application → GitHub. Use Worker name `asraf-portfolio`, branch `main`, build command `npm run build`, deploy command `npx wrangler deploy`, root directory repository root.

The default preview base URL is https://asraf-portfolio.asrafuddinkowser.workers.dev. Preview HTML carries a noindex directive deliberately, to protect the existing production website from duplicate indexing. For an approved production launch, set the build environment variables `SITE_URL=https://asrafuddin.com` and `SITE_INDEXABLE=true`, rebuild, and configure the custom domain in Cloudflare. Check all content, contact details, redirects and analytics consent before migration. Do not replace existing WordPress DNS without approval.

## Source

- `build.mjs`: page templates, copy, metadata, structured data, sitemap, robots and static output.
- `src/styles.css`: responsive visual system.
- `src/site.js`: mobile navigation, menu accessibility.
- `src/favicon.svg`: brand monogram.
- `dist/`: generated website; do not commit.

No tracking scripts, secret keys, unverified customer claims, fabricated case-study numbers, or nonfunctional lead form are included. Contact currently directs visitors to the existing professional website. Add verified contact information and a consent-aware analytics configuration before production.

# Asraf Uddin portfolio — branded review preview

Static, full HTML website for Cloudflare Workers. Rebuild with `npm run build`, run with `npm run dev`, deploy with `npm run deploy` or the existing Cloudflare Git integration. Node.js and Wrangler are required to deploy.

The Workers URL is a public review preview, not the production migration. All pages are noindex via both HTML and HTTP headers. Existing WordPress articles are linked rather than copied. Before an approved migration, review all copy and claims, verify credentials and photo permissions, create an indexable production build with canonical host and sitemap, map all legacy URLs, confirm contact delivery and consent, and approve DNS changes. The contact form only prepares an email draft; no server-side submissions or analytics are enabled.

Sources: `build.mjs`, `src/content.mjs`, `src/articles.json`, `src/images/`, `src/styles.css`, `src/site.js`. See `docs/seo-research.md` and `docs/routes.json`. Do not commit `dist/`, local downloads or credentials.

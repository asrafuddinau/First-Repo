# Editorial and design upgrade — 27 December 2026
Historical V2 record: superseded by docs/v3-design-and-local-seo.md and updated content-audit.json.
Review preview (noindex). Original asrafuddin.com remains unchanged. All copy is review draft and must be checked by Asraf Uddin/human editor before production. Business scenarios are illustrative, not claimed client results.

## Priority targeting
The 14 core commercial pages (home, services hub, eight services, restaurants, food ordering, eCommerce, travel) exceed 800 visible main-content words. See content-audit.json. Real estate and EdTech remain secondary pages with service and guide links; expand them when validated experience and market demand justify a distinct longer page.

| Route | Primary topic/keyword hypothesis | Supporting concepts | Local supporting guide |
|---|---|---|---|
| / | digital marketing consultant | data-driven marketing, growth, international consulting | /resources/ |
| /services/ | digital marketing services | acquisition, measurement, CRO, consulting | /resources/ |
| /services/seo/ | SEO consultant | technical SEO, local SEO, semantic SEO, search intent, content clusters | /resources/seo-audit-roadmap/ |
| /services/google-ads/ | Google Ads consultant | PPC management, account audit, conversion tracking, paid search | /resources/paid-media-audit/ |
| /services/meta-ads/ | Meta Ads consultant | Facebook advertising, Instagram ads, media buying, creative testing, CAPI | /resources/paid-media-audit/ |
| /services/paid-social/ | paid social consultant | channel strategy, creative briefs, retargeting, testing | /resources/paid-media-audit/ |
| /services/server-side-tracking/ | server-side tracking consultant | server-side GTM, event deduplication, CAPI, consent | /resources/measurement-checklist/ |
| /services/ga4-analytics/ | GA4 consultant | GA4 audit, analytics implementation, key events, reporting, Looker Studio | /resources/measurement-checklist/ |
| /services/conversion-optimization/ | conversion rate optimization consultant | CRO audit, landing pages, funnel friction, usability | /resources/customer-journey-audit/ |
| /services/growth-strategy/ | digital growth strategy consultant | integrated marketing, acquisition roadmap, KPIs, leadership | /resources/customer-journey-audit/ |
| /industries/restaurants/ | restaurant digital marketing | restaurant SEO, local discovery, menu, direct orders and booking | /resources/customer-journey-audit/ |
| /industries/food-ordering/ | food ordering platform marketing | restaurant coverage, acquisition, repeat ordering and analytics | /resources/measurement-checklist/ |
| /industries/ecommerce/ | eCommerce digital marketing | product discovery, catalogue SEO, purchase measurement, checkout | /resources/customer-journey-audit/ |
| /industries/travel/ | travel agency digital marketing | destination SEO, travel lead generation, enquiry quality | /resources/seo-audit-roadmap/ |

The primary phrases are hypotheses derived from previous audit and Firecrawl US search research (commercial providers stress audit, tracking, scope and business outcomes). No verified volumes or difficulty figures. Semrush/Ubersuggest access was unavailable in previous research; validate keywords with working providers and owner Search Console data.

## AEO/GEO and holistic SEO
- People-first explanations, concrete illustrative examples, direct Q&A, logical H2 headings, helpful original perspectives, natural entities and contextual links.
- Pillar -> service -> local guide and relevant industry -> service; guides link back to relevant commercial pages; not exact-match keyword repetition. New resource library is accessible from Insights and the footer.
- Existing articles stay at the original site until approved migration.
- Person, WebSite, WebPage, BreadcrumbList, Service, Article, ItemList, CollectionPage and visible FAQ schema where relevant. No fabricated review/rating or unsubstantiated claims. FAQ markup does not guarantee rich results.
- Each page has unique title and description, one H1, canonical URL and Open Graph tags. Preview noindex remains intentional. Actual indexing, rankings, generative citations and rich results not guaranteed; verify after approved migration.
- Sources: Google Search Central AI optimization guide https://developers.google.com/search/docs/fundamentals/ai-optimization-guide ; people-first content https://developers.google.com/search/docs/fundamentals/creating-helpful-content ; crawlable links https://developers.google.com/search/docs/crawling-indexing/links-crawlable .

## Design and functionality
- Rich split hero, authentic WebP images, compact nav, service scope and deliverables panels, readable long-form sections, in-page navigation, sticky desktop contents/author card, mobile stacking, contextual resource cards, FAQ accordions and back-to-top control.
- CTAs preselect service on contact page; form still opens an email draft. No actual booking backend, live analytics, or consent integration.
- Static build checks cover route links, anchors, unique H1, metadata length targets, JSON-LD and image alt text; see content-audit.json for counts. Full device and CWV QA is a separate task.

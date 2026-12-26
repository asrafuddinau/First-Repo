# Website redesign and SEO research — 27 December 2026

## Existing-site research
Firecrawl crawled asrafuddin.com (home, about, contact, Google Ads article) and mapped its public URLs. The homepage title and H1 target Dhaka/Bangladesh, while some newer articles address USA buyers. The portfolio contains placeholder lorem ipsum. Navigation differed across page layouts and lacked an organized service/industry hierarchy. About and contact showed headings starting at H2 rather than H1. The contact page showed an unusual "0 of 1 max characters" counter; investigate validation, not proven submission failure. Existing site has Yoast-generated canonical metadata and indexability, GTM and a published blog. Preserve that organic history. No WordPress changes were made.

Firecrawl USA-oriented search results for digital marketing and analytics consulting suggest commercial-investigation and hire intent: people compare specialized services, professional experience, measurement and action plans. This informs the new structure; no rankings or traffic were measured. Semrush organic-keyword request returned account disabled. Ubersuggest location lookup returned authorization required. Keyword suggestions below are hypotheses, not vendor volume/KD data. Validate in a connected account and Search Console before production.

## Keyword map (USA priority)
| Primary suggested keyword | Supporting variants | Intent | Page |
|---|---|---|---|
| digital marketing consultant | data-driven digital marketer, growth marketing consultant, performance marketing consultant | commercial | / |
| SEO consultant | technical SEO consultant, SEO audit services, local SEO consultant | commercial | /services/seo/ |
| Google Ads consultant | PPC management, paid search consultant, Google Ads expert | commercial | /services/google-ads/ |
| Meta Ads consultant | Facebook advertising expert, Instagram ads management, media buying consultant | commercial | /services/meta-ads/ |
| paid social consultant | social media advertising services, paid social strategy | commercial | /services/paid-social/ |
| server-side tracking consultant | server-side GTM setup, Meta CAPI setup, conversion tracking expert | commercial | /services/server-side-tracking/ |
| GA4 consultant | Google Analytics 4 consulting, marketing analytics, Looker Studio reporting | commercial | /services/ga4-analytics/ |
| conversion rate optimization consultant | CRO audit, landing page optimization | commercial | /services/conversion-optimization/ |
| digital growth strategy consultant | integrated marketing strategy, acquisition roadmap | commercial | /services/growth-strategy/ |
| restaurant digital marketing | restaurant SEO, restaurant advertising | commercial | /industries/restaurants/ |
| food ordering marketing | food delivery marketing strategy, food ordering acquisition | commercial | /industries/food-ordering/ |
| ecommerce digital marketing | ecommerce SEO, ecommerce PPC | commercial | /industries/ecommerce/ |
| travel agency marketing | SEO for travel agencies, tourism lead generation | commercial | /industries/travel/ |
| real estate digital marketing | property lead generation, real estate SEO | commercial | /industries/real-estate/ |
| EdTech digital marketing | course marketing strategy, enrolment acquisition | commercial | /industries/edtech/ |

## Change register
- Rebuilt 27 routes, shared responsive navigation with service and industry submenus, breadcrumb hierarchy, real branded imagery, direct contact CTAs, clear service scopes. Original logo/favicon and supplied photographs; one team photograph from Drive converted to WebP. Alt text describes each photo in context.
- Unique page titles/descriptions, semantic H1 and page hierarchy, canonical to preview, Person/WebSite/Service/BreadcrumbList schema, noindex preview headers, 404. No indexable sitemap while preview is noindex.
- Blog links preserve existing WordPress destinations. Full article migration, GSC URL inventory and 301 mapping are still required before moving the custom domain; check all URL variants and archive routes.
- No artificial testimonials, rankings, or fabricated results; case-study proof should be collected and approved. Existing credentials and team-image captions require owner review. Google credentials should get individual verification link.
- Site copy is review-only and must receive human editorial approval as specified in blueprint. Legal pages are draft notices, not production legal review.
- Contact form prepares an email; backend, appointment scheduler, analytics/consent, GSC and actual Core Web Vitals require additional setup/validation. Do not imply these are live.

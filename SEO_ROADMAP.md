# Search optimization roadmap

## Page ownership
The article keyword and metadata registry is `lib/search-content.ts`. Keep one dominant intent per article and add related articles to its explicit links rather than creating near-duplicate pages.

| Canonical path | Primary search intent |
|---|---|
| / | LVV manufacturing and CMC publication |
| /articles | lentiviral vector technical articles |
| /directory/suppliers | lentiviral vector manufacturing suppliers |
| /directory/lentiviral-vector-cdmo | lentiviral vector CDMO |
| /directory/lentiviral-vector-cdmo/us | U.S. lentiviral vector CDMO |
| /directory/lentiviral-vector-cdmo/asia | Asia lentiviral vector CDMO |
| /directory/lentiviral-vector-cdmo/europe | Europe and UK lentiviral vector CDMO |
| /directory/gmp-plasmid-dna-suppliers | GMP plasmid DNA suppliers |
| /tools/lvv-cogs-calculator | LVV COGS calculator |
| /tools/cdmo-scorecard | LVV CDMO selection scorecard |
| /tracker | in vivo CAR-T clinical tracker |
| /glossary | lentiviral vector terminology |

## Editorial and crawl rules
- Keep the canonical production host www.lentivirusvector.com. Confirm the apex permanently redirects to it in production; do not change canonical URLs without checking hosting.
- Preserve real publication dates. Unknown dates and unrecorded modification dates are omitted rather than invented. Update lastmod only when the article or dataset materially changes.
- Chinese pages currently provide labeled summaries, not full translations. Preserve their reciprocal alternates; expand these to full translations before treating them as content parity. No hreflang on English-only directory or tool pages.
- Historical/pending-review company profiles retain noindex and are excluded from the sitemap. Do not turn these into speculative indexed landing pages.
- Use Article, Organization, WebSite, BreadcrumbList and existing DefinedTerm markup for appropriate visible content. Do not promise rich results or add unsupported FAQ/HowTo/Speakable markup solely for rankings.

## Weekly measurement
Use Search Console (canonical host, per query and page) and GA4 (organic segment). Start with the previously observed CDMO and manufacturing impressions; track clicks, CTR, impressions and position, but interpret CTR by ranking and query intent. A new low-position website is not necessarily suffering a title problem.

## Next 90 days
1. Days 1–14: inspect live rich results, submit sitemap in Google and Bing, run PSI on homepage, pillar, purification, tracker, CDMO and calculator pages. Collect URL-level mobile field data if available; otherwise establish lab baselines. Monitor LCP, CLS and INP (field).
2. Days 15–45: build evidence-backed GMP transfection reagent and media/supplement supplier resources; add technical glossary links to upstream, DSP, potency and manufacturing clusters; publish a COGS calculator case study with clearly labeled inputs and limitations.
3. Days 46–90: publish CDMO due diligence and vector tech-transfer decision frameworks, expand Chinese translations, share citable comparison tables with CGT associations and industry newsletters, and monitor qualified referral links and organic inquiry/newsletter conversions.

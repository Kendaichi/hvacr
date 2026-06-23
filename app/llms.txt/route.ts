/**
 * Serves /llms.txt — a Markdown summary of the site for LLMs and AI agents,
 * following the https://llmstxt.org convention (H1 title, blockquote summary,
 * then link sections). Mirrors the routes in app/sitemap.ts.
 */

export const dynamic = "force-static";

const BASE_URL = "https://hvacrgroup.com.au";

const LLMS_TXT = `# HVACR Group

> Queensland's most trusted refrigeration and climate control group. Three specialist brands — Acro Refrigeration, Shelair & Koolacube — serving commercial and industrial clients since 1972.

## Brands
- [Acro Refrigeration](https://acrorefrigeration.com.au): commercial refrigeration repair, maintenance & cold room builds
- [Shelair](https://shelair.com.au): commercial air conditioning installation & service
- [Koolacube](https://koolacube.com.au): commercial cold room & freezer room hire and sales

## Pages
- [Services](${BASE_URL}/services)
- [Brands](${BASE_URL}/brands)
- [About](${BASE_URL}/about)
- [Careers](${BASE_URL}/careers)
- [FAQs](${BASE_URL}/faqs)
- [Contact](${BASE_URL}/contact)
- [Sitemap](${BASE_URL}/sitemap.xml)
`;

export function GET() {
  return new Response(LLMS_TXT, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

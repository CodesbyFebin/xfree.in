# XFree AI-search and agent-discovery release

## Scope

This release hardens discovery for the existing live marketing site at https://www.xfree.in. It does not replace the tool registry, invent tools, or migrate the separate Studio application.

## Existing production foundations

- Next.js 16 App Router with ten configured locales.
- Organization and WebSite JSON-LD in the locale layout.
- Per-tool SoftwareApplication, FAQ, HowTo, and breadcrumb schema where the page data supports it.
- XML sitemap index and child sitemap routes.
- /robots.txt, /llms.txt, /llms-full.txt, /ai.txt, /tools.json, and /capabilities.json.
- Individual tool metadata and canonical/hreflang handling.

## Added discovery surfaces

- /agent-manifest.json: XFree's public discovery catalog, generated from the canonical tool registry.
- /tools.md: Markdown tool directory generated from the same registry.

The manifest intentionally declares MCP, A2A, OpenAPI, and remote tool execution as unsupported. It is a discovery document, not a protocol endpoint or authorization to execute tools.

## Crawler policy

The selected policy is to allow AI training crawlers as well as search and answer crawlers. The current robots route already allows GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Bytespider, and Amazonbot. This is a crawl-access setting; it does not guarantee crawling, indexing, citation, or model use.

## Studio handoff

XFree Studio is a separate application at https://app.xfree.in. The marketing site redirects /studio to that application. Tool detail deep links must use the query parameter that the current Studio app actually reads: prompt. The current Studio source reads prompt and view=trust; it does not read the older tool= parameter.

Studio's current source describes Gemini Nano on supported Chrome desktops and Firebase AI Logic cloud inference with per-prompt cloud consent. Do not label this WebLLM: the inspected Studio source does not implement WebLLM. Model availability and successful on-device inference must be verified in the deployed browser.

## Required release verification

Run from next-app:

```bash
npm ci
npm run typecheck
npm run lint
npm run verify:seo-content
npm run verify:sitemap
npm run build
```

After deploying the preview, run:

```bash
XFREE_BASE_URL=https://<preview-host> npm run verify:ai-discovery
```

Then manually verify:
- Google Search Console URL Inspection and sitemap processing.
- Bing Webmaster Tools sitemap and crawl reports.
- Schema.org Validator and Google Rich Results Test for representative eligible pages.
- Lighthouse mobile and desktop on the homepage, a category page, a tool page, and a pillar page.
- Studio redirects and query-prefilled prompts on a supported desktop Chrome browser.
- Actual inference source badges and consent behavior; do not infer local inference from model availability alone.

## Scoring policy

There is no guaranteed 100/100 SEO, AEO, GEO, or agent-readiness score. Search ranking, AI citations, rich-result eligibility, and external audit scores depend on third-party systems and deployed behavior. Report measured results with the tool, URL, date, and evidence.

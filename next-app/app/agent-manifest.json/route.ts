import { NextResponse } from 'next/server';
import { TOOLS, CATEGORIES } from '@/lib/data/tools';
import { PILLARS } from '@/lib/data/pillars';
import { routing } from '@/i18n/routing';

export const revalidate = 3600;

/**
 * XFree's own discovery document. This is a catalog, not an A2A Agent Card,
 * MCP manifest, or remote execution API. Keep these boundaries explicit.
 */
export async function GET() {
  const indexableTools = TOOLS.filter((tool) => tool.indexable);
  const payload = {
    schemaVersion: 'https://www.xfree.in/schemas/agent-manifest-v1.json',
    name: 'XFree',
    description: 'A privacy-first directory of browser-based developer, SEO, data, and utility tools.',
    website: 'https://www.xfree.in/',
    studio: {
      url: 'https://app.xfree.in/',
      relationship: 'separate-application',
      note: 'Studio is a separate interactive workspace. Model availability, inference source, and any cloud-consent requirements are disclosed in the Studio interface.',
    },
    discovery: {
      llms: 'https://www.xfree.in/llms.txt',
      llmsFull: 'https://www.xfree.in/llms-full.txt',
      aiPolicy: 'https://www.xfree.in/ai.txt',
      robots: 'https://www.xfree.in/robots.txt',
      sitemap: 'https://www.xfree.in/sitemap.xml',
      toolsJson: 'https://www.xfree.in/tools.json',
      capabilities: 'https://www.xfree.in/capabilities.json',
      toolsMarkdown: 'https://www.xfree.in/tools.md',
    },
    protocols: {
      mcp: false,
      a2a: false,
      openapi: false,
      remoteToolExecution: false,
      note: 'This document exposes public discovery metadata only. It does not advertise an MCP server, A2A endpoint, or general-purpose remote tool execution API.',
    },
    catalog: {
      totalIndexableTools: indexableTools.length,
      totalPillars: PILLARS.length,
      categories: CATEGORIES.filter((category) => indexableTools.some((tool) => tool.category === category.id)).map((category) => ({
        id: category.id,
        name: category.label,
        url: `https://www.xfree.in/categories/${category.slug}`,
        toolCount: indexableTools.filter((tool) => tool.category === category.id).length,
      })),
      tools: indexableTools.map((tool) => ({
        id: tool.id,
        slug: tool.slug,
        name: tool.title,
        description: tool.shortDescription,
        url: `https://www.xfree.in/tools/${tool.slug}`,
        category: tool.category,
        tags: tool.tags,
        execution: tool.execution,
        privacy: tool.execution === 'local'
          ? 'Runs in the browser; no tool input is sent to XFree servers for local execution.'
          : 'Uses a server-assisted or external service; consult the individual tool page for its disclosure.',
      })),
    },
    localization: {
      defaultLocale: routing.defaultLocale,
      configuredLocales: routing.locales,
      note: 'A configured locale does not guarantee that every individual tool page has an eligible translated version. Use each page canonical and hreflang metadata as authoritative.',
    },
    privacy: {
      trainingCrawlerAccess: 'allowed',
      note: 'Crawler access is a robots policy, not a grant of rights beyond applicable law or the site terms. Tool-input privacy depends on each tool execution mode.',
    },
    generatedAt: new Date().toISOString(),
  };

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

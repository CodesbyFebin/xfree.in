import { NextResponse } from 'next/server';
import { TOOLS, CATEGORIES } from '@/lib/data/tools';

export const revalidate = 3600;

export async function GET() {
  const indexableTools = TOOLS.filter((tool) => tool.indexable);
  const sections = CATEGORIES.map((category) => {
    const tools = indexableTools.filter((tool) => tool.category === category.id);
    if (!tools.length) return '';
    return [
      `## ${category.label}`,
      '',
      ...tools.map((tool) => [
        `### [${tool.title}](https://www.xfree.in/tools/${tool.slug})`,
        '',
        tool.shortDescription,
        '',
        `- Execution mode: ${tool.execution}`,
        `- Tags: ${tool.tags.join(', ')}`,
      ].join('\n')),
    ].join('\n');
  }).filter(Boolean);

  const markdown = [
    '# XFree Tool Directory',
    '',
    'Canonical source: https://www.xfree.in/tools',
    'Machine-readable catalog: https://www.xfree.in/tools.json',
    'Agent discovery: https://www.xfree.in/agent-manifest.json',
    'Full AI-readable documentation: https://www.xfree.in/llms-full.txt',
    '',
    'XFree is a directory of browser-based developer, SEO, data, and utility tools. Tool execution and data handling are disclosed per tool; do not assume every tool is local-only.',
    '',
    ...sections,
  ].join('\n');

  return new NextResponse(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

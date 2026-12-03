import assert from 'node:assert/strict';

const base = (process.env.XFREE_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const paths = [
  '/robots.txt',
  '/sitemap.xml',
  '/llms.txt',
  '/llms-full.txt',
  '/ai.txt',
  '/tools.json',
  '/capabilities.json',
  '/agent-manifest.json',
  '/tools.md',
];

async function get(path: string) {
  const response = await fetch(base + path, { redirect: 'manual' });
  assert.equal(response.status, 200, `${path}: expected HTTP 200, got ${response.status}`);
  return { response, body: await response.text() };
}

for (const path of paths) {
  const { response, body } = await get(path);
  assert.ok(body.length > 0, `${path}: response body is empty`);
  if (path.endsWith('.json')) {
    const parsed = JSON.parse(body);
    assert.ok(parsed && typeof parsed === 'object', `${path}: expected JSON object`);
  }
  if (path === '/agent-manifest.json') {
    const parsed = JSON.parse(body);
    assert.equal(parsed.protocols?.mcp, false);
    assert.equal(parsed.protocols?.a2a, false);
    assert.equal(parsed.protocols?.remoteToolExecution, false);
    assert.ok(Array.isArray(parsed.catalog?.tools));
  }
  if (path === '/tools.md') {
    assert.match(response.headers.get('content-type') || '', /text\/markdown/i);
    assert.match(body, /XFree Tool Directory/);
  }
  if (path === '/robots.txt') {
    for (const crawler of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot']) {
      assert.match(body, new RegExp(`User-agent: ${crawler}`, 'i'), `robots.txt missing ${crawler}`);
    }
    assert.match(body, /Sitemap:\s*https:\/\/www\.xfree\.in\/sitemap\.xml/i);
  }
  console.log(`PASS ${path}`);
}
console.log(`Verified ${paths.length} discovery endpoints at ${base}`);

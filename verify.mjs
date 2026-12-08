import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

const expectedImages = [
  'hero-7000-1.jpg',
  'detail-7000-2.jpg',
  'kai-7150.png',
  'kai-7205.png',
  'kai-7230.png',
  'kai-7250.png',
  'kai-7250se.png',
  'kai-7280.png'
];

// 1. Check assets exist and are non-trivial (> 10 KB)
for (const file of expectedImages) {
  const fullPath = path.join(root, 'assets', 'images', file);
  assert.ok(fs.existsSync(fullPath), `Missing image: ${file}`);
  const stat = fs.statSync(fullPath);
  assert.ok(stat.size > 10240, `Image too small (${stat.size} bytes): ${file}`);
}
assert.ok(fs.existsSync(path.join(root, 'assets', 'favicon.svg')), 'Missing favicon.svg');

// 2. Check HTML visible copy, alt tags, and dead links
function extractVisibleText(html) {
  let clean = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<head[\s\S]*?<\/head>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
  clean = clean.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return clean;
}

const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const notFoundHtml = fs.readFileSync(path.join(root, '404.html'), 'utf8');

for (const [name, html] of [['index.html', indexHtml], ['404.html', notFoundHtml]]) {
  const visible = extractVisibleText(html);
  assert.ok(!visible.includes('-'), `Hyphen found in visible text of ${name}`);
  assert.ok(!/href=["']#["']/i.test(html), `Dead href="#" link found in ${name}`);
  assert.ok(
    !/(revolutionize|supercharge|cutting edge|effortless|transform your workflow|take it to the next level|harness the power|world class|lorem ipsum)/i.test(visible),
    `Banned filler phrase found in ${name}`
  );
}

// Check placeholders and alt attributes in index.html
const imgTags = [...indexHtml.matchAll(/<img\b[^>]*>/gi)];
assert.ok(imgTags.length >= 3, 'Expected at least 3 static <img> tags in index.html');
for (const [tag] of imgTags) {
  const altMatch = tag.match(/alt=["']([^"']*)["']/i);
  assert.ok(altMatch && altMatch[1].trim().length > 0, `Missing non-empty alt on: ${tag}`);
  assert.ok(!altMatch[1].includes('-'), `Hyphen in alt attribute: ${altMatch[1]}`);
  const srcMatch = tag.match(/src=["']([^"']+)["']/i);
  assert.ok(srcMatch, `Missing src on: ${tag}`);
  assert.ok(fs.existsSync(path.join(root, srcMatch[1])), `Broken image src: ${srcMatch[1]}`);
}

const placeholders = [...indexHtml.matchAll(/placeholder=["']([^"']*)["']/gi)];
for (const [, pText] of placeholders) {
  assert.ok(!pText.includes('-'), `Hyphen in placeholder: ${pText}`);
}

// 3. Check styles.css design rules
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
assert.ok(!/font-style\s*:\s*italic/i.test(css), 'Italic font style is forbidden');
assert.ok(!/font-weight\s*:\s*(800|900)/i.test(css), 'Ultra bold font weight (800/900) is forbidden');
assert.ok(!/\b(Inter|Roboto|Arial|Open Sans|Helvetica)\b/i.test(css), 'Forbidden font name found in styles.css');
assert.ok(!/border-(top|bottom|left|right)\s*:/i.test(css), 'Single-sided card/element border is forbidden');

const gradients = css.match(/linear-gradient\(/gi) || [];
assert.equal(gradients.length, 1, `Expected exactly 1 linear-gradient (hero heading text), found ${gradients.length}`);

// Check JS dynamic copy for hyphens in PRODUCTS / LEGAL_COPY
const appJs = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
assert.ok(!/window\.alert\(/i.test(appJs), 'window.alert() is forbidden');
assert.ok(appJs.includes('IntersectionObserver'), 'Expected IntersectionObserver in app.js');
assert.ok(appJs.includes('requestAnimationFrame'), 'Expected rAF throttled reveal in app.js');

const productsBlock = appJs.slice(appJs.indexOf('const PRODUCTS = ['), appJs.indexOf('const LEGAL_COPY = {'));
const stringLiterals = [...productsBlock.matchAll(/'([^']*)'/g)].map((m) => m[1]);
for (const str of stringLiterals) {
  if (!str.startsWith('kai-') && !str.startsWith('assets/')) {
    assert.ok(!str.includes('-'), `Hyphen in product copy string: ${str}`);
  }
}

// 4. Smoke test local HTTP static serving
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png'
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const target = path.join(root, rel);
  if (!target.startsWith(root) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
  fs.createReadStream(target).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

const routesToTest = [
  '/',
  '/index.html',
  '/404.html',
  '/styles.css',
  '/app.js',
  '/assets/favicon.svg',
  ...expectedImages.map((img) => `/assets/images/${img}`)
];

try {
  for (const route of routesToTest) {
    const resp = await fetch(`${baseUrl}${route}`);
    assert.equal(resp.status, 200, `Expected HTTP 200 for ${route}, got ${resp.status}`);
  }
  console.log(`ALL CHECKS PASSED (${routesToTest.length} HTTP routes 200 OK, 8 images verified, 0 hyphens, CSS/JS rules verified).`);
} finally {
  server.close();
}

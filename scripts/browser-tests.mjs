// npm run test:browser: open tests/browser.html in Chrome and report the result.
// Add part of a check's name to run only those: npm run test:browser -- overlays
// Set CHROME_PATH if Chrome is not found by itself.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = fileURLToPath(new URL('../', import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp' };
const server = createServer(async (request, response) => {
  try {
    const path = normalize(decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
    const body = await readFile(join(root, path));
    response.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' }).end(body);
  } catch { response.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const where = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' };
const browser = await chromium.launch({ ...where, args: ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
let failed = true;
try {
  const page = await browser.newPage({ viewport: { width: 1000, height: 900 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/tests/browser.html?only=${encodeURIComponent(process.argv[2] || '')}`);
  await page.waitForFunction(() => /^(PASS|FAIL) /.test(document.title), null, { timeout: 300000 });
  console.log(await page.locator('#results').textContent());
  console.log(await page.locator('#summary').textContent());
  for (const error of errors) console.log('Page error:', error);
  failed = errors.length > 0 || !(await page.title()).startsWith('PASS');
} finally { await browser.close(); server.close(); }
process.exitCode = failed ? 1 : 0;

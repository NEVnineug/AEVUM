/**
 * Генерує PDF-огляд продуктів AEVUM зі службової сторінки /brochure.
 *   public/downloads/aevum-edge-overview-uk.pdf
 *   public/downloads/aevum-edge-overview-en.pdf
 *
 * Запуск (після зміни текстів):  npm run build && npm run pdf && npm run build
 * Щоб QR-код і адреса сайту в PDF вели на опублікований сайт, збирайте з тими ж змінними, що й деплой:
 *   SITE_URL=https://nevnineug.github.io BASE_PATH=/AEVUM npm run build && SITE_URL=… BASE_PATH=/AEVUM npm run pdf
 * Потрібен Playwright (npm i -D playwright && npx playwright install chromium).
 */
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('Playwright не знайдено. Встановіть: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
try {
  await stat(path.join(dist, 'brochure', 'index.html'));
} catch {
  console.error('Спершу зберіть сайт: npm run build');
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon',
};
// сайт може бути зібраний для підпапки (BASE_PATH=/AEVUM) — прибираємо префікс, щоб віддавати файли з dist
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (base && (p === base || p.startsWith(base + '/'))) p = p.slice(base.length) || '/';
  if (p.endsWith('/')) p += 'index.html';
  let file = path.join(dist, p);
  if (!file.startsWith(dist)) { res.writeHead(403).end(); return; }
  try {
    const s = await stat(file);
    if (s.isDirectory()) file = path.join(file, 'index.html');
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();

await mkdir(path.join(root, 'public', 'downloads'), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
for (const [lang, url] of [['uk', '/brochure/'], ['en', '/en/brochure/']]) {
  await page.goto(`http://127.0.0.1:${port}${base}${url}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const out = path.join(root, 'public', 'downloads', `aevum-edge-overview-${lang}.pdf`);
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log('✓', path.relative(root, out));
}
await browser.close();
server.close();

/**
 * Генерує статичні файли бренду в public/:
 *   favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png,
 *   brand/*.svg (логотипи), og-image-uk.jpg, og-image-en.jpg (1200×630).
 *
 * Запуск: node scripts/generate-assets.mjs
 * Потрібен Playwright (npm i -D playwright && npx playwright install chromium).
 */
import { createRequire } from 'node:module';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { MARK, WORD } from '../src/assets/brand/logo-paths.mjs';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('Playwright не знайдено. Встановіть: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (p) => path.join(root, 'public', p);
await mkdir(pub('brand'), { recursive: true });

const INK = '#0d0e10';
const BG = '#f3f3f0';

// ---------- SVG logos ----------
const markSvg = (fill) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 365 96"><g fill="${fill}">${MARK}</g></svg>`;
const stackedSvg = (color) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 428 183" color="${color}"><g fill="${color}" transform="translate(19 0)">${MARK}</g><g transform="translate(0 154)">${WORD.replaceAll('currentColor', color)}</g></svg>`;
const horizSvg = (color) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 35"><g fill="${color}" transform="scale(0.36)">${MARK}</g><g transform="translate(155 11.5) scale(0.43)">${WORD.replaceAll('currentColor', color)}</g></svg>`;
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${INK}"/><g fill="#fff" transform="translate(8 26.5) scale(0.1315)">${MARK}</g></svg>`;

await writeFile(pub('favicon.svg'), faviconSvg);
await writeFile(pub('brand/aevum-mark-black.svg'), markSvg(INK));
await writeFile(pub('brand/aevum-mark-white.svg'), markSvg('#ffffff'));
await writeFile(pub('brand/aevum-logo-black.svg'), stackedSvg(INK));
await writeFile(pub('brand/aevum-logo-white.svg'), stackedSvg('#ffffff'));
await writeFile(pub('brand/aevum-logo-horizontal-black.svg'), horizSvg(INK));
await writeFile(pub('brand/aevum-logo-horizontal-white.svg'), horizSvg('#ffffff'));

// ---------- PNG icons & OG images ----------
const browser = await chromium.launch();
const page = await browser.newPage();

async function shot(html, w, h, file, type = 'png') {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden}</style></head><body>${html}</body></html>`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: file, type, quality: type === 'jpeg' ? 90 : undefined, omitBackground: false });
}

const iconHtml = (size, radius) =>
  `<div style="width:${size}px;height:${size}px;background:${INK};border-radius:${radius}px;display:grid;place-items:center">
     <svg viewBox="0 0 365 96" style="width:${size * 0.72}px;height:auto"><g fill="#fff">${MARK}</g></svg></div>`;

await shot(iconHtml(180, 0), 180, 180, pub('apple-touch-icon.png'));
await shot(iconHtml(192, 0), 192, 192, pub('icon-192.png'));
await shot(iconHtml(512, 0), 512, 512, pub('icon-512.png'));
await shot(iconHtml(32, 6), 32, 32, path.join(root, 'scripts', '.favicon-32.png'));

// favicon.ico (PNG-in-ICO container)
const png = await readFile(path.join(root, 'scripts', '.favicon-32.png'));
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18);
await writeFile(pub('favicon.ico'), Buffer.concat([header, png]));

// OG images
const renderB64 = (await readFile(path.join(root, 'src/assets/images/aevum-edge-render.jpg'))).toString('base64');
const og = {
  uk: { eyebrow: 'AEVUM EDGE · РОБОТИЗОВАНА ПОДАЧА ПЛИТ', title: 'Верстат не повинен чекати на людину', sub: 'Доступна роботизація для меблевого виробництва' },
  en: { eyebrow: 'AEVUM EDGE · ROBOTIC PANEL FEEDING', title: 'Machines shouldn’t wait for people', sub: 'Accessible robotics for furniture manufacturing' },
};
for (const [lang, o] of Object.entries(og)) {
  const html = `
  <div style="position:relative;width:1200px;height:630px;background:${BG};font-family:Manrope,'Segoe UI',Arial,sans-serif;color:${INK};
    background-image:linear-gradient(to right,rgba(13,14,16,.06) 1px,transparent 1px),linear-gradient(to bottom,rgba(13,14,16,.06) 1px,transparent 1px);background-size:40px 40px">
    <img src="data:image/jpeg;base64,${renderB64}" style="position:absolute;right:0;top:0;width:600px;height:630px;object-fit:cover;object-position:35% 50%">
    <div style="position:absolute;left:64px;top:60px;width:470px">
      ${horizSvg(INK).replace('<svg ', '<svg style="height:26px;width:auto" ')}
      <div style="margin-top:96px;font:500 15px/1 'IBM Plex Mono',monospace;letter-spacing:.14em;color:#1846f5">${o.eyebrow}</div>
      <div style="margin-top:22px;font-weight:700;font-size:54px;line-height:1.05;letter-spacing:-.035em">${o.title}</div>
      <div style="margin-top:26px;font-size:22px;color:#626770;line-height:1.35">${o.sub}</div>
    </div>
  </div>`;
  await shot(html, 1200, 630, pub(`og-image-${lang}.jpg`), 'jpeg');
}

await browser.close();
console.log('✓ Brand assets generated in public/');

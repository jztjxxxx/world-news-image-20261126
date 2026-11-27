// Renders poster.html to entry.png (1024x1024) with headless Chromium via Playwright.
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(here, 'poster.html');
const outPath = path.join(here, 'entry.png');

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1024, height: 1024 },
  deviceScaleFactor: 1,
});
await page.goto('file://' + htmlPath);
await page.waitForTimeout(400);
await page.screenshot({ path: outPath });
await browser.close();
console.log('wrote', outPath);

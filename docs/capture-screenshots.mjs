/**
 * Reproducible screenshot generator for OmniCalc Pro.
 *
 * Usage:
 *   npm run build
 *   npm run docs:screenshots
 *
 * Requires Playwright Chromium (`npx playwright install chromium`) or an existing
 * cached Playwright Chromium binary.
 */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'docs', 'screenshots');
const PORT = 4173;
const BASE_URL = process.env.BASE_URL || `http://127.0.0.1:${PORT}`;

function findFallbackChromium() {
  const cacheDir =
    process.platform === 'win32'
      ? path.join(process.env.LOCALAPPDATA || '', 'ms-playwright')
      : path.join(os.homedir(), '.cache', 'ms-playwright');

  if (!fs.existsSync(cacheDir)) return undefined;
  const entries = fs.readdirSync(cacheDir).filter((d) => d.startsWith('chromium-')).sort().reverse();
  for (const entry of entries) {
    const candidate =
      process.platform === 'win32'
        ? path.join(cacheDir, entry, 'chrome-win64', 'chrome.exe')
        : process.platform === 'darwin'
          ? path.join(cacheDir, entry, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium')
          : path.join(cacheDir, entry, 'chrome-linux', 'chrome');
    if (fs.existsSync(candidate)) return candidate;
  }
  return undefined;
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  let serverProc = null;
  if (!process.env.BASE_URL) {
    const viteEntry = path.join(ROOT_DIR, 'node_modules', 'vite', 'bin', 'vite.js');
    serverProc = spawn(
      process.execPath,
      [viteEntry, 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
      {
        cwd: ROOT_DIR,
        stdio: 'ignore',
      }
    );
    await waitForServer(BASE_URL);
  }

  let browser;
  try {
    const defaultExec = chromium.executablePath();
    const executablePath = fs.existsSync(defaultExec) ? defaultExec : findFallbackChromium();
    browser = await chromium.launch({ headless: true, executablePath });

    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
    const page = await context.newPage();

    // Stub live currency endpoint deterministically for reproducible docs screenshots
    await page.route('**/open.er-api.com/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          result: 'success',
          time_last_update_utc: 'Mon, 14 Dec 2026 00:00:00 +0000',
          rates: { USD: 1, INR: 84.5, EUR: 0.92, GBP: 0.79, AED: 3.6725, JPY: 154.5 },
        }),
      })
    );

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });

    // 1. Scientific mode (Obsidian Titanium theme) with real evaluated equation: sin(90) + log10(1000) = 4
    await page.getByRole('button', { name: 'sin', exact: true }).click();
    await page.getByRole('button', { name: '9', exact: true }).click();
    await page.getByRole('button', { name: '0', exact: true }).click();
    await page.getByRole('button', { name: ')', exact: true }).click();
    await page.getByRole('button', { name: '+', exact: true }).click();
    await page.getByRole('button', { name: 'log₁₀', exact: true }).click();
    await page.getByRole('button', { name: '1', exact: true }).click();
    await page.getByRole('button', { name: '0', exact: true }).click();
    await page.getByRole('button', { name: '0', exact: true }).click();
    await page.getByRole('button', { name: '0', exact: true }).click();
    await page.getByRole('button', { name: ')', exact: true }).click();
    await page.getByRole('button', { name: '=', exact: true }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, 'scientific-obsidian.png') });

    // 2. Programmer mode in Braun ET66 light theme with 0xFF entered
    await page.getByTitle('Switch Aesthetic Theme Persona').click();
    await page.getByText(/Braun ET66/i).click();
    await page.getByRole('button', { name: /Programmer/i }).click();
    await page.waitForTimeout(300);
    await page.keyboard.type('FF');
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT_DIR, 'programmer-braun.png') });

    // 3. Switch back to Obsidian Titanium for Converter, Financial, and Graphing
    await page.getByTitle('Switch Aesthetic Theme Persona').click();
    await page.getByText(/Obsidian Titanium/i).click();

    await page.getByRole('button', { name: /Metrology & FX/i }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, 'converter-fx.png') });

    await page.getByRole('button', { name: /Financial & Growth/i }).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(OUT_DIR, 'financial-emi.png') });

    await page.getByRole('button', { name: /2D Plotter/i }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, 'graphing-plotter.png') });

    console.log(`Captured 5 screenshots to ${OUT_DIR}`);
  } finally {
    if (browser) await browser.close();
    if (serverProc) serverProc.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

import { chromium } from '@playwright/test';
import { preview } from 'vite';
import assert from 'node:assert/strict';

const server = process.argv[2] ? null : await preview({ preview: { host: '127.0.0.1', port: 0 } });
const origin = process.argv[2] || new URL(server.resolvedUrls.local[0]).origin;
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 360, height: 820 } });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(origin + '/biaya-haji');
  const fields = page.locator('main input');
  await fields.first().waitFor();
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await page.context().setOffline(true);
  await page.reload();
  await fields.first().fill('60000000');
  await page.getByText('Hitung tabungan bulanan').click();
  await page.getByText(/5\.000\.000 per bulan/).first().waitFor();
  await page.reload();
  await fields.first().waitFor();
  for (const path of ['', 'zakat', 'waris', 'qurban', 'aqiqah', 'dzikir', 'kalender-hijriyah']) {
    await page.goto(origin + '/' + path);
    await page.waitForFunction(() => document.querySelector('main')?.innerText.length > 40);
  }
  assert.deepEqual(errors, []);
  console.log('Offline OK', origin);
} finally {
  await browser?.close();
  server?.httpServer.close();
}

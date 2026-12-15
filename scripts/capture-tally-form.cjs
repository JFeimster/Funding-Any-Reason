/**
 * Funding for ANY Reason — read-only Tally B-roll capture.
 * Records first two public steps only. Never opens applicant page or submits.
 * Requires the Playwright package and Chromium (installed by companion PS1).
 *
 * Usage: node capture-tally-form.cjs [output-directory]
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { chromium } = require('playwright');

const FORM_URL = 'https://tally.so/r/w4R2Ad';
const AMOUNT_LABEL = '$50,000 - $99,999'; // harmless demonstration selection, not submitted
const OUTPUT_DIR = process.argv[2] || path.join(
  process.env.USERPROFILE || process.env.HOME || process.cwd(),
  'OneDrive', 'Desktop', 'Moonshine Capital', 'Forms', 'Funding for Any Reason',
  '03. Video Production', 'Screen Recordings'
);
const WIDTH = 1920;
const HEIGHT = 1080;
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..+/, '').replace('T', '-');
const stem = `funding-tally-screen-recording-16x9-${stamp}`;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function selectAmount(page) {
  // Tally may render a native select or a custom accessible combobox.
  const native = page.locator('select').first();
  if (await native.count()) {
    try {
      await native.selectOption({ label: AMOUNT_LABEL }, { timeout: 3000 });
      return;
    } catch { /* Try the accessible custom dropdown next. */ }
  }

  const combos = page.getByRole('combobox');
  if (await combos.count()) {
    await combos.first().click({ timeout: 8000 });
  } else {
    // Some Tally themes use a generic trigger instead of an ARIA combobox.
    const trigger = page.getByText(/select an option|choose an option|select one/i).first();
    if (await trigger.count()) await trigger.click({ timeout: 5000 });
  }

  // Prefer an accessible option, then an exact visible text match.
  const option = page.getByRole('option', { name: AMOUNT_LABEL, exact: true });
  if (await option.count()) {
    await option.first().click({ timeout: 8000 });
  } else {
    await page.getByText(AMOUNT_LABEL, { exact: true }).last().click({ timeout: 8000 });
  }
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  let context;
  let page;
  let video;
  let completedSecondStep = false;
  try {
    context = await browser.newContext({
      viewport: { width: WIDTH, height: HEIGHT },
      deviceScaleFactor: 1,
      recordVideo: { dir: OUTPUT_DIR, size: { width: WIDTH, height: HEIGHT } },
      locale: 'en-US',
      colorScheme: 'light',
    });
    page = await context.newPage();
    video = page.video();
    await page.goto(FORM_URL, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.getByText('Desired amount of funding?', { exact: true })
      .waitFor({ state: 'visible', timeout: 25000 });
    await sleep(1500);
    await page.screenshot({ path: path.join(OUTPUT_DIR, `${stem}-01-amount.png`) });
    await sleep(2600);

    await selectAmount(page);
    await sleep(1100);
    const nextButton = page.getByRole('button', { name: /next/i }).first();
    if (await nextButton.count()) {
      await nextButton.click({ timeout: 8000 });
    } else {
      await page.getByText(/^next$/i).first().click({ timeout: 8000 });
    }

    await page.getByText('What type of funding are you seeking?', { exact: true })
      .waitFor({ state: 'visible', timeout: 15000 });
    await sleep(1300);
    // Highlight a demonstration choice only. Do not advance to applicant details.
    const business = page.getByRole('radio', { name: 'Business funding', exact: true });
    if (await business.count()) await business.first().check({ timeout: 5000 });
    await page.screenshot({ path: path.join(OUTPUT_DIR, `${stem}-02-funding-type.png`) });
    await sleep(3200);
    completedSecondStep = true;
  } catch (error) {
    console.error('Stopped safely before any submission:', error.message);
    if (page) {
      try { await page.screenshot({ path: path.join(OUTPUT_DIR, `${stem}-partial.png`) }); }
      catch { /* no page ready */ }
    }
  } finally {
    if (context) await context.close(); // required to finalize Playwright recording
    if (video) {
      try {
        const raw = await video.path();
        const dest = path.join(OUTPUT_DIR, `${stem}.webm`);
        if (raw !== dest) fs.renameSync(raw, dest);
        console.log(`Raw video: ${dest}`);
        const test = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' });
        if (!test.error && test.status === 0) {
          const mp4 = dest.replace(/\.webm$/i, '.mp4');
          const conv = spawnSync('ffmpeg', ['-y', '-i', dest, '-an', '-c:v', 'libx264',
            '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
            '-movflags', '+faststart', mp4], { encoding: 'utf8' });
          if (conv.status === 0) console.log(`Edit-ready MP4: ${mp4}`);
          else console.warn('Optional MP4 conversion failed; WebM recording is preserved.');
        } else {
          console.log('FFmpeg not detected; the WebM recording is ready for conversion later.');
        }
      } catch (err) {
        console.error('Could not finalize video:', err.message);
        process.exitCode = 2;
      }
    }
    await browser.close();
  }
  if (completedSecondStep) {
    console.log('Captured first two public form steps. No personal information entered; no submission.');
  } else {
    console.error('Partial capture only. Inspect the screenshots and update selectors if Tally changed its UI.');
    process.exitCode = 2;
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});


import { chromium } from 'playwright';

const URL = 'http://localhost:8000/';
const errors = [];
const browser = await chromium.launch();

async function shoot(label, width, height, full = true) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') errors.push(`[${label}] ${m.text()}`); });
  page.on('pageerror', e => errors.push(`[${label}] pageerror: ${e.message}`));
  page.on('requestfailed', r => errors.push(`[${label}] reqfail: ${r.url()} ${r.failure()?.errorText}`));
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const data = {
    title: await page.title(),
    heroImgLoaded: await page.locator('.hero__img').evaluate(img => img.complete && img.naturalWidth > 0),
    cards: await page.locator('.card').count(),
    certs: await page.locator('.cert').count(),
    year: (await page.locator('#year').textContent())?.trim(),
  };
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `.shot-${label}-top.png` });
  // full page
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(600);
  await page.screenshot({ path: `.shot-${label}-full.png`, fullPage: full });
  await ctx.close();
  return data;
}

const desktop = await shoot('desktop', 1440, 900);
console.log('desktop:', JSON.stringify(desktop));

// Hero-only crop for a clean look
const ctx = await browser.newContext({ viewport: { width: 1440, height: 860 } });
const page = await ctx.newPage();
await page.goto(URL, { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
await page.screenshot({ path: '.shot-hero.png' });

// counters animated?
await page.locator('#about').scrollIntoViewIfNeeded();
await page.waitForTimeout(1800);
const counters = await page.locator('[data-count]').allTextContents();
console.log('counters after view:', JSON.stringify(counters));
await ctx.close();

// Mobile + menu + form
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mp = await mctx.newPage();
mp.on('console', m => { if (m.type() === 'error') errors.push(`[mobile] ${m.text()}`); });
mp.on('pageerror', e => errors.push(`[mobile] ${e.message}`));
await mp.goto(URL, { waitUntil: 'networkidle' });
await mp.waitForTimeout(400);
await mp.screenshot({ path: '.shot-mobile-hero.png' });
const toggleVisible = await mp.locator('#navToggle').isVisible();
await mp.locator('#navToggle').click();
await mp.waitForTimeout(400);
const menuOpen = await mp.locator('#navMenu').evaluate(el => el.classList.contains('is-open'));
await mp.screenshot({ path: '.shot-mobile-menu.png' });
await mp.locator('#navToggle').click();
await mp.waitForTimeout(300);
// form empty submit — scroll to the contact form directly (nav CTA is hidden after menu close)
await mp.locator('form.contact__form').scrollIntoViewIfNeeded();
await mp.waitForTimeout(400);
await mp.locator('form.contact__form button[type="submit"]').click();
await mp.waitForTimeout(200);
const nameInvalid = await mp.locator('#name').getAttribute('aria-invalid');
const statusText = (await mp.locator('#formStatus').textContent())?.trim();
console.log('form:', JSON.stringify({ toggleVisible, menuOpen, nameInvalid, statusText }));
await mctx.close();

await browser.close();

console.log('\nERRORS:', errors.length ? '\n' + errors.join('\n') : 'none ✓');
const fail = [];
if (!desktop.heroImgLoaded) fail.push('hero image failed to load');
if (desktop.cards < 6) fail.push('missing service cards');
if (desktop.certs !== 4) fail.push('missing certs');
if (!desktop.year) fail.push('no footer year');
if (!toggleVisible) fail.push('no mobile toggle');
if (!menuOpen) fail.push('mobile menu did not open');
if (nameInvalid !== 'true') fail.push('form validation did not fire');
if (errors.length) fail.push('console/network errors present');
console.log('\nRESULT:', fail.length ? 'FAIL — ' + fail.join('; ') : 'ALL CHECKS PASSED ✓');
process.exit(fail.length ? 1 : 0);

const { chromium } = require('playwright');
const path = require('path');

const PAGES = [
  { html: 'promo-1-hook.html', out: 'promo-1-hook.png' },
  { html: 'promo-2-stats.html', out: 'promo-2-stats.png' },
  { html: 'promo-3-transformacao.html', out: 'promo-3-transformacao.png' },
  { html: 'promo-4-oferta.html', out: 'promo-4-oferta.png' },
  { html: 'promo-5-cta.html', out: 'promo-5-cta.png' },
];

(async () => {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--force-color-profile=srgb'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 2 });

  for (const { html, out } of PAGES) {
    await page.goto('file://' + path.join(__dirname, html));
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(__dirname, '..', '..', 'assets', 'affiliate', out) });
    console.log(out, 'saved');
  }

  await browser.close();
})();

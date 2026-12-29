const { chromium } = require('playwright');
const path = require('path');

const BANNERS = [
  { html: 'banner-250x250.html', out: 'banner-250x250.png', width: 250, height: 250 },
  { html: 'banner-300x250.html', out: 'banner-300x250.png', width: 300, height: 250 },
  { html: 'banner-468x60.html', out: 'banner-468x60.png', width: 468, height: 60 },
  { html: 'banner-728x90.html', out: 'banner-728x90.png', width: 728, height: 90 },
  { html: 'banner-160x600.html', out: 'banner-160x600.png', width: 160, height: 600 },
  { html: 'banner-336x280.html', out: 'banner-336x280.png', width: 336, height: 280 },
];

(async () => {
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--force-color-profile=srgb'] });

  for (const { html, out, width, height } of BANNERS) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.goto('file://' + path.join(__dirname, html));
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(__dirname, '..', '..', '..', 'assets', 'affiliate', 'banners', out) });
    console.log(out, 'saved');
    await page.close();
  }

  await browser.close();
})();

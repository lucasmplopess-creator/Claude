const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const ICONS = ['meeting', 'interview', 'networking', 'negotiation', 'service'];

(async () => {
  const outDir = path.join(__dirname, '..', 'assets', 'icons', 'guia-frases');
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 300, height: 300 } });
  await page.goto('file://' + path.join(__dirname, 'icons-guia.html'));
  await page.waitForTimeout(150);
  for (const name of ICONS) {
    const el = await page.$(`#icon-${name}`);
    await el.screenshot({ path: path.join(outDir, `${name}.png`), omitBackground: true });
  }
  await browser.close();
  console.log('guia-frases icons saved');
})();

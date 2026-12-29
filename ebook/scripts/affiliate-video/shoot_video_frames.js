const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const FPS = 24;
const OUT_DIR = path.join(__dirname, 'frames');

(async () => {
  if (fs.existsSync(OUT_DIR)) fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--force-color-profile=srgb'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });

  await page.goto('file://' + path.join(__dirname, 'video.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);

  const totalDuration = await page.evaluate(() => window.__TOTAL_DURATION);
  const totalFrames = Math.round(totalDuration * FPS);
  console.log('total frames:', totalFrames, 'duration:', totalDuration, 'fps:', FPS);

  for (let i = 0; i < totalFrames; i++) {
    const t = i / FPS;
    await page.evaluate((tt) => window.__render(tt), t);
    const fname = path.join(OUT_DIR, 'frame_' + String(i).padStart(5, '0') + '.png');
    await page.screenshot({ path: fname });
    if (i % 50 === 0) console.log('frame', i, '/', totalFrames);
  }

  await browser.close();
  console.log('done, frames in', OUT_DIR);
})();

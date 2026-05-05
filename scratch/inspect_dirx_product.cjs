const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  page.on('response', async response => {
    if (response.url().includes('api') || response.url().includes('product') || response.url().includes('price')) {
      console.log('<<', response.status(), response.url());
      if (response.url().includes('ProductDetails') || response.url().includes('Price')) {
          try {
              const text = await response.text();
              console.log("RESPONSE:", text.substring(0, 200));
          } catch(e) {}
      }
    }
  });

  await page.goto('https://www.dirxhealth.com/amlodipine-besylate-5', { waitUntil: 'networkidle' });

  await browser.close();
})();

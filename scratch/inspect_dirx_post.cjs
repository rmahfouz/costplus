const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  page.on('request', request => {
      if (request.url().includes('productdetails_getprice')) {
          console.log('REQUEST:', request.method(), request.url());
          console.log('POST Data:', request.postData());
      }
  });

  page.on('response', async response => {
    if (response.url().includes('productdetails_getprice')) {
      try {
          const text = await response.text();
          console.log("RESPONSE:", text);
      } catch(e) {}
    }
  });

  await page.goto('https://www.dirxhealth.com/amlodipine-besylate-5', { waitUntil: 'networkidle' });
  await browser.close();
})();

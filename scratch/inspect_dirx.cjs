const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Log all API requests
  page.on('response', response => {
    if (response.url().includes('api') || response.url().includes('search')) {
      console.log('<<', response.status(), response.url());
    }
  });

  await page.goto('https://www.dirxhealth.com/search/SeeAll?term=amlodipine', { waitUntil: 'networkidle' });

  // Wait for the results to appear in the DOM
  try {
    await page.waitForSelector('.drug-card', { timeout: 5000 }); // Guessing a selector, might fail
  } catch(e) {
    console.log("Could not find .drug-card, let's dump body text");
  }

  const html = await page.content();
  const fs = require('fs');
  fs.writeFileSync('scratch/dirx_playwright.html', html);

  await browser.close();
})();

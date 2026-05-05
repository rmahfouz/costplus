const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  const responses = [];
  page.on('response', async response => {
    const url = response.url();
    responses.push({ status: response.status(), url });
  });

  // Amazon Pharmacy has a specific URL format for drug pages
  console.log('Navigating to Amazon Pharmacy drug page...');
  await page.goto('https://www.amazon.com/dp/B09FGHYK3W', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);

  const title = await page.title();
  console.log('Title:', title);

  // Also try going directly to Amazon Pharmacy drug page
  await page.goto('https://pharmacy.amazon.com/otc/amlodipine', { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(3000);

  const title2 = await page.title();
  console.log('Pharmacy title:', title2);

  // Get html
  const html = await page.content();
  fs.writeFileSync('scratch/amazon_pharmacy.html', html);
  console.log('HTML saved, length:', html.length);

  // check for price
  const prices = html.match(/\$\d+\.\d{2}/g);
  console.log('Prices found:', prices ? [...new Set(prices)].slice(0, 10) : 'none');

  await browser.close();
})();

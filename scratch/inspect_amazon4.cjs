const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  const allCalls = [];
  page.on('response', async response => {
    const url = response.url();
    allCalls.push({ status: response.status(), url: url.substring(0, 150) });
    if (url.includes('graphql') || url.includes('search') || url.includes('drug') || url.includes('medication')) {
      try {
        const body = await response.text();
        if (body.length < 5000) {
          console.log('\n=== API CALL ===\n', url.substring(0, 120), '\n', body.substring(0, 400));
        }
      } catch(e) {}
    }
  });

  console.log('Navigating to Amazon Pharmacy search...');
  await page.goto('https://pharmacy.amazon.com/search?q=amlodipine', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);

  console.log('Title:', await page.title());
  console.log('URL:', page.url());

  const html = await page.content();
  fs.writeFileSync('scratch/amazon_search.html', html);
  const prices = html.match(/\$\d+\.\d{2}/g);
  console.log('Prices found:', prices ? [...new Set(prices)].slice(0, 10) : 'none');
  console.log('Has amlodipine:', html.toLowerCase().includes('amlodipine'));

  await browser.close();
})();

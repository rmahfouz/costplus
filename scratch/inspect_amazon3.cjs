const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: false }); // visible so we can see what's happening
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  const apiData = [];
  page.on('response', async response => {
    const url = response.url();
    if (url.includes('pharmacy.amazon') || url.includes('/pharmacy/')) {
      try {
        const body = await response.text();
        if (body.includes('price') || body.includes('Price')) {
          apiData.push({ url, body: body.substring(0, 500) });
        }
      } catch(e) {}
    }
  });

  console.log('Navigating to Amazon Pharmacy...');
  await page.goto('https://pharmacy.amazon.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(3000);

  console.log('Title:', await page.title());
  const url = page.url();
  console.log('Final URL:', url);

  const html = await page.content();
  fs.writeFileSync('scratch/amazon_rx_home.html', html);
  console.log('HTML length:', html.length);
  const prices = html.match(/\$\d+\.\d{2}/g);
  console.log('Prices found:', prices ? [...new Set(prices)].slice(0, 10) : 'none');

  await browser.close();
})();

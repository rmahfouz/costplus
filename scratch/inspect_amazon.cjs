const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  const apiCalls = [];
  page.on('response', async response => {
    const url = response.url();
    if (url.includes('api') || url.includes('price') || url.includes('pharmacy') || url.includes('graphql')) {
      apiCalls.push({ status: response.status(), url });
      try {
        const body = await response.text();
        if (body.length < 3000 && (body.includes('price') || body.includes('Price'))) {
          console.log('\n=== INTERESTING RESPONSE ===');
          console.log('URL:', url);
          console.log('Body:', body.substring(0, 500));
        }
      } catch(e) {}
    }
  });

  console.log('Navigating to Amazon Pharmacy search...');
  await page.goto('https://www.amazon.com/s?k=amlodipine&i=amazon-pharmacy', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(5000);

  console.log('\n=== All API/Price/Pharmacy calls ===');
  apiCalls.forEach(c => console.log(c.status, c.url.substring(0, 120)));

  // Try to get page title and some text
  const title = await page.title();
  console.log('\nPage title:', title);

  await browser.close();
})();

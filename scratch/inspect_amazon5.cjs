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
    allCalls.push({ status: response.status(), url: url.substring(0, 200) });
  });

  // Navigate to Amazon pharmacy homepage then interact with search
  console.log('Navigating to Amazon Pharmacy...');
  await page.goto('https://pharmacy.amazon.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(3000);

  console.log('Title:', await page.title());
  
  // Try to find and interact with the search box
  try {
    const searchInput = await page.waitForSelector('input[type="search"], input[placeholder*="search"], input[name="q"], input[id*="search"]', { timeout: 5000 });
    await searchInput.fill('amlodipine');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(5000);
  } catch(e) {
    console.log('Search input not found:', e.message);
  }

  const html = await page.content();
  fs.writeFileSync('scratch/amazon_search2.html', html);
  const prices = html.match(/\$\d+\.\d{2}/g);
  console.log('Prices found:', prices ? [...new Set(prices)].slice(0, 10) : 'none');
  console.log('Has amlodipine:', html.toLowerCase().includes('amlodipine'));
  console.log('Current URL:', page.url());

  // Print all API calls
  console.log('\n=== All calls after search ===');
  allCalls.filter(c => !c.url.includes('analytics') && !c.url.includes('metrics') && !c.url.includes('beacon'))
          .forEach(c => console.log(c.status, c.url));

  await browser.close();
})();

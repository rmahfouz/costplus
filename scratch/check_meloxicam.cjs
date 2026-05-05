const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  await page.goto('https://www.amazon.com/s?k=Meloxicam&i=amazon-pharmacy', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(2000);

  const results = await page.evaluate(() => {
    const items = Array.from(document.querySelectorAll('[data-component-type="s-search-result"]'));
    return items.map(card => {
      const title = card.querySelector('h2')?.innerText?.trim() || '';
      const offscreens = Array.from(card.querySelectorAll('.a-offscreen')).map(el => el.innerText.trim());
      const price = offscreens.find(t => t.startsWith('$') && !t.includes('$0'));
      const isPharmacy = card.innerText.includes('day supply') || card.innerText.includes('Prescription');
      return { title, price, isPharmacy };
    });
  });

  console.log('All results:');
  results.forEach((r, i) => console.log(`[${i+1}] ${r.title} | ${r.price} | isPharmacy: ${r.isPharmacy}`));

  await browser.close();
})();

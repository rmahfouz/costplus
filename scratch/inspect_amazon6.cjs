const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  console.log('Searching for amlodipine...');
  await page.goto('https://pharmacy.amazon.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(2000);

  // Use the search input
  await page.fill('input[type="text"], input[name="q"], input[placeholder*="Search"]', 'amlodipine 5mg');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(5000);

  console.log('URL after search:', page.url());

  // Grab all search result cards using DOM
  const results = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('[data-component-type="s-search-result"]'));
    return cards.map(card => {
      const title = card.querySelector('h2')?.innerText || card.querySelector('[class*="title"]')?.innerText || '';
      // offscreen spans have the accessible price text
      const offscreens = Array.from(card.querySelectorAll('.a-offscreen')).map(el => el.innerText);
      const priceOffscreen = offscreens.find(t => t.startsWith('$'));
      const subtitle = card.querySelector('.a-size-base-plus, .a-size-medium')?.innerText || '';
      return { title: title.trim(), subtitle: subtitle.trim(), priceOffscreen, allText: card.innerText.substring(0, 300) };
    });
  });

  console.log(`\nFound ${results.length} results:`);
  results.forEach((r, i) => {
    console.log(`\n[${i+1}] Title: ${r.title}`);
    console.log(`    Subtitle: ${r.subtitle}`);
    console.log(`    Price: ${r.priceOffscreen}`);
    console.log(`    Text preview: ${r.allText.substring(0, 150).replace(/\n/g, ' ')}`);
  });

  await browser.close();
})();

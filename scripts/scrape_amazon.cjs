const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const medicationsPath = path.join(__dirname, '../src/data/medications.json');
const data = JSON.parse(fs.readFileSync(medicationsPath, 'utf8'));

// Alias map: our baseName -> search term for Amazon Pharmacy
const searchAliases = {
  "Acebutolol HCl": "Acebutolol",
  "Amiloride HCl": "Amiloride",
  "Amlodipine-Atorvastatin": "Amlodipine Atorvastatin",
  "Bupropion XL": "Bupropion",
  "Cinacalcet HCl": "Cinacalcet",
  "Lansoprazole DR": "Lansoprazole",
  "Pantoprazole Sodium": "Pantoprazole"
};

async function scrapeAmazonPharmacy() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  let updateCount = 0;

  for (const med of data) {
    const amazonSource = med.doses[0]?.sources.find(s => s.pharmacy === 'Amazon Pharmacy');
    if (!amazonSource) continue;  // Drug has no Amazon entry at all

    const searchTerm = searchAliases[med.baseName] || med.baseName;
    console.log(`\nSearching Amazon for: ${med.baseName} (query: "${searchTerm}")...`);

    // Go to Amazon's search page
    try {
      await page.goto(`https://www.amazon.com/s?k=${encodeURIComponent(searchTerm)}&i=amazon-pharmacy`, {
        waitUntil: 'domcontentloaded',
        timeout: 60000
      });
    } catch (navErr) {
      console.log(`  - Navigation failed for ${med.baseName}: ${navErr.message.split('\n')[0]}`);
      continue;
    }
    await page.waitForTimeout(2000);

    // Scrape all search result cards
    let cards;
    try {
      cards = await page.evaluate(() => {
        const items = Array.from(document.querySelectorAll('[data-component-type="s-search-result"]'));
        return items.map(card => {
          const title = card.querySelector('h2')?.innerText?.trim() || '';
          const offscreens = Array.from(card.querySelectorAll('.a-offscreen')).map(el => el.innerText.trim());
          // Pick first price that isn't $0.00
          const price = offscreens.find(t => t.startsWith('$') && t !== '$0.00');
          const fullText = card.innerText;
          // Only keep pharmacy results (they say 'day supply' in text)
          const isPharmacy = fullText.includes('day supply') || fullText.includes('Prescription');
          return { title, price, fullText, isPharmacy };
        }).filter(c => c.isPharmacy); // filter out non-pharmacy Amazon results
      });
    } catch (e) {
      console.log(`  - Failed to evaluate page: ${e.message}`);
      continue;
    }

    if (!cards || cards.length === 0) {
      console.log(`  - No pharmacy results found for ${med.baseName}.`);
      continue;
    }

    // For each dose, find the best matching card
    for (const doseObj of med.doses) {
      const amazonDoseSource = doseObj.sources.find(s => s.pharmacy === 'Amazon Pharmacy');
      if (!amazonDoseSource) continue;

      // Normalize the dose string (e.g. "5mg", "10 mg" -> "5mg")
      const doseNorm = doseObj.doseName.replace(/\s/g, '').toLowerCase();
      console.log(`  - Looking for dose: ${doseObj.doseName}`);

      // Find best card: title matches drug name AND card text contains the dose
      let bestCard = null;

      // Try exact drug name + dose match first
      for (const card of cards) {
        const cardText = card.fullText.replace(/\s/g, '').toLowerCase();
        const cardTitle = card.title.toLowerCase();
        const searchFirst = searchTerm.toLowerCase().split(' ')[0];

        // Title should START with the drug name (avoids combo matches like 'Amlodipine - Atorvastatin' when searching 'Atorvastatin')
        if (cardTitle.startsWith(searchFirst) && cardText.includes(doseNorm)) {
          bestCard = card;
          break;
        }
      }

      // Fallback: find any card starting with drug name (ignore dose)
      if (!bestCard) {
        for (const card of cards) {
          const cardTitle = card.title.toLowerCase();
          const searchFirst = searchTerm.toLowerCase().split(' ')[0];
          if (cardTitle.startsWith(searchFirst) && card.price) {
            bestCard = card;
            console.log(`    * Using dose-ignored fallback: "${card.title.substring(0,60)}"`)
            break;
          }
        }
      }

      if (bestCard && bestCard.price) {
        const priceNum = parseFloat(bestCard.price.replace('$', ''));
        amazonDoseSource.price = priceNum;
        console.log(`    ✓ Found: "${bestCard.title.substring(0, 60)}" → ${bestCard.price}`);
        updateCount++;
      } else {
        console.log(`    ✗ No price found for this dose.`);
      }
    }
  }

  await browser.close();

  if (updateCount > 0) {
    fs.writeFileSync(medicationsPath, JSON.stringify(data, null, 2));
    console.log(`\n✅ Updated ${updateCount} Amazon Pharmacy prices in medications.json`);
  } else {
    console.log(`\n⚠ No prices were updated.`);
  }
}

scrapeAmazonPharmacy().catch(console.error);

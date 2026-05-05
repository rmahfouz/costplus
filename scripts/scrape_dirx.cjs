const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const medicationsPath = path.join(__dirname, '../src/data/medications.json');
const data = JSON.parse(fs.readFileSync(medicationsPath, 'utf8'));

const searchAliases = {
  "Amiloride HCl": "Amiloride",
  "Amlodipine": "Amlodipine Besylate",
  "Amlodipine-Atorvastatin": "Amlodipine Besylate & Atorvastatin Calcium",
  "Bupropion XL": "Bupropion",
  "Lansoprazole DR": "Lansoprazole"
};

async function scrapeDirx() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  let updateCount = 0;

  for (const med of data) {
    // 1. Search for the medication
    const searchQuery = searchAliases[med.baseName] || med.baseName;
    const searchTerm = searchQuery.replace(/ /g, '+').replace(/&/g, '%26');
    const searchUrl = `https://www.dirxhealth.com/search/autocomplete?term=${searchTerm}&showAll=True`;
    
    console.log(`Searching for ${med.baseName} (using query: ${searchQuery})...`);
    let productUrl = null;

    try {
        const searchResponse = await page.goto(searchUrl);
        const searchResults = await searchResponse.json();
        
        // Find exact or closest match. The API returns an array of objects.
        if (searchResults && searchResults.length > 0) {
           // Basic matching: just take the first one or try to match exactly
           let match = searchResults.find(r => r.label.toLowerCase() === searchQuery.toLowerCase());
           if (!match) match = searchResults[0]; // fallback to first result
           productUrl = match.producturl;
        }
    } catch(e) {
        console.error(`  - Failed to search ${med.baseName}: ${e.message}`);
        continue;
    }

    if (!productUrl) {
      console.log(`  - No product URL found for ${med.baseName}. Skipping.`);
      continue;
    }

    // 2. Navigate to product page
    const fullProductUrl = `https://www.dirxhealth.com${productUrl}`;
    console.log(`  - Navigating to ${fullProductUrl}`);
    await page.goto(fullProductUrl, { waitUntil: 'domcontentloaded' });

    // Wait for the Strength dropdown to appear
    try {
       await page.waitForSelector('label:has-text("Strength") + label select', { timeout: 10000 });
    } catch (e) {
       console.log(`  - Strength dropdown not found for ${med.baseName}. Skipping dose matching.`);
       // Note: Some products might not have a strength dropdown (only one strength available)
    }

    // 3. For each dose, extract prices
    for (const doseObj of med.doses) {
        const dirxSource = doseObj.sources.find(s => s.pharmacy === 'DiRx');
        if (!dirxSource) continue; // No DiRx entry for this dose

        console.log(`    - Checking dose: ${doseObj.doseName}`);

        // Try to select the specific strength in the UI
        try {
            const selectLocator = page.locator('label:has-text("Strength") + label select');
            if (await selectLocator.count() > 0) {
               const options = await selectLocator.locator('option').allInnerTexts();
               const values = await selectLocator.locator('option').evaluateAll(els => els.map(e => e.value));
               
               let targetValue = null;
               for (let i = 0; i < options.length; i++) {
                   if (options[i].replace(/\s/g, '').toLowerCase().includes(doseObj.doseName.replace(/\s/g, '').toLowerCase())) {
                       targetValue = values[i];
                       break;
                   }
               }

               if (targetValue) {
                   await selectLocator.selectOption(targetValue);
                   // Wait a bit for the AJAX price update
                   await page.waitForTimeout(2000); 
               } else {
                   console.log(`      - Could not find matching option for dose ${doseObj.doseName}. Options were: ${options.join(', ')}`);
               }
            }
        } catch(e) {
            console.log(`      - Error selecting strength: ${e.message}`);
        }

        try {
            // Wait a moment for price block to re-render
            await page.waitForTimeout(500);

            // Look for a block that has '90 Count' and extract the price from it
            const countLocator = page.locator('div, label').filter({ hasText: /90 Count|3 Month/i }).first();
            
            if (await countLocator.count() > 0) {
                const text = await countLocator.innerText();
                const match = text.match(/\$(\d+\.\d{2})/);
                if (match) {
                    dirxSource.price = parseFloat(match[1]);
                    console.log(`      - Found 90-day price: $${dirxSource.price}`);
                    updateCount++;
                } else {
                     // Fallback 1: try to find any active price on the page
                     const fallbackText = await page.innerText('body');
                     const matches = [...fallbackText.matchAll(/\$(\d+\.\d{2})/g)];
                     if (matches && matches.length > 0) {
                         // Pick the first price as fallback
                         dirxSource.price = parseFloat(matches[0][1]);
                         console.log(`      - Found fallback price: $${dirxSource.price}`);
                         updateCount++;
                     } else {
                         console.log(`      - Could not locate price in block.`);
                     }
                }
            } else {
                 // Fallback 2: grab whatever price is active
                 const fallbackText = await page.innerText('body');
                 const matches = [...fallbackText.matchAll(/\$(\d+\.\d{2})/g)];
                 if (matches && matches.length > 0) {
                     // Pick the first price as fallback
                     dirxSource.price = parseFloat(matches[0][1]);
                     console.log(`      - Found general fallback price: $${dirxSource.price}`);
                     updateCount++;
                 } else {
                     console.log(`      - Could not locate any prices on page.`);
                 }
            }
        } catch(e) {
            console.log(`      - Error extracting price: ${e.message}`);
        }
    }
  }

  await browser.close();

  if (updateCount > 0) {
      fs.writeFileSync(medicationsPath, JSON.stringify(data, null, 2));
      console.log(`\nSuccessfully updated ${updateCount} DiRx prices in medications.json.`);
  } else {
      console.log(`\nNo prices were updated. Please check the logs.`);
  }
}

scrapeDirx().catch(console.error);

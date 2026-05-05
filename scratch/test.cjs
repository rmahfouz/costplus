const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('http://localhost:5174/');
  
  // Type 'Amo'
  await page.fill('.search-input', 'Amo');
  await page.waitForTimeout(500); // wait for debounce
  
  // Get dropdown HTML before click
  const dropdownHtmlBefore = await page.innerHTML('.dropdown-menu');
  console.log("=== HTML BEFORE CLICK ===");
  console.log(dropdownHtmlBefore);
  
  // Check the height of the dropdown
  const boxBefore = await page.locator('.dropdown-menu').boundingBox();
  console.log("Dropdown height before click:", boxBefore.height);
  
  // Check chevron SVG size
  const svgBoxBefore = await page.locator('.chevron svg').first().boundingBox();
  console.log("Chevron SVG size before click:", svgBoxBefore);
  
  // Click Amoxicillin
  await page.locator('.dropdown-item-group').first().click();
  await page.waitForTimeout(500); // wait for expansion animation
  
  // Get dropdown HTML after click
  const dropdownHtmlAfter = await page.innerHTML('.dropdown-menu');
  console.log("\n=== HTML AFTER CLICK ===");
  console.log(dropdownHtmlAfter);
  
  // Check height
  const boxAfter = await page.locator('.dropdown-menu').boundingBox();
  console.log("Dropdown height after click:", boxAfter.height);
  
  // Check chevron SVG size after
  const svgBoxAfter = await page.locator('.chevron svg').first().boundingBox();
  console.log("Chevron SVG size after click:", svgBoxAfter);
  
  // Check drug-link-btn SVG size after
  const drugLinkSvgBox = await page.locator('.drug-link-btn svg').first().boundingBox();
  console.log("Drug Link SVG size after click:", drugLinkSvgBox);
  
  // Take screenshot
  await page.screenshot({ path: 'scratch/screenshot.png' });
  
  await browser.close();
})();

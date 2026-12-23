const playwright = require('playwright');

(async () => {
  const browser = await playwright.chromium.launch();
  const context = await browser.createContext();
  const page = await context.newPage();
  
  await page.goto('http://localhost:8081');
  
  // Wait for page to load
  await page.waitForLoadState('networkidle');
  
  // Click 2 People button
  await page.click('#people-2-btn');
  
  // Wait a bit
  await page.waitForTimeout(500);
  
  // Check if names-container is visible
  const namesContainer = await page.$('#names-container');
  const isVisible = await namesContainer.isVisible();
  const display = await namesContainer.evaluate(el => el.style.display);
  const computedDisplay = await namesContainer.evaluate(el => window.getComputedStyle(el).display);
  
  console.log('Element exists:', !!namesContainer);
  console.log('Is visible:', isVisible);
  console.log('Inline style display:', display);
  console.log('Computed display:', computedDisplay);
  
  // Check console messages
  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
  
  await browser.close();
})();

import { test, expect } from '@playwright/test';

test('translate singlish to sinhala', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  
  await page.locator('textarea').fill('mama giya tikee linkedin eken job godakata apply karaa. adha email balanakota ekakin mata reply ekak avith thibbaa interview ekakata. oyath apply karala balnna thiyena eevata. company valin post dhaalaa thiyenavaa, evaa balalaa apply karanna');

  // Wait for real-time translation
  await page.waitForTimeout(2000);

  // Get translated output (same textarea updates)
  const output = await page.locator('textarea').inputValue();

});
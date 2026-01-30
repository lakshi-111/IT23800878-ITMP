import { test, expect } from '@playwright/test';

test('Pos_Fun_0101 – Greeting conversion', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('textarea', 'aayuboovan!');
  await expect(page.locator('textarea').nth(1)).toContainText('ආයුබෝවන්');
});

test('Pos_UI_0135 – Real-time output update', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.fill('textarea', 'mata help ekak oonee');
  await expect(page.locator('textarea').nth(1)).toBeVisible();
});

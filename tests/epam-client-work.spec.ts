import { test, expect } from '@playwright/test';

test('EPAM: Services -> Explore Our Client Work shows Client Work', async ({ page }) => {
  // Go to homepage
  await page.goto('https://www.epam.com/', { waitUntil: 'networkidle' });

  // Click Services link in header (role-based selector)
  const services = page.getByRole('link', { name: /Services/i });
  if (await services.count()) {
    await services.first().click();
  } else {
    await page.goto('https://www.epam.com/services', { waitUntil: 'networkidle' });
  }

  await page.waitForURL('**/services', { timeout: 10000 });

  // Click the Explore Our Client Work link
  const explore = page.getByRole('link', { name: /Explore Our Client Work/i });
  if (await explore.count()) {
    await explore.first().click();
  } else {
    await page.evaluate(() => {
      const a = document.querySelector('a[href*="/services/client-work"]') as HTMLAnchorElement | null;
      if (a) a.click();
    });
  }

  await page.waitForURL('**/services/client-work', { timeout: 10000 });
  const heading = page.getByRole('heading', { name: /Client Work/i });
  await expect(heading).toBeVisible();
});

import { expect, scrollThrough, test } from './fixtures';

test('loads and scrolls to the end without errors or sideways scrolling', async ({ page }) => {
  await page.goto('/');
  await scrollThrough(page);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test('every in-page link has a section to go to', async ({ page }) => {
  await page.goto('/');

  const ids = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => links.map((link) => (link.getAttribute('href') ?? '').slice(1)));
  const missing = await page.evaluate((list) => list.filter((id) => !document.getElementById(id)), [...new Set(ids)]);
  expect(missing).toEqual([]);
});

test('see my work scrolls down to the projects', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'See my work' }).click();

  await expect
    .poll(() => page.locator('#work').evaluate((section) => Math.abs(section.getBoundingClientRect().top)))
    .toBeLessThan(10);
});

test('serves the analytics and speed insights scripts once deployed', async ({ request, baseURL }) => {
  test.skip(!baseURL?.startsWith('https:'), 'Vercel only serves these on a deployed site');

  for (const path of ['/_vercel/insights/script.js', '/_vercel/speed-insights/script.js']) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test('opens links to other sites in a new tab', async ({ page }) => {
  await page.goto('/');

  const links = await page.locator('a[href^="http"]').all();
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
});

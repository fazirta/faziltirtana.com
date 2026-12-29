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

test('project pictures stay clear of the text and inside their card on tablets', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 1100 });
  await page.goto('/');

  const cards = page.locator('#work article');
  await expect(cards).not.toHaveCount(0);
  const spilling = await cards.evaluateAll((articles) =>
    articles
      .filter((article) => {
        const text = article.children[0].getBoundingClientRect();
        const picture = article.querySelector('img')?.getBoundingClientRect();
        return !picture || picture.top < text.bottom || picture.bottom > article.getBoundingClientRect().bottom;
      })
      .map((article) => article.querySelector('h3')?.textContent),
  );
  expect(spilling).toEqual([]);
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

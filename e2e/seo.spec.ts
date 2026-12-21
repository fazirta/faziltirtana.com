import { profile } from '@/data/content';
import { expect, test } from './fixtures';

test('describes the page for search results and link previews', async ({ page, request }) => {
  await page.goto('/');
  const name = `${profile.firstName} ${profile.lastName}`;
  const meta = (selector: string) => page.locator(selector).getAttribute('content');

  await expect(page).toHaveTitle(name);
  expect(await meta('meta[name="description"]')).toBe(profile.description);
  expect(await meta('meta[property="og:title"]')).toBe(name);
  expect(await meta('meta[name="twitter:card"]')).toBe('summary_large_image');
  expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toMatch(/^https:\/\//);

  const image = new URL((await meta('meta[property="og:image"]')) ?? '');
  const response = await request.get(image.pathname + image.search);
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toBe('image/png');
});

test('tells search engines who the site belongs to', async ({ page }) => {
  await page.goto('/');

  const person = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
  expect(person).toMatchObject({ '@type': 'Person', name: profile.fullName });
});

test('lets crawlers in and points them to the sitemap', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Allow: /');
  expect(robots).toMatch(/Sitemap: \S+\/sitemap\.xml/);

  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain('<loc>');
});

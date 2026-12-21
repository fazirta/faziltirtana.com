import AxeBuilder from '@axe-core/playwright';
import { stack } from '@/data/content';
import { expect, scrollThrough, test } from './fixtures';

for (const theme of ['light', 'dark']) {
  test(`has no accessibility violations in ${theme} mode`, async ({ page }) => {
    await page.addInitScript((value) => localStorage.setItem('theme', value), theme);
    await page.goto('/');
    await scrollThrough(page);

    const { violations } = await new AxeBuilder({ page }).analyze();
    const found = violations.map(
      (violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
    );
    expect(found).toEqual([]);
  });
}

test.describe('with reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('shows the about text in full right away', async ({ page }) => {
    await page.goto('/');
    const about = page.locator('#about p');

    await expect(about.locator('[data-reveal]')).toHaveCount(0);
    for (const highlight of await about.locator('.marker').all()) {
      await expect(highlight).toHaveCSS('background-size', /^100% /);
    }
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('still shows all the content', async ({ page }) => {
    await page.goto('/');

    const hidden = await page.locator('[data-reveal]').evaluateAll(
      (elements) =>
        elements.filter((element) => {
          const style = getComputedStyle(element);
          return style.opacity !== '1' || style.transform !== 'none';
        }).length,
    );
    expect(hidden).toBe(0);
    await expect(page.getByRole('button', { name: 'Dark mode' })).toBeHidden();
    await expect(page.locator('#stack li')).toHaveCount(stack.groups.flatMap((group) => group.items).length);
  });
});

import type { Page } from '@playwright/test';
import { test as base, expect } from '@playwright/test';

export { expect };

export const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on('pageerror', (error) => problems.push(`uncaught: ${error.message}`));
      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(`console: ${message.text()}`);
      });
      page.on('response', (response) => {
        if (response.status() >= 400) problems.push(`${response.status()}: ${response.url()}`);
      });
      await page.route('**/_vercel/**', (route) => route.fulfill({ contentType: 'text/javascript', body: '' }));

      await use(problems);

      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

export async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
  });
  await expect
    .poll(() =>
      page
        .locator('[data-reveal]')
        .evaluateAll((elements) => elements.filter((element) => getComputedStyle(element).opacity !== '1').length),
    )
    .toBe(0);
}

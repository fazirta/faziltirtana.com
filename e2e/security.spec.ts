import { securityHeaders } from '@/lib/security-headers';
import { expect, test } from './fixtures';

for (const path of ['/', '/robots.txt', '/sitemap.xml', '/logos/ui.svg', '/missing-page']) {
  test(`${path} sends the security headers`, async ({ request }) => {
    const headers = (await request.get(path)).headers();

    for (const { key, value } of securityHeaders()) {
      expect(headers[key.toLowerCase()], key).toBe(value);
    }
    expect(headers['x-powered-by']).toBeUndefined();
  });
}

test('is served over HTTPS with HSTS once deployed', async ({ request, baseURL }) => {
  test.skip(!baseURL?.startsWith('https:'), 'Vercel adds HSTS, so it only shows on a deployed site');

  const headers = (await request.get('/')).headers();
  expect(headers['strict-transport-security']).toMatch(/max-age=\d+/);
});

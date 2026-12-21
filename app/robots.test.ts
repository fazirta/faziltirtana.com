import { afterEach, describe, expect, it, vi } from 'vitest';
import robots from './robots';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('robots', () => {
  it('lets crawlers in on production', () => {
    vi.stubEnv('VERCEL_ENV', 'production');
    expect(robots().rules).toEqual({ userAgent: '*', allow: '/' });
  });

  it('keeps crawlers out of preview deployments', () => {
    vi.stubEnv('VERCEL_ENV', 'preview');
    expect(robots().rules).toEqual({ userAgent: '*', disallow: '/' });
  });

  it('points crawlers to the sitemap', () => {
    expect(robots().sitemap).toMatch(/^https?:\/\/[^/]+\/sitemap\.xml$/);
  });
});

import { afterEach, describe, expect, it, vi } from 'vitest';

async function siteUrlWith(env: Record<string, string>) {
  vi.resetModules();
  for (const key of ['SITE_URL', 'VERCEL_ENV', 'VERCEL_URL', 'VERCEL_PROJECT_PRODUCTION_URL']) {
    vi.stubEnv(key, undefined);
  }
  for (const [key, value] of Object.entries(env)) {
    vi.stubEnv(key, value);
  }
  const { siteUrl } = await import('./site');
  return siteUrl;
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('siteUrl', () => {
  it('uses SITE_URL when it is set', async () => {
    const url = await siteUrlWith({
      SITE_URL: 'https://faziltirtana.com',
      VERCEL_PROJECT_PRODUCTION_URL: 'faziltirtana.vercel.app',
    });
    expect(url).toBe('https://faziltirtana.com');
  });

  it('uses the deployment URL on a preview', async () => {
    const url = await siteUrlWith({
      VERCEL_ENV: 'preview',
      VERCEL_URL: 'faziltirtana-git-fix.vercel.app',
      VERCEL_PROJECT_PRODUCTION_URL: 'faziltirtana.vercel.app',
    });
    expect(url).toBe('https://faziltirtana-git-fix.vercel.app');
  });

  it('uses the production domain on a production deploy', async () => {
    const url = await siteUrlWith({
      VERCEL_ENV: 'production',
      VERCEL_URL: 'faziltirtana-a1b2c3.vercel.app',
      VERCEL_PROJECT_PRODUCTION_URL: 'faziltirtana.vercel.app',
    });
    expect(url).toBe('https://faziltirtana.vercel.app');
  });

  it('falls back to the Vercel domain for a production build outside Vercel', async () => {
    expect(await siteUrlWith({ NODE_ENV: 'production' })).toBe('https://faziltirtana.vercel.app');
  });

  it('uses localhost in development', async () => {
    expect(await siteUrlWith({ NODE_ENV: 'development' })).toBe('http://localhost:3000');
  });
});

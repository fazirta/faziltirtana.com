import { describe, expect, it } from 'vitest';
import { contentSecurityPolicy, securityHeaders } from './security-headers';

function directives(policy: string) {
  return new Map(
    policy.split('; ').map((directive) => {
      const [name, ...values] = directive.split(' ');
      return [name, values];
    }),
  );
}

describe('contentSecurityPolicy', () => {
  const production = directives(contentSecurityPolicy());

  it('only loads things from the site itself', () => {
    const sources = [...production.values()].flat();
    expect(sources.filter((source) => /^(https?:|wss?:|\*)/.test(source))).toEqual([]);
    expect(production.get('default-src')).toEqual(["'self'"]);
  });

  it('shuts out plugins, framing, forms and base tag tricks', () => {
    expect(production.get('object-src')).toEqual(["'none'"]);
    expect(production.get('frame-ancestors')).toEqual(["'none'"]);
    expect(production.get('form-action')).toEqual(["'none'"]);
    expect(production.get('base-uri')).toEqual(["'self'"]);
  });

  it('allows inline styles only as attributes', () => {
    expect(production.get('style-src')).toEqual(["'self'"]);
    expect(production.get('style-src-attr')).toEqual(["'unsafe-inline'"]);
  });

  it('never allows eval in production', () => {
    expect(production.get('script-src')).not.toContain("'unsafe-eval'");
    expect(production.has('upgrade-insecure-requests')).toBe(true);
  });

  it('loosens only what next dev needs', () => {
    const development = directives(contentSecurityPolicy({ development: true }));
    expect(development.get('script-src')).toContain("'unsafe-eval'");
    expect(development.get('connect-src')).toContain('ws:');
    expect(development.get('object-src')).toEqual(["'none'"]);
    expect(development.has('upgrade-insecure-requests')).toBe(false);
  });
});

describe('securityHeaders', () => {
  it('sends the policy along with the other headers', () => {
    const headers = new Map(securityHeaders().map(({ key, value }) => [key, value]));
    expect(headers.get('Content-Security-Policy')).toBe(contentSecurityPolicy());
    expect(headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(headers.get('X-Frame-Options')).toBe('DENY');
    expect(headers.get('Cross-Origin-Opener-Policy')).toBe('same-origin');
  });
});

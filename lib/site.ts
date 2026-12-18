const fallbackUrl = process.env.NODE_ENV === 'production' ? 'https://faziltirtana.vercel.app' : 'http://localhost:3000';

const vercelHost =
  process.env.VERCEL_ENV === 'preview'
    ? process.env.VERCEL_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const siteUrl = process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : fallbackUrl);

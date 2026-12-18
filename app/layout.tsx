import type { Metadata } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import type { ReactNode } from 'react';
import 'lenis/dist/lenis.css';
import './globals.css';
import { profile } from '@/data/content';
import { siteUrl } from '@/lib/site';

const sans = Geist({ subsets: ['latin'], display: 'swap', variable: '--font-geist-sans' });
const mono = Geist_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-geist-mono' });
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  display: 'swap',
  variable: '--font-instrument-serif',
});

const name = `${profile.firstName} ${profile.lastName}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: name,
  description: profile.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: name,
    description: profile.description,
    url: '/',
    siteName: name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: name, description: profile.description },
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.fullName,
  alternateName: name,
  url: siteUrl,
  jobTitle: profile.role,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Universitas Indonesia' },
  sameAs: profile.socials.map((s) => s.url),
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`;
const noScriptCss =
  '<style>[data-reveal]{opacity:1!important;transform:none!important}[data-marker]{background-size:100% .42em!important}[data-js-only]{display:none!important}</style>';
const serializedPerson = JSON.stringify(person).replaceAll('<', '\\u003c');

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static inline script prevents dark-mode FOUC before hydration */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static noscript CSS fallback */}
        <noscript dangerouslySetInnerHTML={{ __html: noScriptCss }} />
      </head>
      <body>
        {children}
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static Schema.org JSON-LD with escaped tags */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializedPerson }} />
      </body>
    </html>
  );
}

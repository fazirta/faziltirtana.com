'use client';

import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { useState, useSyncExternalStore } from 'react';
import { profile } from '@/data/content';

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Projects' },
  { href: '#awards', label: 'Awards' },
];

function subscribeTheme(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.dataset.theme === 'dark',
    () => false,
  );

  function toggle() {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dark mode"
      data-js-only
      className="grid size-10 cursor-pointer place-items-center rounded-full text-mute transition-colors hover:bg-ink/[0.06] hover:text-ink"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-[18px] dark:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="hidden size-[18px] dark:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        aria-hidden
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  );
}

export default function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40));

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-accent"
      />
      <nav aria-label="Main" className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3">
        <div
          className={`pointer-events-auto mx-auto flex h-14 items-center justify-between rounded-full border transition-[max-width,padding,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'max-w-3xl border-line bg-surface/90 pl-5 pr-3 shadow-nav backdrop-blur-md'
              : 'max-w-full border-transparent px-3 md:px-9'
          }`}
        >
          <a href="#top" className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
            <span aria-hidden className="inline-block size-3.5 rounded-[4px] bg-accent" />
            {profile.firstName.toLowerCase()}
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="py-2 text-sm text-mute transition-colors hover:text-ink">
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#contact"
              className="px-2 py-2 text-sm font-medium underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}

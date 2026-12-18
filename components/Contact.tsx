'use client';

import { motion, useMotionTemplate, useScroll, useTransform } from 'motion/react';
import { type RefObject, useEffect, useRef, useState } from 'react';
import { contact, profile } from '@/data/content';
import { Reveal, useMediaQuery } from './ui';

const linkClass =
  'py-1 text-base font-medium underline decoration-1 underline-offset-[6px] transition-opacity hover:opacity-60';

function clearTimer(ref: RefObject<ReturnType<typeof setTimeout> | null>) {
  if (ref.current !== null) {
    clearTimeout(ref.current);
    ref.current = null;
  }
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.15'] });
  const inset = useTransform(scrollYProgress, [0, 1], [56, 0]);
  const clipPath = useMotionTemplate`inset(0px ${inset}px 0px ${inset}px round ${inset}px ${inset}px 0px 0px)`;

  useEffect(() => () => clearTimer(timer), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimer(timer);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <motion.section
      id="contact"
      ref={ref}
      aria-labelledby="contact-title"
      style={reduce ? undefined : { clipPath }}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-accent px-6 pb-12 pt-24 text-on-accent [--focus:var(--on-accent)] md:px-12"
    >
      <div aria-hidden className="dots pointer-events-none absolute inset-0 -z-10 opacity-[0.12]" />
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center">
        <Reveal>
          <h2
            id="contact-title"
            className="text-[clamp(3.5rem,12vw,10.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]"
          >
            Let's build <em className="serif-em">something.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-8 max-w-md text-lg text-on-accent/75">{contact.note}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copy}
              aria-label={`Copy ${profile.email}`}
              className="flex max-w-full cursor-pointer items-center gap-4 rounded-full bg-on-accent py-2.5 pl-6 pr-2.5 text-accent transition-transform hover:-translate-y-0.5"
            >
              <span className="min-w-0 truncate text-base font-medium md:text-xl">{profile.email}</span>
              <span aria-hidden className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent">
                {copied ? 'Copied' : 'Copy'}
              </span>
            </button>
            <span role="status" className="sr-only">
              {copied ? 'Email address copied' : ''}
            </span>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            <a href={`mailto:${profile.email}`} className={linkClass}>
              Email <span aria-hidden>&#8599;</span>
            </a>
            {profile.socials.map((social) => (
              <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {social.label} <span aria-hidden>&#8599;</span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
      <footer className="label mx-auto mt-16 flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-on-accent/15 pt-6 text-on-accent/75">
        <span>
          © 2026 {profile.firstName} {profile.lastName}
        </span>
        <a href="#top" className="py-1 transition-opacity hover:opacity-60">
          Back to top <span aria-hidden>&#8593;</span>
        </a>
      </footer>
    </motion.section>
  );
}

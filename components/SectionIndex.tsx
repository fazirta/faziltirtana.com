'use client';

import { useEffect, useState } from 'react';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'awards', label: 'Awards' },
  { id: 'stack', label: 'Tech stack' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionIndex() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === 'top' ? null : entry.target.id);
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const id of ['top', ...sections.map((s) => s.id)]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className={`fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end text-white mix-blend-difference transition-opacity duration-500 xl:flex ${
        active ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      {sections.map((s) => {
        const on = s.id === active;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={on ? 'location' : undefined}
            tabIndex={active ? undefined : -1}
            className="group flex h-6 items-center gap-3"
          >
            <span className="label pointer-events-none translate-x-1 text-[10px] opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
              {s.label}
            </span>
            <span
              className={`h-px w-9 origin-right bg-white transition-[scale,opacity] duration-500 ${
                on ? 'opacity-100' : 'scale-x-[0.45] opacity-45 group-hover:scale-x-[0.78]'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}

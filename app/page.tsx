import About from '@/components/About';
import Awards from '@/components/Awards';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import Hero from '@/components/Hero';
import Nav from '@/components/Nav';
import SectionIndex from '@/components/SectionIndex';
import SmoothScroll from '@/components/SmoothScroll';
import Stack from '@/components/Stack';
import Work from '@/components/Work';

export default function Page() {
  return (
    <SmoothScroll>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
      >
        Skip to content
      </a>
      <Nav />
      <SectionIndex />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Work />
        <Awards />
        <Stack />
        <Contact />
      </main>
    </SmoothScroll>
  );
}

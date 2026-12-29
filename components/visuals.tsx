import Image from 'next/image';
import type { ReactNode } from 'react';
import type { ProjectVisual } from '@/data/content';

const SIZES = '(min-width: 1152px) 540px, (min-width: 1024px) 46vw, 90vw';

function Screenshot({ src, alt, border = 'border-line' }: { src: string; alt: string; border?: string }) {
  return (
    <div className="flex h-full items-center">
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border bg-print shadow-float ${border}`}
      >
        <Image src={src} alt={alt} fill sizes={SIZES} className="object-cover object-top" />
      </div>
    </div>
  );
}

function RunSight() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-night-line bg-screen">
      <Image
        src="/images/runsight-lane.webp"
        alt="What the glasses' camera sees: a running track with the lane marked in green"
        fill
        sizes={SIZES}
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-l from-screen/90 via-screen/30 to-transparent" />
      <div className="absolute -bottom-10 right-[7%] top-5 aspect-[780/1688] overflow-hidden rounded-[22px] border-[5px] border-night-line bg-screen shadow-phone">
        <Image
          src="/images/runsight-app-dashboard.webp"
          alt="The RunSight app's home screen with the week's runs"
          fill
          sizes="220px"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

const visuals: Record<ProjectVisual, () => ReactNode> = {
  runsight: RunSight,
  ristek: () => (
    <Screenshot src="/images/ristek-class.webp" alt="RISTEK Class sign-in page with the SSO login button" />
  ),
  secyourity: () => (
    <Screenshot
      src="/images/secyourity-platform.webp"
      alt="SecYourity's home page, 'Cybersecurity starts with people', next to a phishing resilience dashboard"
    />
  ),
  compfest: () => (
    <Screenshot
      src="/images/compfest-17.webp"
      alt="COMPFEST 17 home page counting down to the Main Event, with the event's mascots"
    />
  ),
  ciiis: () => (
    <Screenshot
      src="/images/ciiis.webp"
      alt="Ciiis home page, 'Satu, dua, tiga, ciiis!', with three cartoon friends posing next to their photo strip"
      border="border-night-line"
    />
  ),
};

export default function Visual({ name }: { name: ProjectVisual }) {
  const Component = visuals[name];
  return Component ? <Component /> : null;
}

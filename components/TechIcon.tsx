import { useId } from 'react';
import type { SimpleIcon } from 'simple-icons';
import {
  siBluetooth,
  siCloudflare,
  siDart,
  siDjango,
  siDocker,
  siFlutter,
  siGithubactions,
  siGitlab,
  siGo,
  siK6,
  siNestjs,
  siNextdotjs,
  siOpenjdk,
  siPostgresql,
  siPrisma,
  siPytest,
  siPython,
  siRaspberrypi,
  siReact,
  siReactrouter,
  siSpringboot,
  siSupabase,
  siTailwindcss,
  siTrivy,
  siTypescript,
  siVercel,
  siVitest,
} from 'simple-icons';

const icons: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  Go: siGo,
  Python: siPython,
  Java: siOpenjdk,
  Dart: siDart,
  'Next.js': siNextdotjs,
  React: siReact,
  'React Router': siReactrouter,
  'Tailwind CSS': siTailwindcss,
  Flutter: siFlutter,
  NestJS: siNestjs,
  Django: siDjango,
  'Spring Boot': siSpringboot,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  Supabase: siSupabase,
  Docker: siDocker,
  'GitHub Actions': siGithubactions,
  'GitLab CI': siGitlab,
  Vercel: siVercel,
  'Cloudflare R2': siCloudflare,
  Trivy: siTrivy,
  Vitest: siVitest,
  pytest: siPytest,
  k6: siK6,
  'Raspberry Pi': siRaspberrypi,
  'Bluetooth LE': siBluetooth,
};

const masks: Record<string, { src: string; ratio: number; scale: number }> = {
  AWS: { src: '/logos/aws.webp', ratio: 1.5, scale: 0.75 },
  'Hailo-8': { src: '/logos/hailo.webp', ratio: 6, scale: 0.6 },
};

const PLAYWRIGHT_LEFT =
  'M161.661 262.296V239.863L99.3324 257.537C99.3324 257.537 103.938 230.777 136.444 221.556C146.302 218.762 154.713 218.781 161.661 220.123V128.11H192.869C189.471 117.61 186.184 109.526 183.423 103.909C178.856 94.612 174.174 100.775 163.545 109.665C156.059 115.919 137.139 129.261 108.668 136.933C80.1966 144.61 57.179 142.574 47.5752 140.911C33.9601 138.562 26.8387 135.572 27.5049 145.928C28.0847 155.062 30.2605 169.224 35.2445 187.928C46.0272 228.433 81.663 306.481 149.01 288.342C166.602 283.602 179.019 274.233 187.626 262.291H161.661V262.296ZM61.0848 188.484L108.946 175.876C108.946 175.876 107.551 194.288 89.6087 199.018C71.6614 203.743 61.0848 188.484 61.0848 188.484Z';

const PLAYWRIGHT_RIGHT =
  'M341.786 129.174C329.345 131.355 299.498 134.072 262.612 124.185C225.716 114.304 201.236 97.0224 191.537 88.8994C177.788 77.3834 171.74 69.3802 165.788 81.4857C160.526 92.163 153.797 109.54 147.284 133.866C133.171 186.543 122.623 297.706 209.867 321.098C297.093 344.47 343.53 242.92 357.644 190.238C364.157 165.917 367.013 147.5 367.799 135.625C368.695 122.173 359.455 126.078 341.786 129.174ZM166.497 172.756C166.497 172.756 180.246 151.372 203.565 158C226.899 164.628 228.706 190.425 228.706 190.425L166.497 172.756ZM223.42 268.713C182.403 256.698 176.077 223.99 176.077 223.99L286.262 254.796C286.262 254.791 264.021 280.578 223.42 268.713ZM262.377 201.495C262.377 201.495 276.107 180.126 299.422 186.773C322.736 193.411 324.572 219.208 324.572 219.208L262.377 201.495Z';

function PlaywrightIcon({ size }: { size: number }) {
  const id = useId();
  return (
    <svg aria-hidden viewBox="18 22 360 360" width={size} height={size} fill="currentColor" className="shrink-0">
      <defs>
        <mask id={id}>
          <rect width="400" height="400" fill="white" />
          <path d={PLAYWRIGHT_RIGHT} fill="black" stroke="black" strokeWidth="22" strokeLinejoin="round" />
        </mask>
      </defs>
      <path d={PLAYWRIGHT_LEFT} mask={`url(#${id})`} />
      <path d={PLAYWRIGHT_RIGHT} />
    </svg>
  );
}

export default function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  if (name === 'Playwright') return <PlaywrightIcon size={size} />;
  const mask = masks[name];
  if (mask) {
    const height = size * mask.scale;
    const image = `url(${mask.src}) center / contain no-repeat`;
    return (
      <span
        aria-hidden
        className="shrink-0 bg-current"
        style={{ width: height * mask.ratio, height, WebkitMask: image, mask: image }}
      />
    );
  }
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className="shrink-0">
      <path d={icon.path} />
    </svg>
  );
}

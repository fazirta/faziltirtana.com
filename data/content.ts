export interface SourceLineData {
  k?: string;
  t?: string;
  p?: string;
  s?: string;
  c?: string;
}

export interface LinkItem {
  label: string;
  url: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  fullName: string;
  role: string;
  description: string;
  email: string;
  socials: LinkItem[];
  source: SourceLineData[];
}

export type AboutPart = string | { mark: string };

export interface AboutData {
  paragraph: AboutPart[];
  photo: { src: string; alt: string };
  caption: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  logo: string;
  points: string[];
  tags: string[];
}

export type ProjectVisual = 'runsight' | 'ristek' | 'secyourity' | 'compfest' | 'ciiis';
export type ProjectTheme = 'light' | 'dark' | 'accent';

export interface ProjectItem {
  name: string;
  year: string;
  summary: string;
  rows: [string, string][];
  tags: string[];
  links: LinkItem[];
  visual: ProjectVisual;
  theme: ProjectTheme;
}

export interface AwardItem {
  title: string;
  event: string;
  note: string;
  photo: { src: string; alt: string; position: string };
}

export interface AwardsData {
  items: AwardItem[];
  team: string;
  sources: LinkItem[];
}

export interface StackGroup {
  name: string;
  items: string[];
}

export const profile: Profile = {
  firstName: 'Fazil',
  lastName: 'Tirtana',
  fullName: 'Muhammad Fazil Tirtana',
  role: 'Software Engineer',
  description:
    'Muhammad Fazil Tirtana is a software engineer and computer science student at the University of Indonesia.',
  email: 'hello@faziltirtana.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/fazirta' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/faziltirtana/' },
  ],
  source: [
    { k: 'const', t: ' fazil = {' },
    { p: '  role', s: '"Software & AI Engineer"' },
    { p: '  studies', s: '"CS @ UI"' },
    { p: '  based', s: '"Jakarta"' },
    { t: '};' },
    { t: '' },
    { k: 'await', t: ' fazil.build(idea);' },
    { c: '// 200 OK' },
  ],
};

export const about: AboutData = {
  paragraph: [
    'I like figuring out how things work and then ',
    { mark: 'making them better for someone' },
    '. I care more about ',
    { mark: 'whether people can use them' },
    ' than how clever the code is.',
  ],
  photo: {
    src: '/images/fazil-hill.webp',
    alt: 'Fazil Tirtana smiling in aviator sunglasses and a black T-shirt, on a hillside in the late afternoon sun',
  },
  caption: 'Muhammad Fazil Tirtana',
};

export const experience: ExperienceItem[] = [
  {
    period: 'Jul to Dec 2026',
    role: 'Application Development Intern',
    org: 'BNI',
    logo: '/logos/orgs/bni.webp',
    points: [
      'Built integration services on webMethods Integration Server.',
      'Connected those services to databases through the webMethods JDBC Adapter.',
      'Worked on APIs on webMethods API Gateway, including simulators and specs to test them.',
    ],
    tags: ['webMethods Integration Server', 'webMethods API Gateway', 'JDBC'],
  },
  {
    period: 'Feb 2025 to Jan 2026',
    role: 'Lead of Web Development SIG',
    org: 'RISTEK Fasilkom UI',
    logo: '/logos/orgs/ristek.webp',
    points: ['Worked on the RISTEK Tutor Class website.', 'Taught internal classes and mentored members.'],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    period: 'Feb to Oct 2025',
    role: 'Manager of IT Development',
    org: 'COMPFEST 17',
    logo: '/logos/orgs/compfest-17.webp',
    points: [
      'Managed the software engineering and UI/UX teams behind COMPFEST 17’s platforms, from open recruitment to the main event.',
      'Ran each release from the PRD hand-off through development, product review and launch, and brought code review, static analysis and TDD into the workflow.',
      'Shipped the platforms on a React Router and NestJS stack, deployed to AWS with Docker.',
    ],
    tags: ['TypeScript', 'React Router', 'NestJS', 'Prisma', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    period: 'Jul to Nov 2024',
    role: 'Vice Person in Charge of IT Development',
    org: 'Open House Fasilkom UI 2024',
    logo: '/logos/orgs/open-house-2024.webp',
    points: ['Co-led the IT team that built the event’s website and registration system for 2,000+ registrants.'],
    tags: ['Next.js', 'NestJS', 'Prisma'],
  },
  {
    period: 'Feb to Oct 2024',
    role: 'Software Engineer',
    org: 'COMPFEST 16',
    logo: '/logos/orgs/compfest-16-icon.webp',
    points: ['Built and maintained the official COMPFEST website.'],
    tags: [],
  },
  {
    period: '2023',
    role: 'IT Development Staff',
    org: 'Open House Fasilkom UI 2023',
    logo: '/logos/orgs/open-house-2023.webp',
    points: ['Built the event’s website with the IT Development team.'],
    tags: [],
  },
];

export const projects: ProjectItem[] = [
  {
    name: 'RunSight',
    year: '2025',
    summary: 'Smart glasses that help blind runners run on their own.',
    rows: [
      ['Problem', 'Blind and low-vision runners usually need a sighted guide to stay in their lane.'],
      [
        'My part',
        'With team Labmino, I built the Go backend, the Flutter app and the Raspberry Pi runtime that turns the camera’s view into spoken cues.',
      ],
      ['Result', '1st place and People’s Choice at Samsung Solve for Tomorrow Indonesia 2025.'],
    ],
    tags: ['Go', 'Flutter', 'Python', 'Raspberry Pi'],
    links: [{ label: 'runsight.labmino.com', url: 'https://runsight.labmino.com' }],
    visual: 'runsight',
    theme: 'dark',
  },
  {
    name: 'RISTEK Class',
    year: '2025',
    summary: 'RISTEK’s online tutoring for midterms and finals.',
    rows: [
      ['For', 'Fasilkom UI students preparing for midterms and finals, and the tutors who teach them.'],
      ['My part', 'I worked on the website.'],
      ['Run by', 'RISTEK Fasilkom UI, while I led its web development SIG.'],
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: [{ label: 'classtutor.ristek.cs.ui.ac.id', url: 'https://classtutor.ristek.cs.ui.ac.id' }],
    visual: 'ristek',
    theme: 'light',
  },
  {
    name: 'SecYourity',
    year: '2026',
    summary: 'Security training and testing for companies, on one platform.',
    rows: [
      ['Problem', 'Companies train their people with one tool and test their systems with another.'],
      [
        'My part',
        'Sign-in and role-based access across organisations, the admin module, and the CI/CD pipeline that scans each release.',
      ],
      ['Modules', 'Phishing simulation, interactive learning, AI penetration testing and static code analysis.'],
    ],
    tags: ['NestJS', 'Next.js', 'Prisma', 'Docker'],
    links: [{ label: 'secyourity.id', url: 'https://secyourity.id' }],
    visual: 'secyourity',
    theme: 'accent',
  },
  {
    name: 'COMPFEST',
    year: '2024 and 2025',
    summary: 'The official website of COMPFEST, Fasilkom UI’s yearly IT event.',
    rows: [
      ['What', 'Where people find the event’s competitions, programs and activities.'],
      [
        'My part',
        'Built and maintained the site as a software engineer in 2024. In 2025 I managed the software engineering and UI/UX teams behind it, through every launch from open recruitment to the main event.',
      ],
      ['Run by', 'Fasilkom UI students, every year since 2009.'],
    ],
    tags: ['React Router', 'NestJS', 'PostgreSQL', 'AWS'],
    links: [{ label: 'compfest.id', url: 'https://compfest.id' }],
    visual: 'compfest',
    theme: 'light',
  },
  {
    name: 'Ciiis',
    year: '2026',
    summary: 'A free photobooth that runs in your browser.',
    rows: [
      [
        'What',
        'Pick a theme, follow the poses and save your photo strip. Two people in different places can make one together, and guests at an event can add theirs to a shared album.',
      ],
      ['My part', 'All of it. I built this one on my own.'],
      ['Privacy', 'Photos stay on your phone unless you share them.'],
    ],
    tags: ['Next.js', 'TypeScript', 'Cloudflare R2'],
    links: [{ label: 'ciiis.vercel.app', url: 'https://ciiis.vercel.app' }],
    visual: 'ciiis',
    theme: 'dark',
  },
];

export const awards: AwardsData = {
  items: [
    {
      title: '1st Place',
      event: 'Solve for Tomorrow Indonesia 2025',
      note: 'University category.',
      photo: {
        src: '/images/sft-indonesia-2025.webp',
        alt: 'Team Labmino with the first-place boards at Samsung Solve for Tomorrow Indonesia 2025',
        position: '50% 50%',
      },
    },
    {
      title: 'People’s Choice',
      event: 'Solve for Tomorrow Indonesia 2025',
      note: 'The audience vote, on the same night.',
      photo: {
        src: '/images/labmino-team.webp',
        alt: 'Team Labmino in Solve for Tomorrow jackets',
        position: '50% 40%',
      },
    },
    {
      title: 'Top 20 Worldwide',
      event: 'Solve for Tomorrow Global 2025',
      note: 'The first Indonesian team in the global round.',
      photo: {
        src: '/images/labmino-team-glasses.webp',
        alt: 'Team Labmino holding the RunSight glasses',
        position: '42% 50%',
      },
    },
    {
      title: 'Global Ambassador',
      event: 'Solve for Tomorrow 2026, Milan',
      note: 'One of ten teams worldwide, and the first from Indonesia.',
      photo: {
        src: '/images/sft-milan-2026.webp',
        alt: 'The Solve for Tomorrow stage at the Global Ambassador event in Milan',
        position: '62% 50%',
      },
    },
  ],
  team: 'All four with team Labmino: Kaindra Rizq Sachio, Anthony Edbert Feriyanto and Ariq Maulana Malik Ibrahim.',
  sources: [
    {
      label: 'ANTARA',
      url: 'https://en.antaranews.com/news/405614/ui-students-develop-smart-glasses-for-visually-impaired-runners',
    },
    { label: 'Samsung', url: 'https://www.samsung.com/id/solvefortomorrow/alumni/labmino/' },
  ],
};

export const stack: { hint: string; groups: StackGroup[] } = {
  hint: 'Drag them around.',
  groups: [
    { name: 'Languages', items: ['TypeScript', 'Go', 'Python', 'Java', 'Dart'] },
    { name: 'Frontend', items: ['Next.js', 'React', 'Tailwind CSS', 'Flutter'] },
    { name: 'Backend', items: ['NestJS', 'Django', 'Spring Boot', 'PostgreSQL', 'Prisma', 'Supabase'] },
    { name: 'Delivery', items: ['Docker', 'GitHub Actions', 'GitLab CI', 'AWS', 'Vercel', 'Trivy'] },
    { name: 'Testing', items: ['Playwright', 'Vitest', 'pytest', 'k6'] },
    { name: 'Hardware', items: ['Raspberry Pi', 'Hailo-8', 'Bluetooth LE'] },
  ],
};

export const contact = {
  note: 'Have a role, a project, or just a question? My inbox is open.',
};

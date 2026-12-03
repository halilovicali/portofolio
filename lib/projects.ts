export type ProjectStatus = 'building' | 'maintained' | 'complete';

export type Project = {
  slug: 'nim' | 'primjerak';
  name: string;
  kind: string;
  description: string;
  imageAlt: string;
  status: ProjectStatus;
  year: string;
  repository: string;
  technologies: string[];
};

export const projects: Project[] = [
  {
    slug: 'nim',
    name: 'nim',
    kind: 'Android launcher',
    description: 'A private, text-first Android launcher for a deliberately minimal home screen—with configurable app sets, gestures, weather and typography without the usual visual noise.',
    imageAlt: 'nim launcher wordmark',
    status: 'maintained',
    year: '2026',
    repository: 'https://github.com/halilovicali/nim-launcher',
    technologies: ['Kotlin', 'Jetpack Compose', 'Android']
  },
  {
    slug: 'primjerak',
    name: 'Primjerak',
    kind: 'Browser extension',
    description: 'A Chrome extension for private notes, listing organization and deterministic vehicle recognition on pik.ba—designed to turn vague car ads into better questions.',
    imageAlt: 'Primjerak wordmark',
    status: 'building',
    year: '2026',
    repository: 'https://github.com/halilovicali/primjerak',
    technologies: ['TypeScript', 'React', 'Next.js', 'WXT']
  }
];

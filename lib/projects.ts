export type ProjectStatus = 'building' | 'maintained' | 'complete';

export type Project = {
  slug: 'nim' | 'primjerak';
  status: ProjectStatus;
  year: string;
  repository: string;
  technologies: string[];
};

export const projects: Project[] = [
  {
    slug: 'nim',
    status: 'maintained',
    year: '2026',
    repository: 'https://github.com/halilovicali/nim-launcher',
    technologies: ['Kotlin', 'Jetpack Compose', 'Android']
  },
  {
    slug: 'primjerak',
    status: 'building',
    year: '2026',
    repository: 'https://github.com/halilovicali/primjerak',
    technologies: ['TypeScript', 'React', 'Next.js', 'WXT']
  }
];

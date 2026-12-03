import type {Metadata} from 'next';
import Link from 'next/link';
import {ProjectCard} from '@/components/project-card';
import {projects} from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Projects'
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="projects-hero section-pad">
        <p className="eyebrow reveal">Selected work · 2026</p>
        <h1 className="page-title reveal reveal-delay-1">Projects built around real annoyances.</h1>
        <p className="page-intro reveal reveal-delay-2">Small, opinionated products that trade noise for clarity. Both are actively evolving.</p>
      </section>

      <section className="content-section project-grid" aria-label="Projects built around real annoyances.">
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </section>

      <div className="page-back">
        <Link className="underlined-link" href="/">Back home</Link>
      </div>
    </main>
  );
}

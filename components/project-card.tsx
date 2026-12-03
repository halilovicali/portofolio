import Image from 'next/image';
import type {Project} from '@/lib/projects';

const statusLabels = {
  building: 'Work in progress',
  maintained: 'Active · improving',
  complete: 'Complete'
} as const;

export function ProjectCard({
  project,
  featured = false
}: {
  project: Project;
  featured?: boolean;
}) {
  const isNim = project.slug === 'nim';

  return (
    <article className={`project-card project-${project.slug}${featured ? ' featured-card' : ''}`}>
      <div className="project-visual">
        {isNim ? (
          <div className="nim-scene" aria-hidden="true">
            <div className="nim-clock">09:41</div>
            <div className="nim-weather">16° · MOSTAR</div>
            <ul><li>Camera</li><li>Messages</li><li>Music</li><li>Reading</li></ul>
          </div>
        ) : (
          <div className="primjerak-scene" aria-hidden="true">
            <div className="listing-photo" />
            <div className="listing-copy">
              <span>VOLKSWAGEN · 2002</span>
              <strong>Golf IV 1.9 TDI</strong>
              <b>ATD · 74 kW</b>
            </div>
            <div className="insight-card">
              <span>POZNATA SLABA TAČKA</span>
              <strong>Bregasta osovina</strong>
              <small>Provjerite specifikaciju ulja i servisnu historiju.</small>
            </div>
          </div>
        )}
        <div className="project-logo-wrap">
          <Image
            className={`project-logo ${isNim ? 'nim-logo' : 'primjerak-logo'}`}
            src={isNim ? '/projects/nim-logo.png' : '/projects/primjerak-logo.png'}
            alt={project.imageAlt}
            width={isNim ? 2000 : 1163}
            height={isNim ? 2000 : 421}
          />
        </div>
        <span className={`status-badge status-${project.status}`}>{statusLabels[project.status]}</span>
      </div>

      <div className="project-details">
        <div className="project-heading">
          <div>
            <span>{project.kind}</span>
            <h3>{project.name}</h3>
          </div>
          <span className="project-year">{project.year}</span>
        </div>
        <p>{project.description}</p>
        <div className="project-footer">
          <ul aria-label="Technologies">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <a href={project.repository} target="_blank" rel="noreferrer">
            Source code <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

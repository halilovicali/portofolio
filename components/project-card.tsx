import Image from 'next/image';
import type {Project} from '@/lib/projects';

const statusLabels = {
  building: 'Work in progress',
  maintained: 'Active · improving',
  complete: 'Finished'
} as const;

export function ProjectCard({project}: {project: Project}) {
  const isNim = project.slug === 'nim';

  return (
    <article className={`featured-project-simple compact-project project-${project.slug}`}>
      <div className="featured-project-identity">
        <div className={`featured-project-logo${isNim ? '' : ' compact-project-logo'}${project.slug === 'easygym' ? ' logo-placeholder' : ''}`}>
          {project.slug === 'easygym' ? <span className="logo-placeholder-mark" role="img" aria-label="No logo available" /> : (
            <Image
              src={isNim ? '/projects/nim-logo.png' : '/projects/primjerak-logo.png'}
              alt={project.imageAlt}
              width={isNim ? 2000 : 1163}
              height={isNim ? 2000 : 421}
            />
          )}
        </div>
        <div>
          <h3>{project.name}</h3>
          <p>{project.kind}</p>
          <span className={`compact-project-status progress-${project.status}`}><span className="progress-mark" aria-hidden="true">{project.status === 'complete' ? '✓' : ''}</span>{statusLabels[project.status]}</span>
        </div>
      </div>
      <p className="featured-project-description">{project.description}</p>
      <a className="underlined-link" href={project.repository} target="_blank" rel="noreferrer">Source code <span aria-hidden="true">↗</span></a>
    </article>
  );
}

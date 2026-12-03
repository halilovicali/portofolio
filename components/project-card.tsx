import Image from 'next/image';
import type {Project} from '@/lib/projects';
import type {Locale} from '@/i18n/routing';

type Translator = {
  (key: string): string;
};

export function ProjectCard({
  project,
  featured = false,
  translations: t
}: {
  project: Project;
  featured?: boolean;
  locale: Locale;
  translations: Translator;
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
            alt={t(`${project.slug}.imageAlt`)}
            width={isNim ? 2000 : 1163}
            height={isNim ? 2000 : 421}
          />
        </div>
        <span className={`status-badge status-${project.status}`}>{t(`status.${project.status}`)}</span>
      </div>

      <div className="project-details">
        <div className="project-heading">
          <div>
            <span>{t(`${project.slug}.kind`)}</span>
            <h3>{t(`${project.slug}.name`)}</h3>
          </div>
          <span className="project-year">{project.year}</span>
        </div>
        <p>{t(`${project.slug}.description`)}</p>
        <div className="project-footer">
          <ul aria-label="Technologies">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <a href={project.repository} target="_blank" rel="noreferrer">
            {t('repo')} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

import type {Metadata} from 'next';
import Link from 'next/link';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {ProjectCard} from '@/components/project-card';
import {projects} from '@/lib/projects';
import type {Locale} from '@/i18n/routing';

const skills = [
  'TypeScript',
  'JavaScript',
  'Vue',
  'React',
  'Next.js',
  'CSS / Sass',
  'Tailwind',
  'Vitest',
  'Go',
  'AWS',
  'Cloudflare',
  'Git',
  'Linux'
];

export async function generateMetadata({params}: {params: Promise<{locale: Locale}>}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'Meta'});
  return {title: t('title'), description: t('description')};
}

export default async function HomePage({params}: {params: Promise<{locale: Locale}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Home');
  const projectT = await getTranslations('Projects');
  const featured = projects[0];

  return (
    <>
      <main>
        <section className="hero section-pad" aria-labelledby="hero-title">
          <div className="eyebrow reveal">{t('eyebrow')}</div>
          <h1 id="hero-title" className="hero-title reveal reveal-delay-1">
            <span>{t('headingLine1')}</span>
            <span className="muted-line">{t('headingLine2')}</span>
          </h1>
          <div className="hero-lower reveal reveal-delay-2">
            <p>{t('intro')}</p>
            <div className="text-links" aria-label="Social links">
              <a href="https://github.com/halilovicali" target="_blank" rel="noreferrer">
                {t('github')} <span aria-hidden="true">↗</span>
              </a>
              <a href="https://www.linkedin.com/in/alihalilovic/" target="_blank" rel="noreferrer">
                {t('linkedin')} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="content-section" aria-labelledby="featured-title">
          <div className="section-heading-row">
            <p id="featured-title" className="section-kicker">{t('featuredLabel')}</p>
            <Link className="underlined-link" href={`/${locale}/projects/`}>
              {t('allProjects')}
            </Link>
          </div>
          <ProjectCard project={featured} featured locale={locale} translations={projectT} />
        </section>

        <section id="about" className="content-section about-section" aria-labelledby="about-title">
          <div>
            <p className="section-kicker">{t('aboutLabel')}</p>
            <h2 id="about-title">{t('aboutHeading')}</h2>
          </div>
          <div className="about-copy">
            <p className="large-copy">{t('aboutBody')}</p>
            <dl className="facts-list">
              <div>
                <dt>{t('experience')}</dt>
                <dd>{t('experienceValue')}</dd>
              </div>
              <div>
                <dt>{t('focus')}</dt>
                <dd>{t('focusValue')}</dd>
              </div>
              <div>
                <dt>{t('education')}</dt>
                <dd>{t('educationValue')}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="content-section skills-section" aria-labelledby="skills-title">
          <div className="section-heading-row skills-heading">
            <div>
              <p className="section-kicker">{t('skillsLabel')}</p>
              <h2 id="skills-title">{t('skillsHeading')}</h2>
            </div>
            <p className="privacy-note">{t('privacyNote')}</p>
          </div>
          <ul className="skills-list" aria-label="Skills">
            {skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </section>
      </main>
    </>
  );
}

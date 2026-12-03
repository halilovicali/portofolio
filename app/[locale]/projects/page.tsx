import type {Metadata} from 'next';
import Link from 'next/link';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {ProjectCard} from '@/components/project-card';
import {projects} from '@/lib/projects';
import type {Locale} from '@/i18n/routing';

export async function generateMetadata({params}: {params: Promise<{locale: Locale}>}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'Nav'});
  return {title: t('projects')};
}

export default async function ProjectsPage({params}: {params: Promise<{locale: Locale}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Projects');

  return (
    <main>
      <section className="projects-hero section-pad">
        <p className="eyebrow reveal">{t('eyebrow')}</p>
        <h1 className="page-title reveal reveal-delay-1">{t('heading')}</h1>
        <p className="page-intro reveal reveal-delay-2">{t('intro')}</p>
      </section>

      <section className="content-section project-grid" aria-label={t('heading')}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} translations={t} />
        ))}
      </section>

      <div className="page-back">
        <Link className="underlined-link" href={`/${locale}/`}>{t('back')}</Link>
      </div>
    </main>
  );
}

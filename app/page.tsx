import Link from 'next/link';
import {ProjectCard} from '@/components/project-card';
import {projects} from '@/lib/projects';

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

export default function HomePage() {
  const featured = projects[0];

  return (
    <main>
      <section className="hero section-pad" aria-labelledby="hero-title">
        <div className="eyebrow reveal">Full-stack developer · Bosnia and Herzegovina</div>
        <h1 id="hero-title" className="hero-title reveal reveal-delay-1">
          <span>I build useful software</span>
          <span className="muted-line">that stays out of the way.</span>
        </h1>
        <div className="hero-lower reveal reveal-delay-2">
          <p>I&apos;m Ali Halilović, a full-stack developer working across product interfaces, web systems and the occasional Android experiment. I care about software that feels considered, direct and genuinely useful.</p>
          <div className="text-links" aria-label="Social links">
            <a href="https://github.com/halilovicali" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/alihalilovic/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="content-section" aria-labelledby="featured-title">
        <div className="section-heading-row">
          <p id="featured-title" className="section-kicker">Featured project</p>
          <Link className="underlined-link" href="/projects/">View all projects</Link>
        </div>
        <ProjectCard project={featured} featured />
      </section>

      <section id="about" className="content-section about-section" aria-labelledby="about-title">
        <div>
          <p className="section-kicker">A little context</p>
          <h2 id="about-title">Product-minded, end to end.</h2>
        </div>
        <div className="about-copy">
          <p className="large-copy">I currently work on collaborative product software, taking features from early decisions through frontend, backend and deployment. My recent work includes service-management workflows, public sharing systems, granular access controls, collaborative editing and AI-assisted product features.</p>
          <dl className="facts-list">
            <div><dt>Experience</dt><dd>Full-stack development since 2022</dd></div>
            <div><dt>Current focus</dt><dd>Web products, developer experience and thoughtful interfaces</dd></div>
            <div><dt>Education</dt><dd>Software Engineering, FIT Mostar</dd></div>
          </dl>
        </div>
      </section>

      <section className="content-section skills-section" aria-labelledby="skills-title">
        <div className="section-heading-row skills-heading">
          <div>
            <p className="section-kicker">Working set</p>
            <h2 id="skills-title">Tools I reach for.</h2>
          </div>
          <p className="privacy-note">A public CV download is intentionally omitted. A focused résumé is available on request.</p>
        </div>
        <ul className="skills-list" aria-label="Skills">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>
    </main>
  );
}

import Image from 'next/image';
import Link from 'next/link';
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
  'Vite',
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
          <p>I&apos;m Ali Halilović, a full-stack developer working across product interfaces, web systems and the occasional fun experiment. I care about software that feels considered, direct and genuinely useful.</p>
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
        <article className="featured-project-simple">
          <div className="featured-project-identity">
            <div className="featured-project-logo">
              <Image src="/projects/nim-logo.png" alt="nim launcher wordmark" width={2000} height={2000} />
            </div>
            <div>
              <h3>{featured.name}</h3>
              <p>An Android launcher</p>
            </div>
          </div>
          <p className="featured-project-description">{featured.description}</p>
          <a className="underlined-link" href={featured.repository} target="_blank" rel="noreferrer">Source code <span aria-hidden="true">↗</span></a>
        </article>
      </section>

      <section className="content-section" aria-labelledby="work-title">
        <p id="work-title" className="section-kicker">Work history</p>
        <ol className="work-timeline">
          <li>
            <div className="work-brand work-independent" aria-hidden="true">01</div>
            <h3>Freelance</h3>
            <p>Web developer</p>
            <div className="work-dates">Earlier work<span>Project-based</span></div>
          </li>
          <li>
            <div className="work-brand"><Image src="/work/weborigo.svg" alt="WebOrigo" width={124} height={48} /></div>
            <h3>WebOrigo</h3>
            <p>Frontend web developer</p>
            <div className="work-dates">Oct 2022 - Feb 2023<span>5 months · Part-time</span></div>
          </li>
          <li>
            <div className="work-brand"><Image src="/work/superthread.svg" alt="" width={40} height={40} /></div>
            <h3>Superthread</h3>
            <p>Full-stack web developer</p>
            <div className="work-dates">May 2024 - Sep 2026<span>2 years 5 months · Full-time</span></div>
          </li>
        </ol>
      </section>

      <section id="about" className="content-section about-section" aria-labelledby="about-title">
        <div>
          <p className="section-kicker">A little context</p>
          <h2 id="about-title">Product‑minded, end to end.</h2>
        </div>
        <div className="about-copy">
          <p className="large-copy">I have worked on collaborative product software, taking features from early decisions through frontend, backend and deployment. My recent work includes service-management workflows, public sharing systems, granular access controls, collaborative editing and AI-assisted product features.</p>
          <dl className="facts-list">
            <div><dt>Experience</dt><dd>Web development since 2022</dd></div>
            <div><dt>Education</dt><dd>Software Engineering, FIT Mostar · Final-year student</dd></div>
          </dl>
        </div>
      </section>

      <section className="content-section skills-section" aria-labelledby="skills-title">
        <div className="section-heading-row skills-heading">
          <div>
            <p className="section-kicker">Working set</p>
            <h2 id="skills-title">Tech I reach for.</h2>
          </div>
        </div>
        <ul className="skills-list" aria-label="Skills">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>
    </main>
  );
}

import React, { useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Atom,
  Braces,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Download,
  FileCode2,
  GitBranch,
  Globe,
  Linkedin,
  Mail,
  Menu,
  Monitor,
  Palette,
  Phone,
  Server,
  Smartphone,
  Terminal,
  Webhook,
  X,
} from 'lucide-react';
import {
  additionalWork,
  education,
  experience,
  exploring,
  philosophy,
  profile,
  projects,
  skillGroups,
} from './data/portfolioData';
import FluidTrailCanvas from './components/FluidTrailCanvas';
import MagneticButton from './components/MagneticButton';
import SectionHeading from './components/SectionHeading';
import HeroVisual, { handlePointerTilt, resetPointerTilt } from './components/HeroVisual';
import ProjectVisual from './components/ProjectVisual';
import ProjectModal from './components/ProjectModal';

const PROJECT_FILTERS = ['All', 'Mobile', 'Web', 'Desktop'];

const TECH_LOGOS = {
  JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  Dart: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg',
  HTML: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  CSS: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  SQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg',
  'React.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  TypeScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  Flutter: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
  'REST API': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg',
  Postman: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
  PostgreSQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
  MySQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
  'SQL Server (SSMS)': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg',
  MongoDB: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
  Docker: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
  'AWS S3': 'https://api.iconify.design/logos:aws-s3.svg',
  CloudFront: 'https://api.iconify.design/logos:aws-cloudfront.svg',
  Web: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/chrome/chrome-original.svg',
  Android: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg',
  iOS: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apple/apple-original.svg',
  'Desktop (EXE)': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg',
  'Inno Setup': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows8/windows8-original.svg',
  Git: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  GitHub: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
  Bitbucket: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bitbucket/bitbucket-original.svg',
  Canva: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg',
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [projectFilter, setProjectFilter] = useState('All');
  const [reduceMotion, setReduceMotion] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return projects;
    return projects.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(query.matches);
    const updatePreference = (event) => setReduceMotion(event.matches);
    query.addEventListener?.('change', updatePreference);
    return () => query.removeEventListener?.('change', updatePreference);
  }, []);

  useEffect(() => {
    if (!activeProject) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [activeProject]);

  return (
    <div className="site-shell">
      <FluidTrailCanvas reduceMotion={reduceMotion} />
      {!reduceMotion && <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />}
      <div className="noise" aria-hidden="true" />
      <div className="ambient-glow glow-top" aria-hidden="true" />

      <header className="nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Back to top">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="brand-svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="brandGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#fb7185" />
              </linearGradient>
            </defs>
            <rect x="1" y="1" width="34" height="34" rx="10" stroke="url(#brandGrad)" strokeWidth="1.5" fill="rgba(18, 23, 38, 0.7)" />
            <path d="M13 13L8.5 18L13 23" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M23 13L27.5 18L23 23" stroke="#fb7185" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M19.5 11.5L16.5 24.5" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary">
          {['About', 'Work', 'Experience', 'Skills', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <MagneticButton
            as="a"
            className="nav-cta"
            href={`mailto:${profile.email}`}
            onClick={closeMenu}
          >
            Let&apos;s talk <ArrowUpRight size={15} />
          </MagneticButton>
        </nav>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero section-pad" id="home">
          <div className="hero-copy">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
            >
              Full stack
              <br />
              developer<span className="lime-dot">.</span>
              <br />
              <em>Web &amp; mobile.</em>
            </motion.h1>

            <motion.p
              className="hero-intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.6 }}
            >
              I&apos;m <strong>{profile.name}</strong>, a {profile.role} building web, mobile, and
              desktop applications with <strong>Flutter</strong>, <strong>React.js</strong>, and{' '}
              <strong>Node.js</strong>.
            </motion.p>

            <div className="hero-meta">
              <span>BASED IN INDIA</span>
              <span>FLUTTER · REACT.JS · NODE.JS</span>
              <span>AVAILABLE FOR COLLABORATION</span>
            </div>
          </div>

          <HeroVisual reduceMotion={reduceMotion} />

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about-section section-pad" id="about">
          <div className="about-top-row">
            <div className="about-left">
              <span className="eyebrow">01 / ABOUT</span>
              <h2>
                Developer by craft.
                <br />
                <span>Problem-solver by nature.</span>
              </h2>
            </div>

            <div className="about-bio-card">
              <p className="about-lead">{profile.summary}</p>
            </div>
          </div>

          <div className="about-strip">
            {education.map((edu) => (
              <div className="bento-card" key={edu.title}>
                <small>{edu.degree}</small>
                <strong>{edu.title}</strong>
                <span>{edu.institution}</span>
                <span className="bento-period">{edu.period}</span>
              </div>
            ))}
            <div className="bento-card bento-accent">
              <small>CORE SPECIALIZATION</small>
              <strong>Cross-Platform &amp; Full Stack</strong>
              <span>Flutter (Android &amp; iOS), React.js, Node.js &amp; PostgreSQL</span>
            </div>
          </div>
        </section>

        {/* DEVELOPMENT PHILOSOPHY & CURRENTLY EXPLORING */}
        <section className="philosophy-section section-pad">
          <div className="philosophy-grid">
            <div className="philosophy-col">
              <SectionHeading
                eyebrow="02 / PHILOSOPHY"
                title={
                  <>
                    How I approach
                    <br />
                    <span>software engineering.</span>
                  </>
                }
              />
              <div className="philosophy-list">
                {philosophy.map((item) => (
                  <div className="philosophy-item" key={item.index}>
                    <span className="phil-index">{item.index}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="exploring-col">
              <div className="exploring-panel">
                <span className="eyebrow">CURRENTLY EXPLORING</span>
                <h3>Continuous learning &amp; modern tooling</h3>
                <div className="exploring-list">
                  {exploring.map((item) => (
                    <div className="exploring-item" key={item.title}>
                      <span className="exploring-tag">{item.label}</span>
                      <strong>{item.title}</strong>
                      <p>{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section className="work-section section-pad" id="work">
          <div className="work-header-row">
            <SectionHeading
              eyebrow="03 / SELECTED WORK"
              title={
                <>
                  Built to work
                  <br />
                  <span>in the real world.</span>
                </>
              }
              text="Web, mobile, and enterprise applications from my professional experience."
            />

            <div className="filter-bar" role="tablist" aria-label="Filter projects by platform">
              {PROJECT_FILTERS.map((filter) => (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={projectFilter === filter}
                  className={`filter-pill ${projectFilter === filter ? 'active' : ''}`}
                  onClick={() => setProjectFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="project-grid">
            {filteredProjects.map((p, i) => (
              <motion.article
                className={`project-card interactive-card project-card-${p.visual}`}
                key={p.no}
                onPointerMove={handlePointerTilt}
                onPointerLeave={resetPointerTilt}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              >
                <ProjectVisual type={p.visual} />
                <div className="project-info">
                  <div className="project-kicker">
                    <span>
                      {p.no} / {p.type}
                    </span>
                    <span className="project-role-tag">{p.role}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  {p.outcome && <p className="project-outcome">{p.outcome}</p>}

                  <button
                    className="project-detail-trigger"
                    onClick={() => setActiveProject(p)}
                  >
                    View application details <ArrowUpRight size={14} />
                  </button>

                  <div className="tag-list">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>

                  {p.links && (
                    <div className="project-links">
                      {p.links.map((link) => (
                        <a
                          href={link.href}
                          key={link.label}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {link.label}
                          <ArrowUpRight size={13} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          <p className="small-note">
            *The resume lists “.NET / Electron (if used)” for the SpaceRivers EXE project.
          </p>
        </section>

        {/* EXPERIENCE & CAREER TIMELINE */}
        <section className="experience-section section-pad" id="experience">
          <SectionHeading
            eyebrow="04 / EXPERIENCE"
            title={
              <>
                The path so far<span>.</span>
              </>
            }
            text="Professional roles and internship experience."
          />

          <div className="timeline">
            {experience.map((e, i) => (
              <motion.div
                className="timeline-item"
                key={`${e.company}-${e.date}`}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
              >
                <div className="timeline-marker">{String(i + 1).padStart(2, '0')}</div>
                <div className="timeline-content">
                  <div className="timeline-top">
                    <div>
                      <h3>{e.role}</h3>
                      <strong>{e.company}</strong>
                      <span>{e.place}</span>
                    </div>
                    <time>{e.date}</time>
                  </div>
                  <p>{e.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section className="skills-section section-pad" id="skills">
          <SectionHeading
            eyebrow="05 / TOOLKIT"
            title={
              <>
                Tools I build
                <br />
                <span>with every day.</span>
              </>
            }
            text="Technologies, databases, cloud services, and platforms from my resume."
          />

          <div className="skills-rows">
            {skillGroups.map((g) => (
              <div className="skill-row" key={g.title}>
                <div className="skill-row-label">
                  <span>{g.title}</span>
                </div>
                <div className="skill-row-items">
                  {g.items.map((x) => {
                    const logoUrl = TECH_LOGOS[x];
                    return (
                      <span className="tech-pill" key={x}>
                        {logoUrl && (
                          <img
                            src={logoUrl}
                            alt=""
                            className="tech-logo"
                            loading="lazy"
                            aria-hidden="true"
                          />
                        )}
                        {x}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CORE CAPABILITIES */}
        <section className="other-work section-pad">
          <span className="eyebrow">06 / CAPABILITIES</span>
          <h2>What I deliver end-to-end.</h2>
          <div className="other-grid">
            {additionalWork.map((item) => (
              <div className="other-card" key={item.title}>
                <strong>{item.title}</strong>
                <span className="other-role">{item.role}</span>
                <span>{item.stack}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section section-pad" id="contact">
          <span className="eyebrow">07 / CONTACT</span>
          <h2>
            Have a good idea?
            <br />
            <em>Let&apos;s build it.</em>
          </h2>
          <p>
            Open to discussing web, mobile, and full-stack software engineering opportunities.
          </p>

          <MagneticButton
            as="a"
            className="contact-email"
            href={`mailto:${profile.email}`}
            strength={0.18}
          >
            <Mail size={22} />
            {profile.email}
            <ArrowUpRight />
          </MagneticButton>

          <div className="contact-links">
            <a href="tel:+917639110331">
              <Phone size={15} /> {profile.phone}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              <Download size={15} /> Download Resume <ArrowUpRight size={14} />
            </a>
          </div>
        </section>
      </main>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">
            H<span>.</span>
          </span>
          <span>
            HARIHARAN V<small>FULL STACK DEVELOPER</small>
          </span>
        </a>
        <span>DESIGNED &amp; BUILT WITH REACT</span>
        <a href="#home">BACK TO TOP ↑</a>
        <span>© {new Date().getFullYear()} HARIHARAN V</span>
      </footer>
    </div>
  );
}

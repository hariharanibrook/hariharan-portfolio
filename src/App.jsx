import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, Code2, Smartphone, Layers3, Database, Workflow, Globe2 } from 'lucide-react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const projects = [
  {
    no: '01', title: 'SpaceRivers Mobile App', type: 'MOBILE · WORKFORCE',
    description: 'Cross-platform workforce attendance and timesheet application for construction teams. Supports GPS geofencing, photo verification, offline synchronization, overtime calculation and shift management.',
    stack: ['Flutter (Dart)', 'Node.js', 'Firebase', 'PostgreSQL', 'REST API'], visual: 'mobile',
    highlights: ['Attendance and timesheets', 'GPS geofencing', 'Photo verification', 'Offline synchronization', 'Overtime and shift management'],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.spacerivers.construct&hl=en-US' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/spacerivers/id6760681931' }
    ]
  },
  {
    no: '02', title: 'SpaceRivers Web Application', type: 'WEB · WORKFORCE & PAYROLL',
    description: 'Workforce and payroll management platform with attendance monitoring, shift scheduling, overtime configuration, payroll export, approval workflows, reporting dashboards and audit tracking.',
    stack: ['React.js / Angular', 'Node.js', 'PostgreSQL', 'Firebase', 'REST API'], visual: 'web',
    highlights: ['Attendance monitoring', 'Shift scheduling', 'Overtime configuration', 'Payroll export', 'Approval workflows', 'Reporting and audit tracking'],
    links: [
      { label: 'QA portal', href: 'https://qa.spacerivers.com/' },
      { label: 'QA web app', href: 'https://qa.app.spacerivers.com/' },
      { label: 'Documentation', href: 'https://docs.spacerivers.com/' }
    ]
  },
  {
    no: '03', title: 'SpaceRivers EXE Application', type: 'DESKTOP · ENTERPRISE',
    description: 'Desktop enterprise application for workforce operations, payroll configurations, labor rate management and attendance approvals, including role-based access and ERP/payroll integration.',
    stack: ['.NET / Electron*', 'Node.js', 'PostgreSQL', 'Windows Desktop'], visual: 'desktop',
    highlights: ['Workforce operations', 'Payroll configuration', 'Labor rate management', 'Attendance approvals', 'ERP and payroll integration']
  },
  {
    no: '04', title: 'iBrook CRM Application', type: 'WEB · CRM',
    description: 'Customizable CRM for managing client data, communication and workflows. Integrated a drag-and-drop template builder with GrapesJS for creating email templates and forms.',
    stack: ['React.js', 'Node.js', 'GrapesJS', 'PostgreSQL', 'MongoDB'], visual: 'crm',
    highlights: ['Client data and communication', 'Customizable workflows', 'Drag-and-drop email templates', 'Form builder']
  },
  {
    no: '05', title: 'iBrook ERP Application', type: 'WEB · ERP',
    description: 'Enterprise resource planning solution spanning inventory, finance, HR and project management, with backend services, interactive dashboards and database performance optimization.',
    stack: ['React.js', 'Node.js', 'Golang', 'Dgraph'], visual: 'erp',
    highlights: ['Inventory, finance and HR', 'Project management', 'Interactive dashboards', 'Database performance optimization']
  },
  {
    no: '06', title: 'Mobile Audit App', type: 'MOBILE · AUDIT',
    description: 'Cross-platform application that digitizes field audits, enabling agents to capture audit data and generate reports for improved operational efficiency and compliance tracking.',
    stack: ['Flutter (Dart)', 'Node.js API', 'Firebase', 'PostgreSQL'], visual: 'audit',
    highlights: ['Field audit data capture', 'Digital audit workflows', 'Report generation', 'Compliance tracking']
  },
  {
    no: '07', title: 'Vincore', type: 'WEB Â· SUBSCRIPTION MANAGEMENT',
    description: 'Subscription management product with a public product site, development application and product documentation.',
    stack: ['Web Application', 'Product Documentation'], visual: 'erp',
    highlights: ['Subscription management'],
    links: [
      { label: 'Product site', href: 'https://vincore.io/' },
      { label: 'Dev app', href: 'https://dev.app.vincore.io/login' },
      { label: 'Documentation', href: 'https://docs.vincore.io/' }
    ]
  }
];

const experience = [
  { role: 'Full Stack Developer with Flutter', company: 'Kanivin Private Limited', place: 'Chennai, Tamil Nadu', date: 'Oct 2025 — Present', detail: 'Flutter Android & iOS, Web UX Development, React and REST API (Node.js).' },
  { role: 'Full Stack Developer with Flutter', company: 'IBrook Infotech', place: 'Chennai, Tamil Nadu', date: 'Dec 2024 — Oct 2025', detail: 'Flutter and Web UX Development, REST API (Node.js).' },
  { role: 'Mobile Developer', company: 'Precede Systems Pvt. Ltd.', place: 'Bangalore, Karnataka', date: 'Feb 2024 — Nov 2024', detail: 'Flutter Android & iOS and Web UX Development.' },
  { role: 'Python Developer Intern', company: 'Besant Technologies', place: 'Chennai, Tamil Nadu', date: 'Oct 2022 — Dec 2022', detail: 'Python Core.' }
];

const skillGroups = [
  { icon: Code2, title: 'Languages', items: ['JavaScript', 'Python', 'Dart', 'HTML', 'CSS', 'SQL'] },
  { icon: Globe2, title: 'Frontend', items: ['React.js', 'TypeScript', 'Flutter'] },
  { icon: Layers3, title: 'Backend & Automation', items: ['Node.js', 'n8n'] },
  { icon: Database, title: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { icon: Workflow, title: 'Cloud & DevOps', items: ['Docker', 'S3', 'CloudFront'] },
  { icon: Smartphone, title: 'Platforms & Tools', items: ['Web', 'Android', 'iOS', 'Desktop', 'Git', 'GitHub', 'Bitbucket'] }
];

function ProjectVisual({ type }) {
  return <div className={`project-visual ${type}`}>
    <div className="visual-glow" />
    {type === 'mobile' || type === 'audit' ? <div className="phone-shape"><div className="phone-top"/><div className="phone-line wide"/><div className="phone-line"/><div className="phone-map"/><div className="phone-stats"><i/><i/><i/></div></div> :
    type === 'desktop' ? <div className="desktop-shape"><div className="desktop-bar"/><div className="desktop-grid"><i/><i/><i/><i/></div><div className="desktop-base"/></div> :
    <div className="dashboard-shape"><div className="dash-top"/><div className="dash-body"><div className="dash-side"/><div className="dash-main"><i/><i/><i/><i/></div></div><div className="dash-chart"><b/><b/><b/><b/><b/><b/><b/></div></div>}
    <span className="visual-caption">ABSTRACT SYSTEM STUDY / {type.toUpperCase()}</span>
  </div>;
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function handlePointerTilt(event) {
  if (event.pointerType === 'touch') return;
  const element = event.currentTarget;
  const bounds = element.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  element.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
  element.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
  element.style.setProperty('--tilt-x', `${((x - .5) * 5).toFixed(2)}deg`);
  element.style.setProperty('--tilt-y', `${((.5 - y) * 5).toFixed(2)}deg`);
}

function resetPointerTilt(event) {
  const element = event.currentTarget;
  element.style.setProperty('--tilt-x', '0deg');
  element.style.setProperty('--tilt-y', '0deg');
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [reduceMotion, setReduceMotion] = useState(false);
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
  return <div className="site-shell">
    <div className="noise" />
    <header className="nav-wrap">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">H<span>.</span></span><span>HARIHARAN V<small>DEVELOPER PORTFOLIO</small></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {['About', 'Work', 'Experience', 'Skills', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-cta" href="mailto:harivengatesan74@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-pad" id="home">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="availability"><span/> BUILDING FOR WEB & MOBILE</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .1 }}>Full stack<br/>developer<span className="lime-dot">.</span><br/><em>Web & mobile.</em></motion.h1>
          <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>I'm <strong>Hariharan V</strong>, a Full Stack Developer building web and mobile applications with Flutter, React.js and Node.js.</motion.p>
          <div className="hero-actions"><a className="button button-primary" href="#work">View selected work <ArrowUpRight size={17}/></a><a className="text-link resume-link" href="/Hariharan-Resume.pdf" target="_blank" rel="noreferrer">Resume <Download size={15}/></a></div>
          <div className="hero-meta"><span>BASED IN INDIA</span><span>WEB · MOBILE · DESKTOP</span></div>
        </div>
        <div className="hero-art" aria-label="Developer workspace preview">
          <div className="workspace-card" onPointerMove={handlePointerTilt} onPointerLeave={resetPointerTilt}>
            <div className="workspace-top"><div className="window-dots"><i/><i/><i/></div><span>hariharan.dev / profile</span><span className="workspace-state"><i/> DEVELOPER PROFILE</span></div>
            <div className="workspace-body">
              <div className="workspace-sidebar"><span className="sidebar-avatar">HV</span><span className="sidebar-line active"/><span className="sidebar-line"/><span className="sidebar-line short"/><span className="sidebar-spacer"/><span className="sidebar-line"/><span className="sidebar-line short"/></div>
              <div className="workspace-main"><div className="workspace-breadcrumb">PROFILE <span>/</span> DEVELOPER</div><div className="workspace-greeting"><div className="workspace-title">Building useful<br/><b>digital products.</b></div><div className="hello-mascot"><span className="hello-bubble">Hi!</span><DotLottieReact src="/cute-robot.lottie" loop={!reduceMotion} autoplay={!reduceMotion} style={{ width: '100%', height: '100%' }} aria-label="Cartoon robot waving hello" /><a className="hello-credit" href="https://lottiefiles.com/free-animation/cute-robot-FCpEN3OSqk" target="_blank" rel="noreferrer">Animation by Alexander Rozhkov</a></div></div><div className="workspace-copy">Flutter · React · Node.js</div>
                <div className="code-window"><div className="code-heading"><span>developer.ts</span><span>● ● ●</span></div><div className="code-lines"><div><b>const</b> developer = {'{'}</div><div className="indent"><i>name:</i> <em>'Hariharan V'</em>,</div><div className="indent"><i>focus:</i> <em>'Web & mobile'</em>,</div><div className="indent"><i>stack:</i> [<em>'Flutter'</em>, <em>'React'</em>]</div><div>{'}'};</div></div></div>
              </div>
            </div>
            <div className="workspace-footer"><span><i/> WEB · MOBILE · DESKTOP</span><span>FLUTTER / REACT / NODE</span></div>
          </div>
          <div className="workspace-float"><span className="float-icon">&lt;/&gt;</span><span><b>Full stack</b><small>Product development</small></span></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/></div>
      </section>

      <section className="intro-strip section-pad" id="about">
        <span className="eyebrow">01 / ABOUT</span>
        <div><h2>Developer by craft.<br/><span>Problem-solver by nature.</span></h2><p>Full Stack Developer experienced in building scalable web and mobile applications. I work across frontend technologies, backend APIs and workflow automation, with a focus on clean, scalable solutions, debugging and performance optimization.</p><div className="education-row"><div><small>MASTER'S DEGREE</small><strong>MCA · CGPA 8.70</strong><span>Nehru College of Management · 2020–2022</span></div><div><small>BACHELOR'S DEGREE</small><strong>BCA · CGPA 7.20</strong><span>AVVM Sri Pushpam College · 2017–2020</span></div></div></div>
      </section>

      <section className="work-section section-pad" id="work">
        <SectionHeading eyebrow="02 / SELECTED WORK" title={<>Built to work<br/><span>in the real world.</span></>} text="A selection of web, mobile and enterprise applications from my professional experience."/>
        <div className="project-grid">{projects.map((p, i) => <motion.article className={`project-card project-card-${p.visual}`} key={p.no} onPointerMove={handlePointerTilt} onPointerLeave={resetPointerTilt} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .16 }} transition={{ duration: .55, delay: (i % 2) * .08 }}>
          <ProjectVisual type={p.visual}/><div className="project-info"><div className="project-kicker"><span>{p.no} / {p.type}</span><ArrowUpRight size={17}/></div><h3>{p.title}</h3><p>{p.description}</p><button className="project-detail-trigger" onClick={() => setActiveProject(p)}>View application details <ArrowUpRight size={14}/></button><div className="tag-list">{p.stack.map(s => <span key={s}>{s}</span>)}</div>{p.links && <div className="project-links">{p.links.map(link => <a href={link.href} key={link.label} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={13}/></a>)}</div>}</div>
        </motion.article>)}</div>
        <p className="small-note">*The resume lists “.NET / Electron (if used)” for the EXE project; confirm the exact desktop framework before publishing that detail.</p>
      </section>

      <section className="experience-section section-pad" id="experience">
        <SectionHeading eyebrow="03 / EXPERIENCE" title={<>The path so far<span>.</span></>} text="Professional roles and internship experience listed in my resume."/>
        <div className="timeline">{experience.map((e, i) => <motion.div className="timeline-item" key={e.company} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><div className="timeline-marker">{String(i + 1).padStart(2, '0')}</div><div className="timeline-content"><div className="timeline-top"><div><h3>{e.role}</h3><strong>{e.company}</strong><span>{e.place}</span></div><time>{e.date}</time></div><p>{e.detail}</p></div></motion.div>)}</div>
      </section>

      <section className="skills-section section-pad" id="skills">
        <SectionHeading eyebrow="04 / TOOLKIT" title={<>Tools I build<br/><span>with every day.</span></>} text="Technologies and platforms identified in my resume."/>
        <div className="skills-grid">{skillGroups.map((g, i) => <div className="skill-card" key={g.title}><div className="skill-icon"><g.icon size={19}/></div><span className="skill-index">0{i+1}</span><h3>{g.title}</h3><div className="tag-list">{g.items.map(x => <span key={x}>{x}</span>)}</div></div>)}</div>
      </section>

      <section className="other-work section-pad">
        <span className="eyebrow">05 / MORE EXPERIENCE</span><h2>Beyond the featured projects.</h2>
        <div className="other-grid"><div><strong>Spacerivers Help Documentation</strong><span>Storyboard Developer · Articulate, Rise360, Canva</span></div><div><strong>DMRC Learning Management System</strong><span>Storyboard Developer · Articulate, Rise360, Canva</span></div><div><strong>School Website UI Development</strong><span>Front-End Developer · React.js, TypeScript, HTML, CSS, Bootstrap</span></div><div><strong>Marketing Landing Pages</strong><span>Front-End Developer · HTML, CSS, JavaScript, React.js, MUI, SLDS, Tailwind CSS</span></div></div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <span className="eyebrow">06 / CONTACT</span><h2>Have a good idea?<br/><em>Let's build it.</em></h2><p>Interested in connecting about web, mobile or full stack development.</p>
        <a className="contact-email" href="mailto:harivengatesan74@gmail.com">harivengatesan74@gmail.com <ArrowUpRight/></a>
        <div className="contact-links"><a href="tel:+917639110331">+91 76391 10331</a><a href="https://www.linkedin.com/in/hariharan-vengatesan" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={14}/></a></div>
      </section>
    </main>
    {activeProject && <div className="project-modal-backdrop" onClick={() => setActiveProject(null)}>
      <motion.section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }}>
        <button className="project-modal-close" onClick={() => setActiveProject(null)} aria-label="Close project details"><X size={19}/></button>
        <ProjectVisual type={activeProject.visual}/>
        <div className="project-modal-content"><span className="eyebrow">{activeProject.no} / {activeProject.type}</span><h2 id="project-modal-title">{activeProject.title}</h2><p className="project-modal-description">{activeProject.description}</p>
          {activeProject.highlights && <div className="project-modal-block"><h3>Application scope</h3><ul>{activeProject.highlights.map((item) => <li key={item}>{item}</li>)}</ul></div>}
          <div className="project-modal-block"><h3>Technologies</h3><div className="tag-list">{activeProject.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
          {activeProject.links && <div className="project-modal-block"><h3>Application links</h3><div className="project-modal-links">{activeProject.links.map((link) => <a href={link.href} key={link.label} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={15}/></a>)}</div></div>}
        </div>
      </motion.section>
    </div>}
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">H<span>.</span></span><span>HARIHARAN V<small>FULL STACK DEVELOPER</small></span></a><span>DESIGNED & BUILT WITH REACT</span><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} HARIHARAN V</span></footer>
  </div>;
}

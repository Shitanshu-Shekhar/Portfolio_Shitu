import { useEffect, useRef, useState } from 'react';
import ContactForm from './components/ContactForm.jsx';
import HiringDialog from './components/HiringDialog.jsx';
import ProjectDialog from './components/ProjectDialog.jsx';
import ProjectPreview from './components/ProjectPreview.jsx';
import Certifications from './components/Certifications.jsx';
import CodingAchievements from './components/CodingAchievements.jsx';
import { certifications, education, navItems, opportunityEmail, profile, projects, resumeUrl, skills } from './data.js';

const roles = ['Java developer', 'MERN stack developer', 'problem solver'];

function Logo({ compact = false }) {
  return <a className={`logo${compact ? ' logo-compact' : ''}`} href="#home" aria-label="Shitanshu Shekhar, home">SS<span>.</span></a>;
}

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '↘'}</span>;
}

function SocialIcon({ name }) {
  if (name === 'Codeforces') return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="11" width="5" height="10" rx="1" fill="#f6c34a" /><rect x="9.5" y="5" width="5" height="16" rx="1" fill="#619cdd" /><rect x="16" y="8" width="5" height="13" rx="1" fill="#ed6868" /></svg>;
  if (name === 'GeeksforGeeks') return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11.8 7.4C8.3 3.5 2 6.7 2 12s6.3 8.5 9.8 4.6M12.2 7.4C15.7 3.5 22 6.7 22 12s-6.3 8.5-9.8 4.6M9 9.5H6.5a2.5 2.5 0 0 0 0 5H9v-3H7.5m7.5-2h2.5a2.5 2.5 0 0 1 0 5H15v-3h1.5" fill="none" stroke="#69b98a" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  const paths = {
    GitHub: 'M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.07c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.11.08 1.69 1.14 1.69 1.14.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.14-3-.11-.28-.49-1.42.11-2.95 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.6 1.53.22 2.67.11 2.95.71.78 1.14 1.78 1.14 3 0 4.29-2.61 5.24-5.1 5.52.4.35.75 1.02.75 2.06V22c0 .3.2.64.76.53A11.1 11.1 0 0 0 12 .9Z',
    LinkedIn: 'M5.3 8.5h3.1V19H5.3V8.5Zm1.55-5.2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM10.7 8.5h3v1.44h.04a3.3 3.3 0 0 1 2.96-1.63c3.17 0 3.75 2.08 3.75 4.78V19h-3.1v-5.24c0-1.25-.02-2.86-1.74-2.86-1.75 0-2.02 1.36-2.02 2.77V19H10.7V8.5Z',
    LeetCode: 'm14.8 3.2-7 6.8a3.1 3.1 0 0 0 0 4.4l3.8 3.7a3.1 3.1 0 0 0 4.3 0l2.4-2.3 1.5 1.5-2.4 2.3a5.3 5.3 0 0 1-7.4 0l-3.8-3.7a5.3 5.3 0 0 1 0-7.5l7.1-6.8 1.5 1.6ZM11 11h9v2.2h-9V11Z',
  };
  const colors = { GitHub: '#b9a2ff', LinkedIn: '#4da5ed', LeetCode: '#ffb428' };
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill={colors[name] || 'currentColor'} d={paths[name]} />{name === 'LeetCode' && <path fill="#ff7900" d="M11 11h9v2.2h-9z" />}</svg>;
}

function Header({ activeSection, onHire }) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false);
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <Logo />
      <button className={`menu-toggle${menuOpen ? ' active' : ''}`} type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen((open) => !open)}>
        <span /><span />
      </button>
      <nav id="primary-nav" className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
        {navItems.map(([label, id]) => <a key={id} className={activeSection === id ? 'active' : ''} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <button className="header-cta" type="button" onClick={onHire}>Hire Me <Arrow diagonal /></button>
    </header>
  );
}

function ProfilePortrait() {
  return (
    <figure className="hero-art">
      <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
      <div className="portrait-backdrop" />
      <img className="profile-photo" src="/assets/profile-optimized.jpg" alt="Shitanshu Shekhar at Chandigarh University" width="1000" height="1200" fetchPriority="high" />
      <figcaption className="portrait-caption"><span className="availability-dot" /> OPEN TO INTERNSHIPS</figcaption>
      <span className="portrait-tag portrait-tag-code">&lt; build / learn / repeat &gt;</span>
    </figure>
  );
}

function Hero({ roleIndex, onHire }) {
  return (
    <section id="home" className="hero section-wrap">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">HI, I’M</p>
        <h1>Shitanshu<br />Shekhar<span className="orange-dot">.</span></h1>
        <p className="hero-title-accent">Aspiring Software Engineer</p>
        <p className="hero-role"><span key={roles[roleIndex]} className="role-swap">{roles[roleIndex]}</span> <i>·</i> DSA enthusiast</p>
        <p className="hero-intro">I build thoughtful full-stack applications and love turning hard problems into useful software. Currently studying Computer Science Engineering at Chandigarh University and looking for an opportunity to grow as an engineer.</p>
        <div className="hero-actions"><button className="button button-primary" type="button" onClick={onHire}>Hire Me <Arrow diagonal /></button><a className="button button-outline" href={resumeUrl} download="Shitanshu_Shekhar_Resume.pdf">Download resume <span className="download-icon">↓</span></a><a className="button button-outline" href={resumeUrl} target="_blank" rel="noopener noreferrer">View resume <Arrow diagonal /></a></div>
        <div className="hero-socials" aria-label="Social profiles">{[['GitHub', profile.github], ['LinkedIn', profile.linkedin], ['LeetCode', profile.leetcode], ['Codeforces', profile.codeforces], ['GeeksforGeeks', profile.geeksforgeeks]].map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} data-tooltip={name}><SocialIcon name={name} /></a>)}</div>
        <div className="hero-metrics"><div><b>600<span>+</span></b><small>PROBLEMS SOLVED</small></div><div><b>{String(projects.length).padStart(2, '0')}</b><small>LIVE PROJECTS</small></div><div><b>8.32</b><small>CGPA</small></div></div>
      </div>
      <ProfilePortrait />
      <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      <span className="hero-index">01 — 08</span>
    </section>
  );
}

function AnimatedStat({ value, suffix = '', label, decimals = 0 }) {
  const [shown, setShown] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || started) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setStarted(true);
      observer.disconnect();
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) { setShown(value); return; }
      const start = performance.now();
      const duration = 1200;
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setShown(value * eased);
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [started, value]);

  return <div className="stat-card" ref={ref}><strong>{shown.toFixed(decimals)}<span>{suffix}</span></strong><span>{label}</span></div>;
}

function SectionTitle({ label, title, accent, number }) {
  return <div className="section-title reveal"><p className="eyebrow">{number} / {label}</p><h2>{title}<br /><span>{accent}</span></h2></div>;
}

function About() {
  return (
    <section id="about" className="about section-wrap section-pad">
      <SectionTitle number="01" label="A LITTLE ABOUT ME" title="Curiosity," accent="meet craft." />
      <div className="about-copy reveal"><p className="lead">I’m a Computer Science Engineering student at Chandigarh University with a strong foundation in Java, data structures and algorithms, and full-stack development.</p><p>I like taking an idea from a rough sketch to a useful product. My projects have let me explore authentication, APIs, analytics, and the decisions that make an interface feel intuitive. Outside of building, I’m usually working through a coding problem or strengthening my core CS fundamentals.</p><p className="location-line"><span>⌖</span> ARA, BIHAR, INDIA <i>/</i> OPEN TO SOFTWARE ENGINEERING INTERNSHIPS</p>
        <div className="stats-grid"><AnimatedStat value={600} suffix="+" label={<>problems solved<br />on LeetCode</>} /><AnimatedStat value={projects.length} label={<>live applications<br />built and deployed</>} /><AnimatedStat value={8.32} decimals={2} label={<>CGPA<br />Chandigarh University</>} /></div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills section-wrap section-pad">
      <SectionTitle number="02" label="WHAT I WORK WITH" title="Tools of" accent="the trade." />
      <div className="skills-grid">{skills.map((group) => <article className="skill-card reveal" key={group.title}><div className="skill-card-top"><span>{group.icon}</span><i>✳</i></div><h3>{group.title}</h3><div className="skill-pills">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div>
    </section>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article id={`project-${project.id}`} className={`project-card project-${project.id} reveal`}>
      <div className="project-preview-wrap"><ProjectPreview projectId={project.id} /><span className="preview-orb" /></div>
      <div className="project-info"><div className="project-meta"><span>{project.number} / {project.category}</span><span>{project.label || '2026'}</span></div><h3>{project.title}</h3>{project.tagline && <p className="project-tagline">{project.tagline}</p>}<p>{project.description}</p>
        <div className="tag-list">{(project.cardStack || project.stack).map((tech) => <span key={tech}>{tech}</span>)}</div>
        <div className="project-actions"><a className="text-link" href={project.url} target="_blank" rel="noreferrer">Visit live project <Arrow diagonal /></a>{project.repository && <a className="text-link" href={project.repository} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>}<button className="details-link" type="button" onClick={() => onOpen(project)}>Explore details <span>＋</span></button></div>
      </div>
    </article>
  );
}

function Projects({ onOpen }) {
  return (
    <section id="projects" className="projects section-wrap section-pad">
      <div className="section-title section-title-wide reveal"><div><p className="eyebrow">03 / SELECTED WORK · 2025—26</p><h2>Built to be<br /><span>useful.</span></h2></div><p className="heading-note">Real applications, real questions, and a chance to build something that matters.</p></div>
      <div className="project-list">{projects.map((project) => <ProjectCard key={project.id} project={project} onOpen={onOpen} />)}</div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="journey section-wrap section-pad">
      <SectionTitle number="04" label="THE FOUNDATION" title="Always" accent="learning." />
      <div className="journey-content reveal"><div className="education-list">{education.map((item) => <article className="education-item" key={item.title}><div className="education-date">{item.date}{item.current ? <span>IN PROGRESS</span> : null}</div><div><h3>{item.title}</h3><p>{item.institution} <i>·</i> <b>{item.result}</b></p></div></article>)}</div>
        <div className="cert-list"><p className="eyebrow">CERTIFICATIONS</p><a className="gallery-link" href="#certifications">Explore {certifications.length} certificate images <Arrow diagonal /></a></div>
      </div>
    </section>
  );
}

function Profiles() {
  const links = [
    { icon: <SocialIcon name="LeetCode" />, title: 'LeetCode', note: '600+ problems solved', url: profile.leetcode },
    { icon: <SocialIcon name="GitHub" />, title: 'GitHub', note: 'Projects & code', url: profile.github },
    { icon: <SocialIcon name="LinkedIn" />, title: 'LinkedIn', note: 'Let’s connect', url: profile.linkedin },
    { icon: <SocialIcon name="Codeforces" />, title: 'Codeforces', note: 'Competitive programming', url: profile.codeforces },
    { icon: <SocialIcon name="GeeksforGeeks" />, title: 'GeeksforGeeks', note: 'Coding practice', url: profile.geeksforgeeks },
  ];
  return <section className="profiles section-wrap section-pad"><div className="profile-copy reveal"><p className="eyebrow">07 / OUTSIDE THE EDITOR</p><h2>Find me<br /><span>around.</span></h2><p>Learning in public, one problem and one project at a time.</p></div><div className="profile-links reveal">{links.map((link) => <a href={link.url} target="_blank" rel="noreferrer" key={link.title}><span className="profile-icon">{link.icon}</span><span className="profile-label"><b>{link.title}</b><small>{link.note}</small></span><span className="profile-arrow">↗</span></a>)}</div></section>;
}

function Contact() {
  return (
    <section id="contact" className="contact section-wrap section-pad">
      <div className="contact-copy reveal"><p className="eyebrow">08 / HAVE A GOOD ONE IN MIND?</p><h2>Let’s make<br />something <span>matter.</span></h2><p>I’m open to software engineering internships and thoughtful collaborations. Tell me what you’re working on.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <Arrow diagonal /></a><a className="contact-phone" href={opportunityEmail}>Email me about an opportunity <Arrow diagonal /></a><a className="contact-phone" href="tel:+918210925990">{profile.phone}</a><span className="contact-place"><i /> ARA, BIHAR, INDIA</span></div>
      <ContactForm />
    </section>
  );
}

function usePortfolioEffects() {
  const [activeSection, setActiveSection] = useState('home');
  const [roleIndex, setRoleIndex] = useState(0);
  const progressRef = useRef(null);

  useEffect(() => {
    const targets = [...document.querySelectorAll('.reveal')];
    if (!('IntersectionObserver' in window)) {
      targets.forEach((element) => element.classList.add('visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-22% 0px -58% 0px', threshold: [0, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles.length), 2800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    function updateProgress() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${fraction})`;
    }
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return { activeSection, roleIndex, progressRef };
}

export default function App() {
  const { activeSection, roleIndex, progressRef } = usePortfolioEffects();
  const [selectedProject, setSelectedProject] = useState(null);
  const [hiringOpen, setHiringOpen] = useState(false);
  const year = new Date().getFullYear();

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <Header activeSection={activeSection} onHire={() => setHiringOpen(true)} />
      <main>
        <Hero roleIndex={roleIndex} onHire={() => setHiringOpen(true)} />
        <About />
        <Skills />
        <Projects onOpen={setSelectedProject} />
        <Journey />
        <Certifications items={certifications} />
        <CodingAchievements profileUrl={profile.leetcode} />
        <Profiles />
        <Contact />
      </main>
      <footer className="site-footer section-wrap"><Logo compact /><span>Designed &amp; built by Shitanshu Shekhar</span><span>© {year} · Made with curiosity</span><a href="#home" aria-label="Back to top">Back to top ↑</a></footer>
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
      {hiringOpen && <HiringDialog onClose={() => setHiringOpen(false)} />}
    </>
  );
}

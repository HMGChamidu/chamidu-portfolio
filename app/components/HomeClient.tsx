'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { IconType } from 'react-icons';

import {

  SiJavascript,
  SiTypescript,
  SiSpringboot,
  SiNodedotjs,
  SiExpress,
  SiReact,
  SiDocker,
  SiTerraform,
  SiLinux,
  SiGit,
  SiGithub,
  SiPostgresql,
  SiMysql,
  SiMongodb,
} from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa6';

import {
  FiSmartphone,
  FiServer,
  FiShield,
  FiKey,
} from 'react-icons/fi';
import SystemStatus from '../SystemStatus';
import ProjectsSection from './ProjectsSection';
import type { ProjectSummary } from '@/app/sanity/types';

type SkillItem = {
  name: string;
  icon: IconType;
};

const skillGroups: {
  title: string;
  items: SkillItem[];
}[] = [
  {
    title: 'Full-stack development',
    items: [
      { name: 'Java', icon: FaJava },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress },
      { name: 'React', icon: SiReact },
      { name: 'React Native', icon: FiSmartphone },
    ],
  },
  {
    title: 'DevOps & cloud',
    items: [
      { name: 'AWS', icon: FaAws },
      { name: 'Docker', icon: SiDocker },
      { name: 'Docker Compose', icon: SiDocker },
      { name: 'Terraform', icon: SiTerraform },
      { name: 'Linux', icon: SiLinux },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
    ],
  },
  {
    title: 'Data & security',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'REST APIs', icon: FiServer },
      { name: 'JWT', icon: FiShield },
      { name: 'OAuth2', icon: FiKey },
    ],
  },
];

function ArrowUpRight() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home({ projects }: { projects: ProjectSummary[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [heroHoveredIndex, setHeroHoveredIndex] = useState<number | null>(null);



  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Cursor lighting is enabled only on devices with a precise hover pointer.
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    const handlePointerMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  useEffect(() => {
  let animationFrame = 0;

  const updateScrollUI = () => {
    if (animationFrame) return;

    animationFrame = window.requestAnimationFrame(() => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

      setScrollProgress(Math.min(100, Math.max(0, progress)));

      const activationPoint =
        window.scrollY + window.innerHeight * 0.35;

      const sectionIds = ['work', 'about', 'experience', 'contact'];

      let currentSection: string | null = null;

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top + window.scrollY <= activationPoint
        ) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
      animationFrame = 0;
    });
  };

  updateScrollUI();

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI);

  return () => {
    window.removeEventListener('scroll', updateScrollUI);
    window.removeEventListener('resize', updateScrollUI);

    if (animationFrame) {
      window.cancelAnimationFrame(animationFrame);
    }
  };
}, []);

  return (
    <main>
      <div className="scroll-progress" aria-hidden="true">
  <span
    className="scroll-progress-fill"
    style={{ transform: `scaleX(${scrollProgress / 100})` }}
  />
</div>
      <div className="cursor-glow" aria-hidden="true" />
      <header className="site-header">
        <a
  href="#top"
  className="brand"
  onClick={closeMenu}
  aria-label="Chamidu Sandeepa home"
>
  <span className="brand-name">
    <span>C</span>hamidu <span>S</span>andeepa<span>.</span>
  </span>

  <span className="brand-role">
    DEVOPS ENGINEER <i>×</i> FULL-STACK DEVELOPER
  </span>
</a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          <a
  href="#work"
  onClick={closeMenu}
  className={activeSection === 'work' ? 'nav-active' : ''}
>
  Work <span>01</span>
</a>

<a
  href="#about"
  onClick={closeMenu}
  className={activeSection === 'about' ? 'nav-active' : ''}
>
  About <span>02</span>
</a>

<a
  href="#experience"
  onClick={closeMenu}
  className={activeSection === 'experience' ? 'nav-active' : ''}
>
  Experience <span>03</span>
</a>

<a
  href="#contact"
  onClick={closeMenu}
  className={`nav-contact ${
    activeSection === 'contact' ? 'nav-active' : ''
  }`}
>
  Let&apos;s talk <ArrowUpRight />
</a>
        </nav>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-main">
          <p className="hero-kicker"><span className="status-dot" /> COMPUTING & INFORMATION SYSTEMS UNDERGRADUATE</p>
          <h1>Engineering<br /><span className="hero-with">with</span><span> intention.</span></h1>
          <div className="hero-bottom">
            <p className="hero-description">I build web applications, backend systems, and cloud-based solutions — connecting thoughtful engineering with real-world needs.</p>
            <div
              className="hero-actions"
              onMouseLeave={() => setHeroHoveredIndex(null)}
            >
              <a
                href="#work"
                className={`button ${heroHoveredIndex === null || heroHoveredIndex === 0 ? 'button-primary' : 'button-text'}`}
                onMouseEnter={() => setHeroHoveredIndex(0)}
              >
                Explore my work <ArrowUpRight />
              </a>
              <a
                href="/Chamidu_SandeepaCV.pdf"
                target="_blank"
                rel="noreferrer"
                className={`button ${heroHoveredIndex === 1 ? 'button-primary' : 'button-text'}`}
                onMouseEnter={() => setHeroHoveredIndex(1)}
              >
                Download CV <ArrowUpRight />
              </a>
              <a
                href="#contact"
                className={`button ${heroHoveredIndex === 2 ? 'button-primary' : 'button-text'}`}
                onMouseEnter={() => setHeroHoveredIndex(2)}
              >
                Get in touch <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
        <div className="hero-art" aria-label="Portrait surrounded by rotating technology rings">
          <div className="art-orbit orbit-outer" />
          <div className="art-orbit orbit-inner" />
          <div className="art-photo">
            <Image
              src="/chamidu-portrait.png"
              alt="Portrait of Chamidu Sandeepa"
              fill
              priority
              sizes="(max-width: 760px) 46vw, (max-width: 1050px) 42vw, 272px"
              className="art-photo-image"
            />
          </div>
          <div className="art-cross cross-one" /><div className="art-cross cross-two" />
          <div className="art-node node-one"><i /> API</div><div className="art-node node-two"><i /> CLOUD</div><div className="art-node node-three"><i /> CODE</div>
          <span className="art-coordinate">MATARA<br />SRI LANKA</span>
          <span className="art-index">FIG. 001 / SYSTEMS THINKING</span>
        </div>
        <div className="hero-foot"><span>BASED IN MATARA, SRI LANKA</span><span>SCROLL TO EXPLORE <b>↓</b></span><span>AVAILABLE FOR INTERNSHIPS <i className="status-dot" /></span></div>
      </section>

      <section className="focus-strip" aria-label="Engineering focus areas">
        <div className="focus-strip-inner">
          <p className="focus-strip-heading">ENGINEERING FOCUS <span>/ 03</span></p>
          <div className="focus-strip-items">
            <div className="focus-strip-item">
              <span className="focus-strip-number">01</span>
              <span className="focus-strip-name">DEVOPS ENGINEERING</span>
              <span className="focus-strip-arrow" aria-hidden="true">↗</span>
            </div>
            <div className="focus-strip-item">
              <span className="focus-strip-number">02</span>
              <span className="focus-strip-name">FULL-STACK DEVELOPMENT</span>
              <span className="focus-strip-arrow" aria-hidden="true">↗</span>
            </div>
            <div className="focus-strip-item">
              <span className="focus-strip-number">03</span>
              <span className="focus-strip-name">CLOUD SYSTEMS</span>
              <span className="focus-strip-arrow" aria-hidden="true">↗</span>
            </div>
          </div>
        </div>
      </section>

      <section className="work section-shell section-space" id="work">
        <div className="section-heading" data-reveal><div><p className="section-index">01 / SELECTED WORK</p><h2>Ideas into<br /><span>implementations.</span></h2></div><p className="section-note">A selection of projects, experiments, and engineering work that reflect what I enjoy building.</p></div>
        <ProjectsSection projects={projects} />
      </section>

      <section className="about section-shell section-space" id="about">
        <div className="section-heading" data-reveal><div><p className="section-index">02 / A LITTLE ABOUT ME</p><h2>Curious about systems.<br /><span>Focused on solutions.</span></h2></div><p className="section-note">A student of computing, a builder by practice, and always learning.</p></div>
        <div className="about-layout" data-reveal>
          <div className="about-statement"><span className="about-quote">“</span><p>I enjoy working across the software lifecycle — from designing backend systems and building user interfaces to exploring cloud infrastructure and deployment workflows.</p><div className="signature-line"><span>CHAMIDU SANDEEPA</span><span>MATARA, SRI LANKA</span></div></div>
          <div className="about-copy"><p>I’m an undergraduate in Computing and Information Systems at Sabaragamuwa University of Sri Lanka. My interests sit at the intersection of DevOps engineering and full-stack development.</p><p>I like understanding how the pieces fit together: how an application is designed, how its services communicate, how data is managed, and how the whole system can be deployed reliably.</p><p>Every project is an opportunity to learn, experiment, and become a better engineer.</p><a className="text-link" href="https://github.com/HMGChamidu" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight /></a></div>
        </div>
        <div className="skills-area" data-reveal><div className="skills-title"><p className="section-index">THE TOOLKIT</p><h3>Technologies I work with.</h3></div><div className="skills-groups">{skillGroups.map((group) => <div className="skill-group" key={group.title}><h4>{group.title}</h4><div className="tag-list">

          {group.items.map((skill) => {
  const SkillIcon = skill.icon;

  return (
    <span className="tag skill-tag" key={skill.name}>
      <SkillIcon
        className="skill-tag-icon"
        aria-hidden="true"
      />
      <span>{skill.name}</span>
    </span>
  );
})}

          </div></div>)}</div></div>
      </section>

      <section className="experience section-shell section-space" id="experience">
        <div className="section-heading" data-reveal><div><p className="section-index">03 / EXPERIENCE & EDUCATION</p><h2>Learning through<br /><span>doing.</span></h2></div><p className="section-note">Where I’m developing my engineering practice and building a foundation for what comes next.</p></div>
        <div className="timeline" data-reveal>
          <article className="timeline-item"><div className="timeline-date">AXCETRO</div><div className="timeline-content"><p className="eyebrow">EXPERIENCE</p><h3>DevOps Engineering &<br />Full-Stack Development</h3><p>My Axcetro experience has involved DevOps engineering and full-stack development, building my understanding of application development and software delivery.</p><div className="tag-list"><span className="tag">Full-stack development</span><span className="tag">DevOps engineering</span></div></div><span className="timeline-mark" /></article>
          <article className="timeline-item"><div className="timeline-date">EXPECTED 2028</div><div className="timeline-content"><p className="eyebrow">EDUCATION</p><h3>BSc (Hons) Computing &<br />Information Systems</h3><p>Sabaragamuwa University of Sri Lanka</p><div className="tag-list"><span className="tag">Computing</span><span className="tag">Information Systems</span></div></div><span className="timeline-mark" /></article>
        </div>
      </section>

      <section className="contact section-shell" id="contact" data-reveal>
        <div className="contact-top"><p className="section-index">04 / YOUR NEXT MOVE</p><span className="contact-orbit">✳</span></div>
        <h2>Let&apos;s build<br /><span>something meaningful.</span></h2>
        <div className="contact-bottom"><p>Open to internship opportunities, collaborations, and interesting projects. Have an idea or opportunity? Let’s connect.</p><a href="mailto:chamindusandeepa339@gmail.com" className="button button-dark">Start a conversation <ArrowUpRight /></a></div>
        <div className="contact-links"><a href="mailto:chamindusandeepa339@gmail.com">EMAIL <ArrowUpRight /></a><a href="https://www.linkedin.com/in/chamidu-sandeepa-431025311" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight /></a><a href="https://github.com/HMGChamidu" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight /></a></div>
      </section>

      <SystemStatus />
      <footer className="site-footer section-shell"><a href="#top" className="brand"><span>CS</span><i>.</i></a><span>© 2026 CHAMIDU SANDEEPA</span><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}

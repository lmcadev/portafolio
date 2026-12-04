import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Box,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Code2,
  GitFork,
  Globe2,
  Layers,
  Maximize2,
  Menu,
  Terminal,
  X,
} from 'lucide-react';
import { developerData } from '@/data/developerData';

const MONTHS_ES = {
  enero: 0,
  febrero: 1,
  marzo: 2,
  abril: 3,
  mayo: 4,
  junio: 5,
  julio: 6,
  agosto: 7,
  septiembre: 8,
  octubre: 9,
  noviembre: 10,
  diciembre: 11,
};

function parseMonthYear(text) {
  const normalized = text.trim().toLowerCase();
  if (normalized === 'presente' || normalized === 'actualidad') {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  }
  const parts = normalized.split(/\s+/);
  if (parts.length < 2) return null;
  const month = MONTHS_ES[parts[0]];
  const year = Number.parseInt(parts[1], 10);
  if (month === undefined || Number.isNaN(year)) return null;
  return { year, month };
}

function formatDuration(period, language) {
  const [startRaw, endRaw] = period.split('-');
  if (!startRaw || !endRaw) return '';
  const start = parseMonthYear(startRaw);
  const end = parseMonthYear(endRaw);
  if (!start || !end) return '';

  const totalMonths = Math.max(0, (end.year - start.year) * 12 + (end.month - start.month));
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];
  if (years > 0) {
    parts.push(
      language === 'en'
        ? `${years} ${years === 1 ? 'year' : 'years'}`
        : `${years} ${years === 1 ? 'año' : 'años'}`,
    );
  }
  if (months > 0) {
    parts.push(
      language === 'en'
        ? `${months} ${months === 1 ? 'month' : 'months'}`
        : `${months} ${months === 1 ? 'mes' : 'meses'}`,
    );
  }
  return parts.join(', ');
}

const navigation = [
  ['proyectos', 'Proyectos'],
  ['sobre-mi', 'Sobre mí'],
  ['experiencia', 'Experiencia'],
];

const ExternalLink = ({ href, children, ...props }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
    {children}
  </a>
);

const english = {
  'Proyectos': 'Projects',
  'Sobre mí': 'About',
  'Experiencia': 'Experience',
  'Hablemos': 'Let’s talk',
  'Saltar al contenido': 'Skip to content',
  'Hola, soy Luis Miguel Castañeda.': 'Hi, I’m Luis Miguel Castañeda.',
  'Ingeniero de software': 'Software engineer',
  'Conecto ideas, código y mundo real. Desarrollo aplicaciones y sistemas que simplifican procesos y resuelven problemas de negocio.':
    'I connect ideas, code, and the real world. I build applications and systems that simplify processes and solve business challenges.',
  'Explorar proyectos': 'Explore projects',
  'Trabajemos juntos': 'Let’s work together',
  'Proyectos seleccionados': 'Selected projects',
  'Productos, automatización e ideas convertidas en software.':
    'Products, automation, and ideas turned into software.',
  'Todos': 'All',
  'Explorar el proyecto': 'Case details',
  'Más código e ideas en GitHub': 'More code on GitHub',
  'Ingeniería con contexto': 'Engineering with context',
  'Entender el problema es el primer paso para escribir una buena solución.':
    'Understanding the problem is the first step toward writing a good solution.',
  'Mi trayectoria en investigación, desarrollo e industria aporta una perspectiva práctica: conectar la tecnología con los procesos y las personas que la utilizan.':
    'My background in research, development, and industry brings a practical perspective: connecting technology with the processes and people who use it.',
  'Conversemos sobre tu idea': 'Discuss your idea',
  'Experiencia que conecta': 'Experience that connects',
  'Formación académica': 'Academic background',
  'Aprendizaje continuo': 'Continuous learning',
  'La curiosidad también es parte del trabajo.': 'Curiosity is part of the job, too.',
  'Ver más formación': 'See more courses',
  '¿Construimos algo juntos?': 'Shall we build something together?',
  'Volver arriba': 'Back to top',
  'Proyecto privado': 'Private project',
  'Caso de estudio disponible bajo solicitud.': 'Case study available on request.',
  'Soy ingeniero de software con enfoque en desarrollo backend y aplicaciones full stack. Trabajo con Java, Spring Boot, Node.js y React para transformar necesidades de negocio en soluciones claras y mantenibles. Me interesan las arquitecturas de software, la automatización y la entrega continua; disfruto aprender, colaborar y llevar las ideas desde el diseño hasta el despliegue.':
    'I am a software engineer focused on backend development and full-stack applications. I work with Java, Spring Boot, Node.js, and React to turn business needs into clear, maintainable solutions. I am interested in software architecture, automation, and continuous delivery; I enjoy learning, collaborating, and taking ideas from design to deployment.',
  'Backend & arquitectura': 'Backend & architecture',
  'Frontend & experiencia': 'Frontend & experience',
  'Datos & persistencia': 'Data & persistence',
  'DevOps & calidad': 'DevOps & quality',
  'Pruebas unitarias': 'Unit testing',
  'Líder de proyectos de investigación y desarrollo': 'Research & development project lead',
  'Septiembre 2017 - Presente': 'September 2017 - Present',
  'Liderazgo de proyectos de I+D en tecnología láser industrial. Diseño de cadenas de producción, coordinación de equipos multidisciplinarios y desarrollo de software interno y plataformas de comercio electrónico.':
    'Leading R&D projects in industrial laser technology. Designing production lines, coordinating multidisciplinary teams, and developing internal software and e-commerce platforms.',
  'Gerente General': 'General Manager',
  'Enero 2016 - Septiembre 2017': 'January 2016 - September 2017',
  'Gestión de proyectos a medida, negociación con clientes y coordinación de importaciones y proveedores internacionales. Supervisión de equipos y procesos de calidad.':
    'Managing custom projects, client negotiations, imports, and international suppliers. Supervising teams and quality processes.',
  'Desarrollador web': 'Web developer',
  'Enero 2011 - Enero 2016': 'January 2011 - January 2016',
  'Desarrollo y mantenimiento de CMS y comercio electrónico. Creación de software de gestión interna, administración de bases de datos y elaboración de reportes.':
    'Developing and maintaining CMS and e-commerce solutions. Building internal management software, administering databases, and producing reports.',
  'Ingeniería de Software': 'Software Engineering',
  'Ingeniería de Sistemas': 'Systems Engineering',
  'Estudios parciales': 'Partial studies',
  'Diplomado en Ciencias de la Computación': 'Diploma in Computer Science',
  'Formación complementaria': 'Continuing education',
  'Visitar Auto3Draw': 'Visit Auto3Draw',
  'Visitar Facilum': 'Visit Facilum',
  'Vista principal': 'Main workspace',
  'Librería LED': 'LED library',
  'Interfaz de Auto3Draw para diseño paramétrico y modelado 3D en el navegador':
    'Auto3Draw interface for parametric design and browser-based 3D modeling',
  'Ampliar imagen': 'Enlarge image',
  'Cerrar visor': 'Close viewer',
  'Imagen anterior': 'Previous image',
  'Imagen siguiente': 'Next image',
  '// Construir con intención.': '// Build with intention.',
  'Resolver problemas': 'Solve problems',
  'Aprender y construir': 'Learn and build',
  'Interfaz': 'Interface',
  'Experiencias claras': 'Clear experiences',
  'Lógica y datos': 'Logic and data',
  'Despliegue': 'Deploy',
  'Entrega continua': 'Continuous delivery',
  'idea → código → solución': 'idea → code → solution',
  'Diseño. Desarrollo. Evolución.': 'Design. Development. Evolution.',
};

const projectEnglish = {
  Auto3Draw: [
    'Web CAD/CAM, 3D design & manufacturing',
    'A parametric design web platform for 3D signage and NeonFlex. It brings together 2D drawing, vectorization, browser-based 3D modeling, and manufacturing-ready exports.',
  ],
  ProducApp: [
    'Workshop & custom production management',
    'An app for workshops and small custom manufacturers. It organizes work orders by stages (design, cutting, assembly, and quality control), assigns tasks, tracks inventory and quotes, and attaches blueprints or photos with real-time progress.',
  ],
  Facilum: [
    'Management for restaurants, cafés & bars',
    'An all-in-one system for restaurants, coffee shops, and bars. It connects tables, kitchen, and checkout to prevent lost or duplicate orders, makes bill splitting simple, offers QR digital menus without reprinting, and displays promotions on TV screens.',
  ],
  Cotiz: [
    'AI-assisted quotations',
    'A software proposal that automates business quotations and uses artificial intelligence to generate unique designs.',
  ],
  'Chiller F18': [
    'Software & industry',
    'Control software for an F18 industrial chiller used with 500 W to 2000 W fiber lasers, connecting software, electronics, and industrial needs.',
  ],
};

function FuturisticBackground() {
  return (
    <div className="future-background" aria-hidden="true">
      <div className="orbit-field">
        <span className="orbit-ring ring-one" />
        <span className="orbit-ring ring-two" />
        <span className="orbit-ring ring-three" />
        {Array.from({ length: 8 }, (_, index) => (
          <i className="orbit-node" key={`node-${index}`} />
        ))}
      </div>
      <div className="data-streams">
        {Array.from({ length: 7 }, (_, index) => (
          <i key={`stream-${index}`} />
        ))}
      </div>
      <div className="particle-field">
        {Array.from({ length: 18 }, (_, index) => (
          <i key={`particle-${index}`} />
        ))}
      </div>
    </div>
  );
}

function ProjectSlideshow({ project, tr, onOpenLightbox }) {
  const images = project.images || [project.image];
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (images.length < 2 || paused) return undefined;
    const interval = window.setInterval(
      () => setActiveSlide((current) => (current + 1) % images.length),
      5000,
    );
    return () => window.clearInterval(interval);
  }, [images.length, paused]);

  return (
    <div
      className="project-slideshow"
      aria-label={project.title}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <button
        type="button"
        className="image-zoom-trigger"
        aria-label={`${tr('Ampliar imagen')}: ${project.title}`}
        onClick={() => onOpenLightbox(images, activeSlide, project.title)}
      >
        {images.map((image, index) => (
          <img
            key={image}
            className={`auto3draw-screenshot ${index === activeSlide ? 'active' : ''}`}
            src={image}
            alt={`${project.title} ${index + 1}`}
            loading={index === 0 ? 'eager' : 'lazy'}
            width="900"
            height="560"
          />
        ))}
        <span className="zoom-badge" aria-hidden="true">
          <Maximize2 size={15} />
        </span>
      </button>
      <div className="slideshow-controls" role="tablist" aria-label={project.title}>
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            role="tab"
            aria-selected={index === activeSlide}
            aria-label={`${project.title} ${index + 1}`}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectVisual({ project, tr, onOpenLightbox }) {
  if (project.images?.length) {
    return <ProjectSlideshow project={project} tr={tr} onOpenLightbox={onOpenLightbox} />;
  }
  if (project.image) {
    return (
      <button
        type="button"
        className="image-zoom-trigger"
        aria-label={`${tr('Ampliar imagen')}: ${project.title}`}
        onClick={() => onOpenLightbox([project.image], 0, project.title)}
      >
        <img
          className={project.title === 'Auto3Draw' ? 'auto3draw-screenshot' : ''}
          src={project.image}
          alt={project.title}
          loading="lazy"
          width="900"
          height="560"
        />
        <span className="zoom-badge" aria-hidden="true">
          <Maximize2 size={15} />
        </span>
      </button>
    );
  }

  return (
    <div className="project-spec-visual">
      <p className="project-spec-title">{project.title}</p>
      <dl className="project-spec-list">
        {project.details?.map((detail) => (
          <div key={detail.title}>
            <dt>{detail.title}</dt>
            <dd>{detail.description}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ProjectAccess({ project, tr }) {
  if (project.title === 'Auto3Draw' || project.title === 'Facilum') {
    const domain = project.link.replace(/^https?:\/\//, '').replace(/\/$/, '');
    return (
      <a
        className="project-access public-access"
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>
          <strong>{tr(`Visitar ${project.title}`)}</strong>
          {domain}
        </span>
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    );
  }

  return (
    <p className="project-access">
      <span>
        <strong>{tr('Proyecto privado')}</strong>
        {tr('Caso de estudio disponible bajo solicitud.')}
      </span>
    </p>
  );
}

function ImageLightbox({ lightbox, onClose, onNavigate, tr }) {
  const { images, index, title } = lightbox;
  const hasMultiple = images.length > 1;

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (hasMultiple && event.key === 'ArrowLeft') onNavigate(-1);
      if (hasMultiple && event.key === 'ArrowRight') onNavigate(1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [hasMultiple, onClose, onNavigate]);

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox-header">
        <span className="lightbox-title">{title}</span>
        {hasMultiple && (
          <span className="lightbox-counter">
            {index + 1} / {images.length}
          </span>
        )}
        <button
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label={tr('Cerrar visor')}
          autoFocus
        >
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="lightbox-stage">
        {hasMultiple && (
          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            onClick={() => onNavigate(-1)}
            aria-label={tr('Imagen anterior')}
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
        )}

        <img
          className="lightbox-image"
          src={images[index]}
          alt={`${title} ${index + 1}`}
        />

        {hasMultiple && (
          <button
            type="button"
            className="lightbox-nav lightbox-next"
            onClick={() => onNavigate(1)}
            aria-label={tr('Imagen siguiente')}
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

export default function ResumePage() {
  const { personal, about, skills, experience, education, course, portfolio } = developerData;
  const detectedLanguage =
    typeof navigator !== 'undefined' && !navigator.language.toLowerCase().startsWith('es')
      ? 'en'
      : 'es';
  const [language, setLanguage] = useState(detectedLanguage);
  const [filter, setFilter] = useState('Todos');
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (images, index, title) => setLightbox({ images, index, title });
  const closeLightbox = () => setLightbox(null);
  const navigateLightbox = (delta) =>
    setLightbox((current) => {
      if (!current) return null;
      const nextIndex = (current.index + delta + current.images.length) % current.images.length;
      return { ...current, index: nextIndex };
    });

  const tr = (value) => (language === 'en' ? english[value] || value : value);
  const categories = ['Todos', ...new Set(portfolio.map((project) => project.category))];
  const visibleProjects = portfolio.filter(
    (project) => filter === 'Todos' || project.category === filter,
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    setFilter('Todos');
  }, [language]);

  return (
    <>
      <Helmet>
        <title>{`${personal.name} | ${language === 'en' ? 'Software engineer' : personal.title}`}</title>
        <meta
          name="description"
          content={tr(
            'Conecto ideas, código y mundo real. Desarrollo aplicaciones y sistemas que simplifican procesos y resuelven problemas de negocio.',
          )}
        />
      </Helmet>

      <FuturisticBackground />
      <a className="skip-link" href="#contenido">
        {tr('Saltar al contenido')}
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a href="#inicio" className="brand" aria-label="lmcadev">
            lmca<span>dev</span><b>.</b>
          </a>

          <div className="header-actions">
            <button
              type="button"
              className="language-toggle"
              onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
              aria-label={language === 'es' ? 'Switch to English' : 'Cambiar a español'}
            >
              <Globe2 size={15} aria-hidden="true" />
              <span>{language === 'es' ? 'EN' : 'ES'}</span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>

          <nav
            id="navigation"
            className={menuOpen ? 'navigation open' : 'navigation'}
            aria-label="Primary navigation"
          >
            {navigation.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {tr(label)}
              </a>
            ))}
            <a className="nav-contact" href="#contacto" onClick={() => setMenuOpen(false)}>
              {tr('Hablemos')}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <section className="shell hero" id="inicio">
          <div className="hero-copy">
            <p className="hero-name">{tr('Hola, soy Luis Miguel Castañeda.')}</p>
            <h1>{tr('Ingeniero de software')}</h1>
            <p className="hero-description">
              {tr(
                'Conecto ideas, código y mundo real. Desarrollo aplicaciones y sistemas que simplifican procesos y resuelven problemas de negocio.',
              )}
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#proyectos">
                {tr('Explorar proyectos')}
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a className="button secondary" href={`mailto:${personal.email}`}>
                {tr('Trabajemos juntos')}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-social">
              <ExternalLink href={personal.github}>
                <GitFork size={17} aria-hidden="true" />
                GitHub
                <ArrowUpRight size={13} aria-hidden="true" />
              </ExternalLink>
              <ExternalLink href={personal.linkedin}>
                <BriefcaseBusiness size={17} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={13} aria-hidden="true" />
              </ExternalLink>
            </div>
          </div>

          <div className="engineering-visual" aria-label="Software engineering workflow">
            <div className="visual-toolbar">
              <span>
                <i />
                <i />
                <i />
              </span>
              <span>engineering.workspace</span>
              <Code2 size={16} aria-hidden="true" />
            </div>
            <div className="workspace-body">
              <p className="code-comment">{tr('// Construir con intención.')}</p>
              <div className="code-line">
                <span>const</span> engineer = {'{'}
              </div>
              <div className="code-property">
                name: <em>'Luis Miguel'</em>,
              </div>
              <div className="code-property">
                focus: <em>'{tr('Resolver problemas')}'</em>,
              </div>
              <div className="code-property">
                mindset: <em>'{tr('Aprender y construir')}'</em>
              </div>
              <div className="code-line">{'};'}</div>
              <div className="architecture">
                <div>
                  <Layers size={24} aria-hidden="true" />
                  <span>{tr('Interfaz')}</span>
                  <small>{tr('Experiencias claras')}</small>
                </div>
                <span className="connector">↓</span>
                <div>
                  <Terminal size={24} aria-hidden="true" />
                  <span>Backend</span>
                  <small>{tr('Lógica y datos')}</small>
                </div>
                <span className="connector">↓</span>
                <div>
                  <Box size={24} aria-hidden="true" />
                  <span>{tr('Despliegue')}</span>
                  <small>{tr('Entrega continua')}</small>
                </div>
              </div>
              <p className="terminal-line">
                <span>❯</span> {tr('idea → código → solución')}
                <span className="cursor">_</span>
              </p>
            </div>
            <div className="visual-bottom">
              <span className="status-dot" /> {tr('Diseño. Desarrollo. Evolución.')}
              <span>01 — ∞</span>
            </div>
          </div>
        </section>

        <section className="shell section" id="proyectos">
          <div className="section-heading">
            <h2>{tr('Proyectos seleccionados')}</h2>
            <p>{tr('Productos, automatización e ideas convertidas en software.')}</p>
          </div>

          <div className="project-filters" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {tr(category)}
              </button>
            ))}
          </div>

          <p className="sr-only" aria-live="polite">
            {visibleProjects.length} projects
          </p>

          <div className="project-grid">
            {visibleProjects.map((project) => {
              const localized = projectEnglish[project.title];
              const subtitle =
                language === 'en' && localized ? localized[0] : project.subtitle || project.category;
              const description =
                language === 'en' && localized ? localized[1] : project.description;

              return (
                <article
                  className={`project-card ${project.featured ? 'featured' : ''}`}
                  key={project.title}
                >
                  {(project.images?.length || project.image) && (
                    <div
                      className={`project-image visual-${project.category.toLowerCase().replaceAll(' ', '-')}`}
                    >
                      <ProjectVisual project={project} tr={tr} onOpenLightbox={openLightbox} />
                    </div>
                  )}

                  <div className="project-content">
                    <p className="project-category">{subtitle}</p>
                    <div className="project-title">
                      <h3>{project.title}</h3>
                    </div>
                    <p className="project-description">{description}</p>

                    {project.tags.length > 0 && (
                      <ul className="tags" aria-label={`Technologies used in ${project.title}`}>
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    )}

                    {project.details && (
                      <details className="project-details">
                        <summary>{tr('Explorar el proyecto')}</summary>
                        <div>
                          {project.details.map((detail) => (
                            <div key={detail.title}>
                              <h4>{detail.title}</h4>
                              <p>{detail.description}</p>
                            </div>
                          ))}
                        </div>
                      </details>
                    )}

                    <ProjectAccess project={project} tr={tr} />
                  </div>
                </article>
              );
            })}
          </div>

          <ExternalLink className="text-link more-projects" href={personal.github}>
            <GitFork size={18} aria-hidden="true" />
            {tr('Más código e ideas en GitHub')}
            <ArrowUpRight size={16} aria-hidden="true" />
          </ExternalLink>
        </section>

        <section className="about-section" id="sobre-mi">
          <div className="shell section">
            <div className="section-heading">
              <h2>{tr('Ingeniería con contexto')}</h2>
              <p>
                {tr('Entender el problema es el primer paso para escribir una buena solución.')}
              </p>
            </div>

            <div className="about-grid">
              <div className="about-copy">
                <p>{tr(about)}</p>
                <p>
                  {tr(
                    'Mi trayectoria en investigación, desarrollo e industria aporta una perspectiva práctica: conectar la tecnología con los procesos y las personas que la utilizan.',
                  )}
                </p>
                <a className="button secondary" href={`mailto:${personal.email}`}>
                  {tr('Conversemos sobre tu idea')}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>

              <dl className="skill-list">
                {skills.map((skill) => (
                  <div className="skill-row" key={skill.category}>
                    <dt>
                      <h3>{tr(skill.category)}</h3>
                    </dt>
                    <dd>{skill.items.map(tr).join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="shell section" id="experiencia">
          <div className="section-heading">
            <h2>{tr('Experiencia que conecta')}</h2>
            <p>{tr('La curiosidad también es parte del trabajo.')}</p>
          </div>

          <div className="experience-list">
            {experience.map((job) => {
              const duration = formatDuration(job.period, language);
              return (
                <article className="experience-row" key={job.company}>
                  <div className="experience-period">
                    <span>{tr(job.period)}</span>
                    {duration && <span className="experience-duration">{duration}</span>}
                  </div>
                  <div>
                    <p className="company">{job.company}</p>
                    <h3>{tr(job.title)}</h3>
                    <p>{tr(job.description)}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="education-layout">
            <div>
              <h3 className="subsection-title">{tr('Formación académica')}</h3>
              {education.map((item) => (
                <div className="education-item" key={item.institution}>
                  <div>
                    <h4>{tr(item.degree)}</h4>
                    <p>{item.institution}</p>
                  </div>
                  <span>{tr(item.period)}</span>
                </div>
              ))}
            </div>

            <div>
              <h3 className="subsection-title">{tr('Aprendizaje continuo')}</h3>
              <div className="course-list">
                {course.slice(0, 4).map((item) => (
                  <div key={item.degree}>
                    <span>{tr(item.degree)}</span>
                    <small>
                      {tr(item.institution)}, {item.period}
                    </small>
                  </div>
                ))}
              </div>

              <details className="more-courses">
                <summary>{tr('Ver más formación')}</summary>
                <div className="course-list">
                  {course.slice(4).map((item) => (
                    <div key={item.degree}>
                      <span>{tr(item.degree)}</span>
                      <small>
                        {tr(item.institution)}, {item.period}
                      </small>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="shell contact-inner">
            <div>
              <h2>{tr('¿Construimos algo juntos?')}</h2>
              <a className="contact-email" href={`mailto:${personal.email}`}>
                {personal.email}
                <ArrowUpRight size={22} aria-hidden="true" />
              </a>
            </div>

            <div className="contact-social">
              <ExternalLink href={personal.github}>
                GitHub
                <ArrowUpRight size={16} aria-hidden="true" />
              </ExternalLink>
              <ExternalLink href={personal.linkedin}>
                LinkedIn
                <ArrowUpRight size={16} aria-hidden="true" />
              </ExternalLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="shell footer">
        <a href="#inicio" className="brand" aria-label="lmcadev">
          lmca<span>dev</span><b>.</b>
        </a>
        <p>
          {new Date().getFullYear()} {personal.name}
        </p>
        <a className="footer-top" href="#inicio">
          {tr('Volver arriba')}
          <ArrowUp size={16} aria-hidden="true" />
        </a>
      </footer>

      {lightbox && (
        <ImageLightbox
          lightbox={lightbox}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
          tr={tr}
        />
      )}
    </>
  );
}

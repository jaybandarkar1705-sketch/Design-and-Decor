import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { FeaturedProject } from '../types/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './FeaturedProjects.css';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('[data-featured-card]');
      if (!cards || cards.length === 0) return;

      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            delay: (idx % 2) * 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="featured-projects"
      aria-labelledby="featured-projects-heading"
    >
      <div className="container">
        <div className="featured-projects__header">
          <div className="featured-projects__header-copy">
            <span className="eyebrow">FEATURED PORTFOLIO</span>
            <h2
              id="featured-projects-heading"
              className="heading-editorial featured-projects__title"
            >
              A Glimpse Into <em>Our Work.</em>
            </h2>
          </div>
          <p className="featured-projects__disclaimer">
            Sample residence concepts presented as illustrative architectural demo studies.
          </p>
        </div>

        <div className="featured-projects__grid">
          {FEATURED_PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className={`featured-card ${index % 2 === 1 ? 'featured-card--offset' : ''}`}
              data-featured-card
            >
              <div className="featured-card__media">
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="featured-card__demo-pill">DEMO CONCEPT</span>
              </div>

              <div className="featured-card__body">
                <div className="featured-card__meta-row">
                  <span className="featured-card__index">0{index + 1}</span>
                  <span className="featured-card__category">{project.category}</span>
                </div>

                <h3 className="heading-editorial featured-card__title">{project.title}</h3>
                <p className="featured-card__description">{project.shortDescription}</p>

                <button
                  type="button"
                  className="featured-card__button"
                  onClick={() => setSelectedProject(project)}
                >
                  <span>View Project</span>
                  <span className="featured-card__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="project-modal__sheet" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="project-modal__close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project dossier"
            >
              CLOSE
            </button>

            <div className="project-modal__grid">
              <div className="project-modal__media">
                <img src={selectedProject.imageUrl} alt={selectedProject.imageAlt} />
              </div>

              <div className="project-modal__content">
                <span className="eyebrow">ILLUSTRATIVE DEMO PROJECT</span>
                <h3 id="project-modal-title" className="heading-editorial project-modal__title">
                  {selectedProject.title}
                </h3>
                <p className="project-modal__category">{selectedProject.category}</p>
                <p className="project-modal__narrative">{selectedProject.fullNarrative}</p>

                <dl className="project-modal__specs">
                  <div>
                    <dt>TYPOLOGY &amp; SCALE</dt>
                    <dd>{selectedProject.area}</dd>
                  </div>
                  <div>
                    <dt>DESIGN SCOPE</dt>
                    <dd>{selectedProject.scope}</dd>
                  </div>
                  <div>
                    <dt>MATERIAL PALETTE</dt>
                    <dd>{selectedProject.materials.join(' • ')}</dd>
                  </div>
                </dl>

                <div className="project-modal__actions">
                  <a
                    href="#contact"
                    className="btn-editorial btn-editorial--primary"
                    onClick={() => setSelectedProject(null)}
                  >
                    ENQUIRE ABOUT A SIMILAR SPACE
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

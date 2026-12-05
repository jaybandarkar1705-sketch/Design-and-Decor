import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Endless } from './Endless';
import { HERO_CORRIDOR_IMAGES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Hero.css';

export function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !contentRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const targets = contentRef.current?.querySelectorAll('[data-hero-reveal]');
      if (!targets || targets.length === 0) return;

      gsap.fromTo(
        targets,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 1.05,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.15,
        }
      );
    }, contentRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section id="home" className="hero" aria-label="Introduction">
      {/* 3D Z-axis Corridor Background Layer (decorative, non-blocking) */}
      <Endless images={HERO_CORRIDOR_IMAGES} durationSeconds={46} />

      {/* Center Soft Charcoal Vignette for Typography Readability */}
      <div className="hero__vignette" aria-hidden="true" />

      {/* Editorial Foreground Content */}
      <div className="container hero__container">
        <div ref={contentRef} className="hero__content">
          <div className="hero__identity" data-hero-reveal>
            <span className="hero__brand">DESIGN AND DECORE</span>
            <span className="hero__category">ARCHITECT AND INTERIOR DESIGN</span>
          </div>

          <h1 className="heading-editorial hero__title" data-hero-reveal>
            Spaces That Reflect <em>Your Story.</em>
          </h1>

          <p className="hero__description" data-hero-reveal>
            We transform ordinary spaces into extraordinary experiences through thoughtful
            architecture, timeless interiors, and purposeful design.
          </p>

          <div className="hero__actions" data-hero-reveal>
            <a href="#projects" className="btn-editorial btn-editorial--dark">
              EXPLORE OUR PROJECTS
            </a>
            <a href="#contact" className="btn-editorial btn-editorial--outline-dark">
              BOOK A CONSULTATION
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Caption */}
      <div className="hero__bottom">
        <div className="container hero__bottom-inner">
          <p className="hero__caption">ARCHITECTURE • INTERIOR DESIGN • DECOR</p>
          <a href="#gallery" className="hero__scroll-cue" aria-label="Scroll to selected works">
            <span className="hero__scroll-line" aria-hidden="true" />
            <span>SELECTED WORK</span>
          </a>
        </div>
      </div>
    </section>
  );
}

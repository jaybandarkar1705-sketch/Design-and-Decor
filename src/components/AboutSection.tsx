import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_IMAGE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const reveals = sectionRef.current?.querySelectorAll('[data-about-reveal]');
      if (reveals && reveals.length > 0) {
        gsap.fromTo(
          reveals,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      const photo = sectionRef.current?.querySelector('.about__image-frame img');
      if (photo) {
        gsap.fromTo(
          photo,
          { scale: 1.09 },
          {
            scale: 1,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.about__media-col',
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section ref={sectionRef} id="about" className="about" aria-labelledby="about-heading">
      <div className="container about__grid">
        <div className="about__media-col" data-about-reveal>
          <div className="about__image-frame">
            <img src={ABOUT_IMAGE.url} alt={ABOUT_IMAGE.alt} loading="lazy" decoding="async" />
          </div>
          <div className="about__caption-row">
            <span>STUDIO ETHOS</span>
            <span>PROPORTION • MATERIAL • LIGHT</span>
          </div>
        </div>

        <div className="about__content-col">
          <span className="eyebrow" data-about-reveal>
            ABOUT US
          </span>

          <h2 id="about-heading" className="heading-editorial about__title" data-about-reveal>
            We Believe Every Space Has <em>a Story.</em>
          </h2>

          <p className="about__lead" data-about-reveal>
            At Design and Decore, we believe great design goes beyond aesthetics. It is about
            creating meaningful environments that reflect individuality, enhance everyday living,
            and stand the test of time.
          </p>

          <p className="about__body" data-about-reveal>
            Working at the intersection of spatial architecture and tactile interior curation, our
            studio treats every residence and workspace as a quiet dialogue between natural light,
            honest raw materials, and the daily rituals of the people who inhabit them.
          </p>

          <div className="about__pillars" data-about-reveal>
            <div className="about__pillar">
              <span className="about__pillar-label">DISCIPLINE</span>
              <span className="about__pillar-value">Architecture &amp; Bespoke Interiors</span>
            </div>
            <div className="about__pillar">
              <span className="about__pillar-label">APPROACH</span>
              <span className="about__pillar-value">Restrained Luxury &amp; Spatial Clarity</span>
            </div>
            <div className="about__pillar">
              <span className="about__pillar-label">PORTFOLIO</span>
              <span className="about__pillar-value">Illustrative Demo Practice</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

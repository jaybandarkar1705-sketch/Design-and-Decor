import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_CHOOSE_IMAGE, WHY_CHOOSE_PILLARS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './WhyChooseSection.css';

gsap.registerPlugin(ScrollTrigger);

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('[data-why-item]');
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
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
    <section
      ref={sectionRef}
      id="philosophy"
      className="why-choose"
      aria-labelledby="why-choose-heading"
    >
      <div className="container why-choose__grid">
        <div className="why-choose__content">
          <span className="eyebrow" data-why-item>
            WHY DESIGN AND DECORE
          </span>

          <h2 id="why-choose-heading" className="heading-editorial why-choose__title" data-why-item>
            Design That Feels <em>Personal.</em>
          </h2>

          <div className="why-choose__list">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <article key={pillar.index} className="why-choose__item" data-why-item>
                <span className="why-choose__index">{pillar.index}</span>
                <div className="why-choose__item-body">
                  <h3 className="heading-editorial why-choose__item-title">{pillar.title}</h3>
                  <p className="why-choose__item-desc">{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="why-choose__media" data-why-item>
          <div className="why-choose__image-frame">
            <img
              src={WHY_CHOOSE_IMAGE.url}
              alt={WHY_CHOOSE_IMAGE.alt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="why-choose__caption">
            BESPOKE MATERIALITY — WARM WOOD, TRAVERTINE STONE &amp; SOFT DAYLIGHT
          </p>
        </div>
      </div>
    </section>
  );
}

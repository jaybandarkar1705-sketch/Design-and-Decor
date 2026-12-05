import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './ServicesSection.css';

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('[data-service-card]');
      if (!items || items.length === 0) return;

      gsap.fromTo(
        items,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services__grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section ref={sectionRef} id="services" className="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="services__header">
          <span className="eyebrow">OUR EXPERTISE</span>
          <h2 id="services-heading" className="heading-editorial services__title">
            Thoughtfully Designed. <em>Beautifully Executed.</em>
          </h2>
        </div>

        <div className="services__grid">
          {SERVICES.map((service) => (
            <article key={service.number} className="service-card" data-service-card>
              <div className="service-card__top">
                <span className="service-card__number">{service.number}</span>
                <span className="service-card__rule" aria-hidden="true" />
              </div>

              <h3 className="heading-editorial service-card__title">{service.title}</h3>
              <p className="service-card__description">{service.description}</p>

              <ul className="service-card__list">
                {service.deliverables.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

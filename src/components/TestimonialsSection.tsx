import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TESTIMONIALS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './TestimonialsSection.css';

gsap.registerPlugin(ScrollTrigger);

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('[data-testimonial-card]');
      if (!cards || cards.length === 0) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.testimonials__grid',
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
    <section
      ref={sectionRef}
      id="testimonials"
      className="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="testimonials__header">
          <div className="testimonials__header-left">
            <span className="eyebrow">PERSPECTIVES</span>
            <h2 id="testimonials-heading" className="heading-editorial testimonials__title">
              Words That <em>Inspire Us.</em>
            </h2>
          </div>
          <p className="testimonials__demo-note">
            Illustrative demo reflections crafted to showcase client presentation layout.
          </p>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((item) => (
            <blockquote key={item.id} className="testimonial-card" data-testimonial-card>
              <span className="testimonial-card__mark" aria-hidden="true">
                &ldquo;
              </span>
              <p className="testimonial-card__quote">{item.quote}</p>
              <footer className="testimonial-card__footer">
                <cite className="testimonial-card__author">{item.author}</cite>
                <span className="testimonial-card__context">{item.context}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

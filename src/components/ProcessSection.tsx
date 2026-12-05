import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './ProcessSection.css';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.process__timeline',
              start: 'top 78%',
              end: 'bottom 68%',
              scrub: 0.8,
            },
          }
        );
      }

      const steps = sectionRef.current?.querySelectorAll('[data-process-step]');
      if (steps && steps.length > 0) {
        gsap.fromTo(
          steps,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.process__timeline',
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
    <section ref={sectionRef} id="process" className="process" aria-labelledby="process-heading">
      <div className="container">
        <div className="process__header">
          <span className="eyebrow">DESIGN METHODOLOGY</span>
          <h2 id="process-heading" className="heading-editorial process__title">
            From Vision <em>to Reality.</em>
          </h2>
        </div>

        <div className="process__timeline">
          <div className="process__track" aria-hidden="true">
            <div ref={progressLineRef} className="process__track-fill" />
          </div>

          <div className="process__steps">
            {PROCESS_STEPS.map((step) => (
              <article key={step.number} className="process-step" data-process-step>
                <div className="process-step__marker">
                  <span className="process-step__dot" aria-hidden="true" />
                  <span className="process-step__code">
                    {step.number} — {step.title}
                  </span>
                </div>
                <p className="process-step__description">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

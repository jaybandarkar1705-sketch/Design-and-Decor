import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GalleryItem } from '../types/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './GalleryWall.css';

gsap.registerPlugin(ScrollTrigger);

interface GalleryWallProps {
  items: GalleryItem[];
  id?: string;
}

interface WallSlotConfig {
  bay: number;
  enterX: number;
  enterY: number;
  parallaxY: number;
  parallaxX: number;
}

const WALL_SLOTS: WallSlotConfig[] = [
  // Bay 1: Living & Timber (items 0..3)
  { bay: 0, enterX: -56, enterY: 42, parallaxY: -28, parallaxX: -10 },
  { bay: 0, enterX: 28, enterY: -46, parallaxY: 36, parallaxX: 6 },
  { bay: 0, enterX: 58, enterY: 44, parallaxY: 44, parallaxX: 12 },
  { bay: 0, enterX: -32, enterY: 58, parallaxY: -24, parallaxX: -8 },
  // Bay 2: Thresholds & Culinary (items 4..6)
  { bay: 1, enterX: -54, enterY: 48, parallaxY: 34, parallaxX: -10 },
  { bay: 1, enterX: -18, enterY: -42, parallaxY: -26, parallaxX: 6 },
  { bay: 1, enterX: 56, enterY: 42, parallaxY: 28, parallaxX: 12 },
  // Bay 3: Sanctuary, Dining & Villa (items 7..11)
  { bay: 2, enterX: -52, enterY: 44, parallaxY: -26, parallaxX: -8 },
  { bay: 2, enterX: 0, enterY: 56, parallaxY: 38, parallaxX: 8 },
  { bay: 2, enterX: 56, enterY: 38, parallaxY: -30, parallaxX: 10 },
  { bay: 2, enterX: -46, enterY: 48, parallaxY: 26, parallaxX: -10 },
  { bay: 2, enterX: 48, enterY: 48, parallaxY: -22, parallaxX: 10 },
  // Bay 4: Private Suites & Sky Residences (items 12..15)
  { bay: 3, enterX: -54, enterY: 42, parallaxY: 28, parallaxX: -10 },
  { bay: 3, enterX: 0, enterY: -38, parallaxY: -28, parallaxX: 0 },
  { bay: 3, enterX: 56, enterY: 44, parallaxY: 34, parallaxX: 12 },
  { bay: 3, enterX: 0, enterY: 58, parallaxY: -24, parallaxX: 0 },
];

const EXHIBITION_BAYS = [
  { code: 'EXHIBITION I', title: 'Living Volumes & Timber', slice: [0, 4] as const },
  { code: 'EXHIBITION II', title: 'Thresholds & Culinary Craft', slice: [4, 7] as const },
  { code: 'EXHIBITION III', title: 'Sanctuary, Dining & Villa', slice: [7, 12] as const },
  { code: 'EXHIBITION IV', title: 'Private Suites & Skyline', slice: [12, 16] as const },
];

export function GalleryWall({ items, id = 'gallery' }: GalleryWallProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activePlate, setActivePlate] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !wallRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const headerEls = sectionRef.current?.querySelectorAll('[data-gallery-header]');
      if (headerEls && headerEls.length > 0) {
        gsap.fromTo(
          headerEls,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      const bayEls = gsap.utils.toArray<HTMLElement>('.gallery-bay', wallRef.current);
      bayEls.forEach((bay) => {
        const rule = bay.querySelector<HTMLElement>('.gallery-bay__rule');
        const label = bay.querySelector<HTMLElement>('.gallery-bay__heading');
        const pieces = gsap.utils.toArray<HTMLElement>('.gallery-piece', bay);

        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.1,
              ease: 'power3.inOut',
              scrollTrigger: {
                trigger: bay,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        if (label) {
          gsap.fromTo(
            label,
            { opacity: 0, x: -24 },
            {
              opacity: 1,
              x: 0,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: bay,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        if (pieces.length > 0) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: bay,
              start: 'top 82%',
              once: true,
            },
          });

          pieces.forEach((piece, idx) => {
            const enterX = Number(piece.dataset.enterX || 0);
            const enterY = Number(piece.dataset.enterY || 44);
            const img = piece.querySelector<HTMLImageElement>('img');

            tl.fromTo(
              piece,
              { opacity: 0, x: enterX, y: enterY, scale: 0.86 },
              {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration: 1.05,
                ease: 'power3.out',
              },
              idx * 0.11
            );

            if (img) {
              tl.fromTo(
                img,
                { scale: 1.14 },
                {
                  scale: 1,
                  duration: 1.25,
                  ease: 'power2.out',
                },
                idx * 0.11
              );
            }
          });
        }
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px)', () => {
        const allPieces = gsap.utils.toArray<HTMLElement>('.gallery-piece', wallRef.current);
        allPieces.forEach((piece) => {
          const inner = piece.querySelector<HTMLElement>('.gallery-piece__parallax');
          const py = Number(piece.dataset.parallaxY || 0);
          const px = Number(piece.dataset.parallaxX || 0);
          if (!inner || (py === 0 && px === 0)) return;

          gsap.fromTo(
            inner,
            { y: -py, x: -px },
            {
              y: py,
              x: px,
              ease: 'none',
              scrollTrigger: {
                trigger: piece,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.15,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [items, prefersReducedMotion]);

  useEffect(() => {
    if (!activePlate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePlate(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePlate]);

  return (
    <section ref={sectionRef} id={id} className="gallery-wall" aria-labelledby="gallery-wall-heading">
      <div className="container">
        <div className="gallery-wall__header">
          <div className="gallery-wall__header-left">
            <span className="eyebrow" data-gallery-header>
              OUR SELECTED WORK
            </span>
            <h2 id="gallery-wall-heading" className="heading-editorial gallery-wall__title" data-gallery-header>
              Spaces Designed <em>to Inspire.</em>
            </h2>
          </div>

          <div className="gallery-wall__header-right" data-gallery-header>
            <p className="gallery-wall__description">
              Explore a collection of thoughtfully designed spaces where architecture, materials,
              lighting, textures, and creativity come together.
            </p>
            <span className="gallery-wall__exhibition-note">
              ARCHITECTURAL EXHIBITION WALL • ILLUSTRATIVE STUDIO STUDIES
            </span>
          </div>
        </div>

        <div ref={wallRef} className="gallery-wall__bays">
          {EXHIBITION_BAYS.map((bay) => {
            const [start, end] = bay.slice;
            const bayItems = items.slice(start, end);
            if (bayItems.length === 0) return null;

            return (
              <div key={bay.code} className="gallery-bay">
                <div className="gallery-bay__datum">
                  <div className="gallery-bay__heading">
                    <span className="gallery-bay__code">{bay.code}</span>
                    <span className="gallery-bay__title">{bay.title}</span>
                  </div>
                  <div className="gallery-bay__rule" aria-hidden="true" />
                </div>

                <div className="gallery-bay__canvas">
                  {bayItems.map((item, localIdx) => {
                    const globalIndex = start + localIdx;
                    const slotNum = globalIndex + 1;
                    const plateNumber = String(slotNum).padStart(2, '0');
                    const cfg = WALL_SLOTS[globalIndex] || WALL_SLOTS[0];

                    return (
                      <article
                        key={item.id}
                        className={`gallery-piece gallery-piece--slot-${slotNum}`}
                        data-enter-x={cfg.enterX}
                        data-enter-y={cfg.enterY}
                        data-parallax-y={cfg.parallaxY}
                        data-parallax-x={cfg.parallaxX}
                      >
                        <div className="gallery-piece__parallax">
                          <button
                            type="button"
                            className="gallery-piece__frame"
                            onClick={() => setActivePlate(item)}
                            aria-label={`Inspect ${item.projectName} — ${item.category}`}
                          >
                            <div
                              className={`gallery-piece__media gallery-piece__media--${item.orientation}`}
                            >
                              <img
                                src={item.url}
                                alt={item.alt}
                                loading="lazy"
                                decoding="async"
                              />

                              <span className="gallery-piece__plate-badge">
                                PL. {plateNumber}
                              </span>

                              <div className="gallery-piece__overlay">
                                <div className="gallery-piece__overlay-top">
                                  <span className="gallery-piece__plate">PLATE {plateNumber}</span>
                                  <span className="gallery-piece__category">{item.category}</span>
                                </div>

                                <div className="gallery-piece__overlay-bottom">
                                  <h3 className="gallery-piece__project">{item.projectName}</h3>
                                  <span className="gallery-piece__demo-tag">
                                    {item.locationLabel} • VIEW STUDY
                                  </span>
                                </div>
                              </div>
                            </div>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activePlate && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          onClick={() => setActivePlate(null)}
        >
          <div className="gallery-lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gallery-lightbox__close"
              onClick={() => setActivePlate(null)}
              aria-label="Close exhibition plate"
            >
              CLOSE
            </button>
            <div className="gallery-lightbox__image-wrap">
              <img src={activePlate.url} alt={activePlate.alt} />
            </div>
            <div className="gallery-lightbox__meta">
              <div>
                <span className="gallery-lightbox__category">{activePlate.category}</span>
                <h3 id="gallery-lightbox-title" className="heading-editorial gallery-lightbox__title">
                  {activePlate.projectName}
                </h3>
              </div>
              <p className="gallery-lightbox__note">
                {activePlate.locationLabel} — Illustrative exhibition study by DESIGN AND DECORE.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

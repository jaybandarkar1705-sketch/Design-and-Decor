import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { InteriorPhoto } from '../types/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Endless.css';

interface EndlessProps {
  images: InteriorPhoto[];
  durationSeconds?: number;
  className?: string;
}

interface CorridorSlot {
  side: -1 | 1;
  xFactor: number;
  yFactor: number;
  aspectType: 'landscape' | 'portrait' | 'editorial';
}

const CORRIDOR_SLOTS: CorridorSlot[] = [
  { side: -1, xFactor: -0.43, yFactor: -0.17, aspectType: 'landscape' },
  { side: 1, xFactor: 0.42, yFactor: 0.14, aspectType: 'portrait' },
  { side: -1, xFactor: -0.39, yFactor: 0.19, aspectType: 'editorial' },
  { side: 1, xFactor: 0.45, yFactor: -0.18, aspectType: 'landscape' },
  { side: -1, xFactor: -0.46, yFactor: -0.02, aspectType: 'portrait' },
  { side: 1, xFactor: 0.4, yFactor: 0.21, aspectType: 'editorial' },
  { side: -1, xFactor: -0.41, yFactor: -0.22, aspectType: 'landscape' },
  { side: 1, xFactor: 0.44, yFactor: -0.04, aspectType: 'portrait' },
  { side: -1, xFactor: -0.45, yFactor: 0.12, aspectType: 'editorial' },
  { side: 1, xFactor: 0.41, yFactor: -0.2, aspectType: 'landscape' },
  { side: -1, xFactor: -0.38, yFactor: -0.11, aspectType: 'portrait' },
  { side: 1, xFactor: 0.45, yFactor: 0.15, aspectType: 'editorial' },
  { side: -1, xFactor: -0.42, yFactor: 0.2, aspectType: 'landscape' },
  { side: 1, xFactor: 0.42, yFactor: -0.13, aspectType: 'portrait' },
  { side: -1, xFactor: -0.44, yFactor: -0.18, aspectType: 'editorial' },
  { side: 1, xFactor: 0.43, yFactor: 0.08, aspectType: 'landscape' },
];

const STATIC_FALLBACK_POSITIONS = [
  { x: '-40vw', y: '-18vh', scale: 0.84, opacity: 0.62 },
  { x: '40vw', y: '-16vh', scale: 0.86, opacity: 0.62 },
  { x: '-42vw', y: '20vh', scale: 0.9, opacity: 0.56 },
  { x: '41vw', y: '19vh', scale: 0.88, opacity: 0.56 },
  { x: '-31vw', y: '-27vh', scale: 0.58, opacity: 0.38 },
  { x: '31vw', y: '26vh', scale: 0.6, opacity: 0.38 },
];

function computeFrameOpacity(progress: number): number {
  // Smooth bell curve: fades in gently from deep warm-charcoal horizon, holds crisp, dissolves before camera clip
  if (progress < 0.18) {
    return gsap.utils.mapRange(0, 0.18, 0, 0.86, progress);
  }
  if (progress < 0.8) {
    return gsap.utils.mapRange(0.18, 0.8, 0.86, 0.94, progress);
  }
  if (progress < 0.96) {
    return gsap.utils.mapRange(0.8, 0.96, 0.94, 0, progress);
  }
  return 0;
}

export function Endless({ images, durationSeconds = 44, className = '' }: EndlessProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || images.length === 0) {
      return;
    }

    const containerEl = containerRef.current;
    const stageEl = stageRef.current;
    if (!containerEl || !stageEl) {
      return;
    }

    const total = images.length;
    const loopState = { progress: 0 };

    const getDepthBounds = () => {
      const width = containerEl.clientWidth || window.innerWidth;
      const height = containerEl.clientHeight || window.innerHeight;
      const isCompact = width < 640;
      const isTablet = width >= 640 && width < 1024;

      return {
        width,
        height,
        zFar: isCompact ? -1750 : isTablet ? -2200 : -2600,
        zNear: isCompact ? 340 : 460,
        spreadMultiplier: isCompact ? 0.86 : isTablet ? 0.94 : 1,
      };
    };

    let bounds = getDepthBounds();

    const updateLayout = () => {
      const { width, height, zFar, zNear, spreadMultiplier } = bounds;
      const zRange = zNear - zFar;

      for (let i = 0; i < total; i += 1) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const slot = CORRIDOR_SLOTS[i % CORRIDOR_SLOTS.length];
        const rawProgress = (i / total + loopState.progress) % 1;
        const t = rawProgress < 0 ? rawProgress + 1 : rawProgress;

        const z = zFar + t * zRange;
        const x = slot.xFactor * width * spreadMultiplier;
        const y = slot.yFactor * height;
        const opacity = computeFrameOpacity(t);

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(t * 100));
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      shiftXRef.current?.(-nx * 28);
      shiftYRef.current?.(-ny * 18);
    };

    const handleResize = () => {
      bounds = getDepthBounds();
      updateLayout();
    };

    let corridorTween: gsap.core.Tween | null = null;
    const shiftXRef: { current: gsap.QuickToFunc | null } = { current: null };
    const shiftYRef: { current: gsap.QuickToFunc | null } = { current: null };

    const ctx = gsap.context(() => {
      updateLayout();

      corridorTween = gsap.to(loopState, {
        progress: 1,
        duration: durationSeconds,
        ease: 'none',
        repeat: -1,
        onUpdate: updateLayout,
      });

      shiftXRef.current = gsap.quickTo(stageEl, 'x', { duration: 1.2, ease: 'power3.out' });
      shiftYRef.current = gsap.quickTo(stageEl, 'y', { duration: 1.2, ease: 'power3.out' });
    }, containerRef);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !corridorTween) return;
        if (entry.isIntersecting) {
          corridorTween.play();
        } else {
          corridorTween.pause();
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(containerEl);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      ctx.revert();
    };
  }, [images, durationSeconds, prefersReducedMotion]);

  if (prefersReducedMotion) {
    const fallbackImages = images.slice(0, STATIC_FALLBACK_POSITIONS.length);
    return (
      <div className={`endless endless--reduced ${className}`} aria-hidden="true">
        <div className="endless__static-stage">
          {fallbackImages.map((img, idx) => {
            const pos = STATIC_FALLBACK_POSITIONS[idx];
            return (
              <figure
                key={img.id}
                className="endless__static-card"
                style={{
                  transform: `translate3d(calc(-50% + ${pos.x}), calc(-50% + ${pos.y}), 0) scale(${pos.scale})`,
                  opacity: pos.opacity,
                }}
              >
                <img src={img.url} alt="" loading="eager" decoding="async" />
              </figure>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`endless ${className}`} aria-hidden="true">
      <div ref={stageRef} className="endless__stage">
        {images.map((img, index) => {
          const slot = CORRIDOR_SLOTS[index % CORRIDOR_SLOTS.length];
          const frameAspect =
            img.orientation === 'portrait'
              ? 'portrait'
              : slot.aspectType === 'editorial'
                ? 'editorial'
                : 'landscape';
          return (
            <div
              key={img.id}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              className={`endless__item endless__item--${frameAspect}`}
            >
              <div className="endless__frame">
                <img
                  src={img.url}
                  alt=""
                  loading={index < 8 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <div className="endless__frame-tint" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

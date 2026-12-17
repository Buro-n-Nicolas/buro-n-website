import {useEffect, useRef, useState} from 'react';
import type {Slide} from '../content';

// Bestaand en nieuw over elkaar: links bestaand, rechts nieuw; de schuif verplaatst de grens.
export function Compare({slide, lazy = true}: {slide: Slide; lazy?: boolean}) {
  const [pos, setPos] = useState(50);
  const frame = useRef<HTMLElement>(null);
  const touched = useRef(false);

  // Eén keer tonen dat je kan schuiven: 50 naar nieuw, naar bestaand en terug naar het midden.
  useEffect(() => {
    const el = frame.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const keys = [50, 82, 18, 50];
    const seg = 900;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const play = () => {
      const t0 = performance.now();
      const step = (t: number) => {
        if (touched.current) return;
        const k = (t - t0) / seg;
        const i = Math.floor(k);
        if (i >= keys.length - 1) {
          setPos(50);
          return;
        }
        const f = ease(k - i);
        setPos(Math.round((keys[i] + (keys[i + 1] - keys[i]) * f) * 10) / 10);
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          setTimeout(play, 350);
        }
      },
      {threshold: 0.6},
    );
    io.observe(el);
    const stop = () => {
      touched.current = true;
      cancelAnimationFrame(raf);
    };
    el.addEventListener('pointerdown', stop);
    el.addEventListener('keydown', stop);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerdown', stop);
      el.removeEventListener('keydown', stop);
    };
  }, []);
  const ratio = `${slide.w} / ${slide.h}`;
  return (
    <figure className="compare">
      <section
        ref={frame}
        className="compare__frame"
        style={{aspectRatio: ratio, maxWidth: `calc(86svh * ${slide.w} / ${slide.h})`, marginInline: 'auto', ['--pos' as string]: `${pos}%`}}>
        <img src={slide.before} alt={slide.beforeAlt} width={slide.w} height={slide.h} loading={lazy ? 'lazy' : undefined} decoding="async" />
        <img className="compare__after" src={slide.after} alt={slide.afterAlt} width={slide.w} height={slide.h} loading={lazy ? 'lazy' : undefined} decoding="async" />
        <span className="compare__line" aria-hidden="true" />
        <span className="compare__tag compare__tag--l" aria-hidden="true">Bestaand</span>
        <span className="compare__tag compare__tag--r" aria-hidden="true">Nieuw</span>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => {
            touched.current = true;
            setPos(Number(e.target.value));
          }}
          aria-label={`${slide.title}: schuif tussen bestaande en nieuwe toestand`}
          aria-valuetext={`${Math.round(pos)}% nieuw zichtbaar`}
        />
        <span className="compare__knob" aria-hidden="true">
          <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden="true">
            <path d="M6 1 1 6l5 5M14 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      </section>
      <figcaption>
        <span>{slide.caption}</span>
        <span>Schuif om te vergelijken</span>
      </figcaption>
    </figure>
  );
}

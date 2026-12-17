import {useState} from 'react';
import type {Slide} from '../content';

// Bestaand en nieuw over elkaar: links bestaand, rechts nieuw; de schuif verplaatst de grens.
export function Compare({slide, lazy = true}: {slide: Slide; lazy?: boolean}) {
  const [pos, setPos] = useState(50);
  const ratio = `${slide.w} / ${slide.h}`;
  return (
    <figure className="compare">
      <section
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
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`${slide.title}: schuif tussen bestaande en nieuwe toestand`}
          aria-valuetext={`${pos}% nieuw zichtbaar`}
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

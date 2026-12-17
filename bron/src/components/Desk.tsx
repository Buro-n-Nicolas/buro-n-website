import {useEffect, useRef} from 'react';
import {PROJECTS, SITE} from '../content';

// Het bureau: een afdruk van een project, het grondplan op papier en een EPB-fiche.
// Bij het eerste beeld schuiven de stukken één keer zacht op hun plaats.
export function Desk() {
  const ref = useRef<HTMLElement>(null);
  const p1 = PROJECTS[0];
  const p2 = PROJECTS[1];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-set');
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.add('is-set');
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className="hero__visual deskset" aria-label="Werk van Buro-N op het bureau">
      <a className="piece piece--print stock" href={p1.route} style={{['--i' as string]: 0}}>
        <img src={p1.cover.src} alt={p1.cover.alt} width={p1.cover.w} height={p1.cover.h} fetchPriority="high" decoding="async" />
        <span className="piece__cap">
          {p1.title}, {p1.place}
        </span>
      </a>
      <a className="piece piece--plan stock" href={p1.route} style={{['--i' as string]: 1}}>
        <img src={p1.slides[0].after} alt={p1.slides[0].afterAlt} width={p1.slides[0].w} height={p1.slides[0].h} decoding="async" />
        <span className="piece__cap">Grondplan nieuwe toestand, variant 2</span>
      </a>
      <a className="piece piece--card stock" href={p2.route} style={{['--i' as string]: 2}}>
        <span className="card__title">EPB-dossier</span>
        <span className="card__name">
          {p2.title}, {p2.place}
        </span>
        <span className="card__rows">
          <span>EPB</span>
          <b>Renovatie</b>
          <span>Ventilatie</span>
          <b>Systeem C</b>
          <span>Verslaggever</span>
          <b className="fig">{SITE.ep}</b>
        </span>
        <span className="pressed" aria-label="Status: opgeleverd">
          Opgeleverd
        </span>
      </a>
    </figure>
  );
}

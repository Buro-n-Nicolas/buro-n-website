import {useEffect, useRef} from 'react';
import {PROJECTS} from '../content';

// Eén project vertelt zichzelf bij het scrollen: bestaand plan, nieuw plan, sfeerbeelden.
// Het beeld blijft staan, de stappen wisselen. Zonder JS of met minder beweging: drie beelden onder elkaar.

const P = PROJECTS[0];
const S = P.slides[0];
const [OUT, KITCHEN] = [P.cover, P.photos[1]];
const STEPS = [
  {k: 'Bestaand', title: 'Het vertrekpunt', text: 'De bestaande woning, met energielabel C.', src: S.before, alt: S.beforeAlt, w: S.w, h: S.h, kind: 'sheet'},
  {k: 'Ontwerp', title: 'Een open leefhuis', text: 'Keuken, eethoek en zithoek rond de tuin en het zwembad (variant 2).', src: S.after, alt: S.afterAlt, w: S.w, h: S.h, kind: 'sheet'},
  {k: 'Sfeerbeeld buiten', title: 'Leven rond de tuin', text: 'De achtergevel opent zich naar het terras en het zwembad.', src: OUT.src, alt: OUT.alt, w: OUT.w, h: OUT.h, kind: 'photo'},
  {k: 'Sfeerbeeld binnen', title: 'Koken met zicht op buiten', text: 'Keuken met eiland en eethoek. Ventilatie met systeem D.', src: KITCHEN.src, alt: KITCHEN.alt, w: KITCHEN.w, h: KITCHEN.h, kind: 'photo'},
] as const;

export function ProjectStory() {
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.classList.add('is-live');
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
      const pos = p * (STEPS.length - 1); // 0 .. 2
      el.style.setProperty('--p', p.toFixed(4));
      STEPS.forEach((_, i) => {
        const o = Math.max(0, 1 - Math.abs(pos - i) * 1.6);
        el.style.setProperty(`--o${i}`, o.toFixed(3));
      });
      el.dataset.step = String(Math.round(pos));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
      el.classList.remove('is-live');
    };
  }, []);

  return (
    <section className="story" ref={box} data-step="0" aria-labelledby="story-title">
      <section className="story__pin container">
        <header className="story__head">
          <p className="story__kick">
            {P.title}, {P.place} · {P.status.toLowerCase()}
          </p>
          <h2 id="story-title">Van bestaand tot nieuw</h2>
          <ol className="story__steps">
            {STEPS.map((s, i) => (
              <li key={s.k} className="story__step" style={{['--i' as string]: i}}>
                <span className="story__k">
                  {i + 1}. {s.k}
                </span>
                <strong>{s.title}</strong>
                <span className="story__t">{s.text}</span>
              </li>
            ))}
          </ol>
          <a className="link" href={P.route}>
            Bekijk het project
          </a>
        </header>
        <section className="story__stage" aria-label="Beelden van het project">
          {STEPS.map((s, i) => (
            <figure key={s.k} className={`story__frame story__frame--${s.kind}`} style={{['--i' as string]: i, opacity: `var(--o${i}, 1)`}}>
              <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" />
            </figure>
          ))}
          <span className="story__bar" aria-hidden="true" />
        </section>
      </section>
    </section>
  );
}

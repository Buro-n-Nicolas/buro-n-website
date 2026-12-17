import {useEffect, useRef} from 'react';
import {PROJECTS} from '../content';

// Eén project vertelt zichzelf bij het scrollen: plan, gevel, gerealiseerd.
// Het beeld blijft staan, de stappen wisselen. Zonder JS of met minder beweging: drie beelden onder elkaar.

const P = PROJECTS[1];
const STEPS = [
  {k: 'Plan', title: 'Een zolder wordt een verdieping', text: 'Slaapkamer, dressing en badkamer onder één nieuw dakvolume.', src: P.slides[1].after, alt: P.slides[1].afterAlt, w: P.slides[1].w, h: P.slides[1].h, kind: 'sheet'},
  {k: 'Gevel', title: 'Het volume krijgt een gezicht', text: 'Donkere gevelbekleding en een grote glaspartij boven de bestaande kroonlijst.', src: P.slides[0].after, alt: P.slides[0].afterAlt, w: P.slides[0].w, h: P.slides[0].h, kind: 'sheet'},
  {k: 'Gerealiseerd', title: 'Zoals getekend, zo gebouwd', text: `Opgeleverd in ${P.year}, met EPB en ventilatie van Buro-N.`, src: P.photos[0].src, alt: P.photos[0].alt, w: P.photos[0].w, h: P.photos[0].h, kind: 'photo'},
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
            {P.title}, {P.place}
          </p>
          <h2 id="story-title">Van plan tot gebouwd</h2>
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

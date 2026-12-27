import {useEffect, useRef} from 'react';
import {PROJECTS, SITE} from '../content';

// Wat de EPB-deur toont: de drie soorten werken met hun belangrijkste eis.
const OPTS = [
  {k: 'Nieuwbouw', v: 'Maximaal E30 en S28'},
  {k: 'Ingrijpende energetische renovatie (IER)', v: 'Maximaal E60'},
  {k: 'Renovatie', v: 'U-waarden voor nieuwe en nageïsoleerde delen'},
];

// Twee deuren: de grens schuift mee met de muis en opent het beeld van de deur waar je naartoe gaat.
// Bij het eerste bezoek tonen beide beelden zich één keer.


export function Doors() {
  const box = useRef<HTMLElement>(null);
  const p1 = PROJECTS.find((p) => p.slug === 'verbouwing-eengezinswoning')!;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 60.0625rem)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let target = 0.5;
    let x = 0.5;
    let raf = 0;
    let intro = false;

    const apply = () => {
      const lean = (0.5 - x) * 2; // -1 rechts ... +1 links
      const a = Math.max(0, lean);
      const e = Math.max(0, -lean);
      el.style.setProperty('--l', `${(1 + a * 0.55 - e * 0.25).toFixed(3)}fr`);
      el.style.setProperty('--r', `${(1 + e * 0.55 - a * 0.25).toFixed(3)}fr`);
      el.style.setProperty('--open-a', `${Math.min(1, a * 1.25).toFixed(3)}`);
      el.style.setProperty('--open-e', `${Math.min(1, e * 1.25).toFixed(3)}`);
      el.classList.toggle('is-a', a > 0.35);
      el.classList.toggle('is-e', e > 0.35);
    };
    const tick = () => {
      x += (target - x) * (reduce ? 1 : 0.12);
      apply();
      if (Math.abs(target - x) > 0.001) raf = requestAnimationFrame(tick);
      else {
        x = target;
        apply();
        raf = 0;
      }
    };
    const go = (t: number) => {
      target = t;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (ev: PointerEvent) => {
      if (!fine.matches || intro) return;
      const r = el.getBoundingClientRect();
      const t = (ev.clientX - r.left) / r.width;
      go(Math.min(0.92, Math.max(0.08, t)));
    };
    const onLeave = () => !intro && go(0.5);
    const onFocus = (ev: FocusEvent) => {
      if (!fine.matches) return;
      const d = (ev.target as HTMLElement).closest('.door');
      if (d) go(d.classList.contains('door--arch') ? 0.15 : 0.85);
    };
    // De hele deur is klikbaar, behalve de EPB-check.
    const onClick = (ev: MouseEvent) => {
      const t = ev.target as HTMLElement;
      if (t.closest('a, input, label, fieldset')) return;
      const link = t.closest('.door')?.querySelector<HTMLAnchorElement>('a.door__go');
      if (link) link.click();
    };
    el.addEventListener('click', onClick);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('focusin', onFocus);
    el.addEventListener('focusout', onLeave);

    // Opening: één keer per bezoek tonen dat er iets achter de kaarten zit.
    let timers: number[] = [];
    let seen = false;
    try {
      seen = sessionStorage.getItem('buro-n-deuren') === '1';
      sessionStorage.setItem('buro-n-deuren', '1');
    } catch {
      /* geen opslag: toon de opening gewoon */
    }
    if (fine.matches && !reduce && !seen) {
      intro = true;
      el.classList.add('is-intro', 'is-anim');
      // Pas openen als de foto echt klaar is, anders verschijnt ze halverwege de beweging.
      const img = el.querySelector<HTMLImageElement>('.door--arch img');
      const ready = img ? img.decode().catch(() => undefined) : Promise.resolve();
      const start = performance.now();
      ready.then(() => {
        if (!intro) return;
        const wait = Math.max(0, 1000 - (performance.now() - start));
        timers.push(
          window.setTimeout(() => {
            el.style.setProperty('--open-a', '0.6');
            el.style.setProperty('--open-e', '0.6');
          }, wait),
          window.setTimeout(() => {
            el.style.setProperty('--open-a', '0');
            el.style.setProperty('--open-e', '0');
          }, wait + 1700),
          window.setTimeout(() => {
            el.classList.remove('is-intro', 'is-anim');
            intro = false;
          }, wait + 2900),
        );
      });
    }

    return () => {
      cancelAnimationFrame(raf);
      intro = false;
      timers.forEach(clearTimeout);
      el.removeEventListener('click', onClick);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('focusin', onFocus);
      el.removeEventListener('focusout', onLeave);
    };
  }, []);

  return (
    <nav ref={box} className="doors" aria-label="Kies uw weg">
      <section className="door door--arch">
        <section className="door__text">
          <h2 className="door__title">Ik bouw of verbouw</h2>
          <span className="door__line">Samen zoeken we naar licht, ruimte en een plan dat bij u past. Voor nieuwbouw en renovatie, van woningen en bedrijven.</span>
          <a className="door__go" href="#expertise">Bekijk onze expertise</a>
        </section>
        <span className="door__img" aria-hidden="true">
          <img src={p1.cover.src} alt="" width={p1.cover.w} height={p1.cover.h} fetchPriority="high" decoding="async" />
        </span>
      </section>
      <section className="door door--epb">
        <section className="door__text">
          <h2 className="door__title">Ik heb een EPB-verslaggever nodig</h2>
          <span className="door__line">We zorgen dat uw gebouw de energie-eisen haalt, van startverklaring tot aangifte. Erkend verslaggever nr. {SITE.ep}.</span>
          <a className="door__go" href="/epb/">Naar EPB</a>
        </section>
        <span className="door__img door__img--opts">
          <dl className="door__opts">
            {OPTS.map((o) => (
              <span key={o.k}>
                <dt>{o.k}</dt>
                <dd>{o.v}</dd>
              </span>
            ))}
          </dl>
        </span>
      </section>
    </nav>
  );
}

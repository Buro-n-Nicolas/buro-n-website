import {useEffect, useRef, useState} from 'react';
import {EPB_TABLE, PROJECTS, SITE} from '../content';

// Twee deuren: de grens schuift mee met de muis en opent het beeld van de deur waar je naartoe gaat.
// In de EPB-deur zit een kleine EPB-check. Bij het eerste bezoek tonen beide beelden zich één keer.

const KINDS = ['Nieuwbouw', 'Ingrijpende renovatie', 'Renovatie'];
const ROWS = ['E-peil', 'S-peil', 'Hernieuwbare energie'];
const value = (row: string, col: number) => EPB_TABLE.rows.find((r) => r[0] === row)?.[col + 1] ?? '';

export function Doors() {
  const box = useRef<HTMLElement>(null);
  const [kind, setKind] = useState(0);
  const p1 = PROJECTS[0];
  const plan = p1.slides[0];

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
      el.classList.add('is-intro');
      timers = [
        window.setTimeout(() => {
          el.style.setProperty('--open-a', '0.6');
          el.style.setProperty('--open-e', '0.6');
          el.classList.add('is-peek');
        }, 1100),
        window.setTimeout(() => {
          el.classList.remove('is-peek');
          el.style.setProperty('--open-a', '0');
          el.style.setProperty('--open-e', '0');
        }, 2500),
        window.setTimeout(() => {
          el.classList.remove('is-intro');
          intro = false;
        }, 3300),
      ];
    }

    return () => {
      cancelAnimationFrame(raf);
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
          <span className="door__line">Ontwerp en begeleiding van nieuwbouw en renovatie, voor woningen en bedrijven.</span>
          <a className="door__go" href="/architectuur/">Naar architectuur</a>
        </section>
        <span className="door__img" aria-hidden="true">
          <img src={p1.cover.src} alt="" width={p1.cover.w} height={p1.cover.h} fetchPriority="high" decoding="async" />
        </span>
      </section>
      <section className="door door--epb">
        <section className="door__text">
          <h2 className="door__title">Ik heb een EPB-verslaggever nodig</h2>
          <span className="door__line">Startverklaring, ventilatie en EPB-aangifte door erkend verslaggever nr. {SITE.ep}.</span>
          <fieldset className="minicheck">
            <legend>Welke eisen gelden voor uw woning?</legend>
            <span className="minicheck__track">
              {KINDS.map((k, i) => (
                <span key={k}>
                  <input type="radio" id={`mini-${i}`} name="mini-epb" checked={kind === i} onChange={() => setKind(i)} />
                  <label htmlFor={`mini-${i}`}>{k}</label>
                </span>
              ))}
            </span>
            <dl aria-live="polite">
              {ROWS.map((r) => (
                <span key={r} className={value(r, kind) === 'Geen eis' ? 'is-none' : undefined}>
                  <dt>{r}</dt>
                  <dd>{value(r, kind).replace(' zonne-energie', '')}</dd>
                </span>
              ))}
            </dl>
          </fieldset>
          <a className="door__go" href="/epb/">Alle eisen op de EPB-pagina</a>
        </section>
        <span className="door__img door__img--plan" aria-hidden="true">
          <img src={plan.after} alt="" width={plan.w} height={plan.h} decoding="async" />
        </span>
      </section>
    </nav>
  );
}

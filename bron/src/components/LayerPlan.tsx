import {useEffect, useRef, useState} from 'react';

// Startpagina: drie keuzes en één plan in lagen. Een fictieve woning, geen plan van een klant.
// Wijs een keuze aan (of tik op een laag onder het plan) en het plan toont wat Buro-N daarvoor doet.

type Layer = 'arch' | 'epb' | 'vent';

const PATHS: {layer: Layer; href: string; kicker: string; title: string; line: string}[] = [
  {layer: 'arch', href: '/architectuur/', kicker: 'Architectuur', title: 'Ik wil bouwen of verbouwen', line: 'Ontwerp, vergunning en werfopvolging voor nieuwbouw en renovatie.'},
  {layer: 'epb', href: '/epb/', kicker: 'EPB-verslaggeving', title: 'Ik heb een EPB-verslaggever nodig', line: 'Startverklaring, berekening en EPB-aangifte door erkend verslaggever EP22873.'},
  {layer: 'vent', href: '/epb/', kicker: 'Ventilatie', title: 'Ik heb een ventilatieverslag nodig', line: 'Ventilatievoorontwerp, controle op de werf en ventilatieprestatieverslag.'},
];

const CAPTION: Record<Layer, {name: string; text: string}> = {
  arch: {name: 'Indeling', text: 'Ruimtes, licht en circulatie: het ontwerp waar alles mee begint.'},
  epb: {name: 'Isolatie', text: 'De isolatieschil en de ramen bepalen het E-peil en het S-peil.'},
  vent: {name: 'Ventilatie', text: 'Verse lucht in de droge ruimtes, afvoer uit keuken, badkamer en berging.'},
};
const ORDER: Layer[] = ['arch', 'epb', 'vent'];

// Muren als lijnstukken met openingen voor ramen en deuren. Buitenkant 40..600 x 40..380.
const OUTER: [number, number, number, number][] = [
  [40, 46, 90, 46], [200, 46, 400, 46], [540, 46, 600, 46],
  [40, 374, 70, 374], [160, 374, 240, 374], [290, 374, 510, 374], [570, 374, 600, 374],
  [46, 40, 46, 90], [46, 200, 46, 380],
  [594, 40, 594, 80], [594, 170, 594, 380],
];
const INNER: [number, number, number, number][] = [
  [340, 40, 340, 235], [340, 285, 340, 380],
  [340, 220, 380, 220], [420, 220, 600, 220],
  [470, 220, 470, 235], [470, 285, 470, 380],
  [340, 300, 380, 300], [420, 300, 470, 300],
  [200, 250, 200, 380],
  [200, 250, 240, 250], [290, 250, 340, 250],
];
// Ramen: [x1, y1, x2, y2] van de opening.
const WINDOWS: [number, number, number, number][] = [
  [90, 46, 200, 46], [400, 46, 540, 46], [70, 374, 160, 374], [510, 374, 570, 374], [46, 90, 46, 200], [594, 80, 594, 170],
];
const ROOMS: {x: number; y: number; w: number; h: number; name: string; lx: number; ly: number}[] = [
  {x: 52, y: 52, w: 285, h: 195, name: 'Leefruimte', lx: 150, ly: 150},
  {x: 52, y: 250, w: 145, h: 118, name: 'Keuken', lx: 125, ly: 318},
  {x: 203, y: 253, w: 134, h: 115, name: 'Inkom', lx: 270, ly: 322},
  {x: 343, y: 52, w: 245, h: 165, name: 'Slaapkamer', lx: 420, ly: 140},
  {x: 343, y: 223, w: 124, h: 74, name: 'Nachthal', lx: 405, ly: 266},
  {x: 473, y: 223, w: 115, h: 145, name: 'Badkamer', lx: 530, ly: 300},
  {x: 343, y: 303, w: 124, h: 65, name: 'Berging', lx: 405, ly: 346},
];

function Win({w}: {w: [number, number, number, number]}) {
  const [x1, y1, x2, y2] = w;
  const v = x1 === x2;
  return (
    <g>
      <line x1={v ? x1 - 4 : x1} y1={v ? y1 : y1 - 4} x2={v ? x2 - 4 : x2} y2={v ? y2 : y2 - 4} />
      <line x1={v ? x1 + 4 : x1} y1={v ? y1 : y1 + 4} x2={v ? x2 + 4 : x2} y2={v ? y2 : y2 + 4} />
    </g>
  );
}

function Plan() {
  return (
    <svg className="lplan__svg" viewBox="20 20 600 380" role="img" aria-label="Grondplan van een voorbeeldwoning met lagen voor indeling, isolatie en ventilatie">
      {/* Laag indeling */}
      <g className="lp lp--arch">
        {ROOMS.map((r) => (
          <rect key={r.name} className="lp-room" x={r.x} y={r.y} width={r.w} height={r.h} />
        ))}
        <rect className="lp-furn" x={54} y={262} width={24} height={100} />
        <rect className="lp-furn" x={118} y={262} width={56} height={30} rx={3} />
        <rect className="lp-furn" x={120} y={80} width={120} height={50} rx={6} />
        <rect className="lp-furn" x={150} y={180} width={90} height={44} rx={4} />
        <rect className="lp-furn" x={496} y={64} width={84} height={100} rx={4} />
        <rect className="lp-furn" x={540} y={316} width={44} height={50} rx={6} />
        <path className="lp-door" d="M240 374 A50 50 0 0 1 290 324" />
        <path className="lp-door" d="M340 235 A50 50 0 0 1 390 285" />
        {ROOMS.map((r) => (
          <text key={r.name} className="lp-label" x={r.lx} y={r.ly} textAnchor="middle">
            {r.name}
          </text>
        ))}
      </g>

      {/* Laag isolatie */}
      <g className="lp lp--epb">
        <rect className="lp-shell" x={33} y={33} width={574} height={354} rx={2} />
        {WINDOWS.map((w, i) => (
          <line key={i} className="lp-glass" x1={w[0]} y1={w[1]} x2={w[2]} y2={w[3]} />
        ))}
        {[
          [33, 33],
          [607, 33],
          [33, 387],
          [607, 387],
        ].map(([x, y], i) => (
          <circle key={i} className="lp-node" cx={x} cy={y} r={6} />
        ))}
        <text className="lp-tag" x={190} y={150} textAnchor="middle">Isolatieschil</text>
        <text className="lp-tag lp-tag--s" x={190} y={170} textAnchor="middle">dak, muren en vloer</text>
        <text className="lp-tag lp-tag--s lp-tag--glass" x={470} y={70} textAnchor="middle">hoogrendementsglas</text>
      </g>

      {/* Laag ventilatie */}
      <g className="lp lp--vent">
        <rect className="lp-unit" x={372} y={318} width={66} height={36} rx={4} />
        <text className="lp-unit-t" x={405} y={341} textAnchor="middle">WTW</text>
        <path className="lp-flow" d="M150 120 C 150 210, 130 240, 125 290" />
        <path className="lp-flow" d="M250 170 C 300 230, 330 260, 360 262 C 420 262, 450 262, 520 270" />
        <path className="lp-flow" d="M540 138 C 520 200, 410 200, 400 240" />
        {[
          [150, 100],
          [250, 150],
          [540, 120],
        ].map(([x, y], i) => (
          <g key={`t${i}`} className="lp-in">
            <circle cx={x} cy={y} r={11} />
            <text x={x} y={y + 4} textAnchor="middle">T</text>
          </g>
        ))}
        {[
          [125, 300],
          [530, 280],
          [405, 312],
        ].map(([x, y], i) => (
          <g key={`a${i}`} className="lp-out">
            <circle cx={x} cy={y} r={11} />
            <text x={x} y={y + 4} textAnchor="middle">A</text>
          </g>
        ))}
      </g>

      {/* Muren en ramen: altijd zichtbaar */}
      <g className="lp-win">
        {WINDOWS.map((w, i) => (
          <Win key={i} w={w} />
        ))}
      </g>
      <g className="lp-wall">
        {OUTER.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
      <g className="lp-wall lp-wall--in">
        {INNER.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
    </svg>
  );
}

export function LayerPlan() {
  const [layer, setLayer] = useState<Layer>('arch');
  const box = useRef<HTMLElement>(null);
  const touched = useRef(false);

  // Zolang niemand iets aanwijst, wisselen de lagen rustig. Stopt bij interactie of buiten beeld.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = box.current;
    let visible = true;
    const io = el
      ? new IntersectionObserver(([e]) => {
          visible = e.isIntersecting;
        })
      : null;
    if (el && io) io.observe(el);
    const t = window.setInterval(() => {
      if (touched.current || !visible || document.hidden) return;
      setLayer((l) => ORDER[(ORDER.indexOf(l) + 1) % ORDER.length]);
    }, 3800);
    return () => {
      window.clearInterval(t);
      io?.disconnect();
    };
  }, []);

  const pick = (l: Layer) => {
    touched.current = true;
    setLayer(l);
  };

  return (
    <section className="lplan" ref={box} data-layer={layer}>
      <nav className="paths" aria-label="Waar kunnen we u mee helpen?">
        {PATHS.map((p) => (
          <a
            key={p.layer}
            className={p.layer === layer ? 'path is-on' : 'path'}
            href={p.href}
            onPointerEnter={(e) => e.pointerType === 'mouse' && pick(p.layer)}
            onFocus={() => pick(p.layer)}
          >
            <span className="path__k">{p.kicker}</span>
            <strong className="path__t">{p.title}</strong>
            <span className="path__l">{p.line}</span>
            <span className="path__go" aria-hidden="true">
              Meer weten
            </span>
          </a>
        ))}
      </nav>
      <figure className="lplan__sheet">
        <Plan />
        <figcaption className="lplan__cap">
          <span className="lplan__switch" role="group" aria-label="Laag in het plan">
            {ORDER.map((l) => (
              <button key={l} type="button" aria-pressed={l === layer} onClick={() => pick(l)}>
                {CAPTION[l].name}
              </button>
            ))}
          </span>
          <span className="lplan__text" aria-live="polite">
            {CAPTION[layer].text}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}

import {useEffect} from 'react';
import {PROJECTS, SITE} from '../content';

// Expertise als uitklapbare rijen, naar het voorbeeld van "Eén verhaal, drie lagen":
// grote titel, één plus, en pas na openklikken een paar zinnen, links en een beeld.
const A = PROJECTS.find((p) => p.slug === 'verbouwing-eengezinswoning')!;
const K = PROJECTS.find((p) => p.slug === 'dakuitbouw-rijwoning')!;
const N = PROJECTS.find((p) => p.slug === 'herbouw-zonevreemde-woning')!;
type Item = {id: string; title: string; text: string; links: {label: string; href: string}[]; img?: {src: string; alt: string; w: number; h: number; plan?: boolean}};
const ITEMS: Item[] = [
  {
    id: 'nieuwbouw',
    title: 'Nieuwbouw',
    text: 'Een nieuwe woning op maat, van uw perceel en uw wensen tot de oplevering. Ontwerp, vergunning en werfopvolging bij één architect.',
    links: [{label: 'Meer over nieuwbouw', href: '/expertise/nieuwbouw/'}, {label: 'Werkwijze', href: '/werkwijze/'}],
    img: {src: N.cover.src, alt: N.cover.alt, w: N.cover.w, h: N.cover.h},
  },
  {
    id: 'ingrijpende-renovatie',
    title: 'Ingrijpende renovatie',
    text: 'Een bestaande woning grondig vernieuwen: dak, gevels, ramen, technieken en vaak een nieuwe indeling. We houden wat goed is en bouwen daarop verder.',
    links: [{label: 'Meer over ingrijpende renovatie', href: '/expertise/ingrijpende-renovatie/'}, {label: 'Werkwijze', href: '/werkwijze/'}],
    img: {src: A.slides[0].after, alt: A.slides[0].afterAlt, w: A.slides[0].w, h: A.slides[0].h, plan: true},
  },
  {
    id: 'renovatie-en-regularisatie',
    title: 'Renovatie en regularisatie',
    text: 'Dakuitbouw, aanbouw, een nieuwe indeling of werken die nog vergund moeten worden. Kleine projecten rekenen we per uur, niet als percentage van de bouwkost.',
    links: [{label: 'Meer over renovatie en regularisatie', href: '/expertise/renovatie-en-regularisatie/'}, {label: 'Advies bij aankoop', href: '/expertise/advies-bij-aankoop/'}],
    img: {src: K.photos[0].src, alt: K.photos[0].alt, w: K.photos[0].w, h: K.photos[0].h},
  },
  {
    id: 'epb-en-ventilatie',
    title: 'EPB en ventilatie',
    text: `Startverklaring, ventilatievoorontwerp, opvolging en EPB-aangifte, door erkend verslaggever ${SITE.ep}. Nieuwbouw: maximaal E30 en S28. Ingrijpende energetische renovatie: maximaal E60. Vaste prijs per dossier, ook voor architecten.`,
    links: [{label: 'Meer over EPB en ventilatie', href: '/epb/'}, {label: 'Voor architecten', href: '/epb/voor-architecten/'}],
  },
];

// Ids die het menu gebruikt: /#nieuwbouw opent meteen dat onderdeel.
export const EXPERTISE_LINKS = [
  {label: 'Nieuwbouw', href: '/expertise/nieuwbouw/'},
  {label: 'Ingrijpende renovatie', href: '/expertise/ingrijpende-renovatie/'},
  {label: 'Renovatie en regularisatie', href: '/expertise/renovatie-en-regularisatie/'},
  {label: 'EPB en ventilatie', href: '/epb/'},
];

export function Expertise() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (el instanceof HTMLDetailsElement && el.classList.contains('xp__item')) {
        el.open = true;
        el.scrollIntoView({block: 'start'});
      }
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);
  return (
    <section id="expertise" className="section" aria-labelledby="expertise-title">
      <section className="container grid">
        <header className="xp__head">
          <h2 id="expertise-title">Expertise</h2>
          <p className="lead">Eén bureau voor ontwerp en energieprestatie. Klik open wat u nodig hebt.</p>
        </header>
        <ul className="xp">
          {ITEMS.map((it) => (
            <li key={it.title}>
              <details className="xp__item" id={it.id}>
                <summary>
                  <h3>{it.title}</h3>
                </summary>
                <section className={it.img ? 'xp__body' : 'xp__body xp__body--text'}>
                  <section className="xp__text">
                    <p>{it.text}</p>
                    <p className="xp__links">
                      {it.links.map((l) => (
                        <a key={l.href + l.label} className="link" href={l.href}>
                          {l.label}
                        </a>
                      ))}
                    </p>
                  </section>
                  {it.img && (
                    <figure className={it.img.plan ? 'xp__fig xp__fig--plan' : 'xp__fig'}>
                      <img src={it.img.src} alt={it.img.alt} width={it.img.w} height={it.img.h} loading="lazy" decoding="async" />
                    </figure>
                  )}
                </section>
              </details>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}

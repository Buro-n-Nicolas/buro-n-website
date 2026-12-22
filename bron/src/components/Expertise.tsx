import {PROJECTS, SITE} from '../content';

// Expertise als uitklapbare rijen, naar het voorbeeld van "Eén verhaal, drie lagen":
// grote titel, één plus, en pas na openklikken een paar zinnen, links en een beeld.
const A = PROJECTS[0];
const K = PROJECTS[1];
const ITEMS: {title: string; text: string; links: {label: string; href: string}[]; img?: {src: string; alt: string; w: number; h: number; plan?: boolean}}[] = [
  {
    title: 'Architectuur',
    text: 'Nieuwbouw en renovatie van woningen en bedrijfsgebouwen. We luisteren eerst naar hoe u wil wonen of werken, en bewaken energie en budget van bij de eerste schets. Stabiliteit en veiligheid regelen we via vaste partners.',
    links: [{label: 'Architectuur en projecten', href: '/architectuur/'}, {label: 'Werkwijze', href: '/architectuur/werkwijze/'}],
    img: {src: A.cover.src, alt: A.cover.alt, w: A.cover.w, h: A.cover.h},
  },
  {
    title: 'Kleine verbouwingen',
    text: 'Dakuitbouw, aanbouw, nieuwe indeling of regularisatie. Kleine projecten rekenen we per uur, niet als percentage van de bouwkost.',
    links: [{label: 'Kleine verbouwingen en regularisaties', href: '/architectuur/kleine-verbouwingen/'}],
    img: {src: K.photos[0].src, alt: K.photos[0].alt, w: K.photos[0].w, h: K.photos[0].h},
  },
  {
    title: 'Advies bij aankoop',
    text: 'Een woning op het oog? We gaan mee kijken vóór uw bod: wat kan, wat mag en wat het EPC betekent voor de renovatieplicht.',
    links: [{label: 'Advies bij aankoop', href: '/architectuur/advies-bij-aankoop/'}],
    img: {src: A.slides[0].before, alt: A.slides[0].beforeAlt, w: A.slides[0].w, h: A.slides[0].h, plan: true},
  },
  {
    title: 'EPB-verslaggeving',
    text: `Startverklaring, opvolging tijdens de werken en EPB-aangifte, door erkend verslaggever ${SITE.ep}. Vaste prijs per dossier.`,
    links: [{label: 'EPB uitgelegd', href: '/epb/'}],
    img: {src: A.slides[0].after, alt: A.slides[0].afterAlt, w: A.slides[0].w, h: A.slides[0].h, plan: true},
  },
  {
    title: 'Ventilatie',
    text: 'Ventilatievoorontwerp, opvolging op de werf en ventilatieprestatieverslag, in hetzelfde dossier als de EPB.',
    links: [{label: 'Hoe het verloopt', href: '/epb/'}],
  },
  {
    title: 'Voor architecten',
    text: 'We nemen de EPB- en ventilatieverslaggeving van uw projecten over, van advies op plan tot de aangifte.',
    links: [{label: 'Zo werken we samen', href: '/epb/voor-architecten/'}],
  },
];

export function Expertise() {
  return (
    <section className="section" aria-labelledby="expertise-title">
      <section className="container grid">
        <header className="xp__head">
          <h2 id="expertise-title">Expertise</h2>
          <p className="lead">Eén bureau voor ontwerp en energieprestatie. Klik open wat u nodig hebt.</p>
        </header>
        <ul className="xp">
          {ITEMS.map((it) => (
            <li key={it.title}>
              <details className="xp__item">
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

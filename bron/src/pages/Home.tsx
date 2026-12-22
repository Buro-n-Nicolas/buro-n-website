import {PROJECTS, SITE} from '../content';
import {Doors} from '../components/Doors';
import {Offerte} from '../components/Offerte';
import {Expertise} from '../components/Expertise';
import {KeyFacts} from '../components/KeyFacts';

// Startpagina: weinig tekst. De uitleg staat op de deelpagina's.
const FACTS = [
  {k: SITE.ep, v: 'Erkend EPB-verslaggever'},
  {k: 'Vaste prijs', v: 'Per EPB-dossier'},
  {k: 'Per uur', v: 'Voor kleine verbouwingen'},
  {k: '± 30 km', v: 'Rond Oostrozebeke'},
];

export function Home() {
  return (
    <>
      <section className="hero hero--doors" aria-labelledby="hero-title">
        <section className="container">
          <header className="doors__head">
            <h1 id="hero-title">Van eerste schets tot EPB-attest.</h1>
            <p className="lead">Architect en erkend EPB-verslaggever in Oostrozebeke. Waar kunnen we u mee helpen?</p>
          </header>
          <Doors />
        </section>
      </section>

      <KeyFacts items={FACTS} />

      <section id="projecten" className="section" aria-labelledby="projecten-title">
        <section className="container grid">
          <header className="head">
            <h2 id="projecten-title">Projecten</h2>
          </header>
        </section>
        <ul className="reel">
          {PROJECTS.map((p, i) => (
            <li key={p.slug} className="reel__item" style={{['--i' as string]: i}}>
              <a href={p.route} className="reel__card container">
                <figure className="reel__fig">
                  <img src={p.cover.src} alt="" width={p.cover.w} height={p.cover.h} decoding="async" style={{objectPosition: p.cover.pos}} />
                </figure>
                <section className="reel__text">
                  <span className="reel__nr">
                    {String(i + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
                  </span>
                  <span className="kicker">{p.type}</span>
                  <h3>{p.title}</h3>
                  <span className="reel__meta">
                    {p.place}, {p.year}
                  </span>
                  <span className="reel__go">Bekijk het project</span>
                </section>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Expertise />

      <section id="offerte" className="section" aria-labelledby="offerte-title">
        <section className="container grid">
          <header className="head--split" style={{marginBottom: 'var(--space-2xl)'}}>
            <h2 id="offerte-title">Offerte aanvragen</h2>
            <p className="lead">
              Liever eerst kennismaken? <a className="link" href="/afspraak/">Kies een moment</a>.
            </p>
          </header>
          <Offerte />
        </section>
      </section>
    </>
  );
}

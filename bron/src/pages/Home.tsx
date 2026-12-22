import {PROJECTS, SITE} from '../content';
import {Doors} from '../components/Doors';
import {Offerte} from '../components/Offerte';
import {ServiceIcon} from '../components/Icons';
import {KeyFacts} from '../components/KeyFacts';

// Startpagina: weinig tekst. De uitleg staat op de deelpagina's.
const FACTS = [
  {k: SITE.ep, v: 'Erkend EPB-verslaggever'},
  {k: 'Vaste prijs', v: 'Per EPB-dossier'},
  {k: 'Per uur', v: 'Voor kleine verbouwingen'},
  {k: '± 30 km', v: 'Rond Oostrozebeke'},
];
const DIENSTEN = [
  {icon: 'arch', title: 'Architectuur', line: 'Nieuwbouw en renovatie', href: '/architectuur/'},
  {icon: 'epb', title: 'EPB', line: 'Van startverklaring tot aangifte', href: '/epb/'},
  {icon: 'vent', title: 'Ventilatie', line: 'Van voorontwerp tot meting', href: '/epb/'},
  {icon: 'stab', title: 'Stabiliteit', line: 'Via vaste partners', href: '/architectuur/werkwijze/'},
] as const;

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
          <ul className="index">
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <a href={p.route}>
                  <section className="t">
                    <h3>{p.title}</h3>
                    <span className="short">{p.short}</span>
                  </section>
                  <span className="meta">{p.place}</span>
                  <span className="meta meta--num">{p.year}</span>
                  <figure data-photo>
                    <img src={p.cover.src} alt="" width={p.cover.w} height={p.cover.h} decoding="async" style={{objectPosition: p.cover.pos}} />
                  </figure>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </section>

      <section className="section" aria-labelledby="diensten-title">
        <section className="container grid">
          <header className="head">
            <h2 id="diensten-title">Eén bureau, vier taken</h2>
          </header>
          <ul className="services">
            {DIENSTEN.map((d) => (
              <li key={d.title}>
                <a href={d.href}>
                  <ServiceIcon name={d.icon} />
                  <strong>{d.title}</strong>
                  <span>{d.line}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </section>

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

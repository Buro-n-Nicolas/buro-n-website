import {PROJECTS, SERVICES, SITE} from '../content';
import {PointCloud} from '../components/PointCloud';
import {Compare} from '../components/Compare';
import {Afspraak} from '../components/Afspraak';
import {Offerte} from '../components/Offerte';

export function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <section className="container hero__grid">
          <section className="hero__text">
            <h1 id="hero-title">Van eerste schets tot EPB-attest.</h1>
            <p className="lead">Architect en erkend EPB-verslaggever in Oostrozebeke, voor nieuwbouw en renovatie.</p>
            <p className="hero__actions">
              <a className="btn" href="#offerte">Offerte aanvragen</a>
              <a className="btn btn--line" href="#projecten">Bekijk de projecten</a>
            </p>
            <section className="facts" aria-label="Kort">
              <p>Erkend EPB-verslaggever<b>Nr. {SITE.ep}</b></p>
              <p>Woningen en bedrijven<b>Nieuwbouw, renovatie</b></p>
              <p>West-Vlaanderen<b>Vanuit {SITE.place}</b></p>
            </section>
          </section>
          <PointCloud src="/cloud-project-1.bin" label="Grondplan van de verbouwing in Aalter als draaiende puntenwolk, de nieuwe muren in blauw" />
        </section>
      </section>

      <section id="projecten" className="section" aria-labelledby="projecten-title">
        <section className="container grid">
          <header className="head--split" data-reveal>
            <h2 id="projecten-title">Drie woningen, bestaand en nieuw</h2>
            <p className="lead">Verbouwingen, een dakuitbouw en een regularisatie: telkens met het plan van voor en na.</p>
          </header>
          <ul className="index">
            {PROJECTS.map((p, i) => (
              <li key={p.slug} data-reveal style={{['--i' as string]: i}}>
                <a href={p.route}>
                  <section className="t">
                    <h3>{p.title}</h3>
                    <span className="short">{p.short}</span>
                  </section>
                  <span className="meta">{p.place}</span>
                  <span className="meta meta--num">{p.year}</span>
                  <figure>
                    <img src={p.cover.src} alt="" width={p.cover.w} height={p.cover.h} loading="lazy" decoding="async" style={{objectPosition: p.cover.pos}} />
                  </figure>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </section>

      <section className="section" aria-labelledby="plan-title">
        <section className="container grid">
          <header className="head" data-reveal>
            <h2 id="plan-title">Schuif van bestaand naar nieuw</h2>
            <p className="lead">Het grondplan van de woning in Aalter, voor en na de verbouwing.</p>
          </header>
          <Compare slide={PROJECTS[0].slides[0]} />
        </section>
      </section>

      <section className="section--l" aria-labelledby="diensten-title">
        <section className="container grid">
          <header className="rows-head">
            <h2 id="diensten-title">Eén bureau, vier taken</h2>
            <p className="lead">Ontwerp, EPB en ventilatie gaan samen, zodat uw concept overeind blijft en uw budget ook.</p>
          </header>
          <ul className="rows">
            {SERVICES.map((s, i) => (
              <li key={s.title} data-reveal style={{['--i' as string]: i}}>
                <h3>{s.title}</h3>
                <p>
                  {s.text.split(/\.\s(?=[A-Z])/)[0].replace(/\.$/, '')}.
                  <br />
                  <a className="link" href={s.href}>{s.link}</a>
                </p>
              </li>
            ))}
          </ul>
        </section>
      </section>

      <section className="band band--board" aria-label="Het bureau">
        <section className="container grid">
          <p className="statement" data-reveal>
            Buro-N is het bureau van Nicolas Guilbert. Ontwerp en energieprestatie komen hier samen aan één tafel.
          </p>
          <section className="statement-meta">
            <p>Duurzaam bouwen<b>EPB als hefboom naar 2050</b></p>
            <p>Architecturaal verantwoord<b>Het concept blijft overeind</b></p>
            <p>Economisch haalbaar<b>Comfort en kost in balans</b></p>
          </section>
        </section>
      </section>

      <section id="afspraak" className="section" aria-labelledby="afspraak-title">
        <section className="container grid">
          <header className="head--split">
            <h2 id="afspraak-title">Kennismaken bij u thuis</h2>
            <p className="lead">Kies een moment voor een vrijblijvend gesprek, ter plaatse of online.</p>
          </header>
          <Afspraak />
        </section>
      </section>

      <section id="offerte" className="section" aria-labelledby="offerte-title">
        <section className="container grid">
          <header className="head" style={{marginBottom: 'var(--space-2xl)'}}>
            <h2 id="offerte-title">Offerte aanvragen</h2>
          </header>
          <Offerte />
        </section>
      </section>
    </>
  );
}

import {Afspraak} from '../components/Afspraak';
import {Offerte} from '../components/Offerte';
import {Fragment, useState} from 'react';
import {AANKOOP, ARCHITECTEN, EPB_FAQ, EXPERTISE, KLEIN, OVER, WERKGEBIED, EPB_FIGURES, EPB_STEPS, EPB_TABLE, EPB_TIPS, FAQ, PROJECTS, SITE, STEPS, WERKWIJZE_EXTRA, type Project} from '../content';
import {Close} from '../components/Chrome';
import {KeyFacts} from '../components/KeyFacts';
import {Compare} from '../components/Compare';
import {openCookieSettings} from '../components/Cookies';
import {EpbCheck} from '../components/EpbCheck';

function PageHead({title, lead, crumb}: {title: string; lead?: string; crumb?: {href: string; label: string}}) {
  return (
    <section className="pagehead">
      <section className="container grid">
        <header className="head">
          {crumb && (
            <a className="link crumb" href={crumb.href}>
              {crumb.label}
            </a>
          )}
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </header>
      </section>
    </section>
  );
}

// Eén zin zichtbaar, de rest klapt open. Google leest de volledige tekst mee.
function More({text}: {text: string}) {
  const m = text.match(/^(.+?[.?!])\s+(?=[A-Z])(.*)$/s);
  if (!m) return <p>{text}</p>;
  return (
    <>
      <p>{m[1]}</p>
      <details className="more">
        <summary>Meer</summary>
        <p>{m[2]}</p>
      </details>
    </>
  );
}

// Werkwijze: eerste zin altijd zichtbaar, de rest schuift open onder dezelfde tekstkolom bij hover of focus.
function StepText({text}: {text: string}) {
  const m = text.match(/^(.+?[.?!])\s+(?=[A-Z])(.*)$/s);
  if (!m) return <section className="step__text"><p>{text}</p></section>;
  return (
    <section className="step__text">
      <p>{m[1]}</p>
      <section className="step__rest">
        <p>{m[2]}</p>
      </section>
    </section>
  );
}

const EXP_LABEL: Record<Project['expertise'], {label: string; href: string}> = {
  nieuwbouw: {label: 'Nieuwbouw', href: '/expertise/nieuwbouw/'},
  ier: {label: 'Ingrijpende renovatie', href: '/expertise/ingrijpende-renovatie/'},
  renovatie: {label: 'Renovatie en regularisatie', href: '/expertise/renovatie-en-regularisatie/'},
};

function ProjectCards({list}: {list: Project[]}) {
  return (
    <ul className="cards">
      {list.map((p) => (
        <li key={p.slug}>
          <a href={p.route}>
            <figure data-photo>
              <img src={p.cover.src} alt="" width={p.cover.w} height={p.cover.h} decoding="async" style={{objectPosition: p.cover.pos}} />
            </figure>
            <span className="kicker">{EXP_LABEL[p.expertise].label}</span>
            <h3>{p.title}</h3>
            <p className="muted">
              {p.place}, {p.year}
            </p>
          </a>
        </li>
      ))}
    </ul>
  );
}

// Projecten als architectuurindex: filter per expertise, elk project een rij met beeld en een specificatietabel.
export function Architectuur() {
  const kinds = (['nieuwbouw', 'ier', 'renovatie'] as const).filter((k) => PROJECTS.some((p) => p.expertise === k));
  const [kind, setKind] = useState<'alle' | Project['expertise']>('alle');
  const total = String(PROJECTS.length).padStart(2, '0');
  return (
    <>
      <PageHead title="Projecten." lead="Nieuwbouw, renovaties en regularisaties, van plan tot oplevering." />
      <section className="section--s" aria-label="Alle projecten">
        <section className="container grid">
          <nav className="pfilter" aria-label="Filter op expertise">
            <button type="button" aria-pressed={kind === 'alle'} onClick={() => setKind('alle')}>
              Alle <span>{PROJECTS.length}</span>
            </button>
            {kinds.map((k) => (
              <button type="button" key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>
                {EXP_LABEL[k].label} <span>{PROJECTS.filter((p) => p.expertise === k).length}</span>
              </button>
            ))}
          </nav>
          <ol className="plist">
            {PROJECTS.map((p) => {
              const shown = PROJECTS.filter((x) => kind === 'alle' || x.expertise === kind);
              const flip = shown.indexOf(p) % 2 === 1;
              const n = String(PROJECTS.indexOf(p) + 1).padStart(2, '0');
              return (
                <li key={p.slug} data-flip={flip ? '' : undefined} data-reveal hidden={kind !== 'alle' && p.expertise !== kind}>
                  <a href={p.route} className="plist__fig" tabIndex={-1} aria-hidden="true">
                    <figure data-photo>
                      <img src={p.cover.src} alt="" width={p.cover.w} height={p.cover.h} decoding="async" loading="lazy" style={{objectPosition: p.cover.pos}} />
                    </figure>
                  </a>
                  <section className="plist__text">
                    <p className="plist__no">
                      {n} <span>/ {total}</span>
                    </p>
                    <p className="plist__kind">{EXP_LABEL[p.expertise].label}</p>
                    <h2>
                      <a href={p.route}>{p.title}</a>
                    </h2>
                    <p className="plist__short">{p.short}.</p>
                    <dl className="plist__spec">
                      <dt>Locatie</dt>
                      <dd>{p.place}</dd>
                      <dt>Jaar</dt>
                      <dd>{p.year}</dd>
                      <dt>Type</dt>
                      <dd>{p.type}</dd>
                      <dt>Status</dt>
                      <dd>{p.status}</dd>
                    </dl>
                    <a className="link plist__go" href={p.route}>
                      Bekijk het project
                    </a>
                  </section>
                </li>
              );
            })}
          </ol>
        </section>
      </section>
      <Close />
    </>
  );
}

export function ExpertisePage({kind}: {kind: 'nieuwbouw' | 'ier'}) {
  const d = EXPERTISE[kind];
  const title = kind === 'nieuwbouw' ? 'Nieuwbouw.' : 'Ingrijpende renovatie.';
  const list = PROJECTS.filter((p) => p.expertise === kind);
  return (
    <>
      <PageHead crumb={{href: '/#expertise', label: 'Expertise'}} title={title} lead={d.lead} />
      <KeyFacts items={d.facts} />
      <section className="section" aria-labelledby="t-title">
        <section className="container grid">
          <header className="head">
            <h2 id="t-title">Wat we voor u doen</h2>
          </header>
          <ul className="tips tips--four">
            {d.tasks.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <More text={t.text} />
              </li>
            ))}
          </ul>
        </section>
      </section>
      {list.length > 0 && (
        <section className="section" aria-labelledby="pr-title">
          <section className="container grid">
            <h2 id="pr-title" style={{gridColumn: '1 / -1'}}>
              Projecten
            </h2>
            <ProjectCards list={list} />
          </section>
        </section>
      )}
      <section className="section" aria-labelledby="ev-title">
        <section className="container grid">
          <header className="head">
            <h2 id="ev-title">Vragen</h2>
          </header>
          <section className="faq">
            <section aria-label="Vragen">
              <section>
                {d.faq.map((it) => (
                  <details key={it.q}>
                    <summary>{it.q}</summary>
                    <p>{it.a}</p>
                  </details>
                ))}
              </section>
            </section>
          </section>
          <p className="muted" style={{gridColumn: '1 / -1', marginTop: 'var(--space-lg)'}}>
            Hoe we werken: <a className="link" href="/werkwijze/">werkwijze</a>.
          </p>
        </section>
      </section>
      <Close />
    </>
  );
}

export function Over() {
  return (
    <>
      <PageHead title="Over Buro-N." lead={OVER.lead} />
      <KeyFacts items={[{k: SITE.ep, v: 'Erkend EPB-verslaggever'}, {k: 'Oostrozebeke', v: 'Markt 11'}, {k: 'Architect', v: 'Nieuwbouw en renovatie'}, {k: '± 30 km', v: 'Werkgebied'}]} />
      <section className="section" aria-labelledby="o-title">
        <section className="container grid">
          <header className="head">
            <h2 id="o-title">Waar Buro-N voor staat</h2>
          </header>
          <ul className="tips tips--four">
            {OVER.points.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <More text={t.text} />
              </li>
            ))}
          </ul>
          <p className="muted" style={{gridColumn: '1 / -1', marginTop: 'var(--space-xl)'}}>
            Waar we werken: <a className="link" href="/werkgebied/">werkgebied</a>.
          </p>
        </section>
      </section>
      <Close />
    </>
  );
}

export function Werkwijze() {
  return (
    <>
      <PageHead
        title="Van eerste gesprek tot oplevering, in zeven stappen."
        lead="Ontwerp en energieprestatie lopen bij Buro-N van bij de start samen. Zo blijft uw concept overeind en uw budget ook."
      />
      <section className="section--s">
        <section className="container grid">
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title} data-reveal style={{['--i' as string]: i}} tabIndex={0} onClick={(e) => e.currentTarget.classList.toggle('is-open')}>
                <h3>{s.title}</h3>
                <StepText text={s.text} />
              </li>
            ))}
          </ol>
        </section>
      </section>
      <section className="section" aria-labelledby="x-title">
        <section className="container grid">
          <h2 id="x-title" style={{gridColumn: '1 / -1'}}>Hoe we samenwerken</h2>
          <ul className="tips">
            {WERKWIJZE_EXTRA.map((v) => (
              <li key={v.title}>
                <h3>{v.title}</h3>
                <More text={v.text} />
              </li>
            ))}
          </ul>
        </section>
      </section>
      <Close />
    </>
  );
}

export function ProjectPage({p}: {p: Project}) {
  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const facts = [
    {label: 'Locatie', value: p.place},
    {label: 'Type', value: p.type},
    {label: 'Jaar', value: p.year},
    {label: 'Rol Buro-N', value: p.role},
  ];
  const photos = p.photos.filter((x) => x.src !== p.cover.src).slice(0, 2);
  return (
    <>
      <section className="pagehead">
        <section className="container grid">
          <header className="head">
            <a className="link crumb" href="/projecten/">Alle projecten</a>
            <h1>{p.title}</h1>
          </header>
          <section className="pfacts">
            {facts.map((f) => (
              <p key={f.label}>
                {f.label}
                <b>{f.value}</b>
              </p>
            ))}
          </section>
          <figure className="cover">
            <img src={p.cover.src} alt={p.cover.alt} width={p.cover.w} height={p.cover.h} fetchPriority="high" decoding="async" style={{objectPosition: p.cover.pos, viewTransitionName: 'projectfoto'}} />
          </figure>
          <section className="intro" style={{marginTop: 'var(--space-2xl)'}}>
            {p.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </section>
          {p.facts.length > 0 && (
            <section className="figs" aria-label="Kenmerken" style={{marginTop: 'var(--space-2xl)'}}>
              {p.facts.map((f) => (
                <p key={f.label}>
                  {f.label}
                  <b>{f.value}</b>
                </p>
              ))}
            </section>
          )}
        </section>
      </section>
      {p.slides.map((s, i) => (
        <section className="section" key={s.title} aria-labelledby={`s-${i}`}>
          <section className="container grid">
            <header className="head" data-reveal>
              <h2 id={`s-${i}`}>{s.title}</h2>
            </header>
            <Compare slide={s} lazy={i > 0} />
          </section>
        </section>
      ))}
      {p.plans && p.plans.length > 0 && (
        <section className="section" aria-labelledby="plannen-title">
          <section className="container grid">
            <header className="head" data-reveal>
              <h2 id="plannen-title">Plannen</h2>
            </header>
            <section className="plansheets">
              {p.plans.map((pl) => (
                <figure key={pl.src}>
                  <img src={pl.src} alt={pl.alt} width={pl.w} height={pl.h} loading="lazy" decoding="async" />
                  <figcaption>{pl.caption}</figcaption>
                </figure>
              ))}
            </section>
          </section>
        </section>
      )}
      <section className="section" aria-label="Beelden en volgend project">
        <section className="container grid">
          {photos.length > 0 && (
            <section className={photos.length === 1 ? 'duo duo--one' : 'duo'}>
              {photos.map((ph) => (
                <figure key={ph.src} data-photo style={{['--ar' as string]: ph.w / ph.h}}>
                  <img src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} loading="lazy" decoding="async" />
                </figure>
              ))}
            </section>
          )}
          <a className="next" href={next.route} style={{marginTop: 'var(--space-2xl)'}}>
            <span>Volgend project</span>
            <strong>{next.title}</strong>
          </a>
        </section>
      </section>
      <Close title="Een gelijkaardig project in gedachten?" />
    </>
  );
}

export function Epb() {
  return (
    <>
      <PageHead
        title="Wat de EPB-regels betekenen voor uw bouw of verbouwing."
        lead="EPB staat voor Energieprestatie en Binnenklimaat. Wie in Vlaanderen bouwt of verbouwt met een omgevingsvergunning of melding, moet voldoen aan eisen voor isolatie, energieverbruik, ventilatie en hernieuwbare energie."
      />
      <section className="section--s" aria-label="De drie kerneisen">
        <section className="container grid">
          <p className="lead" style={{gridColumn: '1 / -1', maxWidth: '60ch'}}>
            Welke eisen gelden, hangt af van drie dingen: de bestemming van het gebouw (woning of bedrijf), de aard van de werken en het jaar waarin u de vergunning aanvraagt.
          </p>
          <section className="epbfigs">
            {EPB_FIGURES.map((f) => (
              <article key={f.label}>
                <b>
                  {f.value}
                  {f.unit && <small>&nbsp;{f.unit}</small>}
                </b>
                <h3>{f.label}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </section>
        </section>
      </section>
      <section className="section" aria-labelledby="t-title">
        <section className="container grid">
          <header className="head">
            <h2 id="t-title">Welke eisen gelden voor uw woning?</h2>
            <p className="lead">Voor wooneenheden met een vergunningsaanvraag vanaf 2025. Voor bedrijfsgebouwen gelden andere eisen; die bekijken we per project.</p>
          </header>
          <EpbCheck />
          <details className="more" style={{gridColumn: '1 / -1'}}>
            <summary>Toon de volledige tabel</summary>
            <section className="tablewrap" tabIndex={0} aria-label="Alle EPB-eisen per type werk">
              <table>
                <thead>
                  <tr>
                    {EPB_TABLE.head.map((h) => (
                      <th key={h} scope="col">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {EPB_TABLE.rows.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row">{r[0]}</th>
                      {r.slice(1).map((c, i) => (
                        <td key={i}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </details>
          <p className="tablenote">{EPB_TABLE.note}</p>
        </section>
      </section>
      <section className="section" aria-labelledby="z-title">
        <section className="container grid">
          <header className="head">
            <h2 id="z-title">Zo verloopt het</h2>
          </header>
          <ol className="steps steps--four">
            {EPB_STEPS.map((s, i) => (
              <li key={s.title} data-reveal style={{['--i' as string]: i}} tabIndex={0}>
                <h3>{s.title}</h3>
                <StepText text={s.text} />
              </li>
            ))}
          </ol>
          <p className="muted" style={{gridColumn: '1 / span 8', marginTop: 'var(--space-xl)'}}>
            Wordt de startverklaring of de aangifte niet (tijdig) ingediend, of haalt het gebouw de eisen niet, dan kan de overheid een boete opleggen.
          </p>
        </section>
      </section>
      <section className="section" aria-labelledby="b-title">
        <section className="container grid">
          <header className="head--split">
            <h2 id="b-title">Zo haalt u een beter resultaat</h2>
            <p className="lead">Beter scoren dan de eis loont: een lagere energiefactuur, meer comfort en een hogere waarde van uw woning.</p>
          </header>
          <ul className="tips">
            {EPB_TIPS.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <More text={t.text} />
              </li>
            ))}
          </ul>
        </section>
      </section>
      <section className="section" aria-labelledby="epbq-title">
        <section className="container grid">
          <header className="head">
            <h2 id="epbq-title">Vragen over de eisen</h2>
          </header>
          <section className="faq">
            <section aria-label="Vragen over de EPB-eisen">
              <section>
                {EPB_FAQ.map((it) => (
                  <details key={it.q}>
                    <summary>{it.q}</summary>
                    <p>{it.a}</p>
                  </details>
                ))}
              </section>
            </section>
          </section>
        </section>
      </section>
      <section className="section--s" aria-label="Voor architecten">
        <section className="container grid">
          <p className="lead" style={{gridColumn: '1 / -1'}}>
            Bent u architect? <a className="link" href="/epb/voor-architecten/">Zo nemen we de EPB-verslaggeving van uw projecten over.</a>
          </p>
        </section>
      </section>
      <Close title="Betrek uw verslaggever vroeg. Bijsturen op plan kost niets." />
    </>
  );
}

export function VoorArchitecten() {
  return (
    <>
      <PageHead
        crumb={{href: '/epb/', label: 'EPB'}}
        title="EPB-verslaggever voor architecten."
        lead="U ontwerpt, wij rekenen. Buro-N neemt de EPB- en ventilatieverslaggeving van uw projecten over, van de eerste schets tot de EPB-aangifte."
      />
      <KeyFacts items={[{k: SITE.ep, v: 'Erkend EPB-verslaggever'}, {k: 'EPB + ventilatie', v: 'Eén aanspreekpunt'}, {k: 'Vaste prijs', v: 'Per project'}, {k: '5 fasen', v: 'Van plan tot aangifte'}]} />
      <section className="section" aria-labelledby="w-title">
        <section className="container grid">
          <header className="head">
            <h2 id="w-title">Wat u van ons mag verwachten</h2>
          </header>
          <ul className="tips">
            {ARCHITECTEN.reasons.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <More text={t.text} />
              </li>
            ))}
          </ul>
        </section>
      </section>
      <section className="section" aria-labelledby="s-title">
        <section className="container grid">
          <header className="head--split">
            <h2 id="s-title">Werkwijze, stap voor stap</h2>
            <p className="lead">Klik een fase open: wanneer ze gebeurt, wat wij doen en wat we van u nodig hebben. Voor nieuwbouw, ingrijpende energetische renovatie (IER) en renovatie.</p>
          </header>
          <ol className="phases">
            {ARCHITECTEN.phases.map((f, i) => (
              <li key={f.title}>
                <details className="phase" open={i === 0}>
                  <summary className="phase__head">
                    <span className="phase__nr">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{f.title}</h3>
                    <span className="phase__when">{f.when}</span>
                  </summary>
                  <section className="phase__body">
                    <section className="phase__col">
                      <h4>Wat wij doen</h4>
                      <ul>
                        {f.we.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </section>
                    <section className="phase__col">
                      <h4>Wat we van u nodig hebben</h4>
                      <ul>
                        {f.you.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </section>
                  </section>
                </details>
              </li>
            ))}
          </ol>
          <p className="muted" style={{gridColumn: '1 / span 8', marginTop: 'var(--space-xl)'}}>
            {ARCHITECTEN.deadline}
          </p>
        </section>
      </section>
      <section className="section" aria-labelledby="v-title">
        <section className="container grid">
          <header className="head">
            <h2 id="v-title">Vragen van architecten</h2>
          </header>
          <section className="faq">
            <section aria-label="Vragen van architecten">
              <section>
                {ARCHITECTEN.faq.map((it) => (
                  <details key={it.q}>
                    <summary>{it.q}</summary>
                    <p>{it.a}</p>
                  </details>
                ))}
              </section>
            </section>
          </section>
          <p className="muted" style={{gridColumn: '1 / -1', marginTop: 'var(--space-lg)'}}>
            Meer over de eisen zelf leest u op de pagina <a className="link" href="/epb/">EPB uitgelegd</a>.
          </p>
        </section>
      </section>
      <Close title="Stuur de plannen van uw volgende project door." />
    </>
  );
}

export function Werkgebied() {
  const bands: [string, number, number][] = [
    ['Tot 10 km', 0, 10],
    ['10 tot 20 km', 10, 20],
    ['20 tot 30 km', 20, 31],
  ];
  return (
    <>
      <PageHead
        title="EPB-verslaggever en architect in uw buurt."
        lead="Buro-N werkt vanuit Oostrozebeke in een straal van ongeveer 30 km: van Tielt, Roeselare en Izegem tot Kortrijk, Waregem, Deinze en Oudenaarde. Voor EPB-verslaggeving, ventilatieverslaggeving en architectuur bij nieuwbouw en renovatie."
      />
      <section className="section--s" aria-label="Diensten in uw gemeente">
        <section className="container grid">
          <ul className="tips">
            <li>
              <h3>EPB- en ventilatieverslaggeving</h3>
              <p>
                Startverklaring, ventilatievoorontwerp, opvolging en EPB-aangifte. <a className="link" href="/epb/">Meer over EPB</a>
              </p>
            </li>
            <li>
              <h3>Architectuur</h3>
              <p>
                Ontwerp en begeleiding van nieuwbouw, verbouwing en renovatie. <a className="link" href="/projecten/">Bekijk de projecten</a>
              </p>
            </li>
            <li>
              <h3>Voor architecten</h3>
              <p>
                EPB-verslaggeving voor de projecten van uw bureau. <a className="link" href="/epb/voor-architecten/">Zo werken we samen</a>
              </p>
            </li>
          </ul>
        </section>
      </section>
      {bands.map(([label, lo, hi]) => (
        <section key={label} className="section" aria-labelledby={`wg-${lo}`}>
          <section className="container grid">
            <header className="head">
              <h2 id={`wg-${lo}`}>{label} van Oostrozebeke</h2>
            </header>
            <ul className="towns">
              {WERKGEBIED.filter((g) => g.km >= lo && g.km < hi).map((g) => (
                <li key={g.name}>
                  <h3>{g.name}</h3>
                  <p className="towns__meta">
                    {g.km === 0 ? 'Thuisbasis van Buro-N' : `± ${g.km} km`} · {g.postcodes} · {g.province}
                  </p>
                  {g.parts.length > 1 && <p className="towns__parts">{g.parts.join(', ')}</p>}
                </li>
              ))}
            </ul>
          </section>
        </section>
      ))}
      <section className="section--s" aria-label="Uw gemeente niet gevonden">
        <section className="container grid">
          <p className="muted" style={{gridColumn: '1 / span 8'}}>
            Afstanden in vogelvlucht vanaf het centrum van Oostrozebeke. Staat uw gemeente er niet bij? Vraag het gerust, voor grotere projecten komen we ook verder.
          </p>
        </section>
      </section>
      <Close title="Bouwt of verbouwt u in de buurt? We komen graag langs." />
    </>
  );
}

export function KleineVerbouwingen() {
  const refs = PROJECTS.filter((p) => p.expertise === 'renovatie');
  return (
    <>
      <PageHead
        crumb={{href: '/#expertise', label: 'Expertise'}}
        title="Renovatie en regularisatie."
        lead="Een dakuitbouw, een aanbouw, een nieuwe indeling of een regularisatie. Voor kleine projecten rekenen we per uur, niet als percentage van de bouwkost."
      />
      <KeyFacts items={[{k: 'Per uur', v: 'Geen percentage van de bouwkost'}, {k: 'Inschatting', v: 'Vooraf, na de kennismaking'}, {k: 'Vaste partners', v: 'Stabiliteit en veiligheid'}, {k: 'Omgevingsloket', v: 'Dossier volledig opgemaakt'}]} />
      <section className="section" aria-labelledby="k-title">
        <section className="container grid">
          <header className="head">
            <h2 id="k-title">Waarvoor u bij ons terechtkunt</h2>
          </header>
          <ul className="tips">
            {KLEIN.kinds.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <More text={t.text} />
              </li>
            ))}
          </ul>
        </section>
      </section>
      <section className="section" aria-labelledby="y-title">
        <section className="container grid">
          <header className="head">
            <h2 id="y-title">Waarom per uur</h2>
          </header>
          <ul className="tips">
            {KLEIN.why.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <More text={t.text} />
              </li>
            ))}
          </ul>
        </section>
      </section>
      <section className="section" aria-labelledby="r-title">
        <section className="container grid">
          <h2 id="r-title" style={{gridColumn: '1 / -1'}}>Projecten</h2>
          <ProjectCards list={refs} />
        </section>
      </section>
      <section className="section" aria-labelledby="st-title">
        <section className="container grid">
          <header className="rows-head">
            <h2 id="st-title">Zo verloopt het</h2>
          </header>
          <ol className="rows" style={{listStyle: 'none'}}>
            {KLEIN.steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <More text={s.text} />
              </li>
            ))}
          </ol>
        </section>
      </section>
      <section className="section" aria-labelledby="kv-title">
        <section className="container grid">
          <header className="head">
            <h2 id="kv-title">Vragen over kleine verbouwingen</h2>
          </header>
          <section className="faq">
            <section aria-label="Vragen over kleine verbouwingen">
              <section>
                {KLEIN.faq.map((it) => (
                  <details key={it.q}>
                    <summary>{it.q}</summary>
                    <p>{it.a}</p>
                  </details>
                ))}
              </section>
            </section>
          </section>
        </section>
      </section>
      <Close title="Een klein project in gedachten? Vraag een inschatting." />
    </>
  );
}

export function AdviesAankoop() {
  return (
    <>
      <PageHead
        crumb={{href: '/expertise/renovatie-en-regularisatie/', label: 'Renovatie en regularisatie'}}
        title="Advies bij de aankoop van een woning."
        lead="Twijfelt u over een huis of appartement? We gaan samen kijken, vóór u een bod doet of tekent."
      />
      <KeyFacts items={[{k: 'Vóór uw bod', v: 'Samen ter plaatse'}, {k: 'Mogelijkheden', v: 'Wat kan en wat mag'}, {k: 'EPC-label', v: 'Renovatieplicht bij E of F'}, {k: 'Per uur', v: 'Inschatting vooraf'}]} />
      <section className="section" aria-labelledby="a-title">
        <section className="container grid">
          <header className="head">
            <h2 id="a-title">Wat we samen bekijken</h2>
          </header>
          <ul className="tips">
            {AANKOOP.checks.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <More text={t.text} />
              </li>
            ))}
          </ul>
        </section>
      </section>
      <section className="section--s" aria-labelledby="rp-title">
        <section className="container grid">
          <aside className="note" style={{gridColumn: '1 / span 8'}}>
            <h2 id="rp-title">Renovatieplicht bij aankoop</h2>
            <p>{AANKOOP.duty}</p>
            <p className="muted">
              Meer uitleg op{' '}
              <a className="link" href="https://www.vlaanderen.be/een-woning-kopen/renovatieverplichting-voor-residentiele-gebouwen" rel="noopener">
                vlaanderen.be
              </a>
              .
            </p>
          </aside>
        </section>
      </section>
      <section className="section" aria-labelledby="ast-title">
        <section className="container grid">
          <header className="rows-head">
            <h2 id="ast-title">Zo verloopt het</h2>
          </header>
          <ol className="rows" style={{listStyle: 'none'}}>
            {AANKOOP.steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <More text={s.text} />
              </li>
            ))}
          </ol>
        </section>
      </section>
      <section className="section" aria-labelledby="av-title">
        <section className="container grid">
          <header className="head">
            <h2 id="av-title">Vragen over advies bij aankoop</h2>
          </header>
          <section className="faq">
            <section aria-label="Vragen over advies bij aankoop">
              <section>
                {AANKOOP.faq.map((it) => (
                  <details key={it.q}>
                    <summary>{it.q}</summary>
                    <p>{it.a}</p>
                  </details>
                ))}
              </section>
            </section>
          </section>
        </section>
      </section>
      <Close title="Een woning op het oog? Laat ons mee gaan kijken." />
    </>
  );
}

export function Contact() {
  return (
    <>
      <PageHead title="Contact." lead="Vraag een offerte aan of kies een moment om kennis te maken, bij u thuis, ter plaatse of online." />
      <section className="section--s" aria-label="Gegevens">
        <section className="container grid">
          <ul className="contactcard">
            <li>
              <span>E-mail</span>
              <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <span>Telefoon</span>
              <a className="link" href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
            <li>
              <span>Adres</span>
              {SITE.street}, {SITE.postcode} {SITE.place}
            </li>
            <li>
              <span>Erkenning</span>
              EPB-verslaggever {SITE.ep}
            </li>
          </ul>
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
      <section id="afspraak" className="section" aria-labelledby="afspraak-title">
        <section className="container grid">
          <header className="head--split">
            <h2 id="afspraak-title">Kennismaken</h2>
            <p className="lead">Kies een moment, dan komen we langs voor een vrijblijvend gesprek. Ter plaatse of online kan ook.</p>
          </header>
          <Afspraak />
        </section>
      </section>
    </>
  );
}

export function Faq() {
  return (
    <>
      <PageHead title="De vragen die bouwheren ons het vaakst stellen." />
      <section className="section--s">
        <section className="container grid">
          <header className="rows-head">
            <p className="lead">Staat uw vraag er niet bij? Stuur ons gerust een mailtje, we antwoorden persoonlijk.</p>
            <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </header>
          <section className="faq">
            {FAQ.map((g) => (
              <section key={g.group} aria-labelledby={`g-${g.group}`}>
                <h2 id={`g-${g.group}`}>{g.group}</h2>
                <section>
                  {g.items.map((it) => (
                    <details key={it.q}>
                      <summary>{it.q}</summary>
                      <p>{it.a}</p>
                    </details>
                  ))}
                </section>
              </section>
            ))}
          </section>
        </section>
      </section>
      <Close />
    </>
  );
}

export function Klantenzone({url}: {url: string}) {
  const steps = [
    {title: 'Uitnodiging per mail', text: 'Bij de start van uw project ontvangt u een mail van Google met een link naar uw persoonlijke projectmap in Google Drive.'},
    {title: 'Aanmelden', text: 'U opent de link en meldt u aan met uw Google-account, of met een eenmalige code die u per mail ontvangt.'},
    {title: 'Plannen bekijken en delen', text: "U ziet enkel uw eigen map: plannen, verslagen en EPB-documenten. Waar nodig kan u zelf foto’s of documenten opladen."},
  ];
  return (
    <>
      <PageHead
        title="Uw projectdossier, veilig en altijd bij de hand."
        lead="Elke klant krijgt een eigen, afgeschermde projectmap. De bestanden staan in een beveiligde omgeving van Google Workspace, niet op deze website."
      />
      <section className="section--s">
        <section className="container grid">
          <p style={{gridColumn: '1 / -1'}}>
            <a className="btn" href={url || `mailto:${SITE.email}?subject=Toegang%20klantenzone`} target={url ? '_blank' : undefined} rel={url ? 'noopener' : undefined}>
              {url ? 'Naar uw projectmap' : 'Toegang aanvragen'}
            </a>
          </p>
          <ol className="steps steps--four" style={{gridTemplateColumns: 'repeat(3, minmax(0, 1fr))'}}>
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <More text={s.text} />
              </li>
            ))}
          </ol>
        </section>
      </section>
      <section className="section">
        <section className="container grid">
          <section className="tips zone" style={{gridTemplateColumns: 'repeat(2, minmax(0, 1fr))'}}>
            <article>
              <h2>Veiligheid</h2>
              <p>Alleen wie een persoonlijke uitnodiging kreeg, ziet de map. Na oplevering wordt de toegang afgesloten; uw documenten ontvangt u dan als volledig dossier.</p>
            </article>
            <article>
              <h2>Geen uitnodiging ontvangen?</h2>
              <p>
                Kijk ook bij uw ongewenste mail: de uitnodiging komt van Google namens Buro-N. Nog niets gevonden? Mail naar{' '}
                <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a> of bel <a className="link" href={SITE.phoneHref}>{SITE.phone}</a>.
              </p>
            </article>
          </section>
        </section>
      </section>
    </>
  );
}

export function Privacy() {
  const Fill = ({children}: {children: string}) => <span className="fill">{children}</span>;
  return (
    <>
      <PageHead title="Privacy- en cookieverklaring" lead="Hoe Buro-N omgaat met uw persoonsgegevens en welke cookies deze website gebruikt." />
      <section className="section--s">
        <section className="container grid">
          <article className="doc">
            <section>
              <h2>Wie beheert uw gegevens?</h2>
              <p>
                Buro-N, Nicolas Guilbert, architect en erkend EPB-verslaggever ({SITE.ep}), {SITE.street}, {SITE.postcode} {SITE.place}. Vragen over privacy:{' '}
                <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
              </p>
            </section>
            <section>
              <h2>Welke gegevens en waarom?</h2>
              <ul>
                <li>Offerteaanvraag: naam, e-mail, telefoon en gemeente van het project, en de plannen die u bezorgt, om een prijsvoorstel te maken.</li>
                <li>Afspraak: naam, e-mail en gekozen moment, om het gesprek in te plannen.</li>
                <li>Klantenzone en projectopvolging: uw e-mailadres en de documenten van uw project, om het dossier met u te delen.</li>
                <li>EPB-verslaggeving: de gegevens die de wet vraagt voor de EPB-aangifte, die we indienen bij de Vlaamse overheid.</li>
              </ul>
              <p>We gebruiken deze gegevens om een overeenkomst voor te bereiden of uit te voeren, en om aan wettelijke verplichtingen te voldoen. We verkopen ze nooit en gebruiken ze niet voor reclame.</p>
            </section>
            <section>
              <h2>Wie verwerkt gegevens voor ons?</h2>
              <ul>
                <li>Google (Google Workspace): e-mail, agenda en klantenzone.</li>
                <li>De formulierdienst die het offerte- en afspraakformulier doorstuurt.</li>
                <li>GitHub Pages (GitHub, Inc.): het online zetten van deze website.</li>
                <li>Partners voor stabiliteit en veiligheid, enkel als u daarvoor kiest en enkel wat zij nodig hebben.</li>
              </ul>
            </section>
            <section>
              <h2>Hoe lang bewaren we gegevens?</h2>
              <p>
                Offerteaanvragen zonder opdracht: <Fill>termijn</Fill>. Projectdossiers: <Fill>termijn na de oplevering</Fill>, gelet op de aansprakelijkheid van de architect. EPB-dossiers: zolang de wet dat voorschrijft.
              </p>
            </section>
            <section>
              <h2>Uw rechten</h2>
              <p>
                U kan uw gegevens inkijken, laten verbeteren of wissen, de verwerking laten beperken, bezwaar maken of uw gegevens opvragen in een bruikbaar formaat. Mail daarvoor naar{' '}
                <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>. Bent u niet tevreden, dan kan u klacht indienen bij de Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel (
                <a className="link" href="https://www.gegevensbeschermingsautoriteit.be" rel="noopener">gegevensbeschermingsautoriteit.be</a>).
              </p>
            </section>
            <section>
              <h2>Cookies</h2>
              <p>
                Deze website plaatst enkel noodzakelijke gegevens in uw browser: uw cookiekeuze, zes maanden lang. Er worden geen externe diensten in de pagina geladen; de agenda van Google opent pas in een nieuw venster als u daarop klikt. We gebruiken geen statistiek-, advertentie- of trackingcookies. Lettertypes worden vanaf onze eigen server geladen, niet via Google.
              </p>
              <p>
                <button type="button" className="btn btn--line btn--sm" onClick={openCookieSettings}>
                  Cookies wijzigen
                </button>
              </p>
            </section>
          </article>
        </section>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <PageHead title="Deze pagina bestaat niet (meer)." lead="Misschien zocht u een van deze." />
      <section className="section--s">
        <section className="container">
          <p className="hero__actions">
            {[
              ['/', 'Home'],
              ['/projecten/', 'Projecten'],
              ['/epb/', 'EPB'],
              ['/faq/', 'Vragen'],
            ].map(([h, t]) => (
              <Fragment key={h}>
                <a className="btn btn--line" href={h}>{t}</a>
              </Fragment>
            ))}
            <a className="btn" href="/contact/#offerte">Offerte aanvragen</a>
          </p>
        </section>
      </section>
    </>
  );
}

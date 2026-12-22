import {useState} from 'react';
import {EPB_TABLE} from '../content';

// EPB-check: kies het soort werken en zie welke eisen gelden (uit de EPB-tabel).
const KINDS = EPB_TABLE.head.slice(1);

export function EpbCheck() {
  const [col, setCol] = useState(0);
  const rows = EPB_TABLE.rows.map((r) => ({eis: r[0], waarde: r[col + 1]}));
  return (
    <section className="epbcheck">
      <fieldset className="groove">
        <legend>Wat gaat u doen?</legend>
        <section className="groove__track">
          {KINDS.map((k, i) => (
            <span key={k}>
              <input type="radio" id={`kind-${i}`} name="epb-werken" checked={col === i} onChange={() => setCol(i)} />
              <label htmlFor={`kind-${i}`}>{k}</label>
            </span>
          ))}
        </section>
      </fieldset>
      <article className="epbsheet stock" aria-live="polite">
        <header>
          <span className="muted">Eisen voor een woning, aanvraag vanaf 2025</span>
          <h3>{KINDS[col]}</h3>
        </header>
        <dl>
          {rows.map((r) => (
            <section key={r.eis} className={r.waarde === 'Geen eis' ? 'is-none' : undefined}>
              <dt>{r.eis}</dt>
              <dd>{r.waarde}</dd>
            </section>
          ))}
        </dl>
        <footer>
          <a className="btn" href="/contact/#offerte">Laat uw project nakijken</a>
        </footer>
      </article>
    </section>
  );
}

import {useEffect, useState} from 'react';
import {NAV, SITE, type Route} from '../content';
import {Logo} from './Logo';
import {openCookieSettings} from './Cookies';

export function Nav({route}: {route: Route}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const current = (match: string) => (route.startsWith(match) ? 'page' : undefined);
  return (
    <header className="nav">
      <nav className="container" aria-label="Hoofdmenu">
        <section className="nav__bar">
          <a className="nav__brand" href="/" aria-label="Buro-N, naar de startpagina">
            <Logo />
          </a>
          <ul className="nav__links">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} aria-current={current(n.match)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <section className="nav__actions">
            <a className="btn btn--sm" href="/#offerte">
              Offerte aanvragen
            </a>
            <button
              type="button"
              className="btn btn--line btn--sm nav__menu"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((v) => !v)}>
              {open ? 'Sluiten' : 'Menu'}
            </button>
          </section>
        </section>
        <section id="menu" className="nav__sheet" data-open={open ? 'true' : 'false'}>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} aria-current={current(n.match)} onClick={() => setOpen(false)}>
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/architectuur/werkwijze/" onClick={() => setOpen(false)}>
                Werkwijze
              </a>
            </li>
          </ul>
          <a className="btn" href="/#offerte" onClick={() => setOpen(false)}>
            Offerte aanvragen
          </a>
        </section>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <section className="container">
        <Logo className="footer__mast" />
        <section className="footer__grid">
          <address className="footer__col" style={{fontStyle: 'normal'}}>
            <h2>Contact</h2>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <span>{SITE.postcode} {SITE.place}</span>
          </address>
          <nav className="footer__col" aria-label="Architectuur">
            <h2>Architectuur</h2>
            <a href="/architectuur/">Projecten</a>
            <a href="/architectuur/werkwijze/">Werkwijze</a>
            <a href="/#offerte">Offerte aanvragen</a>
          </nav>
          <nav className="footer__col" aria-label="EPB">
            <h2>EPB en ventilatie</h2>
            <a href="/epb/">EPB uitgelegd</a>
            <a href="/epb/voor-architecten/">Voor architecten</a>
            <a href="/faq/">Veelgestelde vragen</a>
            <a href="https://www.vlaanderen.be/epb-pedia" rel="noopener">EPB-pedia</a>
          </nav>
          <nav className="footer__col" aria-label="Over deze site">
            <h2>Klanten</h2>
            <a href="/klantenzone/">Klantenzone</a>
            <a href="/privacy/">Privacy en cookies</a>
            <button type="button" onClick={openCookieSettings}>
              Cookie-instellingen
            </button>
          </nav>
        </section>
        <p className="footer__legal">
          Buro-N, architect en erkend EPB-verslaggever nr. {SITE.ep}, {SITE.place}.
        </p>
      </section>
    </footer>
  );
}

export function Close({title = 'Plannen om te bouwen of te verbouwen?'}: {title?: string}) {
  return (
    <section className="band" aria-labelledby="close-title">
      <section className="container close">
        <h2 id="close-title">{title}</h2>
        <section className="close__act">
          <a className="btn" href="/#offerte">
            Offerte aanvragen
          </a>
          <p className="muted">
            Of mail naar <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </section>
      </section>
    </section>
  );
}

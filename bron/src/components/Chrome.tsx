import {useEffect, useState} from 'react';
import {PROJECTS, SITE, type Route} from '../content';
import {EXPERTISE_LINKS} from './Expertise';
import {Logo} from './Logo';
import {openCookieSettings} from './Cookies';

// Het menu: gegroepeerd, achter één knop, op elk scherm.
const MENU: {title: string; links: {label: string; href: string}[]}[] = [
  {title: 'Expertise', links: EXPERTISE_LINKS},
  {title: 'Architectuur', links: [{label: 'Projecten', href: '/architectuur/'}, {label: 'Kleine verbouwingen', href: '/architectuur/kleine-verbouwingen/'}, {label: 'Advies bij aankoop', href: '/architectuur/advies-bij-aankoop/'}, {label: 'Werkwijze', href: '/architectuur/werkwijze/'}]},
  {title: 'EPB en ventilatie', links: [{label: 'EPB uitgelegd', href: '/epb/'}, {label: 'Voor architecten', href: '/epb/voor-architecten/'}]},
  {title: 'Buro-N', links: [{label: 'Afspraak maken', href: '/afspraak/'}, {label: 'Veelgestelde vragen', href: '/faq/'}, {label: 'Klantenzone', href: '/klantenzone/'}]},
];

export function Nav({route}: {route: Route}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <header className="nav">
      <nav className="container" aria-label="Hoofdmenu">
        <section className="nav__bar">
          <a className="nav__brand" href="/" aria-label="Buro-N, naar de startpagina">
            <Logo />
          </a>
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
          {MENU.map((g) => (
            <section key={g.title} className="nav__group">
              <h2>{g.title}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} aria-current={route === l.href ? 'page' : undefined} onClick={() => setOpen(false)}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section className="nav__group nav__contact">
            <h2>Contact</h2>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a className="btn" href="/#offerte" onClick={() => setOpen(false)}>
              Offerte aanvragen
            </a>
          </section>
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
            <span>{SITE.street}, {SITE.postcode} {SITE.place}</span>
          </address>
          <nav className="footer__col" aria-label="Architectuur">
            <h2>Architectuur</h2>
            <a href="/architectuur/">Projecten</a>
            <a href="/architectuur/kleine-verbouwingen/">Kleine verbouwingen</a>
            <a href="/architectuur/advies-bij-aankoop/">Advies bij aankoop</a>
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
            <a href="/werkgebied/">Werkgebied</a>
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

export function Close({title = 'Samen bouwen aan uw project?'}: {title?: string}) {
  const photo = PROJECTS[1].photos[0];
  return (
    <section className="band band--close" aria-labelledby="close-title">
      <section className="container close close--photo">
        <section className="close__text">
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
        <figure className="close__fig">
          <img src={photo.src} alt="" width={photo.w} height={photo.h} loading="lazy" decoding="async" />
        </figure>
      </section>
    </section>
  );
}

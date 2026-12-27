import {useEffect, useState} from 'react';
import {PROJECTS, SITE, type Route} from '../content';
import {EXPERTISE_LINKS} from './Expertise';
import {Logo} from './Logo';
import {openCookieSettings} from './Cookies';

// Het menu: vijf onderdelen, zichtbaar in de balk. Expertise klapt open met de soorten werk.
const MAIN: {label: string; href: string; match: string}[] = [
  {label: 'Werkwijze', href: '/werkwijze/', match: '/werkwijze/'},
  {label: 'Over Buro-N', href: '/over/', match: '/over/'},
  {label: 'Contact', href: '/contact/', match: '/contact/'},
];

export function Nav({route}: {route: Route}) {
  const [open, setOpen] = useState(false);
  const [xp, setXp] = useState(false);
  useEffect(() => {
    if (!open && !xp) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setXp(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.nav__xp')) setXp(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('click', onClick);
    };
  }, [open, xp]);
  const inXp = route.startsWith('/expertise/') || route.startsWith('/epb/');
  return (
    <header className="nav">
      <nav className="container" aria-label="Hoofdmenu">
        <section className="nav__bar">
          <a className="nav__brand" href="/" aria-label="Buro-N, naar de startpagina">
            <Logo />
          </a>
          <ul className="nav__links">
            <li>
              <a className="nav__link" href="/projecten/" aria-current={route.startsWith('/projecten/') ? 'page' : undefined}>
                Projecten
              </a>
            </li>
            <li className="nav__xp">
              <button type="button" className={inXp ? 'nav__link is-current' : 'nav__link'} aria-expanded={xp} aria-controls="xp-menu" onClick={() => setXp((v) => !v)}>
                Expertise
              </button>
              <ul id="xp-menu" className="nav__drop" data-open={xp ? 'true' : 'false'}>
                {EXPERTISE_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} aria-current={route === l.href ? 'page' : undefined}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            {MAIN.map((l) => (
              <li key={l.href}>
                <a className="nav__link" href={l.href} aria-current={route.startsWith(l.match) ? 'page' : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <section className="nav__actions">
            <a className="btn btn--sm" href="/contact/#offerte">
              Offerte aanvragen
            </a>
            <button type="button" className="btn btn--line btn--sm nav__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
              {open ? 'Sluiten' : 'Menu'}
            </button>
          </section>
        </section>
        <section id="menu" className="nav__sheet" data-open={open ? 'true' : 'false'}>
          <section className="nav__group">
            <h2>Expertise</h2>
            <ul>
              <li>
                <a href="/projecten/" aria-current={route === '/projecten/' ? 'page' : undefined} onClick={() => setOpen(false)}>
                  Projecten
                </a>
              </li>
              {EXPERTISE_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} aria-current={route === l.href ? 'page' : undefined} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section className="nav__group">
            <h2>Buro-N</h2>
            <ul>
              {MAIN.map((l) => (
                <li key={l.href}>
                  <a href={l.href} aria-current={route.startsWith(l.match) ? 'page' : undefined} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section className="nav__group nav__contact">
            <h2>Contact</h2>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a className="btn" href="/contact/#offerte" onClick={() => setOpen(false)}>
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
          <nav className="footer__col" aria-label="Expertise">
            <h2>Expertise</h2>
            <a href="/projecten/">Projecten</a>
            {EXPERTISE_LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
            <a href="/expertise/advies-bij-aankoop/">Advies bij aankoop</a>
          </nav>
          <nav className="footer__col" aria-label="EPB">
            <h2>EPB en ventilatie</h2>
            <a href="/epb/">EPB uitgelegd</a>
            <a href="/epb/voor-architecten/">Voor architecten</a>
            <a href="https://www.vlaanderen.be/epb-pedia" rel="noopener">EPB-pedia</a>
          </nav>
          <nav className="footer__col" aria-label="Over deze site">
            <h2>Buro-N</h2>
            <a href="/over/">Over Buro-N</a>
            <a href="/werkwijze/">Werkwijze</a>
            <a href="/faq/">Veelgestelde vragen</a>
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
  const photo = PROJECTS.find((p) => p.slug === 'dakuitbouw-rijwoning')!.photos[0];
  return (
    <section className="band band--close" aria-labelledby="close-title">
      <section className="container close close--photo">
        <section className="close__text">
          <h2 id="close-title">{title}</h2>
          <section className="close__act">
            <a className="btn" href="/contact/#offerte">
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

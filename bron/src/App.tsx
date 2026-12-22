import {useEffect, useState} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';

import {themes, defaultThemeSlug, themeModes} from './astryx-themes';
import {PROJECTS, type Route} from './content';
import {Nav, Footer} from './components/Chrome';
import {Cookies} from './components/Cookies';
import {getConfig} from './components/config';
import {Home} from './pages/Home';
import {Architectuur, AdviesAankoop, Contact, Epb, ExpertisePage, Over, Faq, KleineVerbouwingen, VoorArchitecten, Werkgebied, Klantenzone, NotFound, Privacy, ProjectPage, Werkwijze} from './pages/Inner';

function Page({route}: {route: Route}) {
  const [kz, setKz] = useState('');
  useEffect(() => setKz(getConfig().klantenzoneUrl), []);
  const project = PROJECTS.find((p) => p.route === route);
  if (project) return <ProjectPage p={project} />;
  switch (route) {
    case '/':
      return <Home />;
    case '/projecten/':
      return <Architectuur />;
    case '/werkwijze/':
      return <Werkwijze />;
    case '/expertise/renovatie-en-regularisatie/':
      return <KleineVerbouwingen />;
    case '/expertise/advies-bij-aankoop/':
      return <AdviesAankoop />;
    case '/epb/':
      return <Epb />;
    case '/epb/voor-architecten/':
      return <VoorArchitecten />;
    case '/werkgebied/':
      return <Werkgebied />;
    case '/contact/':
      return <Contact />;
    case '/over/':
      return <Over />;
    case '/expertise/nieuwbouw/':
      return <ExpertisePage kind="nieuwbouw" />;
    case '/expertise/ingrijpende-renovatie/':
      return <ExpertisePage kind="ier" />;
    case '/faq/':
      return <Faq />;
    case '/klantenzone/':
      return <Klantenzone url={kz} />;
    case '/privacy/':
      return <Privacy />;
    default:
      return <NotFound />;
  }
}

function useMorph() {
  // De aangeklikte projectfoto groeit uit tot de grote foto op de projectpagina.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href*="/projecten/"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      document.querySelectorAll<HTMLElement>('[style*="view-transition-name"]').forEach((el) => (el.style.viewTransitionName = ''));
      const img = a.querySelector('img');
      if (img) img.style.viewTransitionName = 'projectfoto';
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      {rootMargin: '0px 0px -8% 0px'},
    );
    els.forEach((e) => io.observe(e));
    // Foto's: pas tonen als ze geladen zijn én in beeld komen, dan zacht laten verschijnen.
    const photos = document.querySelectorAll<HTMLElement>('[data-photo]');
    const show = (f: HTMLElement) => {
      const img = f.querySelector('img');
      if (!img || img.complete) f.classList.add('is-shown');
      else {
        img.addEventListener('load', () => f.classList.add('is-shown'), {once: true});
        img.addEventListener('error', () => f.classList.add('is-shown'), {once: true});
      }
    };
    const io2 = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target as HTMLElement);
            io2.unobserve(e.target);
          }
        }),
      {rootMargin: '0px 0px -6% 0px'},
    );
    photos.forEach((f) => io2.observe(f));
    return () => {
      io.disconnect();
      io2.disconnect();
    };
  }, []);
}

export function App({route}: {route: Route}) {
  useReveal();
  useMorph();
  return (
    <InternationalizationProvider locale="nl-NL">
      <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? 'dark'}>
        <a className="skip" href="#main">Naar de inhoud</a>
        <Nav route={route} />
        <main id="main">
          <Page route={route} />
        </main>
        <Footer />
        <Cookies />
      </Theme>
    </InternationalizationProvider>
  );
}

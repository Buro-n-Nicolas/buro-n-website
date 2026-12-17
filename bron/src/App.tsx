import {useEffect, useState} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';

import {themes, defaultThemeSlug, themeModes} from './astryx-themes';
import {PROJECTS, type Route} from './content';
import {Nav, Footer} from './components/Chrome';
import {Cookies} from './components/Cookies';
import {getConfig} from './components/config';
import {Home} from './pages/Home';
import {Architectuur, Epb, Faq, Klantenzone, NotFound, Privacy, ProjectPage, Werkwijze} from './pages/Inner';

function Page({route}: {route: Route}) {
  const [kz, setKz] = useState('');
  useEffect(() => setKz(getConfig().klantenzoneUrl), []);
  const project = PROJECTS.find((p) => p.route === route);
  if (project) return <ProjectPage p={project} />;
  switch (route) {
    case '/':
      return <Home />;
    case '/architectuur/':
      return <Architectuur />;
    case '/architectuur/werkwijze/':
      return <Werkwijze />;
    case '/epb/':
      return <Epb />;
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
    return () => io.disconnect();
  }, []);
}

export function App({route}: {route: Route}) {
  useReveal();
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

import {AANKOOP, ARCHITECTEN, EPB_TABLE, FAQ, KLEIN, WERKGEBIED, PROJECTS, SITE, type Route} from './content';

export type Meta = {title: string; description: string; image: string; noindex?: boolean; jsonld: object[]};

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE.domain}/#bureau`,
  name: 'Buro-N',
  description: 'Architect en erkend EPB-verslaggever voor renovatie en nieuwbouw van woningen en bedrijfsgebouwen.',
  url: `${SITE.domain}/`,
  logo: `${SITE.domain}/img/logo-buro-n.svg`,
  image: `${SITE.domain}/img/project-2-foto-1.jpg`,
  email: SITE.email,
  telephone: '+32471249247',
  address: {'@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.place, postalCode: SITE.postcode, addressRegion: 'West-Vlaanderen', addressCountry: 'BE'},
  areaServed: WERKGEBIED.map((g) => ({'@type': 'City', name: g.name, containedInPlace: {'@type': 'AdministrativeArea', name: g.province}})),
  founder: {'@type': 'Person', name: SITE.owner, jobTitle: 'Architect en EPB-verslaggever'},
  knowsAbout: ['Architectuur', 'Renovatie', 'Nieuwbouw', 'Dakuitbouw', 'EPB-verslaggeving', 'Ventilatieverslag', 'Omgevingsvergunning'],
};

const crumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({'@type': 'ListItem', position: i + 1, name, item: `${SITE.domain}${path}`})),
});

export const ROUTES: Route[] = [
  '/',
  '/architectuur/',
  '/architectuur/werkwijze/',
  '/architectuur/kleine-verbouwingen/',
  '/architectuur/advies-bij-aankoop/',
  ...PROJECTS.map((p) => p.route),
  '/epb/',
  '/epb/voor-architecten/',
  '/werkgebied/',
  '/afspraak/',
  '/faq/',
  '/klantenzone/',
  '/privacy/',
  '/404',
];

export function metaFor(route: Route): Meta {
  const p = PROJECTS.find((x) => x.route === route);
  if (p) {
    return {
      title: `${p.title} in ${p.place} | Buro-N${`${p.title} in ${p.place}`.length > 40 ? '' : ' architect'}`,
      description: `${p.title} in ${p.place}. ${p.intro[0]}`.slice(0, 158),
      image: p.cover.src,
      jsonld: [crumbs([['Home', '/'], ['Architectuur', '/architectuur/'], [p.title, p.route]])],
    };
  }
  switch (route) {
    case '/':
      return {
        title: 'Buro-N | Architect en EPB-verslaggever in Oostrozebeke',
        description: `Architect en erkend EPB-verslaggever (${SITE.ep}) in Oostrozebeke. Renovatie en nieuwbouw van woningen en bedrijven in West-Vlaanderen. Vraag een offerte.`,
        image: '/img/project-2-foto-1.jpg',
        jsonld: [ORG],
      };
    case '/architectuur/':
      return {
        title: 'Architect renovatie en nieuwbouw | Buro-N, Oostrozebeke',
        description: 'Buro-N ontwerpt renovaties, verbouwingen, dakuitbouwen en nieuwbouw in West-Vlaanderen, met EPB vanaf de eerste schets. Bekijk de projecten.',
        image: '/img/project-1-hero.jpg',
        jsonld: [crumbs([['Home', '/'], ['Architectuur', '/architectuur/']])],
      };
    case '/architectuur/werkwijze/':
      return {
        title: 'Werkwijze architect: van schets tot oplevering | Buro-N',
        description: 'Zo verloopt een bouw- of verbouwproject met Buro-N: kennismaking, ontwerp, omgevingsvergunning, uitvoeringsdossier, werfopvolging en EPB-aangifte.',
        image: '/img/project-2-foto-1.jpg',
        jsonld: [crumbs([['Home', '/'], ['Architectuur', '/architectuur/'], ['Werkwijze', '/architectuur/werkwijze/']])],
      };
    case '/architectuur/kleine-verbouwingen/':
      return {
        title: 'Architect kleine verbouwing, dakuitbouw en regularisatie | Buro-N',
        description: 'Architect voor kleine verbouwingen, dakuitbouw, aanbouw en regularisatie in de regio Tielt, Roeselare en Kortrijk. Per uur, niet per percentage. EPB inbegrepen.',
        image: '/img/project-2-foto-1.jpg',
        jsonld: [
          crumbs([['Home', '/'], ['Architectuur', '/architectuur/'], ['Kleine verbouwingen', '/architectuur/kleine-verbouwingen/']]),
          {'@context': 'https://schema.org', '@type': 'Service', serviceType: 'Architect voor kleine verbouwingen en regularisaties', provider: {'@id': `${SITE.domain}/#bureau`}, areaServed: {'@type': 'AdministrativeArea', name: 'West-Vlaanderen'}},
          {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: KLEIN.faq.map((it) => ({'@type': 'Question', name: it.q, acceptedAnswer: {'@type': 'Answer', text: it.a}}))},
        ],
      };
    case '/architectuur/advies-bij-aankoop/':
      return {
        title: 'Architect advies bij aankoop woning | Buro-N, regio Tielt',
        description: 'Een woning op het oog? Buro-N gaat mee kijken vóór uw bod: mogelijkheden, vergunde toestand, EPC en renovatieplicht. In de regio Tielt, Roeselare en Kortrijk.',
        image: '/img/project-2-foto-1.jpg',
        jsonld: [
          crumbs([['Home', '/'], ['Architectuur', '/architectuur/'], ['Advies bij aankoop', '/architectuur/advies-bij-aankoop/']]),
          {'@context': 'https://schema.org', '@type': 'Service', serviceType: 'Architect advies bij aankoop van een woning', provider: {'@id': `${SITE.domain}/#bureau`}, areaServed: {'@type': 'AdministrativeArea', name: 'West-Vlaanderen'}},
          {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: AANKOOP.faq.map((it) => ({'@type': 'Question', name: it.q, acceptedAnswer: {'@type': 'Answer', text: it.a}}))},
        ],
      };
    case '/epb/':
      return {
        title: 'EPB-verslaggever West-Vlaanderen | Buro-N, Oostrozebeke',
        description: `Erkend EPB-verslaggever (${SITE.ep}) voor nieuwbouw en renovatie: startverklaring, EPB-aangifte en ventilatieverslag aan een vaste prijs per project.`,
        image: '/img/project-2-foto-1.jpg',
        jsonld: [crumbs([['Home', '/'], ['EPB', '/epb/']]), {'@context': 'https://schema.org', '@type': 'Article', headline: 'Wat de EPB-regels betekenen voor uw bouw of verbouwing', about: 'EPB-eisen in Vlaanderen', citation: EPB_TABLE.note}],
      };
    case '/epb/voor-architecten/':
      return {
        title: 'EPB-verslaggever voor architecten | Buro-N, West-Vlaanderen',
        description: `Erkend EPB-verslaggever (${SITE.ep}) voor architecten: EPB-check op plan, startverklaring, ventilatie en EPB-aangifte. Vaste prijs per project.`,
        image: '/img/project-2-foto-1.jpg',
        jsonld: [
          crumbs([['Home', '/'], ['EPB', '/epb/'], ['Voor architecten', '/epb/voor-architecten/']]),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'EPB-verslaggeving en ventilatieverslaggeving voor architecten',
            provider: {'@type': 'ProfessionalService', name: 'Buro-N', url: SITE.domain},
            areaServed: {'@type': 'AdministrativeArea', name: 'West-Vlaanderen'},
            audience: {'@type': 'BusinessAudience', audienceType: 'Architecten'},
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: ARCHITECTEN.faq.map((it) => ({'@type': 'Question', name: it.q, acceptedAnswer: {'@type': 'Answer', text: it.a}})),
          },
        ],
      };
    case '/afspraak/':
      return {
        title: 'Afspraak maken | Buro-N, architect en EPB-verslaggever',
        description: 'Kies een moment voor een vrijblijvend gesprek bij u thuis of online, met Buro-N, architect en erkend EPB-verslaggever in Oostrozebeke.',
        image: '/img/project-2-foto-1.jpg',
        jsonld: [crumbs([['Home', '/'], ['Afspraak', '/afspraak/']])],
      };
    case '/werkgebied/':
      return {
        title: 'EPB-verslaggever en architect Tielt, Roeselare, Kortrijk | Buro-N',
        description: 'Buro-N werkt binnen ± 30 km rond Oostrozebeke: Tielt, Roeselare, Izegem, Kortrijk, Waregem, Harelbeke, Deinze en meer. EPB-verslaggeving en architectuur.',
        image: '/img/project-2-foto-1.jpg',
        jsonld: [crumbs([['Home', '/'], ['Werkgebied', '/werkgebied/']]), ORG],
      };
    case '/faq/':
      return {
        title: 'Veelgestelde vragen over EPB en verbouwen | Buro-N',
        description: 'Antwoorden op vragen over EPB-verslaggeving, ventilatie, omgevingsvergunning en de samenwerking met architect Buro-N.',
        image: '/img/project-2-foto-1.jpg',
        jsonld: [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ.flatMap((g) => g.items).map((it) => ({'@type': 'Question', name: it.q, acceptedAnswer: {'@type': 'Answer', text: it.a}})),
          },
        ],
      };
    case '/klantenzone/':
      return {title: 'Klantenzone | Buro-N', description: 'Beveiligde toegang tot uw projectdossier bij Buro-N.', image: '/img/project-2-foto-1.jpg', noindex: true, jsonld: []};
    case '/privacy/':
      return {title: 'Privacy- en cookieverklaring | Buro-N', description: 'Hoe Buro-N omgaat met uw persoonsgegevens en welke cookies buro-n.be gebruikt.', image: '/img/project-2-foto-1.jpg', jsonld: []};
    default:
      return {title: 'Pagina niet gevonden | Buro-N', description: 'Deze pagina bestaat niet (meer).', image: '/img/project-2-foto-1.jpg', noindex: true, jsonld: []};
  }
}

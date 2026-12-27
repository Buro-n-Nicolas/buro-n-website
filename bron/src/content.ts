// Alle teksten en gegevens van buro-n.be op één plek.

export const SITE = {
  name: 'Buro-N',
  domain: 'https://www.buro-n.be',
  email: 'nicolas@buro-n.be',
  phone: '0471 24 92 47',
  phoneHref: 'tel:+32471249247',
  ep: 'EP22873',
  place: 'Oostrozebeke',
  street: 'Markt 11',
  postcode: '8780',
  owner: 'Nicolas Guilbert',
};

export type Route =
  | '/'
  | '/projecten/'
  | '/expertise/nieuwbouw/'
  | '/expertise/ingrijpende-renovatie/'
  | '/over/'
  | '/werkwijze/'
  | '/expertise/renovatie-en-regularisatie/'
  | '/expertise/advies-bij-aankoop/'
  | '/projecten/herbouw-zonevreemde-woning/'
  | '/projecten/verbouwing-eengezinswoning/'
  | '/projecten/dakuitbouw-rijwoning/'
  | '/projecten/regularisatie-woning/'
  | '/epb/'
  | '/epb/voor-architecten/'
  | '/werkgebied/'
  | '/contact/'
  | '/faq/'
  | '/klantenzone/'
  | '/privacy/'
  | '/404';

export const NAV: {label: string; href: string; match: string}[] = [
  {label: 'Architectuur', href: '/projecten/', match: '/projecten/'},
  {label: 'EPB', href: '/epb/', match: '/epb/'},
  {label: 'Vragen', href: '/faq/', match: '/faq/'},
  {label: 'Klantenzone', href: '/klantenzone/', match: '/klantenzone/'},
];

export type Slide = {
  title: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  w: number;
  h: number;
  caption: string;
};

export type Photo = {src: string; alt: string; w: number; h: number; pos?: string};

export type Project = {
  slug: string;
  expertise: 'nieuwbouw' | 'ier' | 'renovatie';
  route: Route;
  title: string;
  short: string;
  place: string;
  year: string;
  type: string;
  role: string;
  status: string;
  facts: {label: string; value: string}[];
  intro: string[];
  cover: Photo;
  photos: Photo[];
  slides: Slide[];
  plans?: (Photo & {caption: string})[];
};

export const PROJECTS: Project[] = [
  {
    slug: 'herbouw-zonevreemde-woning',
    route: '/projecten/herbouw-zonevreemde-woning/',
    expertise: 'nieuwbouw',
    title: 'Herbouw zonevreemde ééngezinswoning',
    short: 'Een landelijke woning onder één groot zadeldak',
    place: 'Lauwe',
    year: '2026',
    type: 'Sloop en herbouw',
    role: 'Architectuur',
    status: 'Vergunningsaanvraag',
    facts: [
      {label: 'Bouwvolume', value: '991 m³ (max. 1.000 m³)'},
      {label: 'Bijgebouw', value: 'Garage en tuinberging'},
      {label: 'Status', value: 'Vergunningsaanvraag'},
    ],
    intro: [
      'Een zonevreemde woning in landelijk gebied wordt gesloopt en herbouwd op een gewijzigde plaats, binnen het maximale bouwvolume van 1.000 m³.',
      'Keuken en eetruimte zijn dubbelhoog open tot in de nok, de leefruimte is een verdiepte zithoek. Een vrijstaand bijgebouw doet dienst als garage en tuinberging.',
    ],
    cover: {src: '/img/project-4-hero.jpg', alt: 'Herbouwde ééngezinswoning met wit metselwerk en donker zadeldak, gezien vanuit de tuin', w: 1800, h: 1067},
    photos: [
      {src: '/img/project-4-hero.jpg', alt: 'Herbouwde ééngezinswoning met wit metselwerk en donker zadeldak, gezien vanuit de tuin', w: 1800, h: 1067},
      {src: '/img/project-4-oprit.jpg', alt: 'Zijgevel met oprit in kasseien en tuinmuur naar het bijgebouw', w: 1800, h: 982},
    ],
    slides: [],
    plans: [
      {src: '/img/project-4-plan.png', alt: 'Grondplan gelijkvloers nieuwe toestand: inkom, keuken, eetkamer, leefruimte, speelkamer, bureau en ouderslaapkamer', w: 2573, h: 960, caption: 'Gelijkvloers, nieuwe toestand.'},
      {src: '/img/project-4-gevel.png', alt: 'Achtergevel nieuwe toestand met doorlopend zadeldak en dakkapel', w: 3300, h: 760, caption: 'Achtergevel, nieuwe toestand.'},
    ],
  },
  {
    slug: 'verbouwing-eengezinswoning',
    route: '/projecten/verbouwing-eengezinswoning/',
    expertise: 'renovatie',
    title: 'Verbouwing ééngezinswoning',
    short: 'Een open leefhuis rond tuin en zwembad',
    place: 'Aalter',
    year: '2026',
    type: 'Renovatie woning',
    role: 'Architectuur, EPB, ventilatie',
    status: 'In ontwerp',
    facts: [
      {label: 'Energielabel origineel', value: 'C'},
      {label: 'Ventilatie', value: 'Systeem D'},
      {label: 'Status', value: 'In ontwerp'},
    ],
    intro: [
      'Een bestaande woning wordt een open leefhuis, met keuken, eethoek en zithoek rond de tuin en het zwembad.',
      'Het grondplan is uitgewerkt in twee varianten, zodat de bouwheer de indeling van slaapkamers, berging en badkamer kon afwegen.',
    ],
    cover: {src: '/img/project-1-hero.jpg', alt: 'Achtergevel met zwembad, verbouwing ééngezinswoning in Aalter', w: 1706, h: 922},
    photos: [
      {src: '/img/project-1-buitenbeeld.jpg', alt: 'Achtergevel bij zonsondergang met overdekt terras, zwembad en loungehoek', w: 1706, h: 922},
      {src: '/img/project-1-keuken.jpg', alt: 'Sfeerbeeld keuken met eiland en eethoek', w: 1677, h: 938},
      {src: '/img/project-1-woonkamer.jpg', alt: 'Sfeerbeeld woonkamer met haard en maatwerkkast', w: 1665, h: 945},
    ],
    slides: [
      {
        title: 'Van bestaand naar nieuw',
        before: '/img/project-1-plan-bestaand.png',
        after: '/img/project-1-plan-nieuw.png',
        beforeAlt: 'Grondplan bestaande toestand, verbouwing ééngezinswoning Aalter',
        afterAlt: 'Grondplan nieuwe toestand variant 2, verbouwing ééngezinswoning Aalter',
        w: 2021,
        h: 1698,
        caption: 'Links de bestaande toestand, rechts de nieuwe toestand (variant 2).',
      },
    ],
  },
  {
    slug: 'dakuitbouw-rijwoning',
    route: '/projecten/dakuitbouw-rijwoning/',
    expertise: 'renovatie',
    title: 'Dakuitbouw rijwoning',
    short: 'Van zolder naar volwaardige verdieping',
    place: 'Kortrijk',
    year: '2023',
    type: 'Renovatie, dakuitbouw',
    role: 'Architectuur, EPB, ventilatie',
    status: 'Opgeleverd',
    facts: [
      {label: 'EPB', value: 'Renovatie'},
      {label: 'Ventilatie', value: 'Systeem C'},
      {label: 'Status', value: 'Opgeleverd'},
    ],
    intro: [
      'Een nieuw dakvolume aan de achterzijde maakt van de zolder een volwaardige verdieping met slaapkamer, dressing en badkamer.',
    ],
    cover: {src: '/img/project-2-foto-1.jpg', alt: 'Gerealiseerde dakuitbouw met donkere gevelbekleding en grote glaspartij, rijwoning Kortrijk', w: 1600, h: 1800, pos: '50% 15%'},
    photos: [
      {src: '/img/project-2-foto-1.jpg', alt: 'Gerealiseerde dakuitbouw met donkere gevelbekleding en grote glaspartij', w: 1600, h: 1800},
      {src: '/img/project-2-foto-2.jpg', alt: 'Achtergevel na de verbouwing: dakuitbouw boven de bestaande kroonlijst', w: 1440, h: 1933},
    ],
    slides: [
      {
        title: 'Achtergevel',
        before: '/img/project-2-gevel-bestaand.png',
        after: '/img/project-2-gevel-nieuw.png',
        beforeAlt: 'Achtergevel bestaande toestand, rijwoning Kortrijk',
        afterAlt: 'Achtergevel nieuwe toestand met dakuitbouw, rijwoning Kortrijk',
        w: 2292,
        h: 1688,
        caption: 'Links de bestaande achtergevel, rechts de nieuwe met dakuitbouw.',
      },
      {
        title: 'Plan zolderverdieping',
        before: '/img/project-2-plan-bestaand.png',
        after: '/img/project-2-plan-nieuw.png',
        beforeAlt: 'Grondplan zolder bestaande toestand',
        afterAlt: 'Grondplan zolderverdieping nieuwe toestand met slaapkamer, dressing en badkamer',
        w: 1417,
        h: 1917,
        caption: 'Links de bestaande zolder, rechts de nieuwe indeling met slaapkamer, dressing en badkamer.',
      },
    ],
  },
  {
    slug: 'regularisatie-woning',
    route: '/projecten/regularisatie-woning/',
    expertise: 'renovatie',
    title: 'Regularisatie en nieuwe inrichting woning',
    short: 'Garage wordt wasberging, keuken opent naar de eetruimte',
    place: 'Oostrozebeke',
    year: '2025',
    type: 'Regularisatie, nieuwe interieurinrichting',
    role: 'Architectuur, EPB, ventilatie',
    status: 'Regularisatie',
    facts: [],
    intro: [
      'Een bestaande woning wordt geregulariseerd en krijgt een nieuwe indeling: de garage wordt wasberging, de keuken opent naar de eetruimte.',
    ],
    cover: {src: '/img/project-3-uitbreiding.jpg', alt: 'Sfeerbeeld uitbreiding met grote glaspartij en eetruimte, woning Oostrozebeke', w: 1774, h: 887},
    photos: [
      {src: '/img/project-3-interieur.jpg', alt: 'Sfeerbeeld open keuken en eettafel in warm zonlicht', w: 1784, h: 882},
      {src: '/img/project-3-uitbreiding.jpg', alt: 'Sfeerbeeld uitbreiding met grote glaspartij en eetruimte', w: 1774, h: 887},
    ],
    slides: [
      {
        title: 'Van bestaand naar nieuw',
        before: '/img/project-3-plan-bestaand.png',
        after: '/img/project-3-plan-nieuw.png',
        beforeAlt: 'Grondplan bestaande toestand met garage, woning Oostrozebeke',
        afterAlt: 'Grondplan nieuwe toestand met wasberging en open keuken, woning Oostrozebeke',
        w: 1417,
        h: 2021,
        caption: 'Links de bestaande toestand, rechts de nieuwe toestand.',
      },
    ],
  },
];

export const SERVICES = [
  {
    title: 'Architectuur',
    text: 'Nieuwbouw en renovatie van woningen en bedrijfsgebouwen. Kleine projecten rekenen we per uur, niet als percentage van de bouwkost.',
    href: '/projecten/',
    link: 'Bekijk de architectuur',
  },
  {
    title: 'EPB-verslaggeving',
    text: 'Van startverklaring tot EPB-aangifte, door een erkend verslaggever (nr. EP22873).',
    href: '/epb/',
    link: 'Alles over EPB',
  },
  {
    title: 'Ventilatieverslaggeving',
    text: 'Ventilatievoorontwerp, controle op de werf en ventilatieprestatieverslag.',
    href: '/epb/',
    link: 'Hoe het verloopt',
  },
  {
    title: 'Stabiliteit en veiligheid',
    text: 'Op vraag schakelen we onze vaste partners in voor stabiliteitsstudie en veiligheidscoördinatie. Zo blijft alles bij één aanspreekpunt.',
    href: '/werkwijze/',
    link: 'Onze werkwijze',
  },
];

export const VALUES = [
  {title: 'Duurzaam bouwen', text: 'EPB-eisen als hefboom richting de klimaatdoelen van 2050.'},
  {title: 'Architecturaal verantwoord', text: 'Het concept blijft overeind, dankzij heldere afstemming.'},
  {title: 'Economisch haalbaar', text: 'Comfort en kost in balans, voor een kostenoptimaal ontwerp.'},
];

export const STEPS = [
  {title: 'Kennismaking', text: 'We bespreken uw wensen, het budget en de plek, bij u thuis of ter plaatse. U krijgt meteen een eerste inschatting van wat mogelijk is en hoe we samenwerken.'},
  {title: 'Schetsontwerp', text: 'Eerste ideeën op papier: indeling, volume en lichtinval. We rekenen al een eerste keer na of het ontwerp de EPB-eisen haalt.'},
  {title: 'Voorontwerp', text: 'Het ontwerp wordt concreet: materialen, technieken en een raming van de bouwkost. Samen kiezen we waar het budget het meeste oplevert.'},
  {title: 'Omgevingsvergunning', text: 'We stellen het vergunningsdossier samen en dienen het in. De EPB-voorafberekening en het ventilatievoorontwerp maken we in dezelfde beweging.'},
  {title: 'Uitvoeringsdossier en offertes', text: 'Detailplannen en lastenboek, zodat aannemers correct kunnen prijzen. We vergelijken de offertes samen met u. Stabiliteit en veiligheid regelen we op vraag via onze vaste partners.'},
  {title: 'Werfopvolging', text: 'Regelmatige werfbezoeken en verslagen. We controleren of isolatie, luchtdichtheid en ventilatie uitgevoerd worden zoals berekend.'},
  {title: 'Oplevering en EPB-aangifte', text: 'We begeleiden de oplevering en dienen de EPB-aangifte in. Bij nieuwbouw ontvangt u uw EPC Bouw.'},
];

export const WERKWIJZE_EXTRA = [
  {title: 'Eerlijk honorarium', text: 'Kleine projecten rekenen we per uur, niet als percentage van de bouwkost. Grotere projecten krijgen een offerte op maat.'},
  {title: 'EPB van bij de eerste schets', text: 'Als architect én verslaggever bewaken we de energieprestatie van bij de eerste schets.'},
  {title: 'Woningen en bedrijven', text: 'Nieuwbouw en renovatie, voor particulieren en ondernemers.'},
];

export const EPB_FIGURES = [
  {value: 'E30', label: 'E-peil', text: 'Het totale energieverbruik van het gebouw. Hoe lager, hoe zuiniger. Maximum voor een nieuwbouwwoning.'},
  {value: 'S28', label: 'S-peil', text: 'De kwaliteit van de gebouwschil: isolatie, compactheid, ramen en luchtdichtheid.'},
  {value: '15', unit: 'kWh/m²·jaar', label: 'Zonne-energie', text: 'Minimale eigen productie met zonnepanelen of een zonneboiler bij nieuwbouw.'},
];

export const EPB_TABLE = {
  head: ['Eis', 'Nieuwbouw', 'Ingrijpende energetische renovatie', 'Renovatie'],
  rows: [
    ['E-peil', 'Maximaal E30', 'Maximaal E60', 'Geen eis'],
    ['S-peil', 'Maximaal S28', 'Geen eis', 'Geen eis'],
    ['Isolatie', 'Maximale U-waarden', 'Maximale U-waarden voor nieuwe en nageïsoleerde delen', 'Maximale U-waarden voor nieuwe en nageïsoleerde delen'],
    ['Ventilatie', 'Minimale ventilatievoorzieningen', 'Minimale ventilatievoorzieningen', 'Bij nieuwe ruimtes en bij vervanging van ramen'],
    ['Oververhitting', 'Risico beperken', 'Geen eis', 'Geen eis'],
    ['Hernieuwbare energie', 'Min. 15 kWh/m²·jaar zonne-energie', 'Min. 20 kWh/m²·jaar', 'Geen eis'],
    ['Verwarming', 'Geen aardgasaansluiting; installatierendement min. 130%, afgifte max. 45 °C', 'Installatierendement min. 130% (een ketel alleen volstaat niet)', 'Minimale eisen voor nieuwe of vervangen installaties'],
  ],
  note: 'Een renovatie is ingrijpend wanneer minstens 75% van de buitenschil (na)geïsoleerd wordt én de verwarmingsinstallatie volledig vervangen wordt. Bron: EPB-pedia, Vlaamse overheid. De eisen hangen af van het aanvraagjaar; wij checken ze altijd voor uw dossier.',
};

export const EPB_STEPS = [
  {title: 'Verslaggever aanstellen', text: 'U stelt een EPB-verslaggever en een ventilatieverslaggever aan. Bij Buro-N is dat één persoon.'},
  {title: 'Startverklaring', text: 'Vóór de werken: een voorafberekening en het ventilatievoorontwerp. Pas daarna mogen de werken starten.'},
  {title: 'Opvolging tijdens de werken', text: "Facturen, foto’s en technische fiches van materialen en installaties verzamelen we onderweg."},
  {title: 'EPB-aangifte', text: 'Na de werken berekenen we de werkelijke prestatie. Bij nieuwbouw krijgt u ook een EPC Bouw.'},
];

export const EPB_TIPS = [
  {title: 'Compact ontwerpen', text: 'Een eenvoudige, compacte vorm verliest minder warmte. Dat is de goedkoopste winst en wordt al bij de schets beslist.'},
  {title: 'Luchtdicht bouwen', text: 'Een luchtdichtheidstest (blowerdoortest) is nodig voor een voldoende laag S-peil en levert vaak meer op dan extra isolatie.'},
  {title: 'Bouwknopen goed uitvoeren', text: 'Aansluitingen tussen muur, vloer, dak en ramen zorgvuldig detailleren voorkomt warmteverlies, condensatie en schimmel.'},
  {title: 'Warmtepomp op lage temperatuur', text: 'Combineer een warmtepomp met vloerverwarming of grote radiatoren, zodat ze zo zuinig mogelijk werkt.'},
  {title: 'Ventilatie met warmteterugwinning', text: 'Een balansventilatie (systeem D) recupereert warmte uit de afgevoerde lucht en verlaagt zo het E-peil.'},
  {title: 'Zonnepanelen en zonwering', text: 'Zonnepanelen verlagen het E-peil; buitenzonwering en overstekken houden de woning koel in de zomer.'},
];

export const FAQ = [
  {
    group: 'EPB en ventilatie',
    items: [
      {q: 'Wanneer moet ik een EPB-verslaggever aanstellen?', a: 'In elk geval vóór de start van de werken: de verslaggever moet dan de startverklaring indienen. Best doet u het al tijdens het ontwerp. Zo kunnen we bijsturen op plan, wat goedkoper is dan op de werf.'},
      {q: 'Ben ik EPB-plichtig?', a: 'Zodra uw werken vergunnings- of meldingsplichtig zijn, gelden er EPB-eisen. Welke precies, hangt af van de bestemming, de aard van de werken en het jaar van uw aanvraag. Twijfelt u? Stuur ons uw plannen, dan kijken we het na.'},
      {q: 'Wat is het verschil tussen EPB en EPC?', a: 'EPB zijn de eisen waaraan uw bouw of verbouwing moet voldoen. Het EPC is een certificaat dat de energieprestatie toont. Bij nieuwbouw en ingrijpende energetische renovatie krijgt u na de EPB-aangifte een EPC Bouw.'},
      {q: 'Mag mijn EPB-verslaggever ook de ventilatieverslaggever zijn?', a: 'Ja. Bij Buro-N doen we beide, zodat u één aanspreekpunt en één dossier hebt.'},
      {q: 'Wat als het E-peil niet gehaald wordt?', a: 'Dan kan de overheid een boete opleggen: hoe groter de overschrijding, hoe hoger de boete. Daarom rekenen we vooraf en volgen we op tijdens de werken, zodat u tijdig kunt bijsturen.'},
      {q: 'Wat moet ik bijhouden tijdens de werken?', a: "Facturen, technische fiches van isolatie, ramen en installaties, en foto’s van de isolatie vóór ze wordt afgewerkt. Wij geven u bij de start een duidelijke checklist."},
      {q: 'Wanneer wordt de EPB-aangifte ingediend?', a: 'Na de ingebruikname of het einde van de werken, op basis van de werkelijk gebruikte materialen en installaties. Bezorg ons uw stavingsstukken zo snel mogelijk, dan is uw dossier snel afgerond.'},
    ],
  },
  {
    group: 'Architectuur en samenwerking',
    items: [
      {q: 'Hoe rekenen jullie af?', a: 'EPB- en ventilatieverslaggeving tegen een vaste prijs per project. Kleine architectuurprojecten rekenen we per uur, niet als percentage van de bouwkost. Voor grotere projecten maken we een offerte op maat.'},
      {q: 'Werken jullie ook voor bedrijven?', a: 'Ja. We ontwerpen en renoveren woningen én bedrijfsgebouwen, en verzorgen voor beide de EPB-verslaggeving.'},
      {q: 'Kunnen jullie ook stabiliteit en veiligheid regelen?', a: 'Ja, op vraag. We werken met vaste partners voor de stabiliteitsstudie en de veiligheidscoördinatie. U houdt één aanspreekpunt.'},
      {q: 'Ik heb al een architect. Kunnen jullie enkel de EPB doen?', a: 'Zeker. We stemmen af met uw architect, zodat het architecturale concept overeind blijft en de EPB-eisen gehaald worden.'},
      {q: 'In welke regio werken jullie?', a: 'Vanuit Oostrozebeke, lokaal in West-Vlaanderen.'},
    ],
  },
];

export const OFFERTE = {
  services: ['Architectuur', 'EPB', 'Ventilatie', 'EPB en ventilatie', 'Stabiliteit en veiligheid', 'Advies bij aankoop'],
  kinds: ['Nieuwbouw', 'Renovatie', 'Regularisatie'],
  uses: ['Woning', 'Bedrijfsgebouw'],
  facts: [
    'EPB en ventilatie: vaste prijs per project',
    'Architectuur: kleine projecten per uur, grotere op offerte',
    'Vrijblijvend en zonder verplichtingen',
  ],
};

// Pagina voor architecten: EPB- en ventilatieverslaggeving voor hun projecten.
// Bewust geen "zelf architect" als voordeel: voor een collega is dat eerder een risico.
export const ARCHITECTEN = {
  reasons: [
    {title: 'Uw ontwerp blijft van u', text: 'Wij rekenen en adviseren, u maakt de ontwerpkeuzes.'},
    {title: 'Eén aanspreekpunt', text: 'EPB en ventilatie in één persoon.'},
    {title: 'Vaste prijs per project', text: 'Vooraf gekend, ook als we tijdens het ontwerp extra rekenen.'},
  ],
  phases: [
    {
      title: 'Aanvraag en prijs',
      when: 'Zodra er een schets of plan is',
      we: ['Bekijken de plannen en het type werk', 'Bezorgen een vaste prijs voor het project', 'Regelen de aanstelling met de bouwheer'],
      you: ['Plannen, doorsneden en gevels (schets volstaat)', 'Type werk: nieuwbouw, IER of renovatie', 'Gegevens van de bouwheer'],
    },
    {
      title: 'Advies op plan',
      when: 'Tijdens ontwerp en vergunningsaanvraag',
      we: ['Maken een eerste berekening van E-peil, S-peil en U-waarden', 'Geven advies over isolatie, ramen, luchtdichtheid en technieken', 'Rekenen varianten door als u twijfelt'],
      you: ['Opbouw van muren, vloeren en dak, voor zover gekend', 'Gewenste technieken (verwarming, ventilatie, zonnepanelen)', 'Wijzigingen aan het ontwerp'],
    },
    {
      title: 'Startverklaring',
      when: 'Vóór de start van de werken',
      we: ['Maken het ventilatievoorontwerp', 'Maken de voorafberekening en dienen de startverklaring in bij het VEKA', 'Bezorgen ze ter ondertekening aan de bouwheer en aan u'],
      you: ['Definitieve keuzes voor materialen en technieken', 'Voorziene startdatum van de werken', 'Uw handtekening op de startverklaring'],
    },
    {
      title: 'Tijdens de werken',
      when: 'Van ruwbouw tot afwerking',
      we: ['Verzamelen technische fiches, facturen en foto’s bij bouwheer en aannemers', 'Rekenen opnieuw bij wijzigingen op de werf', 'Signaleren tijdig als een eis in gevaar komt'],
      you: ['Wijzigingen in uitvoering of materialen melden', 'Contactgegevens van de aannemers'],
    },
    {
      title: 'Oplevering en aangifte',
      when: 'Na de werken of bij ingebruikname',
      we: ['Plannen de luchtdichtheidstest en de ventilatiemetingen met een vaste partner', 'Maken het ventilatieprestatieverslag en de EPB-aangifte op', 'Bij nieuwbouw: het EPC Bouw'],
      you: ['Laten weten wanneer de werken klaar zijn of de woning in gebruik is'],
    },
  ],
  deadline: 'De EPB-aangifte moet bij nieuwbouw binnen 12 maanden na ingebruikname of het einde van de werken ingediend zijn, en in elk geval uiterlijk 6 jaar na de vergunning. Bij renovatie en IER telt enkel die termijn van 6 jaar.',
  faq: [
    {q: 'Wie stelt de EPB-verslaggever aan: de architect of de bouwheer?', a: 'Formeel stelt de bouwheer de EPB-verslaggever aan. In de praktijk raadt de architect vaak een verslaggever aan. Wij regelen de aanstelling dan samen met de bouwheer.'},
    {q: 'Wanneer schakelt u Buro-N best in?', a: 'Het liefst tijdens het voorontwerp, zodat we op plan kunnen bijsturen. Uiterlijk vóór de start van de werken, want dan moet de startverklaring ingediend zijn.'},
    {q: 'Moet ik als architect de startverklaring ondertekenen?', a: 'Ja. De bouwheer, de architect en de verslaggever ondertekenen de startverklaring. Wij bezorgen ze u klaar om te tekenen.'},
    {q: 'Werkt Buro-N ook voor bedrijfsgebouwen?', a: 'Ja. Voor bedrijfsgebouwen gelden andere EPB-eisen; die bekijken we per project.'},
    {q: 'Wat kost EPB-verslaggeving voor een project?', a: 'Een vaste prijs per project, afhankelijk van het type werk en de omvang. Stuur de plannen door, dan krijgt u een offerte.'},
    {q: 'Neemt Buro-N contact op met mijn klant?', a: 'Alleen in overleg met u. U blijft het aanspreekpunt voor het ontwerp; wij volgen de EPB- en ventilatiekant op.'},
  ],
};

// Werkgebied: gemeenten binnen ongeveer 30 km rond Oostrozebeke (afstand in vogelvlucht, afgerond).
// Postcodes en deelgemeenten volgens vlaanderen.be (organisatiepagina's van de gemeenten), na de fusies van 2025.
export const WERKGEBIED: {name: string; km: number; province: string; postcodes: string; parts: string[]}[] = [
  {
    "name": "Oostrozebeke",
    "km": 0,
    "province": "West-Vlaanderen",
    "postcodes": "8780",
    "parts": []
  },
  {
    "name": "Wielsbeke",
    "km": 3,
    "province": "West-Vlaanderen",
    "postcodes": "8710",
    "parts": [
      "Wielsbeke",
      "Ooigem",
      "Sint-Baafs-Vijve"
    ]
  },
  {
    "name": "Ingelmunster",
    "km": 6,
    "province": "West-Vlaanderen",
    "postcodes": "8770",
    "parts": []
  },
  {
    "name": "Dentergem",
    "km": 7,
    "province": "West-Vlaanderen",
    "postcodes": "8720",
    "parts": [
      "Dentergem",
      "Markegem",
      "Oeselgem",
      "Wakken"
    ]
  },
  {
    "name": "Harelbeke",
    "km": 7,
    "province": "West-Vlaanderen",
    "postcodes": "8530, 8531",
    "parts": [
      "Harelbeke",
      "Bavikhove",
      "Hulste"
    ]
  },
  {
    "name": "Waregem",
    "km": 7,
    "province": "West-Vlaanderen",
    "postcodes": "8790, 8791, 8792, 8793",
    "parts": [
      "Waregem",
      "Beveren-Leie",
      "Desselgem",
      "Sint-Eloois-Vijve"
    ]
  },
  {
    "name": "Deerlijk",
    "km": 8,
    "province": "West-Vlaanderen",
    "postcodes": "8540",
    "parts": []
  },
  {
    "name": "Lendelede",
    "km": 8,
    "province": "West-Vlaanderen",
    "postcodes": "8860",
    "parts": []
  },
  {
    "name": "Zulte",
    "km": 8,
    "province": "Oost-Vlaanderen",
    "postcodes": "9870",
    "parts": [
      "Zulte",
      "Machelen",
      "Olsene"
    ]
  },
  {
    "name": "Izegem",
    "km": 9,
    "province": "West-Vlaanderen",
    "postcodes": "8870",
    "parts": [
      "Izegem",
      "Emelgem",
      "Kachtem"
    ]
  },
  {
    "name": "Kuurne",
    "km": 9,
    "province": "West-Vlaanderen",
    "postcodes": "8520",
    "parts": []
  },
  {
    "name": "Tielt",
    "km": 9,
    "province": "West-Vlaanderen",
    "postcodes": "8700, 8760",
    "parts": [
      "Tielt",
      "Aarsele",
      "Kanegem",
      "Meulebeke",
      "Schuiferskapelle"
    ]
  },
  {
    "name": "Pittem",
    "km": 10,
    "province": "West-Vlaanderen",
    "postcodes": "8740",
    "parts": [
      "Pittem",
      "Egem"
    ]
  },
  {
    "name": "Ardooie",
    "km": 11,
    "province": "West-Vlaanderen",
    "postcodes": "8850, 8851",
    "parts": [
      "Ardooie",
      "Koolskamp"
    ]
  },
  {
    "name": "Kortrijk",
    "km": 12,
    "province": "West-Vlaanderen",
    "postcodes": "8500, 8501, 8510, 8511",
    "parts": [
      "Kortrijk",
      "Aalbeke",
      "Bellegem",
      "Bissegem",
      "Heule",
      "Kooigem",
      "Marke",
      "Rollegem"
    ]
  },
  {
    "name": "Zwevegem",
    "km": 12,
    "province": "West-Vlaanderen",
    "postcodes": "8550, 8551, 8552, 8553, 8554",
    "parts": [
      "Zwevegem",
      "Heestert",
      "Moen",
      "Otegem",
      "Sint-Denijs"
    ]
  },
  {
    "name": "Anzegem",
    "km": 14,
    "province": "West-Vlaanderen",
    "postcodes": "8570, 8572, 8573",
    "parts": [
      "Anzegem",
      "Gijzelbrechtegem",
      "Ingooigem",
      "Kaster",
      "Tiegem",
      "Vichte"
    ]
  },
  {
    "name": "Kruisem",
    "km": 14,
    "province": "Oost-Vlaanderen",
    "postcodes": "9750, 9770, 9771, 9772",
    "parts": [
      "Huise",
      "Kruishoutem",
      "Nokere",
      "Ouwegem",
      "Wannegem-Lede",
      "Zingem"
    ]
  },
  {
    "name": "Wortegem-Petegem",
    "km": 14,
    "province": "Oost-Vlaanderen",
    "postcodes": "9790",
    "parts": [
      "Elsegem",
      "Moregem",
      "Ooike",
      "Petegem-aan-de-Schelde",
      "Wortegem"
    ]
  },
  {
    "name": "Deinze",
    "km": 15,
    "province": "Oost-Vlaanderen",
    "postcodes": "9800, 9850",
    "parts": [
      "Deinze",
      "Astene",
      "Bachte-Maria-Leerne",
      "Gottem",
      "Grammene",
      "Hansbeke",
      "Landegem",
      "Meigem",
      "Merendree",
      "Nevele",
      "Petegem-aan-de-Leie",
      "Poesele",
      "Sint-Martens-Leerne",
      "Vinkt",
      "Vosselare",
      "Wontergem",
      "Zeveren"
    ]
  },
  {
    "name": "Roeselare",
    "km": 15,
    "province": "West-Vlaanderen",
    "postcodes": "8800",
    "parts": [
      "Roeselare",
      "Beveren",
      "Oekene",
      "Rumbeke"
    ]
  },
  {
    "name": "Wevelgem",
    "km": 16,
    "province": "West-Vlaanderen",
    "postcodes": "8560",
    "parts": [
      "Wevelgem",
      "Gullegem",
      "Moorsele"
    ]
  },
  {
    "name": "Wingene",
    "km": 16,
    "province": "West-Vlaanderen",
    "postcodes": "8750, 8755",
    "parts": [
      "Wingene",
      "Ruiselede",
      "Zwevezele"
    ]
  },
  {
    "name": "Ledegem",
    "km": 17,
    "province": "West-Vlaanderen",
    "postcodes": "8880",
    "parts": [
      "Ledegem",
      "Rollegem-Kapelle",
      "Sint-Eloois-Winkel"
    ]
  },
  {
    "name": "Avelgem",
    "km": 18,
    "province": "West-Vlaanderen",
    "postcodes": "8580, 8581, 8582, 8583",
    "parts": [
      "Avelgem",
      "Bossuit",
      "Kerkhove",
      "Outrijve",
      "Waarmaarde"
    ]
  },
  {
    "name": "Hooglede",
    "km": 19,
    "province": "West-Vlaanderen",
    "postcodes": "8830",
    "parts": [
      "Hooglede",
      "Gits"
    ]
  },
  {
    "name": "Lichtervelde",
    "km": 19,
    "province": "West-Vlaanderen",
    "postcodes": "8810",
    "parts": []
  },
  {
    "name": "Nazareth-De Pinte",
    "km": 19,
    "province": "Oost-Vlaanderen",
    "postcodes": "9810, 9840",
    "parts": [
      "De Pinte",
      "Eke",
      "Nazareth",
      "Zevergem"
    ]
  },
  {
    "name": "Aalter",
    "km": 20,
    "province": "Oost-Vlaanderen",
    "postcodes": "9880, 9881, 9910",
    "parts": [
      "Aalter",
      "Bellem",
      "Knesselare",
      "Lotenhulle",
      "Poeke",
      "Ursel"
    ]
  },
  {
    "name": "Kluisbergen",
    "km": 20,
    "province": "Oost-Vlaanderen",
    "postcodes": "9690",
    "parts": [
      "Berchem",
      "Kwaremont",
      "Ruien",
      "Zulzeke"
    ]
  },
  {
    "name": "Menen",
    "km": 20,
    "province": "West-Vlaanderen",
    "postcodes": "8930",
    "parts": [
      "Menen",
      "Lauwe",
      "Rekkem"
    ]
  },
  {
    "name": "Moorslede",
    "km": 20,
    "province": "West-Vlaanderen",
    "postcodes": "8890",
    "parts": [
      "Moorslede",
      "Dadizele"
    ]
  },
  {
    "name": "Oudenaarde",
    "km": 21,
    "province": "Oost-Vlaanderen",
    "postcodes": "9700",
    "parts": [
      "Oudenaarde",
      "Bevere",
      "Edelare",
      "Eine",
      "Ename",
      "Heurne",
      "Leupegem",
      "Mater",
      "Melden",
      "Mullem",
      "Nederename",
      "Volkegem",
      "Welden"
    ]
  },
  {
    "name": "Spiere-Helkijn",
    "km": 22,
    "province": "West-Vlaanderen",
    "postcodes": "8587",
    "parts": [
      "Spiere",
      "Helkijn"
    ]
  },
  {
    "name": "Gavere",
    "km": 23,
    "province": "Oost-Vlaanderen",
    "postcodes": "9890",
    "parts": [
      "Gavere",
      "Asper",
      "Baaigem",
      "Dikkelvenne",
      "Semmerzake",
      "Vurste"
    ]
  },
  {
    "name": "Staden",
    "km": 23,
    "province": "West-Vlaanderen",
    "postcodes": "8840",
    "parts": [
      "Staden",
      "Oostnieuwkerke",
      "Westrozebeke"
    ]
  },
  {
    "name": "Torhout",
    "km": 23,
    "province": "West-Vlaanderen",
    "postcodes": "8820",
    "parts": []
  },
  {
    "name": "Beernem",
    "km": 24,
    "province": "West-Vlaanderen",
    "postcodes": "8730",
    "parts": [
      "Beernem",
      "Oedelem",
      "Sint-Joris"
    ]
  },
  {
    "name": "Kortemark",
    "km": 24,
    "province": "West-Vlaanderen",
    "postcodes": "8610",
    "parts": [
      "Kortemark",
      "Handzame",
      "Werken",
      "Zarren"
    ]
  },
  {
    "name": "Sint-Martens-Latem",
    "km": 24,
    "province": "Oost-Vlaanderen",
    "postcodes": "9830, 9831",
    "parts": [
      "Sint-Martens-Latem",
      "Deurle"
    ]
  },
  {
    "name": "Maarkedal",
    "km": 25,
    "province": "Oost-Vlaanderen",
    "postcodes": "9680, 9681, 9688",
    "parts": [
      "Etikhove",
      "Maarke-Kerkem",
      "Nukerke",
      "Schorisse"
    ]
  },
  {
    "name": "Zonnebeke",
    "km": 25,
    "province": "West-Vlaanderen",
    "postcodes": "8980",
    "parts": [
      "Zonnebeke",
      "Beselare",
      "Geluveld",
      "Passendale",
      "Zandvoorde"
    ]
  },
  {
    "name": "Wervik",
    "km": 26,
    "province": "West-Vlaanderen",
    "postcodes": "8940",
    "parts": [
      "Wervik",
      "Geluwe"
    ]
  },
  {
    "name": "Oostkamp",
    "km": 27,
    "province": "West-Vlaanderen",
    "postcodes": "8020",
    "parts": [
      "Oostkamp",
      "Hertsberge",
      "Ruddervoorde",
      "Waardamme"
    ]
  },
  {
    "name": "Ronse",
    "km": 27,
    "province": "Oost-Vlaanderen",
    "postcodes": "9600",
    "parts": []
  }
];

// Pagina kleine verbouwingen en regularisaties: het werk waar Buro-N het sterkst staat (per uur, geen percentage).
export const KLEIN = {
  kinds: [
    {title: 'Regularisatie', text: 'Werken zonder vergunning alsnog in orde brengen. Vaak nodig bij een verkoop of een nieuwe verbouwing.'},
    {title: 'Dakuitbouw en zolder', text: 'Van zolder naar volwaardige verdieping.'},
    {title: 'Aanbouw of uitbreiding', text: 'Extra leefruimte, keuken of slaapkamer.'},
    {title: 'Nieuwe indeling', text: 'Ruimtes openmaken, verplaatsen of samenvoegen.'},
    {title: 'Gevel en ramen', text: 'Nieuwe ramen, een nieuwe gevel of buitenisolatie.'},
    {title: 'Melding of vergunning', text: 'We kiezen de juiste procedure en maken het dossier op.'},
  ],
  why: [
    {title: 'Per uur, niet per percentage', text: 'U betaalt de tijd die uw project echt vraagt. Een percentage van de bouwkost past slecht bij kleine werken.'},
    {title: 'Vooraf een inschatting', text: 'U weet vooraf hoeveel uren het ongeveer vraagt.'},
    {title: 'Vaste partners', text: 'Stabiliteit en veiligheid regelen we op vraag, zodat u één aanspreekpunt houdt.'},
  ],
  steps: [
    {title: 'Kennismaking ter plaatse', text: 'We bekijken de woning en bespreken wat u wil, en wat mag.'},
    {title: 'Opmeting en bestaande toestand', text: 'We meten op en tekenen de woning zoals ze nu is. Bij een regularisatie is dat de basis van het dossier.'},
    {title: 'Ontwerp', text: 'Een voorstel voor de nieuwe toestand, met plannen, doorsneden en gevels.'},
    {title: 'Vergunning of melding', text: 'We stellen het dossier samen en dienen het in via het Omgevingsloket.'},
    {title: 'Uitvoering', text: 'Op vraag volgen we de werf op. Stabiliteit en veiligheid regelen we via vaste partners.'},
  ],
  faq: [
    {q: 'Wat is een regularisatie?', a: 'Een vergunning aanvragen voor werken die al uitgevoerd zijn zonder de nodige vergunning. De gemeente beoordeelt het dossier zoals een gewone aanvraag.'},
    {q: 'Heb ik een architect nodig voor een kleine verbouwing?', a: 'Voor vergunningsplichtige werken is in Vlaanderen in de regel een architect verplicht. Er zijn uitzonderingen, bijvoorbeeld voor sommige werken met een melding. Dat bekijken we samen bij de kennismaking.'},
    {q: 'Wat kost een architect per uur bij Buro-N?', a: 'We werken met een vast uurtarief. Na de kennismaking krijgt u een inschatting van het aantal uren voor uw project.'},
    {q: 'Hoe lang duurt een vergunningsaanvraag?', a: 'Dat hangt af van de procedure en de gemeente. We dienen het dossier zo snel mogelijk in en houden u op de hoogte.'},
  ],
};

// Pagina advies bij aankoop: samen een woning bekijken vóór een bod of compromis.
// Renovatieplicht volgens vlaanderen.be (versoepeling goedgekeurd 12/12/2025): label E of F -> binnen 6 jaar minstens label D.
export const AANKOOP = {
  checks: [
    {title: 'Mogelijkheden', text: 'Andere indeling, aanbouw, dakuitbouw of extra slaapkamer?'},
    {title: 'Wat mag er', text: 'Bestemming en voorschriften van het perceel.'},
    {title: 'Vergunde toestand', text: 'Is alles vergund, ook de veranda of het tuinhuis? Onvergunde werken kunnen later voor problemen zorgen.'},
    {title: 'Energie en renovatieplicht', text: 'Wat het EPC zegt en welke werken nodig zijn.'},
    {title: 'Zichtbare aandachtspunten', text: 'Vocht, scheuren, dak, ramen en technieken.'},
    {title: 'Een eerste grootteorde', text: 'Wat de verbouwing ongeveer vraagt, voor uw bod en budget.'},
  ],
  duty: 'Koopt u een woning of appartement met EPC-label E of F, dan moet u het binnen 6 jaar na de aankoop renoveren tot minstens label D. Dat bewijst u met een nieuw EPC.',
  steps: [
    {title: 'Stuur het zoekertje door', text: 'Een link naar het pand en wat u ermee wil doen volstaat.'},
    {title: 'Bezoek ter plaatse', text: 'We gaan samen kijken, op het moment dat u met de makelaar of verkoper afspreekt.'},
    {title: 'Advies', text: 'Ter plaatse bespreken we de mogelijkheden en aandachtspunten. Op vraag zetten we ze daarna kort op papier.'},
    {title: 'Na de aankoop', text: 'Beslist u te kopen, dan kunnen we verder met ontwerp, vergunning en EPB.'},
  ],
  faq: [
    {q: 'Wanneer schakel ik best een architect in bij een aankoop?', a: 'Vóór u een bod doet of een compromis tekent. Dan kan wat we zien nog meewegen in uw beslissing en in uw prijs.'},
    {q: 'Is dit hetzelfde als een bouwtechnische keuring?', a: 'Nee. We kijken als architect naar de mogelijkheden en wijzen op wat we zien. Een volledige technische keuring of expertise is een aparte opdracht.'},
    {q: 'Wat als de woning een EPC-label E of F heeft?', a: 'Dan geldt de renovatieplicht: binnen 6 jaar na de aankoop moet de woning minstens label D halen. We bekijken met u welke werken daarvoor nodig zijn.'},
    {q: 'Wat kost een advies bij aankoop?', a: 'We rekenen per uur. U krijgt vooraf een inschatting van de tijd voor het bezoek en het advies.'},
    {q: 'Kan het snel?', a: 'Bij een aankoop telt de tijd vaak. Laat het ons zo vroeg mogelijk weten, dan zoeken we samen een moment.'},
  ],
};

// Expertise-pagina's. Eisen uit EPB_TABLE (aanvraag vanaf 2025).
export const EXPERTISE = {
  nieuwbouw: {
    lead: 'Een nieuwe woning op maat, van uw perceel en uw wensen tot de oplevering. Ontwerp, vergunning en werfopvolging bij één architect.',
    facts: [
      {k: 'Op maat', v: 'Ontworpen rond uw manier van wonen'},
      {k: 'Eén aanspreekpunt', v: 'Van schets tot oplevering'},
      {k: 'Vaste partners', v: 'Stabiliteit en veiligheid op vraag'},
      {k: 'Offerte', v: 'Op maat, na de kennismaking'},
    ],
    tasks: [
      {title: 'Perceel en wensen', text: 'We bekijken wat er op uw perceel mag en bespreken hoe u wil wonen, wat u nodig hebt en welk budget u voor ogen hebt.'},
      {title: 'Ontwerp', text: 'Indeling, volume, lichtinval en materialen. We schetsen, bespreken en verfijnen tot het ontwerp klopt.'},
      {title: 'Omgevingsvergunning', text: 'We maken het volledige dossier op en dienen het in via het Omgevingsloket.'},
      {title: 'Uitvoering en oplevering', text: 'Detailplannen, offertes van aannemers vergelijken, werfopvolging en de oplevering. Stabiliteit en veiligheid via vaste partners.'},
    ],
    faq: [
      {q: 'Waar begin ik met een nieuwbouwwoning?', a: 'Bij uw perceel en uw wensen. In een eerste gesprek bekijken we wat er op het perceel mag, hoe u wil wonen en welk budget u voor ogen hebt.'},
      {q: 'Ontwerpt Buro-N ook bedrijfsgebouwen?', a: 'Ja, nieuwbouw en renovatie van woningen en bedrijfsgebouwen.'},
      {q: 'Wie regelt stabiliteit en veiligheidscoördinatie?', a: 'Daarvoor werken we met vaste partners. Op vraag regelen we dat mee, zodat u één aanspreekpunt houdt.'},
      {q: 'Hoe wordt de prijs bepaald?', a: 'Een nieuwbouw krijgt een offerte op maat, na een eerste kennismaking.'},
    ],
  },
  ier: {
    lead: 'Een bestaande woning grondig vernieuwen: dak, gevels, ramen, technieken en vaak een nieuwe indeling. We houden wat goed is en bouwen daarop verder.',
    facts: [
      {k: 'Opmeting', v: 'De bestaande toestand in kaart'},
      {k: 'Renovatieplan', v: 'Welke werken, in welke volgorde'},
      {k: 'Vaste partners', v: 'Stabiliteit en veiligheid op vraag'},
      {k: 'Eén aanspreekpunt', v: 'Van opmeting tot oplevering'},
    ],
    tasks: [
      {title: 'Bestaande toestand', text: 'We meten op en bekijken wat er is: muren, dak, vloer, ramen en technieken.'},
      {title: 'Renovatieplan', text: 'Welke ingrepen het meest opleveren, en in welke volgorde ze het best gebeuren.'},
      {title: 'Ontwerp en vergunning', text: 'Nieuwe indeling, gevel, dak en isolatie. Waar nodig maken we het vergunningsdossier op.'},
      {title: 'Uitvoering', text: 'Offertes vergelijken, opvolging op de werf en de oplevering.'},
    ],
    faq: [
      {q: 'Kan ik in fasen renoveren?', a: 'Dat kan. In het renovatieplan leggen we vast in welke volgorde de werken het best gebeuren, zodat niets later opnieuw moet.'},
      {q: 'Heb ik een omgevingsvergunning nodig?', a: 'Dat hangt af van de werken. Wijzigingen aan gevel of volume vragen meestal een vergunning, sommige werken binnenin niet. We bekijken het voor uw woning.'},
      {q: 'Kunnen we eerst samen gaan kijken?', a: 'Ja. We starten met een kennismaking ter plaatse, zodat we de woning en uw plannen samen kunnen bekijken.'},
    ],
  },
};

// Vragen over de EPB-eisen per type werk: staan op de EPB-pagina, niet bij de architectuur.
export const EPB_FAQ = [
  {q: 'Welke EPB-eisen gelden voor een nieuwe woning?', a: 'Voor een aanvraag vanaf 2025: maximaal E30 en S28, minstens 15 kWh/m² per jaar zonne-energie en geen aardgasaansluiting. De eisen hangen af van het aanvraagjaar; we checken ze voor uw dossier.'},
  {q: 'Wanneer is een renovatie ingrijpend (IER)?', a: 'Wanneer minstens 75% van de buitenschil (na)geïsoleerd wordt én de verwarmingsinstallatie volledig vervangen wordt. Bron: EPB-pedia, Vlaamse overheid.'},
  {q: 'Welke eisen gelden bij een ingrijpende energetische renovatie?', a: 'Voor een woning met een aanvraag vanaf 2025: maximaal E60, minimale U-waarden en ventilatie, minstens 20 kWh/m² per jaar hernieuwbare energie en een installatierendement van minstens 130%. Een ketel alleen volstaat dan niet.'},
  {q: 'Moet er bij een kleinere verbouwing een EPB-verslag komen?', a: 'Dat hangt af van de werken. We bekijken het meteen mee, en als het nodig is maken we het zelf op.'},
  {q: 'Gelden voor bedrijfsgebouwen andere eisen?', a: 'Ja. Voor bedrijfsgebouwen gelden andere EPB-eisen; die bekijken we per project.'},
];

// Over Buro-N: enkel feiten die Nicolas zelf gaf.
export const OVER = {
  lead: 'Buro-N is het bureau van Nicolas Guilbert, architect en erkend EPB-verslaggever in Oostrozebeke. Ontwerp en energieprestatie komen hier samen aan één tafel.',
  points: [
    {title: 'Architect en verslaggever', text: 'Eén persoon voor het ontwerp, de EPB en de ventilatie. Zo blijft het concept overeind en het budget ook.'},
    {title: 'Nieuwbouw en renovatie', text: 'Woningen en bedrijfsgebouwen, van een kleine verbouwing tot een nieuw huis.'},
    {title: 'Vaste partners', text: 'Stabiliteit en veiligheidscoördinatie regelen we op vraag, zodat u één aanspreekpunt houdt.'},
    {title: 'Eerlijke prijs', text: 'Een vaste prijs per EPB-dossier. Kleine architectuurprojecten per uur, grotere op offerte.'},
  ],
};

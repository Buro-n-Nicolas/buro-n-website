# buro-n.be

Statische website van Buro-N, architect en EPB-verslaggever. Ze wordt gehost op GitHub Pages.

## Wat waar staat

| Map / bestand | Inhoud |
|---|---|
| `index.html` | Home, met de afsprakenkalender en het offerteformulier |
| `architectuur/` | Architectuur, Werkwijze en de projectpagina's |
| `epb/`, `faq/`, `privacy/`, `klantenzone/` | De overige pagina's |
| `img/`, `fonts/` | Beelden en lettertypes (allemaal van de eigen server: geen Google Fonts) |
| `js/config.js` | **Instellingen: dit is het enige bestand dat je normaal aanpast** |
| `sitemap.xml`, `robots.txt`, `CNAME`, `404.html` | Zoekmachines, domeinnaam, foutpagina |

## Instellingen (`js/config.js`)

- `formEndpoint`: het adres van de formulierdienst (bv. Formspree). Leeg = het formulier opent het mailprogramma van de bezoeker.
- `bookingsUrl`: de Microsoft Bookings-pagina. Ingevuld = de Bookings-agenda vervangt de eigen aanvraagkalender (pas na toestemming voor externe diensten).
- `uploadUrl`: een OneDrive-link "Bestanden aanvragen", waar klanten plannen kunnen opladen.
- `klantenzoneUrl`: de SharePoint- of OneDrive-link voor de klantenzone.

## Veiligheid

De site heeft geen server, geen database en geen login van zichzelf. Formulieren, afspraken en de klantenzone lopen via externe diensten (formulierdienst, Microsoft 365). Er is dus niets op deze site om in te breken.

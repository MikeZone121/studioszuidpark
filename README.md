# Studio's Zuidpark

Informatieve website voor **Studio's Zuidpark**, een pand met 8 studio's, 4 duplexen en
1 appartement voor studenten aan de Sint-Lievenspoortstraat 268 in Gent.

De site houdt geen beschikbaarheid bij. Ze toont wat er in het pand is en laat
geïnteresseerden een vraag stellen.

Vervangt de oude WordPress-site door een statische React-app met een serverless
contactformulier.

![De homepage van Studio's Zuidpark](docs/screenshot.jpg)

---

## Inhoud

- [Stack](#stack)
- [Aan de slag](#aan-de-slag)
- [Structuur](#structuur)
- [Inhoud aanpassen](#inhoud-aanpassen)
- [Contactformulier](#contactformulier)
- [Deployen](#deployen)
- [Wat is er veranderd t.o.v. de oude site](#wat-is-er-veranderd-tov-de-oude-site)
- [Nog aan te vullen](#nog-aan-te-vullen)

---

## Stack

| Keuze                     | Waarom                                                                                    |
| ------------------------- | ----------------------------------------------------------------------------------------- |
| **React 19 + TypeScript** | Typeveiligheid houdt de inhoudsdata in `src/data/site.ts` consistent.                     |
| **Vite**                  | Zeer snelle dev-server, kleine statische build.                                           |
| **Tailwind CSS v4**       | Design-tokens centraal in `src/index.css`, geen losse CSS-bestanden die uit elkaar lopen. |
| **React Router**          | Behoudt de URL's van de oude site: `/`, `/studio`, `/duplex`, `/appartement`.             |
| **Vercel Functions**      | Eén serverless functie voor het contactformulier, zodat API-sleutels server-side blijven. |

De frontend-output is volledig statisch. Enige dynamische onderdeel is `api/contact.ts`.

## Aan de slag

Node 20.19+ of 22.12+ (zie `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:5173: inclusief /api/contact
npm run build    # productiebuild in dist/
npm run preview  # build lokaal bekijken
```

Alle controles in één keer, hetzelfde als wat CI draait:

```bash
npm run check    # typecheck + lint + formatting + build
```

| Script              | Doet                                                        |
| ------------------- | ----------------------------------------------------------- |
| `npm run dev`       | Vite dev-server, met de functies uit `api/` eraan gekoppeld |
| `npm run build`     | `tsc -b` gevolgd door `vite build`                          |
| `npm run typecheck` | TypeScript over `src/` én `api/`                            |
| `npm run lint`      | oxlint                                                      |
| `npm run format`    | Prettier schrijft alles recht                               |
| `npm run check`     | alles hierboven, in volgorde                                |

## Structuur

```
api/contact.ts          serverless functie: honeypot-check + verzenden via Brevo
scripts/prerender.ts    rendert elke route naar statische HTML na de build
scripts/sitemap.ts      genereert dist/sitemap.xml uit pageMeta
docs/screenshot.jpg     afbeelding voor deze README
public/images/          alle foto's, overgenomen van de bestaande site
src/data/site.ts        alle teksten, kenmerken, galerijen en contactgegevens
src/components/         Header, Footer, Gallery (lightbox), ContactSection,
                        ContactForm, Reveal, ScrollToTop
src/pages/              Home en UnitPage (één pagina voor studio/duplex/appartement)
src/index.css           design-tokens: kleuren, fonts, animaties
.github/workflows/ci.yml  typecheck, lint, formatting en build bij elke push
```

## Inhoud aanpassen

Vrijwel alles staat in **`src/data/site.ts`**: je hoeft geen componenten te openen:

| Wat                                                            | Waar in `site.ts` |
| -------------------------------------------------------------- | ----------------- |
| Telefoon, e-mail, adres, Maps-link                             | `contact`         |
| Beschrijving, oppervlakte, kenmerken en galerij per woningtype | `units`           |
| De vier blokken onder de hero                                  | `highlights`      |

**Een foto toevoegen**: zet het bestand in `public/images/` en voeg een regel toe aan de
`gallery` van het juiste woningtype:

```ts
{ src: "/images/nieuwe-foto.jpg", alt: "Korte beschrijving van wat je ziet" }
```

Die `alt` is geen formaliteit: hij wordt voorgelezen door schermlezers en verschijnt als
onderschrift in de lightbox.

**Titels en meta-omschrijvingen** staan per pagina in `pageMeta` in `src/data/site.ts`. Die
ene plek voedt zowel de geprerenderde HTML als de `og:`-tags en de sitemap, dus je hoeft
niets dubbel te onderhouden.

## Contactformulier

Het formulier post naar `api/contact.ts`. Die functie:

1. negeert inzendingen waarin het verborgen **honeypot**-veld is ingevuld: die krijgen een
   gewone `200 OK` terug zodat de bot niet merkt dat hij geblokkeerd is;
2. valideert de verplichte velden en het e-mailadres;
3. verstuurt de aanvraag via de **Brevo**-API naar `CONTACT_TO_EMAIL`, met `Reply-To` op het
   adres van de bezoeker zodat je meteen kan antwoorden.

Bewust géén captcha: geen externe dienst, geen sleutels, geen drempel voor bezoekers en geen
privacyvermelding nodig. Er laadt dan ook geen enkel extern script op de site. Komt er later
toch spam door, dan is [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/)
de logische aanvulling.

**Zolang Brevo niet ingesteld is** (`BREVO_API_KEY` leeg) valt het formulier terug op de
mailclient van de bezoeker, met alle velden al ingevuld. De site werkt dus ook vóór de
mailkoppeling klaar is. Zodra de variabelen gezet zijn verstuurt de server zelf: zonder
codewijziging.

### Environment variables

Kopieer `.env.example` naar `.env` voor lokaal gebruik. Geen van deze variabelen heeft een
`VITE_`-prefix, ze blijven dus server-side en komen nooit in de browser terecht.

| Naam                 | Waarvoor                                 |
| -------------------- | ---------------------------------------- |
| `BREVO_API_KEY`      | Brevo API key v3                         |
| `CONTACT_TO_EMAIL`   | ontvanger van de aanvragen               |
| `CONTACT_FROM_EMAIL` | geverifieerde afzender in Brevo          |
| `CONTACT_FROM_NAME`  | optioneel, standaard `Studio's Zuidpark` |

`.env` staat in `.gitignore` en gaat nooit mee naar GitHub.

## Deployen

Gehost op **Vercel**, domein bij **Hostinger**. Elke push naar `main` deployt automatisch.

De volledige procedure: Vercel-project, environment variables, DNS-records bij Hostinger,
Brevo-afzender: staat in **[DEPLOY.md](./DEPLOY.md)**.

> Let op bij de DNS: de e-mail van dit domein loopt via Hostinger (`mx1.hostinger.nl`).
> Laat de nameservers bij Hostinger staan en pas enkel het `A`- en `CNAME`-record aan.

## Wat is er veranderd t.o.v. de oude site

- **Navigatie en URL's** blijven identiek (Home, Studio, Duplex, Appartement, Contact).
- **Teksten** zijn feitelijk gehouden: wat er in het pand is, zonder beloftes over
  beschikbaarheid. Typfouten uit de oude site ("gelijksvloer", "kleine terras") zijn
  gecorrigeerd.
- **Nieuw op de homepage**: een hero met de kerncijfers (8 / 4 / 1), vier korte blokken over de ligging
  en een overzichtskaart per woningtype.
- **Galerij**: klikbare lightbox met toetsenbordbediening (←, →, Esc) in plaats van losse links.
- **Formulier**: extra keuzeveld "Over welke woning gaat je vraag?", vooraf ingevuld vanaf een
  detailpagina. De captcha-afbeelding van Contact Form 7 is vervangen door een onzichtbare
  honeypot; verzending loopt via de Brevo-API in plaats van PHP-mail.
- **Toegankelijkheid**: skip-link, zichtbare focusstaten, alt-teksten op alle foto's,
  `prefers-reduced-motion` wordt gerespecteerd.
- **SEO**: de productiebuild wordt geprerenderd, dus elke pagina staat als echte HTML op de
  server in plaats van als lege shell. Eigen titel, omschrijving, canonical en OG-tags per
  pagina, JSON-LD structured data op de homepage, plus `robots.txt` en een gegenereerde
  `sitemap.xml`.
- **Breadcrumb** op de detailpagina's is verwijderd.
- **Geen WordPress meer**: geen plugin-updates, geen database, geen PHP. De site is een map
  met statische bestanden plus één functie.

## Nog aan te vullen

- **Huurprijzen** stonden niet op de oude site en zijn dus niet overgenomen. Wil je ze
  tonen, dan kunnen ze per woningtype in `src/data/site.ts`. Beschikbaarheid wordt bewust
  niet bijgehouden.
- **Brevo-koppeling** activeren, zie [DEPLOY.md](./DEPLOY.md). Tot dan gebruikt het formulier
  de mailclient-fallback.

---

© Studio's Zuidpark. Alle rechten voorbehouden. Deze broncode en het fotomateriaal zijn
eigendom van de opdrachtgever en niet vrij herbruikbaar.

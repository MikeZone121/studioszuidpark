# Studio's Zuidpark

Nieuwe website voor Studio's Zuidpark (Sint-Lievenspoortstraat 268, 9000 Gent) — een herbouw
van studioszuidpark.be als moderne single-page app.

## Stack

| Keuze | Waarom |
| --- | --- |
| **React 19 + TypeScript** | Gevraagd, en typeveiligheid houdt de inhoudsdata (`src/data/site.ts`) consistent. |
| **Vite** | Zeer snelle dev-server, kleine statische build. |
| **Tailwind CSS v4** | Design-tokens (`src/index.css`) centraal, geen losse CSS-bestanden die uit elkaar lopen. |
| **React Router** | Behoudt de bestaande URL's: `/`, `/studio`, `/duplex`, `/appartement`. |

De output is volledig statisch: te hosten op Netlify, Vercel, Cloudflare Pages of gewoon
een map op de huidige webhosting.

## Aan de slag

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # productiebuild in dist/
npm run preview  # build lokaal bekijken
```

## Structuur

```
api/contact.ts        serverless functie: honeypot-check + verzenden via Brevo
public/images/        alle foto's, overgenomen van de bestaande site
src/data/site.ts      alle teksten, kenmerken, galerijen en contactgegevens
src/components/       Header, Footer, Gallery (lightbox), ContactSection, ContactForm, Reveal
src/pages/            Home en UnitPage (één pagina voor studio/duplex/appartement)
```

Inhoud aanpassen gebeurt in `src/data/site.ts` — tekst, kenmerken en foto's staan daar
samen, zonder dat je componenten moet openen.

## Contactformulier

Het formulier post naar `api/contact.ts`, een serverless functie op Vercel. Die functie:

1. negeert inzendingen waarin het verborgen **honeypot**-veld is ingevuld — die krijgen een
   gewone `200 OK` terug zodat de bot niet merkt dat hij geblokkeerd is;
2. valideert de verplichte velden en het e-mailadres;
3. verstuurt de aanvraag via de **Brevo**-API naar `CONTACT_TO_EMAIL`, met `Reply-To` op het
   adres van de bezoeker zodat je meteen kan antwoorden.

Bewust géén captcha: geen externe dienst, geen sleutels, geen drempel voor bezoekers en geen
privacyvermelding nodig. Komt er later toch spam door, dan is
[Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) de logische aanvulling.

Is Brevo nog niet ingesteld (`BREVO_API_KEY` leeg), dan valt het formulier terug op de
mailclient van de bezoeker met alle velden al ingevuld. Zo werkt de site ook vóór de
mailkoppeling klaar is. De Brevo-sleutel staat alleen op de server — nooit in de browser.
Volledige installatie-instructies staan in **[DEPLOY.md](./DEPLOY.md)**.

Lokaal testen kan gewoon met `npm run dev`: een kleine Vite-middleware (`devApi` in
`vite.config.ts`) draait de functies uit `api/` mee, zodat je de Vercel CLI niet nodig hebt.

## Wat is er veranderd t.o.v. de oude site

- **Navigatie** blijft identiek (Home, Studio, Duplex, Appartement, Contact, Huren).
- **Alle teksten** van de oude site zijn behouden; typfouten zoals "gelijksvloer" en
  "kleine terras" zijn gecorrigeerd.
- **Nieuw op de homepage**: een hero met de kerncijfers (8 / 4 / 1), vier USP-blokken en
  een overzichtskaart per woningtype, zodat bezoekers meteen naar het juiste aanbod gaan.
- **Galerij**: klikbare lightbox met toetsenbordbediening (←, →, Esc) in plaats van losse links.
- **Formulier**: extra keuzeveld "waarin ben je geïnteresseerd?", vooraf ingevuld vanaf een
  detailpagina. De captcha-afbeelding van Contact Form 7 is vervangen door een onzichtbare
  honeypot; verzending loopt via de Brevo-API in plaats van PHP-mail.
- **Toegankelijkheid**: skip-link, zichtbare focusstaten, alt-teksten op alle foto's,
  `prefers-reduced-motion` wordt gerespecteerd.
- **SEO**: beschrijvende titels en meta/OG-tags, `robots.txt` en `sitemap.xml`.

## Nog aan te vullen

Huurprijzen en beschikbaarheid stonden niet op de oude site en zijn dus niet overgenomen.
Zodra die er zijn, kunnen ze per woningtype in `src/data/site.ts` bij.

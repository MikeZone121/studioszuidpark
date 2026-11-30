# Deploy: Vercel + Hostinger + Brevo + reCAPTCHA

Volg de vier blokken in volgorde. Blok 1 en 2 leveren de sleutels die blok 3 nodig heeft.

---

## 1. reCAPTCHA v3 (gratis)

1. Ga naar <https://www.google.com/recaptcha/admin/create>.
2. **Label**: `studioszuidpark.be` · **Type**: reCAPTCHA **v3**.
3. **Domeinen**: voeg toe
   - `studioszuidpark.be`
   - `www.studioszuidpark.be`
   - `localhost` (om lokaal te kunnen testen)
   - de `*.vercel.app`-URL van je project kan je later nog toevoegen
4. Je krijgt twee sleutels:

   | Sleutel | Waar hij hoort |
   | --- | --- |
   | **Site key** (publiek) | `VITE_RECAPTCHA_SITE_KEY` |
   | **Secret key** (geheim) | `RECAPTCHA_SECRET_KEY` |

De secret key mag **nooit** een `VITE_`-prefix krijgen — alles met `VITE_` komt mee in de
JavaScript die bezoekers downloaden.

---

## 2. Brevo

### 2.1 API-sleutel

1. <https://app.brevo.com/settings/keys/api> → **Generate a new API key**.
2. Naam: `studioszuidpark-website`. Kopieer de sleutel (je ziet hem maar één keer).
   → wordt `BREVO_API_KEY`.

### 2.2 Afzender verifiëren

Brevo verstuurt enkel van een geverifieerde afzender. Twee opties:

**Optie A — losse afzender (snelst)**
<https://app.brevo.com/senders> → **Add a sender** → bv. `info@studioszuidpark.be`.
Brevo stuurt een bevestigingsmail naar dat adres.

**Optie B — volledig domein (aangeraden, betere afleverbaarheid)**
<https://app.brevo.com/senders/domain> → **Add a domain** → `studioszuidpark.be`.
Brevo toont dan drie DNS-records (DKIM, Brevo-code, DMARC) die je in **blok 4**
bij Hostinger toevoegt.

De afzender die je kiest, zet je als `CONTACT_FROM_EMAIL`.

> Let op: `CONTACT_FROM_EMAIL` is de *verzender*, niet de ontvanger. De aanvragen komen
> binnen op `CONTACT_TO_EMAIL` (`frieda.haezebrouck@telenet.be`), en `Reply-To` staat op het
> adres van de bezoeker — je kan dus meteen op de mail antwoorden.

---

## 3. Vercel

### 3.1 Project aanmaken

Zet de code eerst op GitHub (of GitLab/Bitbucket):

```bash
git remote add origin git@github.com:<jouw-account>/studioszuidpark.git
git push -u origin main
```

Dan op <https://vercel.com/new>: importeer de repo. Vercel herkent Vite automatisch
(`npm run build` → `dist/`). De functie in `api/contact.ts` wordt vanzelf als serverless
function uitgerold — daar moet je niets voor instellen.

Liever zonder GitHub? Dan vanuit deze map:

```bash
npx vercel login
npx vercel --prod
```

### 3.2 Environment variables

**Settings → Environment Variables**, voor alle drie de omgevingen (Production, Preview,
Development):

| Naam | Waarde | Geheim? |
| --- | --- | --- |
| `VITE_RECAPTCHA_SITE_KEY` | site key uit blok 1 | nee (publiek) |
| `RECAPTCHA_SECRET_KEY` | secret key uit blok 1 | **ja** |
| `RECAPTCHA_MIN_SCORE` | `0.5` | nee |
| `BREVO_API_KEY` | API-sleutel uit blok 2 | **ja** |
| `CONTACT_TO_EMAIL` | `frieda.haezebrouck@telenet.be` | nee |
| `CONTACT_FROM_EMAIL` | je geverifieerde afzender | nee |
| `CONTACT_FROM_NAME` | `Studio's Zuidpark` | nee |

Na het toevoegen: **Deployments → … → Redeploy**. Environment variables worden pas
meegenomen bij een nieuwe build.

---

## 4. Domeinnaam bij Hostinger

### 4.1 Domein koppelen aan Vercel

1. Vercel → je project → **Settings → Domains → Add Existing** → `studioszuidpark.be`.
   Vercel stelt voor om ook `www.studioszuidpark.be` toe te voegen — doen.
2. Vercel toont nu per domein de exacte DNS-waarden. **Neem die over uit het dashboard**,
   want ze zijn projectspecifiek (de CNAME-waarde ziet eruit als
   `xxxxxxxx.vercel-dns-0xx.com`, en het A-record-IP kan per project verschillen).
3. Hostinger → **hPanel → Domeinen → studioszuidpark.be → DNS / Nameservers → DNS-records**:

   | Type | Naam | Waarde |
   | --- | --- | --- |
   | `A` | `@` | het IP-adres dat Vercel toont |
   | `CNAME` | `www` | de CNAME-waarde die Vercel toont |

   Verwijder of pas bestaande `A`/`CNAME`-records voor `@` en `www` aan — twee records voor
   dezelfde naam geeft een "Invalid Configuration" in Vercel.

> **Laat de nameservers bij Hostinger staan.** Je kan ook de Vercel-nameservers gebruiken,
> maar dan verhuis je *alle* DNS, inclusief de MX-records voor e-mail. Enkel het A- en
> CNAME-record aanpassen laat je mail en al je andere records onaangeroerd.

Doorgeven duurt doorgaans 15 minuten tot een paar uur. Vercel zet daarna automatisch een
gratis SSL-certificaat klaar.

### 4.2 Brevo-records (als je optie B koos in blok 2)

Zelfde DNS-scherm bij Hostinger, de records die Brevo toont:

| Type | Naam | Waarvoor |
| --- | --- | --- |
| `TXT` | `brevo-code` | domeinverificatie |
| `TXT` | `mail._domainkey` | DKIM-handtekening |
| `TXT` | `_dmarc` | DMARC-beleid |

Heb je al een SPF-record op `@`? Voeg `include:spf.brevo.com` toe aan het bestaande record;
maak er geen tweede bij — een domein mag maar één SPF-record hebben.

---

## Lokaal testen

```bash
cp .env.example .env     # vul de echte sleutels in
npm run dev              # /api/contact draait mee op localhost:5173
```

`.env` staat in `.gitignore` en gaat dus nooit mee naar GitHub.

---

## Controleren of alles werkt

1. Open de site, vul het formulier in, verstuur.
2. Mail binnen op `CONTACT_TO_EMAIL`? Klaar.
3. Niet? Kijk in **Vercel → je project → Logs** bij `/api/contact`. De functie logt de reden:

   | Melding in de browser | Oorzaak |
   | --- | --- |
   | "spamcontrole is nog niet ingesteld" | `RECAPTCHA_SECRET_KEY` ontbreekt |
   | "spamcontrole is niet gelukt" | site key en secret key horen niet bij elkaar, of het domein staat niet in de reCAPTCHA-instellingen |
   | "spamcontrole heeft dit geblokkeerd" | score onder `RECAPTCHA_MIN_SCORE` — eventueel naar `0.3` zetten |
   | "mailkoppeling is nog niet ingesteld" | `BREVO_API_KEY`, `CONTACT_TO_EMAIL` of `CONTACT_FROM_EMAIL` ontbreekt |
   | "Verzenden lukte niet" | Brevo weigert — meestal een niet-geverifieerde afzender |

In Brevo zie je elke verzending terug onder **Transactional → Logs**.

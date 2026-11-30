import type { VercelRequest, VercelResponse } from "@vercel/node";

/**
 * Contactformulier van studioszuidpark.be.
 *
 * Draait als serverless functie op Vercel zodat de Brevo-sleutel nooit in de
 * browser terechtkomt. Spam wordt tegengehouden met een honeypot-veld.
 *
 * Verwachte environment variables (Vercel → Settings → Environment Variables):
 *   BREVO_API_KEY          Brevo API key (v3)
 *   CONTACT_TO_EMAIL       ontvanger, bv. frieda.haezebrouck@telenet.be
 *   CONTACT_FROM_EMAIL     geverifieerde afzender in Brevo, bv. no-reply@studioszuidpark.be
 *   CONTACT_FROM_NAME      optioneel, standaard "Studio's Zuidpark"
 */

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

const FIELD_LABELS: Record<string, string> = {
  naam: "Naam",
  voornaam: "Voornaam",
  email: "E-mail",
  telefoon: "Telefoon",
  interesse: "Interesse",
  bericht: "Bericht",
};

type Payload = {
  naam?: string;
  voornaam?: string;
  email?: string;
  telefoon?: string;
  interesse?: string;
  bericht?: string;
  website?: string; // honeypot
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Knipt te lange invoer af. */
const clean = (value: unknown, max = 2000) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body: Payload =
    typeof req.body === "string" ? safeParse(req.body) : ((req.body ?? {}) as Payload);

  // Honeypot: ingevuld = bot. We doen alsof alles goed ging, zodat de bot
  // niet merkt dat hij geblokkeerd is en het niet opnieuw probeert.
  if (clean(body.website)) {
    return res.status(200).json({ ok: true });
  }

  const naam = clean(body.naam, 120);
  const voornaam = clean(body.voornaam, 120);
  const email = clean(body.email, 200);
  const telefoon = clean(body.telefoon, 60);
  const interesse = clean(body.interesse, 120);
  const bericht = clean(body.bericht, 4000);

  if (!naam || !voornaam || !email || !telefoon || !bericht) {
    return res.status(400).json({ error: "missing-fields" });
  }
  if (!isEmail(email)) {
    return res.status(400).json({ error: "invalid-email" });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error(
      "Brevo niet volledig geconfigureerd (BREVO_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL).",
    );
    return res.status(500).json({ error: "mail-not-configured" });
  }

  const fields: [string, string][] = [
    ["naam", naam],
    ["voornaam", voornaam],
    ["email", email],
    ["telefoon", telefoon],
    ["interesse", interesse || "Niet opgegeven"],
    ["bericht", bericht],
  ];

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#1b1b1b">
      <h2 style="margin:0 0 16px;color:#d80303">Nieuwe aanvraag via studioszuidpark.be</h2>
      <table cellpadding="6" cellspacing="0" style="border-collapse:collapse">
        ${fields
          .map(
            ([key, value]) =>
              `<tr><td style="vertical-align:top;color:#4a4a4a">${FIELD_LABELS[key]}</td>` +
              `<td style="vertical-align:top"><strong>${escapeHtml(value).replace(/\n/g, "<br>")}</strong></td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin-top:20px;font-size:12px;color:#8a8a8a">
        Verzonden op ${new Date().toLocaleString("nl-BE", { timeZone: "Europe/Brussels" })}
      </p>
    </div>
  `;

  const text = fields.map(([key, value]) => `${FIELD_LABELS[key]}: ${value}`).join("\n");

  try {
    const response = await fetch(BREVO_ENDPOINT, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { email: from, name: process.env.CONTACT_FROM_NAME || "Studio's Zuidpark" },
        to: [{ email: to }],
        replyTo: { email, name: `${voornaam} ${naam}` },
        subject: `Huuraanvraag ${interesse || "website"} — ${voornaam} ${naam}`,
        htmlContent: html,
        textContent: text,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Brevo-fout", response.status, detail);
      return res.status(502).json({ error: "mail-failed" });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Brevo onbereikbaar", error);
    return res.status(502).json({ error: "mail-failed" });
  }
}

function safeParse(input: string): Payload {
  try {
    return JSON.parse(input) as Payload;
  } catch {
    return {};
  }
}

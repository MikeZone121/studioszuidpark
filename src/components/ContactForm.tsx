import { useState, type FormEvent } from "react";
import { contact, units } from "../data/site";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const ENDPOINT =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? "/api/contact";

const baseField =
  "rounded-sm border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-soft/55 transition-colors focus:border-brand focus:outline-none";
const fieldClass = `w-full ${baseField}`;

/** Foutcodes van /api/contact, vertaald naar iets bruikbaars voor de bezoeker. */
const ERRORS: Record<string, string> = {
  "missing-fields": "Vul alle verplichte velden in.",
  "invalid-email": "Dat e-mailadres lijkt niet te kloppen.",
  "mail-failed": "Verzenden lukte niet.",
};

const LABELS: Record<string, string> = {
  naam: "Naam",
  voornaam: "Voornaam",
  email: "E-mail",
  telefoon: "Telefoon",
  interesse: "Interesse",
  bericht: "Bericht",
};

/**
 * Vangnet zolang Brevo nog niet geconfigureerd is op de server: we openen de
 * mailclient van de bezoeker met alles al ingevuld, in plaats van een fout te
 * tonen. Zodra BREVO_API_KEY gezet is, komt dit pad niet meer aan bod.
 */
function openMailClient(values: Record<string, string>) {
  const body = Object.entries(LABELS)
    .map(([key, label]) => `${label}: ${values[key] || "-"}`)
    .join("\n");

  const subject = `Huuraanvraag ${values.interesse || "website"} — ${values.voornaam} ${values.naam}`;

  window.location.href =
    `mailto:${contact.email}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;
}

export default function ContactForm({ preselect }: { preselect?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("website")) return; // honeypot: bot gevangen

    setStatus("sending");

    const values = {
      naam: String(data.get("naam") ?? ""),
      voornaam: String(data.get("voornaam") ?? ""),
      email: String(data.get("email") ?? ""),
      telefoon: String(data.get("telefoon") ?? ""),
      interesse: String(data.get("interesse") ?? ""),
      bericht: String(data.get("bericht") ?? ""),
    };

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(payload.error ?? "mail-failed");
      }

      setStatus("sent");
      form.reset();
    } catch (caught) {
      const code = caught instanceof Error ? caught.message : "mail-failed";

      if (code === "mail-not-configured") {
        openMailClient(values);
        setStatus("mailto");
        form.reset();
        return;
      }

      setStatus("error");
      setError(
        `${ERRORS[code] ?? "Verzenden lukte niet."} Je kan ons ook bellen op ${contact.phone} of mailen naar ${contact.email}.`,
      );
    }
  }

  if (status === "mailto") {
    return (
      <div className="rounded-sm border border-line bg-sand p-8">
        <h3 className="display-title text-2xl text-ink">Je mailprogramma opent</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Je bericht staat klaar in een e-mail aan{" "}
          <a href={`mailto:${contact.email}`} className="font-medium text-brand underline">
            {contact.email}
          </a>
          . Verstuur die mail om je aanvraag af te ronden — of bel ons gewoon op{" "}
          <a href={contact.phoneHref} className="font-medium text-brand underline">
            {contact.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-brand"
        >
          Terug naar het formulier
        </button>
      </div>
    );
  }

  if (status === "sent") {
    return (
      <div className="rounded-sm border border-line bg-sand p-8">
        <h3 className="display-title text-2xl text-ink">Bedankt voor je bericht</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          We nemen zo snel mogelijk contact op. Dringend? Bel{" "}
          <a href={contact.phoneHref} className="font-medium text-brand underline">
            {contact.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-brand"
        >
          Nog een bericht sturen
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="naam" className="sr-only">
            Naam
          </label>
          <input id="naam" name="naam" required placeholder="Naam *" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="voornaam" className="sr-only">
            Voornaam
          </label>
          <input
            id="voornaam"
            name="voornaam"
            required
            placeholder="Voornaam *"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="sr-only">
            E-mailadres
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="voorbeeld@gmail.com *"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="telefoon" className="sr-only">
            Telefoonnummer
          </label>
          <input
            id="telefoon"
            name="telefoon"
            type="tel"
            required
            autoComplete="tel"
            placeholder="0412345678 *"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="interesse" className="sr-only">
          Welke woning wil je huren?
        </label>
        <select
          id="interesse"
          name="interesse"
          defaultValue={preselect ?? ""}
          className={fieldClass}
        >
          <option value="">Welke woning wil je huren?</option>
          {units.map((unit) => (
            <option key={unit.slug} value={unit.title}>
              {unit.title} — {unit.surface}
            </option>
          ))}
          <option value="Andere">Iets anders / algemene vraag</option>
        </select>
      </div>

      <div>
        <label htmlFor="bericht" className="sr-only">
          Bericht
        </label>
        <textarea
          id="bericht"
          name="bericht"
          rows={5}
          required
          placeholder="Vanaf wanneer zoek je, en welke opleiding volg je? *"
          className={`${fieldClass} resize-y`}
        />
      </div>

      {/* Honeypot — onzichtbaar voor mensen, aantrekkelijk voor bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Laat dit veld leeg</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-brand">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-sm bg-brand px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Versturen…" : "Verstuur"}
      </button>

      <p className="text-xs text-ink-soft">
        Je gegevens worden enkel gebruikt om je vraag te beantwoorden.
      </p>
    </form>
  );
}

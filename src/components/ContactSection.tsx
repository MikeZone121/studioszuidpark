import { contact } from "../data/site";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";

function Row({
  label,
  href,
  value,
  external,
}: {
  label: string;
  href: string;
  value: string;
  external?: boolean;
}) {
  return (
    <li className="border-b border-line py-4 last:border-0">
      <span className="block text-xs uppercase tracking-[0.14em] text-ink-soft">{label}</span>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="mt-1 block break-words text-lg font-medium text-ink transition-colors hover:text-brand"
      >
        {value}
      </a>
    </li>
  );
}

export default function ContactSection({ preselect }: { preselect?: string }) {
  return (
    <section id="contact" className="scroll-mt-24 bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Contact
          </p>
          <h2 className="display-title mt-3 text-4xl text-ink sm:text-5xl">
            Interesse om te huren?
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
            Laat je gegevens achter — als student of als ouder — en we bezorgen je snel de
            beschikbaarheid, de huurprijs en een moment om te komen kijken.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal className="rounded-sm border border-line bg-white p-6 sm:p-8">
            <ContactForm preselect={preselect} />
          </Reveal>

          <Reveal delay={120}>
            <h3 className="display-title text-2xl text-ink">Onze gegevens</h3>
            <ul className="mt-4">
              <Row label="Telefoon" href={contact.phoneHref} value={contact.phone} />
              <Row label="E-mail" href={`mailto:${contact.email}`} value={contact.email} />
              <Row
                label="Adres"
                href={contact.mapsUrl}
                value={`${contact.street}, ${contact.city}`}
                external
              />
            </ul>

            <div className="mt-8 overflow-hidden rounded-sm border border-line">
              <iframe
                title="Kaart met de ligging van Studio's Zuidpark"
                src={contact.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

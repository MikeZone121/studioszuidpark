import { Link } from "react-router-dom";
import { contact, units } from "../data/site";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-shell text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-sm bg-brand font-display text-lg font-bold leading-none text-white">
              SZ
            </span>
            <span className="font-display text-xl font-bold uppercase tracking-wide text-white">
              Studio&apos;s Zuidpark
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Goed onderhouden pand met 8 studio&apos;s, 4 duplexen en 1 appartement, vlak bij
            het Zuidpark in Gent.
          </p>
        </div>

        <nav aria-label="Footernavigatie">
          <h2 className="display-title text-sm text-white">Wonen</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {units.map((u) => (
              <li key={u.slug}>
                <Link to={`/${u.slug}`} className="transition-colors hover:text-white">
                  {u.nav} — {u.surface}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/#contact" className="transition-colors hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="display-title text-sm text-white">Onze gegevens</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={contact.phoneHref} className="transition-colors hover:text-white">
                {contact.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="break-all transition-colors hover:text-white"
              >
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                {contact.street}, {contact.city}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs sm:px-8">
          © {YEAR} Studio&apos;s Zuidpark — Gent
        </p>
      </div>
    </footer>
  );
}

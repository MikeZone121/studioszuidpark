import { Link } from "react-router-dom";
import ContactSection from "../components/ContactSection";
import Reveal from "../components/Reveal";
import { highlights, units } from "../data/site";

const stats = [
  { value: "8", label: "studio's" },
  { value: "4", label: "duplexen" },
  { value: "1", label: "appartement" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-shell pt-18 text-white">
        <img
          src="/images/achtergrond.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-br from-shell via-shell/90 to-shell/60"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-16">
          <Reveal className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Sint-Lievenspoortstraat · Gent
            </p>
            <h1 className="display-title mt-4 hyphens-auto break-words text-4xl leading-[0.98] sm:text-5xl lg:text-5xl xl:text-6xl">
              Studentenwoningen aan het Zuidpark
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75">
              Wij verhuren aan studenten:{" "}
              <strong className="font-semibold text-white">8 studio&apos;s</strong>,{" "}
              <strong className="font-semibold text-white">4 duplexen</strong> en{" "}
              <strong className="font-semibold text-white">1 appartement</strong> in een goed
              onderhouden pand nabij het Zuidpark, op wandelafstand van het openbaar vervoer, de
              hogescholen en het stadscentrum. Er is ook een fietsenruimte in de garage. Komt er
              een plek vrij, dan vind je ze hier.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#aanbod"
                className="rounded-sm bg-brand px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-dark"
              >
                Bekijk wat vrijkomt
              </a>
              <a
                href="#contact"
                className="rounded-sm border border-white/25 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white/5"
              >
                Meer info
              </a>
            </div>

            <dl className="mt-12 flex gap-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="font-display text-4xl font-bold text-brand">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-white/55">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={140} className="lg:justify-self-end">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-sm border border-brand/60 sm:block"
              />
              <img
                src="/images/achtergrond.jpg"
                alt="Gevel van het pand Studio's Zuidpark aan de Sint-Lievenspoortstraat in Gent"
                className="relative aspect-4/5 w-full rounded-sm object-cover shadow-2xl shadow-black/40"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <span className="block h-0.5 w-10 bg-brand" />
                <h2 className="display-title mt-5 text-xl text-ink">{item.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Aanbod */}
      <section
        id="aanbod"
        className="scroll-mt-24 border-t border-line bg-white py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Voor studenten
            </p>
            <h2 className="display-title mt-3 text-4xl text-ink sm:text-5xl">
              Te huur voor studenten
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft">
              Komt er een plek vrij in het pand, dan verhuren we die aan studenten en pas
              afgestudeerden. Hieronder vind je de studio&apos;s, duplexen en het appartement
              die we verhuren.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {units.map((unit, i) => (
              <Reveal key={unit.slug} delay={i * 100}>
                <Link
                  to={`/${unit.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-ink/10"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-sand">
                    <img
                      src={unit.cover}
                      alt={unit.gallery[0]?.alt ?? unit.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-0 top-4 bg-brand px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                      {unit.count}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="display-title text-2xl text-ink">{unit.title}</h3>
                    <p className="mt-1 text-sm font-medium text-brand">{unit.surface}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                      {unit.tagline}
                    </p>
                    <span className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-ink transition-colors group-hover:text-brand">
                      Meer info →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}

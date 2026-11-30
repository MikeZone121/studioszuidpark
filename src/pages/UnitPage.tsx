import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import ContactSection from "../components/ContactSection";
import Gallery from "../components/Gallery";
import Reveal from "../components/Reveal";
import { unitBySlug, units } from "../data/site";

export default function UnitPage() {
  const { slug } = useParams();
  const unit = slug ? unitBySlug(slug) : undefined;

  useEffect(() => {
    if (!unit) return;
    document.title = `${unit.title} — Studio's Zuidpark`;
    return () => {
      document.title = "Studio's Zuidpark — Studentenwoningen te huur in Gent";
    };
  }, [unit]);

  if (!unit) return <Navigate to="/" replace />;

  const others = units.filter((u) => u.slug !== unit.slug);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-shell pt-18 text-white">
        <img
          src={unit.cover}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-shell via-shell/92 to-shell/70"
        />

        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <Reveal>
            <nav
              aria-label="Kruimelpad"
              className="text-xs uppercase tracking-[0.14em] text-white/50"
            >
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <span className="px-2">/</span>
              <span className="text-white/80">{unit.title}</span>
            </nav>

            <h1 className="display-title mt-5 text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
              {unit.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75">
              {unit.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-sm bg-brand px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                {unit.surface}
              </span>
              <span className="rounded-sm border border-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                {unit.count} in het pand
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <h2 className="display-title text-3xl text-ink">Wat je krijgt</h2>
            <ul className="mt-6 space-y-3">
              {unit.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-ink-soft">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                  />
                  <span className="text-base leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-9 inline-block rounded-sm bg-brand px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-dark"
            >
              Deze {unit.title.toLowerCase()} huren?
            </a>
          </Reveal>

          <Reveal delay={120}>
            <h2 className="display-title text-3xl text-ink">Galerij</h2>
            <p className="mt-2 text-sm text-ink-soft">
              Klik op een foto om ze groter te bekijken.
            </p>
            <div className="mt-6">
              <Gallery photos={unit.gallery} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-white py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="display-title text-2xl text-ink">Ook interessant</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                to={`/${other.slug}`}
                className="group flex items-center gap-5 rounded-sm border border-line p-4 transition-shadow hover:shadow-lg hover:shadow-ink/5"
              >
                <img
                  src={other.cover}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-20 w-28 shrink-0 rounded-sm object-cover"
                />
                <span>
                  <span className="display-title block text-xl text-ink">{other.title}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{other.tagline}</span>
                  <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                    Bekijken →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection preselect={unit.title} />
    </>
  );
}

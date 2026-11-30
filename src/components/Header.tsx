import { useEffect, useState, type MouseEvent } from "react";
import { Link, NavLink } from "react-router-dom";
import { units } from "../data/site";

const navItems = [
  { to: "/", label: "Home", end: true },
  ...units.map((u) => ({ to: `/${u.slug}`, label: u.nav, end: false })),
  { to: "/#contact", label: "Contact", end: false },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setOpen(false);

  /**
   * Sluit het mobiele menu bij een klik op eender welke link in de header.
   * Gedelegeerd in plaats van per link, zodat een nieuw menu-item of knop
   * dit gedrag vanzelf meekrijgt.
   */
  const closeOnLinkClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a")) closeMenu();
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (desktop.matches) closeMenu();
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [open]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-sm font-medium uppercase tracking-[0.12em] transition-colors ${
      isActive ? "text-white" : "text-white/65 hover:text-white"
    } after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-brand after:transition-all ${
      isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-shell/95 shadow-lg shadow-black/10 backdrop-blur"
          : "bg-shell/80 backdrop-blur-sm"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-ink"
      >
        Spring naar de inhoud
      </a>

      <div
        onClick={closeOnLinkClick}
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link to="/" className="group flex items-center gap-3">
          <span className="font-display text-xl font-bold uppercase tracking-wide text-white">
            Studio&apos;s Zuidpark
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Hoofdnavigatie">
          {navItems.map((item) =>
            item.to.includes("#") ? (
              <Link
                key={item.label}
                to={item.to}
                className="relative py-1 text-sm font-medium uppercase tracking-[0.12em] text-white/65 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-brand after:transition-all hover:text-white hover:after:w-full"
              >
                {item.label}
              </Link>
            ) : (
              <NavLink key={item.label} to={item.to} end={item.end} className={linkClass}>
                {item.label}
              </NavLink>
            ),
          )}
          <Link
            to="/#contact"
            className="rounded-sm bg-brand px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-dark"
          >
            Stel een vraag
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Menu sluiten" : "Menu openen"}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-white transition-transform duration-300 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-transform duration-300 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        onClick={closeOnLinkClick}
        className="border-t border-white/10 bg-shell lg:hidden"
      >
        <nav
          className="mx-auto flex max-w-6xl flex-col px-5 py-4 sm:px-8"
          aria-label="Mobiele navigatie"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="border-b border-white/10 py-4 font-display text-xl uppercase tracking-wide text-white/80 transition-colors last:border-0 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/#contact"
            className="mt-5 rounded-sm bg-brand px-5 py-3 text-center text-sm font-semibold uppercase tracking-[0.12em] text-white"
          >
            Stel een vraag
          </Link>
        </nav>
      </div>
    </header>
  );
}

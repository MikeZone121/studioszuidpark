import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { SITE_URL, contact, pageMeta, units } from "../src/data/site";
import { render } from "../src/entry-server";
import "./sitemap";

const dist = resolve(process.cwd(), "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Structured data: het pand zelf, met de drie types eraan gekoppeld. */
function structuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: "Studio's Zuidpark",
    url: `${SITE_URL}/`,
    description: pageMeta[0].description,
    image: `${SITE_URL}/images/achtergrond.jpg`,
    telephone: "+32495479515",
    email: contact.email,
    numberOfAccommodationUnits: 13,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.street,
      postalCode: "9000",
      addressLocality: "Gent",
      addressCountry: "BE",
    },
    containsPlace: units.map((unit) => ({
      "@type": "Accommodation",
      name: unit.title,
      description: unit.description,
      url: `${SITE_URL}/${unit.slug}`,
      floorSize: {
        "@type": "QuantitativeValue",
        value: Number.parseInt(unit.surface.replace(/\D/g, ""), 10),
        unitCode: "MTK",
      },
      amenityFeature: unit.features.map((name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      })),
    })),
  };
}

const jsonLd = `<script type="application/ld+json">${JSON.stringify(structuredData()).replace(
  /</g,
  "\\u003c",
)}</script>`;

for (const meta of pageMeta) {
  const url = `${SITE_URL}${meta.path}`;
  const image = `${SITE_URL}${meta.image}`;

  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    meta.path === "/" ? jsonLd : "",
  ]
    .filter(Boolean)
    .join("\n    ");

  // Alles tussen de markers in index.html wordt vervangen door de tags van deze route.
  const html = template
    .replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, head)
    .replace('<div id="root"></div>', `<div id="root">${render(meta.path)}</div>`);

  if (html.includes("seo:start")) {
    throw new Error("SEO-markers niet gevonden in dist/index.html");
  }

  const out =
    meta.path === "/" ? join(dist, "index.html") : join(dist, `${meta.path.slice(1)}.html`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html, "utf8");
  console.log(`prerendered ${meta.path} -> ${out.replace(dist, "dist")}`);
}

export const contact = {
  phone: "0495 47 95 15",
  phoneHref: "tel:+32495479515",
  email: "frieda.haezebrouck@telenet.be",
  street: "Sint-Lievenspoortstraat 268",
  city: "9000 Gent",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Sint-Lievenspoortstraat+268,+9000+Gent",
  mapsEmbed:
    "https://www.google.com/maps?q=Sint-Lievenspoortstraat+268,+9000+Gent&output=embed",
} as const;

export type Unit = {
  slug: string;
  nav: string;
  title: string;
  tagline: string;
  description: string;
  surface: string;
  count: string;
  features: string[];
  cover: string;
  gallery: { src: string; alt: string }[];
};

export const units: Unit[] = [
  {
    slug: "studio",
    nav: "Studio",
    title: "Studio",
    tagline: "Eigen keuken en badkamer",
    description:
      "Een studio van 28 m² met een eigen keuken en badkamer. Er zijn er acht in het pand.",
    surface: "28 m²",
    count: "8 studio's",
    features: ["Eigen keuken", "Eigen badkamer", "Ingericht", "Fietsenruimte in de garage"],
    cover: "/images/living4.jpg",
    gallery: [
      { src: "/images/living4.jpg", alt: "Leefruimte van de studio met zithoek" },
      { src: "/images/living.jpg", alt: "Zicht op de leefruimte van de studio" },
      { src: "/images/living5.jpg", alt: "Leefruimte met raampartij" },
      { src: "/images/living2.jpg", alt: "Leefruimte van de studio" },
      { src: "/images/living3.jpg", alt: "Hoek van de leefruimte" },
      { src: "/images/slaapkamer.jpg", alt: "Slaaphoek van de studio" },
      { src: "/images/keuken.jpg", alt: "Privé keuken van de studio" },
      { src: "/images/img2055.jpg", alt: "Badkamer met inloopdouche" },
      { src: "/images/img2056.jpg", alt: "Badkamer met inloopdouche" },
    ],
  },
  {
    slug: "duplex",
    nav: "Duplex",
    title: "Duplex",
    tagline: "Twee niveaus, slaapruimte op de mezzanine",
    description:
      "Een duplex van 42 m² over twee niveaus, met een eigen keuken en badkamer. De slaapruimte ligt op de mezzanine. Er zijn er vier in het pand.",
    surface: "42 m²",
    count: "4 duplexen",
    features: [
      "Twee niveaus",
      "Slaapruimte op de mezzanine",
      "Eigen keuken",
      "Eigen badkamer",
      "Fietsenruimte in de garage",
    ],
    cover: "/images/living-2.jpg",
    gallery: [
      { src: "/images/living-2.jpg", alt: "Leefruimte van de duplex" },
      { src: "/images/benedenliving2.jpg", alt: "Benedenleefruimte van de duplex" },
      { src: "/images/trap.jpg", alt: "Trap naar de mezzanine" },
      { src: "/images/benedenliving.jpg", alt: "Beneden zithoek van de duplex" },
      { src: "/images/keuken-2.jpg", alt: "Privé keuken van de duplex" },
      { src: "/images/bovenaanzicht.jpg", alt: "Zicht vanop de mezzanine" },
      { src: "/images/boven3.jpg", alt: "Slaapgedeelte op de mezzanine" },
      { src: "/images/boven.jpg", alt: "Mezzanine van de duplex" },
      { src: "/images/boven2.jpg", alt: "Mezzanine met slaapruimte" },
      { src: "/images/img2055.jpg", alt: "Badkamer met inloopdouche" },
      { src: "/images/img2056.jpg", alt: "Badkamer met inloopdouche" },
    ],
  },
  {
    slug: "appartement",
    nav: "Appartement",
    title: "Appartement",
    tagline: "Gelijkvloers, met 2 slaapkamers",
    description:
      "Een appartement van ongeveer 100 m² op het gelijkvloers, met 2 slaapkamers, een vernieuwde badkamer, een open keuken en een klein terras. Er is er één in het pand.",
    surface: "± 100 m²",
    count: "1 appartement",
    features: [
      "2 slaapkamers",
      "Vernieuwde badkamer",
      "Open keuken",
      "Klein terras",
      "Gelijkvloers, geen trappen",
    ],
    cover: "/images/living-1.jpg",
    gallery: [
      { src: "/images/keuken-1.jpg", alt: "Open keuken van het appartement" },
      { src: "/images/keuken2.jpg", alt: "Keuken van het appartement" },
      { src: "/images/terras.jpg", alt: "Terras van het appartement" },
      { src: "/images/terras2.jpg", alt: "Zicht op het terras" },
      { src: "/images/living-1.jpg", alt: "Leefruimte van het appartement" },
      { src: "/images/living3-1.jpg", alt: "Leefruimte met zithoek" },
      { src: "/images/terras3.jpg", alt: "Terras aan het appartement" },
      { src: "/images/badkamer-1.jpg", alt: "Vernieuwde badkamer" },
    ],
  },
];

export const unitBySlug = (slug: string) => units.find((u) => u.slug === slug);

export const highlights = [
  {
    title: "Naast het Zuidpark",
    body: "Het park ligt om de hoek en het stadscentrum op wandelafstand.",
  },
  {
    title: "Openbaar vervoer dichtbij",
    body: "De tram- en bushaltes aan het Zuid liggen op enkele minuten stappen.",
  },
  {
    title: "Fietsenruimte in de garage",
    body: "In de garage is plaats om je fiets binnen te zetten.",
  },
  {
    title: "Goed onderhouden pand",
    body: "Vragen stel je rechtstreeks, per telefoon of mail. Er zit geen makelaar tussen.",
  },
];

export const SITE_URL = "https://www.studioszuidpark.be";

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  image: string;
};

/** Titel en omschrijving per pagina. Gebruikt door de prerender en door de router. */
export const pageMeta: PageMeta[] = [
  {
    path: "/",
    title: "Studio's Zuidpark, studentenwoningen in Gent",
    description:
      "Studio's Zuidpark is een pand met 8 studio's, 4 duplexen en 1 appartement voor studenten aan de Sint-Lievenspoortstraat 268 in Gent, vlak bij het Zuidpark.",
    image: "/images/achtergrond.jpg",
  },
  ...units.map((unit) => ({
    path: `/${unit.slug}`,
    title: `${unit.title} van ${unit.surface} in Studio's Zuidpark, Gent`,
    description: unit.description,
    image: unit.cover,
  })),
];

export const metaForPath = (path: string) =>
  pageMeta.find((m) => m.path === path) ?? pageMeta[0];

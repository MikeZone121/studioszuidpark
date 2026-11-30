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
    tagline: "28 m² met eigen keuken en badkamer",
    description:
      "De studio is 28 m², met privé keuken en badkamer. Ideaal voor studenten die graag dicht bij het stadscentrum en de hogescholen wonen.",
    surface: "28 m²",
    count: "8 studio's",
    features: [
      "Privé keuken",
      "Privé badkamer",
      "Volledig ingericht",
      "Fietsenruimte in de garage",
      "Ideaal voor studenten",
    ],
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
    tagline: "42 m² mezzanine met eigen keuken en badkamer",
    description:
      "Een mezzanine duplex van 42 m², met privé keuken en badkamer. Ideaal voor studenten of pas afgestudeerden die wat meer ruimte zoeken.",
    surface: "42 m²",
    count: "4 duplexen",
    features: [
      "Mezzanine over twee niveaus",
      "Privé keuken",
      "Privé badkamer",
      "Aparte slaapverdieping",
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
    tagline: "± 100 m² op het gelijkvloers met 2 slaapkamers",
    description:
      "Appartement op het gelijkvloers van ongeveer 100 m² met 2 slaapkamers. Een vernieuwde badkamer en open keuken. Er is ook een klein terras aanwezig.",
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
    title: "Vlak bij het Zuidpark",
    body: "Rustig wonen aan de rand van het park, met het Gentse stadscentrum op wandelafstand.",
  },
  {
    title: "Openbaar vervoer om de hoek",
    body: "Tram- en bushaltes en het Zuid liggen op enkele minuten stappen van de voordeur.",
  },
  {
    title: "Fietsenruimte in de garage",
    body: "Je fiets staat droog en veilig binnen, in de afgesloten garage van het pand.",
  },
  {
    title: "Goed onderhouden pand",
    body: "Een verzorgd gebouw dat van nabij wordt opgevolgd, met korte lijnen bij vragen.",
  },
];

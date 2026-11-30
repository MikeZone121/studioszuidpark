import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_URL, metaForPath } from "../data/site";

function upsert(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/**
 * Houdt titel, omschrijving, canonical en OG-tags gelijk met de huidige route.
 * De prerender zet dezelfde waarden al statisch in de HTML; dit vangt de
 * navigatie binnen de app op.
 */
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = metaForPath(pathname);
    const url = `${SITE_URL}${meta.path === "/" ? "/" : meta.path}`;
    const image = `${SITE_URL}${meta.image}`;

    document.title = meta.title;

    upsert(
      'meta[name="description"]',
      () => Object.assign(document.createElement("meta"), { name: "description" }),
      "content",
      meta.description,
    );

    upsert(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement("link"), { rel: "canonical" }),
      "href",
      url,
    );

    const og: [string, string][] = [
      ["og:title", meta.title],
      ["og:description", meta.description],
      ["og:url", url],
      ["og:image", image],
    ];

    for (const [property, content] of og) {
      upsert(
        `meta[property="${property}"]`,
        () => {
          const el = document.createElement("meta");
          el.setAttribute("property", property);
          return el;
        },
        "content",
        content,
      );
    }
  }, [pathname]);

  return null;
}

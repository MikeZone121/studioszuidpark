import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { SITE_URL, pageMeta } from "../src/data/site";

const today = new Date().toISOString().slice(0, 10);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pageMeta
  .map(
    (meta) =>
      `  <url>\n    <loc>${SITE_URL}${meta.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${
        meta.path === "/" ? "1.0" : "0.8"
      }</priority>\n  </url>`,
  )
  .join("\n")}
</urlset>
`;

const out = join(resolve(process.cwd(), "dist"), "sitemap.xml");
writeFileSync(out, xml, "utf8");
console.log(`sitemap met ${pageMeta.length} url's -> dist/sitemap.xml`);

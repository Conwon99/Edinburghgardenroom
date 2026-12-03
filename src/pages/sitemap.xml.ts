import { cfg } from "../lib/cfg";
import { PAGES, MODIFIED } from "../data/site";
export function GET() {
  const pr: Record<string, string> = { home: "1.0", service: "0.9", guide: "0.7", about: "0.5", contact: "0.6" };
  const urls = PAGES.map((p) => `  <url><loc>${cfg.biz.url}${p.slug}</loc><lastmod>${MODIFIED}</lastmod><priority>${pr[p.kind]}</priority></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`, { headers: { "Content-Type": "application/xml" } });
}

import { cfg } from "../lib/cfg";
export function GET() {
  const d = new Date().toISOString().slice(0, 10);
  const pages: [string, string][] = [["/", "1.0"], ...cfg.services.map((s: any) => [s.path, "0.85"]), ...cfg.pages.filter((p: any) => p.type !== "privacy").map((p: any) => [p.path, p.prio ?? "0.6"])];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([p, pr]) => `  <url><loc>${cfg.biz.url}${p}</loc><lastmod>${d}</lastmod><priority>${pr}</priority></url>`).join("\n")}\n</urlset>`, { headers: { "Content-Type": "application/xml" } });
}

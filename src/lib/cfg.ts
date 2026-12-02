import raw from "../config.json";
export const cfg: any = raw;
export const biz = cfg.biz;
export const pics: Record<string, { f: string; alt: string; w: number; h: number }> = cfg.pics;
export const routes: Record<string, string> = cfg.routes; // key -> path
export const r = (k: string) => routes[k] ?? "/";
export const svcs: any[] = cfg.services;
export const telHref = biz.phoneLink ? `tel:${biz.phoneLink}` : "";
export const allTowns: string[] = cfg.areas.flatMap((a: any) => a.towns);
export const faqLd = (list: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

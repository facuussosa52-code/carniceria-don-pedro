// Verify the static export before GitHub Pages can publish it.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const origin = "https://carniceriadonpedro.com.uy";
const root = path.resolve("out");
const sitemap = readFileSync(path.join(root, "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
assert(routes.length > 0 && routes.length % 2 === 0, "The bilingual sitemap must not be empty");
assert.equal(new Set(routes).size, routes.length, "Duplicate sitemap entries");
assert(!existsSync(path.join(root, "pt")), "Portuguese must not be published");
const pages = new Map(routes.map(route => [route, readFileSync(path.join(root, route.slice(1), "index.html"), "utf8")]));
const attr = (html, name) => html.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1];
let links = 0, assets = 0;
for (const [route, html] of pages) {
  const english = route.startsWith("/en/");
  assert(pages.has(english ? route.slice(3) || "/" : `/en${route}`), `Missing translated page: ${route}`);
  assert(html.includes(`<html lang="${english ? "en" : "es-UY"}"`), `Incorrect document language: ${route}`);
  assert(html.includes(`<link rel="canonical" href="${origin}${route}"`), `Incorrect canonical URL: ${route}`);
  assert(!html.includes('hrefLang="pt-BR"') && !html.includes('hreflang="pt-BR"'), `Inactive language link: ${route}`);
  const nav = html.match(/<nav class="language-switch"[^>]*>(.*?)<\/nav>/s)?.[1];
  assert(nav?.includes("Español") && nav.includes("English") && (nav.match(/<a /g) || []).length === 2, `Invalid language selector: ${route}`);

  // Ignore script payloads when checking visible markup and static asset links.
  const markup = html.replace(/<script\b[^>]*>.*?<\/script>/gs, "");
  for (const match of markup.matchAll(/<a\b[^>]*>/g)) {
    const href = attr(match[0], "href");
    if (!href) continue;
    const dest = new URL(href.replaceAll("&amp;", "&"), origin + route);
    if (dest.origin !== origin) continue;
    const resolved = dest.pathname.endsWith("/") ? dest.pathname : `${dest.pathname}/`;
    const target = pages.get(resolved);
    assert(target || existsSync(path.join(root, dest.pathname.slice(1))), `Broken internal link: ${route} → ${href}`);
    if (target && dest.hash) assert(target.includes(`id="${decodeURIComponent(dest.hash.slice(1))}"`), `Missing anchor: ${href}`);
    links++;
  }
  for (const match of markup.matchAll(/<img\b[^>]*>/g)) {
    const src = attr(match[0], "src");
    const srcset = attr(match[0], "srcset")?.split(",").map(candidate => candidate.trim().split(/\s+/)[0]) ?? [];
    for (const asset of [src, ...srcset].filter(Boolean)) {
      if (!asset.startsWith("/") || asset.startsWith("//")) continue;
      assert(existsSync(path.join(root, decodeURIComponent(asset.slice(1)))), `Missing image: ${route} → ${asset}`);
      assets++;
    }
  }
}
console.log(`Export verified: ${pages.size} pages, ${links} internal links, ${assets} image references.`);

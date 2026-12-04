import type { MetadataRoute } from "next";
import { locales, routePaths } from "./i18n";

export const dynamic = "force-static";

const siteUrl = "https://carniceriadonpedro.com.uy";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const url = (locale: string, path: string) => `${siteUrl}${locale === "es" ? "" : "/" + locale}${path.endsWith("/") ? path : path + "/"}`;
  return locales.flatMap(locale => routePaths.map(path => ({
    url: url(locale, path), lastModified,
    changeFrequency: path === "/" ? "weekly" as const : "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
    alternates: { languages: { "es-UY": url("es", path), en: url("en", path), "pt-BR": url("pt", path) } },
  })));
}

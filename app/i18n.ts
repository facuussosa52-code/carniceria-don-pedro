import { basePath, withBasePath } from "./base-path";

export type Locale = "es" | "en" | "pt";
// Portuguese copy is retained for a possible future review, but only these
// two locales are published or offered in the language selector.
export const locales: readonly Locale[] = ["es", "en"];
export const intlLocales: readonly Locale[] = ["en"];
export const isLocale = (value: string): value is Locale => locales.includes(value as Locale);
export const choose = (locale: Locale, es: string, en: string, pt: string) => locale === "en" ? en : locale === "pt" ? pt : es;
export const localeTag = (locale: Locale) => choose(locale, "es-UY", "en", "pt-BR");
export const languageName = (locale: Locale) => choose(locale, "Español", "English", "Português");
export const routePaths = ["/", "/productos", "/elaboraciones", "/especiales", "/vegano", "/calculadora", "/nosotros", "/contacto", "/pedido"] as const;
export type RoutePath = typeof routePaths[number];

export function localePath(locale: Locale, path: string) {
  const prefix = locale === "es" ? "" : `/${locale}`;
  const raw = path.startsWith("/") ? path : "/" + path;
  const pathname = raw.split(/[?#]/, 1)[0];
  const suffix = raw.slice(pathname.length);
  const clean = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return withBasePath(`${prefix}${clean}${suffix}`);
}

export function localizeHref(locale: Locale, href: string) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const raw = basePath && (href === basePath || href.startsWith(basePath + "/")) ? href.slice(basePath.length) || "/" : href;
  const path = raw.split(/[?#]/, 1)[0].replace(/\/$/, "") || "/";
  return routePaths.includes(path as RoutePath) ? localePath(locale, raw) : href;
}

export function spanishLanguageNote(locale: Locale) {
  return locale === "en" ? "Idioma preferido: inglés." : locale === "pt" ? "Idioma preferido: portugués." : "";
}

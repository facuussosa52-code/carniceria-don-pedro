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
  return withBasePath(`${prefix}${path.startsWith("/") ? path : "/" + path}`);
}

export function localizeHref(locale: Locale, href: string) {
  if (locale === "es" || !href.startsWith("/") || href.startsWith("//")) return href;
  const raw = basePath && (href === basePath || href.startsWith(basePath + "/")) ? href.slice(basePath.length) || "/" : href;
  return localePath(locale, raw);
}

export function spanishLanguageNote(locale: Locale) {
  return locale === "en" ? "Idioma preferido: inglés." : locale === "pt" ? "Idioma preferido: portugués." : "";
}

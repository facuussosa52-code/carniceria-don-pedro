import { cloneElement, isValidElement, Fragment, type ReactElement, type ReactNode } from "react";
import type { Metadata } from "next";
import { type Locale, type RoutePath, localePath, localizeHref, choose } from "./i18n";
import { translatePageText } from "./page-translations";
import { localizeWhatsappHref } from "./site-components";
import Home, { metadata as homeMeta } from "./views/home";
import Products, { metadata as productsMeta } from "./views/productos";
import Specialties, { metadata as specialtiesMeta } from "./views/elaboraciones";
import Special, { metadata as specialMeta } from "./views/especiales";
import Veggie, { metadata as veggieMeta } from "./views/vegano";
import Calculator, { metadata as calculatorMeta } from "./views/calculadora";
import About, { metadata as aboutMeta } from "./views/nosotros";
import Contact, { metadata as contactMeta } from "./views/contacto";
import Order, { metadata as orderMeta } from "./views/pedido";

type ViewMetadata = { title?: string; description?: string };
const views: Record<RoutePath, { view: () => ReactNode; metadata: ViewMetadata }> = {
  "/": { view: Home, metadata: { ...homeMeta, title: "Carnicería Don Pedro | Pan de Azúcar", description: "Carnicería Don Pedro en Pan de Azúcar, Maldonado: cortes frescos, elaboraciones propias, opciones especiales y pedidos por WhatsApp." } },
  "/productos": { view: Products, metadata: productsMeta },
  "/elaboraciones": { view: Specialties, metadata: specialtiesMeta },
  "/especiales": { view: Special, metadata: specialMeta },
  "/vegano": { view: Veggie, metadata: veggieMeta },
  "/calculadora": { view: Calculator, metadata: calculatorMeta },
  "/nosotros": { view: About, metadata: aboutMeta },
  "/contacto": { view: Contact, metadata: contactMeta },
  "/pedido": { view: Order, metadata: orderMeta },
};

// The view functions are pure server-rendered markup. Translate their text,
// accessible labels and internal links; interactive components receive locale
// explicitly and translate their own state. Spanish remains the source copy.
function localizeTree(node: ReactNode, locale: Locale, path: RoutePath): ReactNode {
  if (typeof node === "string") return translatePageText(locale, node);
  if (Array.isArray(node)) return node.map(child => localizeTree(child, locale, path));
  if (!isValidElement(node)) return node;
  const element = node as ReactElement<Record<string, unknown>>;
  const props: Record<string, unknown> = {};
  if ("children" in element.props) props.children = localizeTree(element.props.children as ReactNode, locale, path);
  for (const name of ["alt", "title", "aria-label"]) {
    if (typeof element.props[name] === "string") props[name] = translatePageText(locale, element.props[name]);
  }
  if (typeof element.props.href === "string") {
    props.href = element.props.href.startsWith("https://wa.me/") ? localizeWhatsappHref(locale, element.props.href) : localizeHref(locale, element.props.href);
  }
  if (typeof element.type !== "string" && element.type !== Fragment) {
    props.locale = locale;
    props.currentPath = path;
  }
  return cloneElement(element, props);
}

export function renderPage(locale: Locale, path: RoutePath) {
  return localizeTree(views[path].view(), locale, path);
}

export function pageMetadata(locale: Locale, path: RoutePath): Metadata {
  const source = views[path].metadata;
  const title = path === "/" ? choose(locale, "Carnicería Don Pedro | Pan de Azúcar", "Don Pedro Butcher Shop | Pan de Azúcar", "Açougue Don Pedro | Pan de Azúcar") : translatePageText(locale, source.title ?? "");
  const description = path === "/" ? choose(locale, source.description ?? "", "Don Pedro Butcher Shop in Pan de Azúcar, Maldonado: fresh cuts, house-made specialties and orders via WhatsApp.", "Açougue Don Pedro em Pan de Azúcar, Maldonado: cortes frescos, especialidades da casa e pedidos pelo WhatsApp.") : translatePageText(locale, source.description ?? "");
  const canonicalPath = (lang: Locale) => localePath(lang, path.endsWith("/") ? path : path + "/");
  const canonical = canonicalPath(locale);
  return {
    title, description,
    alternates: { canonical, languages: { "es-UY": canonicalPath("es"), en: canonicalPath("en"), "pt-BR": canonicalPath("pt"), "x-default": canonicalPath("es") } },
    openGraph: { title, description, url: canonical, siteName: "Carnicería Don Pedro", locale: choose(locale, "es_UY", "en_US", "pt_BR"), type: "website", images: ["/images/local-don-pedro-clean.webp"] },
  };
}

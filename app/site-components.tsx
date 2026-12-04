import { withBasePath } from "./base-path";
import { StoreStatus } from "./store-status";
import { choose, languageName, locales, localePath, localeTag, spanishLanguageNote, type Locale, type RoutePath } from "./i18n";

const whatsappBaseUrl = "https://wa.me/59899398189";
const createWhatsappUrl = (message: string) => `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
export const productConsultationUrl = (product: string) =>
  createWhatsappUrl(`¡Hola! Quisiera consultar por ${product}. ¿Me podrían informar disponibilidad y precio? Muchas gracias.`);

export const whatsappUrl = createWhatsappUrl(
  "Buenos días, espero que se encuentren bien. Estoy interesado en: ",
);
export const glutenFreeUrl = createWhatsappUrl(
  "Buenos días, espero que se encuentren bien. Estoy interesado en opciones sin gluten. Quisiera consultar por las preparaciones disponibles.",
);
export const saltFreeUrl = createWhatsappUrl(
  "Buenos días, espero que se encuentren bien. Estoy interesado en opciones sin sal. Quisiera consultar por las preparaciones disponibles.",
);
export const veganOptionsUrl = createWhatsappUrl(
  "Buenos días, espero que se encuentren bien. Estoy interesado en los productos veganos. Quisiera consultar por las hamburguesas Beyond Burger, los medallones Veggies Ártico, las salchichas Beyond Sausage y la carne picada Beyond Mince.",
);
export const mapsUrl = "https://maps.app.goo.gl/PDBjZ9HrrVPdx9uJ8";
export const facebookUrl = "https://www.facebook.com/share/1ERgdoo4Em/";
export const instagramUrl = "https://www.instagram.com/ddonpedroo/";

export function localizeWhatsappHref(locale: Locale, href: string) {
  if (locale === "es") return href;
  try {
    const url = new URL(href);
    if (url.hostname !== "wa.me") return href;
    const original = url.searchParams.get("text") ?? "";
    const greeting = choose(locale, "", "Hello! I'd like to enquire about your products.", "Olá! Gostaria de consultar seus produtos.");
    return createWhatsappUrl(`${greeting}\n\n${spanishLanguageNote(locale)}\n${original}`);
  } catch { return href; }
}

type PageName = "inicio" | "productos" | "elaboraciones" | "calculadora" | "especiales" | "vegano" | "nosotros" | "contacto";

const navigation: { key: PageName; label: readonly [string, string, string]; href: RoutePath }[] = [
  { key: "inicio", label: ["Inicio", "Home", "Início"], href: "/" },
  { key: "productos", label: ["Productos", "Products", "Produtos"], href: "/productos" },
  { key: "elaboraciones", label: ["Elaboraciones", "Specialties", "Especialidades"], href: "/elaboraciones" },
  { key: "especiales", label: ["Opciones", "Special options", "Opções"], href: "/especiales" },
  { key: "vegano", label: ["Línea veggie", "Plant-based", "Linha veggie"], href: "/vegano" },
  { key: "calculadora", label: ["Calculadora", "Calculator", "Calculadora"], href: "/calculadora" },
  { key: "nosotros", label: ["Nosotros", "About us", "Sobre nós"], href: "/nosotros" },
  { key: "contacto", label: ["Contacto", "Contact", "Contato"], href: "/contacto" },
];

export function SiteHeader({ active, locale = "es", currentPath }: { active: PageName; locale?: Locale; currentPath?: RoutePath }) {
  const path = currentPath ?? navigation.find(item => item.key === active)?.href ?? "/";
  const text = (es: string, en: string, pt: string) => choose(locale, es, en, pt);
  const nav = () => navigation.map(item => <a className={active === item.key ? "active" : ""} aria-current={active === item.key ? "page" : undefined} href={localePath(locale, item.href)} key={item.key}>{choose(locale, ...item.label)}</a>);
  return (
    <>
      <div className="info-bar">
        <span className="info-location">Sarandí 669 · Pan de Azúcar</span>
        <StoreStatus locale={locale} />
        <div className="info-actions">
          <a className="info-contact" href="tel:+59899398189"><span>{text("Pedidos y consultas: ", "Orders: ", "Pedidos: ")}</span>099 398 189</a>
          <nav className="language-switch" aria-label={text("Idioma", "Language", "Idioma")}>
            {locales.map(lang => <a key={lang} lang={localeTag(lang)} hrefLang={localeTag(lang)} href={localePath(lang, path)} className={lang === locale ? "active" : ""} aria-current={lang === locale ? "true" : undefined} title={languageName(lang)} aria-label={languageName(lang)}>{lang.toUpperCase()}</a>)}
          </nav>
        </div>
      </div>
      <header className="topbar">
        <a className="brand" href={localePath(locale, "/")} aria-label={text("Ir al inicio", "Go to home", "Ir ao início")}>
          <img src={withBasePath("/logo-don-pedro-display.webp")} alt="Carnicería Don Pedro" width="384" height="269" />
          <span>Don Pedro</span>
        </a>
        <nav aria-label={text("Navegación principal", "Main navigation", "Navegação principal")}>{nav()}</nav>
        <a className="button button-small" href={localePath(locale, "/pedido")}>{text("Hacer un pedido", "Build an order", "Monte seu pedido")}</a>
      </header>
      <nav className="mobile-nav" aria-label={text("Navegación móvil", "Mobile navigation", "Navegação móvel")}>{nav()}</nav>
    </>
  );
}

export function SiteFooter({ locale = "es" }: { locale?: Locale }) {
  const text = (es: string, en: string, pt: string) => choose(locale, es, en, pt);
  return (
    <footer>
      <div className="footer-brand"><img src={withBasePath("/logo-don-pedro-display.webp")} alt="Carnicería Don Pedro" width="384" height="269" loading="lazy" /><p>{text("Frescura, calidad y atención de confianza.", "Freshness, quality and service you can trust.", "Frescor, qualidade e atendimento de confiança.")}</p></div>
      <div className="footer-links">
        <div><strong>{text("Contacto", "Contact", "Contato")}</strong><a href="tel:+59899398189">099 398 189</a><a href={localizeWhatsappHref(locale, whatsappUrl)}>WhatsApp</a></div>
        <div><strong>{text("Seguinos", "Follow us", "Siga-nos")}</strong><a href={facebookUrl} target="_blank" rel="noreferrer">Facebook</a><a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a></div>
        <div><strong>{text("Dirección", "Address", "Endereço")}</strong><a href={mapsUrl} target="_blank" rel="noreferrer">Sarandí 669<br />Pan de Azúcar</a></div>
      </div>
      <p className="copyright">© 2026 Carnicería Don Pedro</p>
    </footer>
  );
}

export function WhatsappFloat({ locale = "es" }: { locale?: Locale }) {
  const label = choose(locale, "Consultar por WhatsApp", "Ask via WhatsApp", "Consultar pelo WhatsApp");
  return (
    <a className="whatsapp-float" href={localizeWhatsappHref(locale, whatsappUrl)} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
        <path d="M8.2 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.3 0 .5-.2.7l-.6.7c-.2.2-.1.4 0 .6.7 1.2 1.8 2.2 3.1 2.8.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l1.9.9c.3.1.4.3.4.5 0 .4-.2 1.4-.8 1.9-.6.5-1.4.8-2.4.6-1.2-.3-2.8-.9-4.4-2.3-1.3-1.2-2.3-2.7-2.8-4-.5-1.3-.1-2.4.3-3Z" />
      </svg>
    </a>
  );
}

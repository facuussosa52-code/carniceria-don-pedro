import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { WhatsappFloat } from "./site-components";
import { Analytics } from "./analytics";
import { withBasePath } from "./base-path";
import { choose, localeTag, type Locale } from "./i18n";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

const siteUrl = "https://carniceriadonpedro.com.uy";

const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Carnicería Don Pedro | Pan de Azúcar",
  description: "Carnicería Don Pedro en Pan de Azúcar, Maldonado: cortes frescos, elaboraciones propias, opciones especiales y pedidos por WhatsApp.",
  keywords: [
    "Carnicería Don Pedro",
    "carnicería en Pan de Azúcar",
    "carnicería en Maldonado",
    "cortes de carne",
    "elaboraciones caseras",
  ],
  authors: [{ name: "Carnicería Don Pedro" }],
  creator: "Carnicería Don Pedro",
  publisher: "Carnicería Don Pedro",
  applicationName: "Carnicería Don Pedro",
  icons: {
    icon: [
      { url: withBasePath("/favicon.ico"), sizes: "48x48" },
      { url: withBasePath("/favicon.png"), type: "image/png", sizes: "192x192" },
      { url: withBasePath("/favicon-don-pedro-v2-512.png"), type: "image/png", sizes: "512x512" },
    ],
    shortcut: withBasePath("/favicon.ico"),
    apple: [{ url: withBasePath("/apple-touch-icon-v2.png"), sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: "Carnicería Don Pedro | Pan de Azúcar",
    description: "Cortes frescos, elaboraciones propias y atención cercana en Sarandí 669, Pan de Azúcar.",
    url: siteUrl,
    siteName: "Carnicería Don Pedro",
    locale: "es_UY",
    type: "website",
    images: [
      {
        url: "/images/local-don-pedro-clean.webp",
        alt: "Frente de Carnicería Don Pedro en Pan de Azúcar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carnicería Don Pedro | Pan de Azúcar",
    description: "Cortes frescos, elaboraciones propias y atención cercana en Sarandí 669, Pan de Azúcar.",
    images: ["/images/local-don-pedro-clean.webp"],
  },
};

export function rootMetadata(locale: Locale): Metadata {
  return {
    ...metadata,
    title: choose(locale, "Carnicería Don Pedro | Pan de Azúcar", "Don Pedro Butcher Shop | Pan de Azúcar", "Açougue Don Pedro | Pan de Azúcar"),
    description: choose(locale, "Carnicería Don Pedro en Pan de Azúcar, Maldonado: cortes frescos, elaboraciones propias, opciones especiales y pedidos por WhatsApp.", "Fresh meat, house-made specialties and orders via WhatsApp in Pan de Azúcar, Uruguay.", "Carnes frescas, especialidades da casa e pedidos pelo WhatsApp em Pan de Azúcar, Uruguai."),
  };
}

export function SiteRoot({ children, locale }: Readonly<{ children: React.ReactNode; locale: Locale }>) {
  return <html lang={localeTag(locale)}><body className={geist.variable}>{children}<WhatsappFloat locale={locale} /><Analytics locale={locale} /></body></html>;
}

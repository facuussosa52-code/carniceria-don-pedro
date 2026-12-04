import { notFound } from "next/navigation";
import { SiteRoot, rootMetadata } from "../site-root";
import { intlLocales } from "../i18n";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return intlLocales.map(locale => ({ locale })); }
export async function generateMetadata({ params }: Pick<Props, "params">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "pt") notFound();
  return rootMetadata(locale);
}
export default async function Layout({ children, params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "pt") notFound();
  return <SiteRoot locale={locale}>{children}</SiteRoot>;
}

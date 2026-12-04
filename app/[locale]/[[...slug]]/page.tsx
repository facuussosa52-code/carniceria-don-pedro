import { notFound } from "next/navigation";
import { routePaths, type RoutePath } from "../../i18n";
import { renderPage, pageMetadata } from "../../render-page";

type Params = { locale: string; slug?: string[] };
export const dynamicParams = false;
export function generateStaticParams() { return routePaths.map(path => ({ slug: path === "/" ? [] : [path.slice(1)] })); }
function resolve(params: Params): { locale: "en" | "pt"; path: RoutePath } {
  const locale = params.locale;
  const path = "/" + (params.slug ?? []).join("/");
  if ((locale !== "en" && locale !== "pt") || !routePaths.includes(path as RoutePath)) notFound();
  return { locale, path: path as RoutePath };
}
export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { locale, path } = resolve(await params);
  return pageMetadata(locale, path);
}
export default async function Page({ params }: { params: Promise<Params> }) {
  const { locale, path } = resolve(await params);
  return renderPage(locale, path);
}

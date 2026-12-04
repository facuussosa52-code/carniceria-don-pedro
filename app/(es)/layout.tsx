import { SiteRoot, rootMetadata } from "../site-root";

export const metadata = rootMetadata("es");
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteRoot locale="es">{children}</SiteRoot>;
}

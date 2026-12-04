import { renderPage, pageMetadata } from "../render-page";

export const metadata = pageMetadata("es", "/");
export default function Page() { return renderPage("es", "/"); }

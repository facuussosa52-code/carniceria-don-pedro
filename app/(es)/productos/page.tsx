import { renderPage, pageMetadata } from "../../render-page";

export const metadata = pageMetadata("es", "/productos");
export default function Page() { return renderPage("es", "/productos"); }

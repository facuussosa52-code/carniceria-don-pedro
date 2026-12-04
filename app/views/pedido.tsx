import { SiteFooter, SiteHeader, whatsappUrl } from "../site-components";
import { withBasePath } from "../base-path";
import { OrderBuilder } from "../pedido/order-builder";

export const metadata = {
  title: "Armá tu pedido | Carnicería Don Pedro",
  description: "Seleccioná cortes y elaboraciones, indicá las cantidades y consultanos por WhatsApp.",
  alternates: { canonical: "/pedido" },
};

export default function PedidoPage() {
  return <main>
    <SiteHeader active="pedido" />
    <section className="order-intro">
      <p className="breadcrumb"><a href={withBasePath("/")}>Inicio</a><span>/</span>Armá tu pedido</p>
      <p className="section-kicker">Elegí a tu medida</p>
      <h1>Armá tu <em>pedido.</em></h1>
      <p>Elegí los productos, las cantidades y cómo los querés. Nosotros te confirmamos el precio y la disponibilidad.</p>
    </section>
    <OrderBuilder />
    <section className="order-custom"><div><h2>¿Buscás algo más?</h2><p>Contanos qué necesitás y te ayudamos.</p></div><a className="button" href={whatsappUrl}>Consultar por WhatsApp</a></section>
    <SiteFooter />
  </main>;
}

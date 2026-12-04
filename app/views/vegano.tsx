import { SiteFooter, SiteHeader, veganOptionsUrl } from "../site-components";
import { withBasePath } from "../base-path";
import { photoProps } from "../photos";

export const metadata = {
  title: "Línea veggie | Carnicería Don Pedro",
  description: "Hamburguesas, medallones, salchichas y carne picada vegetal disponibles en la línea veggie de Carnicería Don Pedro.",
  alternates: { canonical: "/vegano" },
};

export default function VeganoPage() {
  return (
    <main>
      <SiteHeader active="vegano" />
      <section className="page-hero page-hero-light">
        <div>
          <p className="breadcrumb"><a href={withBasePath("/")}>Inicio</a><span>/</span>Línea veggie</p>
          <p className="section-kicker">Alternativas vegetales</p>
          <h1>Nuestras opciones<br /><em>veggie.</em></h1>
          <p>Una selección de productos vegetales de calidad para sumar nuevas opciones a tu mesa. Consultanos por disponibilidad y te ayudamos con tu pedido.</p>
        </div>
        <div className="page-hero-side special-side"><span>Te escuchamos</span><strong>¿Buscás otra<br />opción veggie?</strong><p>Contanos qué producto te gustaría encontrar y evaluamos incorporarlo a nuestra línea.</p></div>
      </section>

      <section className="special-orders special-orders-page">
        <div className="special-orders-grid">
          <article className="diet-card vegan-card">
            <div className="vegan-card-copy">
              <div className="diet-card-top"><span className="diet-symbol">V</span><span className="order-badge">Disponible</span></div>
              <p className="diet-kicker">Línea veggie</p><h3>Alternativas para todos los gustos</h3>
              <p className="diet-copy">Productos vegetales seleccionados para ofrecerte alternativas prácticas, sabrosas y fáciles de preparar.</p>
              <div className="diet-items"><span>Hamburguesas veganas</span><span>Medallones vegetales</span><span>Salchichas veganas</span><span>Carne picada vegetal</span></div>
              <a className="button" href={veganOptionsUrl} data-analytics-category="veggie">Consultar por WhatsApp <span aria-hidden="true">→</span></a>
            </div>
            <div className="vegan-products" aria-label="Productos veganos disponibles">
              <figure className="vegan-product">
                <div className="vegan-product-image"><img {...photoProps("/images/beyond-burger.webp", "(max-width: 600px) 80vw, 250px")} alt="Paquete de hamburguesa vegetal Beyond Burger Original" loading="lazy" /></div>
                <figcaption><strong>Beyond Burger Original</strong><span>Hamburguesa vegetal</span></figcaption>
              </figure>
              <figure className="vegan-product">
                <div className="vegan-product-image"><img {...photoProps("/images/medallones-veggies-artico.webp", "(max-width: 600px) 80vw, 250px")} alt="Paquete de Medallones Veggies Ártico de morrón, zanahoria y cebolla" loading="lazy" /></div>
                <figcaption><strong>Medallones Veggies Ártico</strong><span>Morrón, zanahoria y cebolla</span></figcaption>
              </figure>
              <figure className="vegan-product">
                <div className="vegan-product-image"><img {...photoProps("/images/beyond-sausage.webp", "(max-width: 600px) 80vw, 250px")} alt="Paquete de salchichas veganas Beyond Sausage Original Brat" loading="lazy" /></div>
                <figcaption><strong>Beyond Sausage Original</strong><span>Salchichas vegetales</span></figcaption>
              </figure>
              <figure className="vegan-product">
                <div className="vegan-product-image"><img {...photoProps("/images/beyond-mince.webp", "(max-width: 600px) 80vw, 250px")} alt="Paquete de carne picada vegetal Beyond Mince Original" loading="lazy" /></div>
                <figcaption><strong>Beyond Mince Original</strong><span>Carne picada vegetal</span></figcaption>
              </figure>
            </div>
          </article>
        </div>
      </section>

      <section className="order-reminder"><span aria-hidden="true">✦</span><div><p className="section-kicker">Consultá disponibilidad</p><h2>Elegí tu opción veggie</h2><p>Escribinos por WhatsApp y te contamos cuáles productos tenemos disponibles para tu próximo pedido.</p></div></section>
      <SiteFooter />
    </main>
  );
}

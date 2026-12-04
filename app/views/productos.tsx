import { SiteFooter, SiteHeader, productConsultationUrl } from "../site-components";
import { withBasePath } from "../base-path";
import { CookingGuide } from "../pedido/cooking-guide";
import { photoProps } from "../photos";

export const metadata = {
  title: "Productos | Carnicería Don Pedro",
  description: "Conocé los cortes, elaboraciones caseras y acompañamientos de Carnicería Don Pedro.",
  alternates: { canonical: "/productos" },
};

// Product categories are kept in display order for the catalog grid.
const categories = [
  { number: "01", title: "Cortes para la parrilla", copy: "Todo para preparar un buen asado.", items: "Asado · Costilla · Falda y más", image: "/images/asado-nuevo-web.webp", alt: "Asado fresco preparado en Carnicería Don Pedro", order: "/pedido?categoria=vacuno&preparacion=parrilla" },
  { number: "02", title: "Cortes seleccionados", copy: "Pulpas y cortes con hueso para distintas preparaciones.", items: "Pulpas · Cortes con hueso · Y más", image: "/images/cortes-seleccionados-nuevos-web.webp", alt: "Cortes vacunos seleccionados en el mostrador de Don Pedro", order: "/pedido?categoria=vacuno" },
  { number: "03", title: "Achuras frescas", copy: "Los clásicos para completar la parrillada.", items: "Mollejas · Chinchulines · Riñones · Chotos · Morcillas y más", image: "/images/variedad-mostrador-web.webp", alt: "Variedad de achuras frescas en el mostrador", order: "/pedido?categoria=achuras" },
  { number: "04", title: "Cortes de cerdo", copy: "Cortes frescos para horno, parrilla u olla.", items: "Matambrito de cerdo · Asado de cerdo · Panceta y más", image: "/images/cortes-de-cerdo.webp", alt: "Cortes frescos de cerdo en el mostrador de Carnicería Don Pedro", order: "/pedido?categoria=cerdo" },
  { number: "05", title: "Cortes especiales por encargo", copy: "Escribinos con anticipación y preparamos tu corte especial.", items: "Pedido anticipado · Consultá disponibilidad", image: "/images/cortes-especiales-encargo-web.webp", alt: "Corte vacuno especial disponible por encargo en Don Pedro" },
  { number: "06", title: "Vacío, entraña y más", copy: "Cortes sabrosos y versátiles para la parrilla.", items: "Vacío · Entraña · Picaña · Colita de cuadril y más", image: "/images/vacio-entrana-y-mas.webp", alt: "Vacío, entraña y otros cortes vacunos frescos en Carnicería Don Pedro", order: "/pedido?categoria=vacuno&preparacion=parrilla" },
];

export default function ProductosPage() {
  return (
    <main>
      <SiteHeader active="productos" />
      <section className="page-hero">
        <div>
          <p className="breadcrumb"><a href={withBasePath("/")}>Inicio</a><span>/</span>Productos</p>
          <p className="section-kicker light">Nuestros productos</p>
          <h1>Todo lo que necesitás<br /><em>para comer bien.</em></h1>
          <p>Explorá nuestros cortes y elegí lo que necesitás para tu próxima comida.</p>
          <a className="button page-hero-button" href={withBasePath("/pedido")}>Armá tu pedido</a>
        </div>
        <div className="page-hero-side product-hero-side"><span>Selección</span><strong>Frescura<br />y variedad</strong><p>Te asesoramos para que lleves el corte y la cantidad ideal para cada ocasión.</p></div>
      </section>

      <section className="catalog">
        <div className="catalog-heading"><p className="section-kicker">Elegí tu categoría</p><h2>Productos para todos los días<br /><em>y para ocasiones especiales.</em></h2></div>
        <nav className="catalog-type-links" aria-label="Por tipo de producto"><strong>Por tipo de producto</strong><a href={withBasePath("/pedido?categoria=vacuno")}>Vacuno</a><a href={withBasePath("/pedido?categoria=cerdo")}>Cerdo</a><a href={withBasePath("/pedido?categoria=achuras")}>Achuras</a><a href={withBasePath("/elaboraciones")}>Elaboraciones de la casa</a><a href={withBasePath("/vegano")}>Línea veggie</a></nav>
        <CookingGuide />
        <div className="catalog-grid">
          {categories.map((category) => (
            <article className="catalog-card" key={category.number}>
              <figure className="catalog-photo"><img {...photoProps(category.image, "(max-width: 600px) 92vw, (max-width: 900px) 46vw, 28vw")} alt={category.alt} loading="lazy" /></figure>
              <h3>{category.title}</h3><p>{category.copy}</p><strong>{category.items}</strong>
              <div className="catalog-actions">{category.order && <a className="catalog-order-link" href={withBasePath(category.order)}>Explorar cortes</a>}<a className="category-consult" href={productConsultationUrl(category.title)} data-analytics-category={category.title}>Consultar por WhatsApp</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-cta"><p>¿Estás organizando un asado?</p><h2>Calculá las cantidades<br /><em>para tus invitados.</em></h2><a className="button" href={withBasePath("/calculadora")}>Usar la calculadora <span aria-hidden="true">→</span></a></section>
      <SiteFooter />
    </main>
  );
}

import { SiteFooter, SiteHeader, productConsultationUrl } from "../site-components";
import { withBasePath } from "../base-path";
import { photoProps } from "../photos";

export const metadata = {
  title: "Elaboraciones de la casa | Carnicería Don Pedro",
  description: "Chorizos caseros, milanesas, arrollados y rellenos elaborados en Carnicería Don Pedro.",
  alternates: { canonical: "/elaboraciones" },
};

const elaboraciones = [
  {
    title: "Chorizos caseros",
    copy: "Elaborados en el local: de mezcla, con morrón y queso, o puro cerdo al vino blanco.",
    image: "/images/especiales-chorizos-nuevo.webp",
    alt: "Elaboración artesanal de chorizos frescos en Carnicería Don Pedro",
    order: "/pedido?categoria=elaboraciones&buscar=chorizo",
  },
  {
    title: "Milanesas artesanales",
    copy: "Preparadas y empanadas con dedicación para que las lleves listas para cocinar.",
    image: "/images/especiales-milanesas.webp",
    alt: "Milanesas artesanales empanadas y listas para cocinar",
    order: "/pedido?producto=milanesas",
  },
  {
    title: "Arrollados de pollo",
    copy: "Pollos rellenos y condimentados, preparados en el local para cocinar y compartir.",
    image: "/images/arrollados-de-pollo.webp",
    alt: "Arrollados de pollo rellenos y condimentados preparados en Carnicería Don Pedro",
    order: "/pedido?producto=arrollados",
  },
  {
    title: "Rellenos y preparaciones",
    copy: "Opciones condimentadas y rellenas, elaboradas con cuidado para cada pedido.",
    image: "/images/especiales-rellenos.webp",
    alt: "Preparaciones rellenas y condimentadas elaboradas en Carnicería Don Pedro",
    order: "/pedido?producto=rellenos",
  },
];

export default function ElaboracionesPage() {
  return (
    <main>
      <SiteHeader active="elaboraciones" />
      <section className="page-hero page-hero-light">
        <div>
          <p className="breadcrumb"><a href={withBasePath("/")}>Inicio</a><span>/</span>Elaboraciones</p>
          <p className="section-kicker">Hecho en Don Pedro</p>
          <h1>Elaboraciones de<br /><em>nuestra casa.</em></h1>
          <p>Chorizos, milanesas, arrollados y rellenos hechos en nuestro local.</p>
          <a className="button" href={withBasePath("/pedido?categoria=elaboraciones")}>Armá tu pedido</a>
        </div>
        <figure className="page-photo-side house-hero-photo"><img {...photoProps("/images/especiales-chorizos-nuevo.webp", "(max-width: 900px) 90vw, 40vw")} alt="Chorizos de elaboración propia de Don Pedro" fetchPriority="high" /></figure>
      </section>

      <section className="house-catalog">
        <div className="house-heading">
          <div><p className="section-kicker">Nuestras preparaciones</p><h2>Listas para cocinar<br /><em>y compartir.</em></h2></div>
          <p>Elaboramos en nuestro local, con el cuidado y la dedicación que nos identifican. Elegí lo que más te guste y coordinamos tu pedido.</p>
        </div>
        <div className="house-grid">
          {elaboraciones.map((item) => (
            <article className="house-card" key={item.title}>
              <figure><img {...photoProps(item.image, "(max-width: 600px) 86vw, 39vw")} alt={item.alt} loading="lazy" /></figure>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <div className="catalog-actions"><a className="catalog-order-link" href={withBasePath(item.order)}>Elegir para mi pedido</a><a className="category-consult" href={productConsultationUrl(item.title)} data-analytics-category={item.title}>Consultar por WhatsApp</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-cta"><h2>Elegí tu elaboración favorita</h2><a className="button" href={withBasePath("/pedido?categoria=elaboraciones")}>Preparar pedido</a></section>
      <SiteFooter />
    </main>
  );
}

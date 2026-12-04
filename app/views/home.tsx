import { SiteFooter, SiteHeader, mapsUrl, whatsappUrl } from "../site-components";
import { withBasePath } from "../base-path";
import { displayHours } from "../opening-hours";
import { photoProps } from "../photos";

export const metadata = {
  alternates: { canonical: "/" },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://carniceriadonpedro.com.uy/#negocio",
  name: "Carnicería Don Pedro",
  description: "Carnicería en Pan de Azúcar con cortes frescos, elaboraciones propias, opciones especiales y atención personalizada.",
  url: "https://carniceriadonpedro.com.uy",
  image: "https://carniceriadonpedro.com.uy/images/local-don-pedro-clean.webp",
  logo: "https://carniceriadonpedro.com.uy/logo-don-pedro.png",
  telephone: "+59899398189",
  hasMap: "https://maps.app.goo.gl/PDBjZ9HrrVPdx9uJ8",
  areaServed: ["Pan de Azúcar", "Piriápolis", "Maldonado"],
  slogan: "Calidad que se nota. Sabor que se comparte.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sarandí 669",
    addressLocality: "Pan de Azúcar",
    addressRegion: "Maldonado",
    addressCountry: "UY",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "https://schema.org/Monday",
      opens: "07:00",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "https://schema.org/Monday",
      opens: "16:00",
      closes: "20:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
        "https://schema.org/Saturday",
      ],
      opens: "07:00",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
        "https://schema.org/Saturday",
      ],
      opens: "16:00",
      closes: "20:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "https://schema.org/Sunday",
      opens: "07:00",
      closes: "13:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/share/1ERgdoo4Em/",
    "https://www.instagram.com/ddonpedroo/",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://carniceriadonpedro.com.uy/#website",
  url: "https://carniceriadonpedro.com.uy/",
  name: "Carnicería Don Pedro",
  alternateName: "Don Pedro",
  inLanguage: ["es-UY", "en"],
  publisher: { "@id": "https://carniceriadonpedro.com.uy/#negocio" },
};

const reviews = [
  { text: "Excelente la limpieza y en especial los cortes: todo fresco, impecable y la carne tierna de primera.", detail: "Pandora" },
  { text: "Muy buena atención y excelente calidad en todos los productos.", detail: "belen rodriguez" },
  { text: "Excelente carnicería, muy buena atención y productos siempre frescos.", detail: "lucas jonathan" },
];

const products = [
  { title: "Elaboraciones de la casa", items: "Chorizos · Milanesas · Arrollados y más", image: "/images/especiales-chorizos-nuevo.webp", alt: "Chorizos elaborados artesanalmente en Carnicería Don Pedro", href: "/elaboraciones", link: "Ver elaboraciones", label: "Hecho en Don Pedro" },
  { title: "Carnes y cortes", items: "Vacuno · Cerdo · Achuras y más", image: "/images/asado-nuevo-web.webp", alt: "Asado fresco preparado en el mostrador de Carnicería Don Pedro", href: "/productos", link: "Ver todos los cortes", label: "Para cada ocasión" },
];

const permitUrl = "https://inac.uy/habilitacion?hash=9342e543a17d409594ea7654965f7643e762529328c3db493f8fb32ae44e257f,4E257F";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <main>
      <SiteHeader active="inicio" />

      <section className="hero" id="inicio">
        <div className="hero-content">
          <p className="eyebrow"><span /> Carnicería Don Pedro · Pan de Azúcar</p>
          <h1>Calidad que se nota.<br /><em>Sabor que se comparte.</em></h1>
          <p className="hero-copy">Carnes seleccionadas y elaboraciones de la casa, preparadas para vos.</p>
          <div className="hero-actions">
            <a className="button" href={withBasePath("/pedido")}>Armá tu pedido</a>
            <a className="text-link" href={whatsappUrl}>Pedir por WhatsApp</a>
          </div>
        </div>
        <div className="hero-mark">
          <img className="hero-main-photo" {...photoProps("/images/local-don-pedro-clean.webp", "(max-width: 900px) 100vw, 44vw")} alt="Frente de Carnicería Don Pedro en Sarandí 669, Pan de Azúcar" fetchPriority="high" />
        </div>
      </section>

      <nav className="quick-nav" aria-label="Accesos rápidos">
        <a href={withBasePath("/elaboraciones")}><div><strong>Elaboraciones de la casa</strong><small>Chorizos, milanesas y rellenos</small></div></a>
        <a href={withBasePath("/productos/#guia-de-cortes")}><div><strong>Carnes y cortes</strong><small>Encontrá tu corte ideal</small></div></a>
        <a href="#opiniones"><div><strong>Opiniones</strong><small>Reseñas de nuestros clientes</small></div></a>
        <a href={withBasePath("/contacto")}><div><strong>Visitanos</strong><small>Dirección y horarios</small></div></a>
      </nav>

      <section className="products" id="productos">
        <div className="section-heading">
          <div><p className="section-kicker light">Nuestra especialidad</p><h2>Hecho por nosotros.<br /><em>Elegido para vos.</em></h2></div>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.title}>
              <a className="featured-product-link" href={withBasePath(product.href)}>
                <figure className="product-photo"><img {...photoProps(product.image, "(max-width: 900px) 90vw, 40vw")} alt={product.alt} loading="lazy" /></figure>
                <span className="featured-product-label">{product.label}</span>
                <h3>{product.title}</h3><strong>{product.items}</strong>
                <span className="featured-product-action">{product.link}</span>
              </a>
              {product.href === "/elaboraciones" && <div className="home-specialty-links" aria-label="Elegí tu elaboración"><a href={withBasePath("/pedido?categoria=elaboraciones&buscar=chorizo")}>Chorizos caseros</a><a href={withBasePath("/pedido?producto=milanesas")}>Milanesas artesanales</a><a href={withBasePath("/pedido?producto=arrollados")}>Arrollados de pollo</a></div>}
              {product.href === "/productos" && <div className="home-specialty-links"><a href={withBasePath("/productos/#guia-de-cortes")}>Guía de cortes</a><a href={withBasePath("/calculadora")}>Calculadora de asado</a></div>}
            </article>
          ))}
        </div>
      </section>

      <section className="suggestion-callout" aria-labelledby="suggestion-callout-heading">
        <div><p className="section-kicker">Tu opinión cuenta</p><h2 id="suggestion-callout-heading">¿Qué te gustaría encontrar en Don Pedro?</h2><p>Nos gusta escucharte. Contanos qué producto te gustaría sumar a nuestra selección.</p></div>
        <a className="button" href={withBasePath("/contacto/#sugerencias")}>Sugerir un producto</a>
      </section>

      <section className="home-story" id="nosotros">
        <figure className="home-story-photo"><img {...photoProps("/images/trabajo-artesanal-web.webp", "(max-width: 900px) 90vw, 45vw")} alt="Equipo de Carnicería Don Pedro preparando un pedido en el local" loading="lazy" /></figure>
        <div className="home-story-copy">
          <p className="section-kicker">Nuestro trabajo</p>
          <h2>Conocemos el oficio.<br /><em>Cuidamos cada pedido.</em></h2>
          <p>Desde la selección de la carne hasta la preparación de tu pedido, cuidamos cada detalle.</p>
          <a className="text-link dark" href={withBasePath("/nosotros")}>Conocé más sobre Don Pedro <span>→</span></a>
        </div>
      </section>

      <section className="service-flow" id="como-pedir">
        <div className="service-flow-copy">
          <p className="section-kicker light">Atención completa</p>
          <h2>De la consulta al pedido,<br /><em>todo más simple.</em></h2>
        </div>
        <div className="service-steps" aria-label="Cómo hacer un pedido">
          <article><span>01</span><div><h3>Elegí tus productos</h3><p>Armá tu pedido o escribinos por WhatsApp.</p></div></article>
          <article><span>02</span><div><h3>Te asesoramos y preparamos</h3><p>Confirmamos juntos los cortes y cantidades.</p></div></article>
          <article><span>03</span><div><h3>Pasá a retirarlo</h3><p>Tu compra te espera lista.</p></div></article>
        </div>
      </section>

      <section className="trust" id="habilitacion">
        <div className="trust-copy">
          <p className="section-kicker">Confianza y transparencia</p>
          <h2>Tu compra,<br /><em>con tranquilidad.</em></h2>
          <p>Comprobá nuestra habilitación oficial del Instituto Nacional de Carnes.</p>
        </div>
        <div className="trust-cards">
          <article><span aria-hidden="true">✓</span><div><h3>Comercio responsable</h3><p>Compromiso con el orden, el cuidado y una atención clara.</p></div></article>
          <article><span aria-hidden="true">✓</span><div><h3>Cuidado e higiene</h3><p>Buenas prácticas en la preparación y conservación de los productos.</p></div></article>
          <figure className="permit-qr-card">
            <a className="permit-qr-link" href={permitUrl} target="_blank" rel="noopener noreferrer">
              <img src={withBasePath("/images/habilitacion-inac-4e257f-reconstruida.webp")} alt="Código QR oficial de la habilitación INAC 4E257F de Carnicería Don Pedro" loading="lazy" decoding="async" width="1070" height="1470" />
            </a>
            <figcaption><h3>Habilitación INAC</h3><p>Escaneá el QR o verificala directamente.</p><strong>Código 4E257F</strong><a className="permit-check-link" href={permitUrl} target="_blank" rel="noopener noreferrer">Verificar habilitación</a></figcaption>
          </figure>
        </div>
      </section>

      <section className="reviews" id="opiniones">
        <div className="reviews-heading">
          <div>
            <p className="section-kicker light">Valoraciones de Google</p>
            <h2>La confianza también<br /><em>se comparte.</em></h2>
          </div>
          <div className="rating-summary" aria-label="Valoración de cinco estrellas">
            <span className="google-mark" aria-hidden="true">G</span>
            <div><strong>5,0</strong><span className="rating-stars" aria-hidden="true">★★★★★</span><small>Valoración destacada</small></div>
          </div>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.text}>
              <div className="review-stars" aria-label="Cinco estrellas">★★★★★</div>
              <blockquote>“{review.text}”</blockquote>
              <div className="review-author"><span aria-hidden="true">✓</span><div><strong>{review.detail}</strong><small>Reseña pública</small></div></div>
            </article>
          ))}
        </div>
        <div className="reviews-footer">
          <p>¿Querés conocer más experiencias o dejarnos tu opinión?</p>
          <a className="button reviews-button" href={mapsUrl} target="_blank" rel="noreferrer">Ver reseñas en Google <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="visit" id="contacto">
        <div className="visit-copy">
          <p className="section-kicker">Encontranos</p><h2>Te esperamos en<br /><em>Pan de Azúcar</em></h2>
          <div className="address"><span aria-hidden="true">⌖</span><div><strong>Sarandí 669</strong><p>Pan de Azúcar, Maldonado</p></div></div>
          <a className="button" href={mapsUrl} target="_blank" rel="noreferrer">Cómo llegar en Google Maps <span>→</span></a>
        </div>
        <div className="hours-card">
          <p className="section-kicker light">Horarios</p><h3>Cuando quieras,<br />acá estamos.</h3>
          <div className="hours-list">
            {displayHours.map(([day, time]) => <div className={day === "Martes" ? "closed" : ""} key={day}><span>{day}</span><strong>{time}</strong></div>)}
          </div>
          <a className="phone-link" href="tel:+59899398189">099 398 189</a>
        </div>
      </section>

      <section className="cta">
        <p>¿Ya sabés qué vas a cocinar?</p><h2>Mandanos tu pedido<br />y lo dejamos <em>pronto.</em></h2>
        <a className="button button-light" href={whatsappUrl}>Hacer mi pedido <span>→</span></a>
      </section>

        <SiteFooter />
      </main>
    </>
  );
}

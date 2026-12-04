# Carnicería Don Pedro

Sitio web oficial de Carnicería Don Pedro, Pan de Azúcar, Maldonado.

Incluye información del comercio, productos, opciones especiales, contacto y una calculadora de cantidades para asados.

La guía de cortes permite explorar por método de cocción y abrir el pedido con una categoría o un producto ya filtrado. El catálogo tiene búsqueda en español e inglés, cantidades ajustables y un borrador compartido entre los idiomas. Los nombres locales se conservan para evitar confusiones con los cortes en el mostrador.

El encabezado ofrece una preferencia de texto grande, guardada en el dispositivo, y un enlace de salto al contenido para navegación con teclado. La sección de sugerencias en Contacto prepara un mensaje de WhatsApp: no solicita datos personales, no almacena sugerencias en la web ni envía mensajes por su cuenta.

Se publica automáticamente con GitHub Pages desde la rama `main`.

La web se exporta en dos idiomas. Las rutas en español conservan sus URL originales y las versiones en inglés usan el prefijo `/en/`. La traducción al portugués queda reservada en el código para una posible revisión futura y no se publica. La copia editorial en español está en `app/views`, las traducciones de páginas en `app/page-translations.ts` y el catálogo compartido en `app/pedido/catalog.ts`. El pedido se guarda de forma local en el dispositivo y permite elegir un retiro según los horarios habituales. Los pedidos se confirman por WhatsApp, sin cobros en la web.

`npm run build` prepara versiones WebP adaptadas a diferentes tamaños de pantalla a partir de las fotos originales (que se conservan) y genera la exportación estática en `out/`. Las versiones adaptadas se regeneran automáticamente, no se editan a mano.

## Estadísticas opcionales

La medición está desactivada por defecto. Para activarla, vincular una propiedad de Google Analytics 4 del negocio, configurar la variable de repositorio `GA_MEASUREMENT_ID` con su ID público de medición (`G-...`) y verificar los eventos antes de publicar. Desactivar la medición mejorada automática de clics salientes (para no registrar URLs de WhatsApp con el texto del pedido) y las funciones publicitarias en la propiedad. La web solicita consentimiento para estadísticas; los eventos personalizados registran la página y la categoría, no el mensaje, las cantidades ni datos personales.

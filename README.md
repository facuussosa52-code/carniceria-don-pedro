# Carnicería Don Pedro

Sitio web oficial de Carnicería Don Pedro, Pan de Azúcar, Maldonado.

Incluye información del comercio, productos, opciones especiales, contacto y una calculadora de cantidades para asados.

Se publica automáticamente con GitHub Pages desde la rama `main`.

La web se exporta en dos idiomas. Las rutas en español conservan sus URL originales y las versiones en inglés usan el prefijo `/en/`. La traducción al portugués queda reservada en el código para una posible revisión futura y no se publica. La copia editorial en español está en `app/views`, las traducciones de páginas en `app/page-translations.ts` y el catálogo compartido en `app/pedido/catalog.ts`. El pedido se guarda de forma local en el dispositivo y permite elegir un retiro según los horarios habituales. Los pedidos se confirman por WhatsApp, sin cobros en la web.

## Estadísticas opcionales

La medición está desactivada por defecto. Para activarla, vincular una propiedad de Google Analytics 4 del negocio, configurar la variable de repositorio `GA_MEASUREMENT_ID` con su ID público de medición (`G-...`) y verificar los eventos antes de publicar. Desactivar la medición mejorada automática de clics salientes (para no registrar URLs de WhatsApp con el texto del pedido) y las funciones publicitarias en la propiedad. La web solicita consentimiento para estadísticas; los eventos personalizados registran la página y la categoría, no el mensaje, las cantidades ni datos personales.

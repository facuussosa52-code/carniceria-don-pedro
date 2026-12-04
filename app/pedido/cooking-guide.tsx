"use client";

import { useState } from "react";
import { localePath, choose, type Locale } from "../i18n";
import { catalogItems, itemName, preparations, preparationName, type Preparation } from "./catalog";

const recommendations: Record<Preparation, { ids: string[]; text: [string, string, string] }> = {
  parrilla: { ids: ["asado", "vacio", "entrana", "chorizo-mezcla"], text: ["Para compartir alrededor del fuego. Combiná cortes con nuestros chorizos caseros.", "For sharing around the grill. Pair beef cuts with our handmade sausages.", "Para compartilhar ao redor da churrasqueira."] },
  horno: { ids: ["arrollados", "colita", "asado-cerdo", "rellenos"], text: ["Cortes enteros y elaboraciones listas para llevar al horno.", "Whole cuts and house-made specialties ready for the oven.", "Cortes inteiros e especialidades para o forno."] },
  milanesas: { ids: ["milanesas", "nalga", "bola-lomo"], text: ["Elegí milanesas hechas en casa o pedinos la carne cortada a tu medida.", "Choose our homemade breaded cutlets or ask us to slice the meat for you.", "Escolha milanesas da casa ou carne cortada sob medida."] },
  plancha: { ids: ["entrana", "cuadril", "matambrito", "beyond-burger"], text: ["Opciones versátiles para una comida a la plancha o en sartén.", "Versatile choices for cooking on a griddle or in a frying pan.", "Opções versáteis para chapa ou frigideira."] },
  olla: { ids: ["falda", "costilla", "bola-lomo", "panceta"], text: ["Cortes para preparar guisos y recetas de cocción lenta.", "Cuts for stews and slow-cooked meals.", "Cortes para ensopados e cozimento lento."] },
};

export function CookingGuide({ locale = "es" }: { locale?: Locale }) {
  const [method, setMethod] = useState<Preparation>("parrilla");
  const t = (es: string, en: string, pt: string) => choose(locale, es, en, pt);
  const recommendation = recommendations[method];
  const items = recommendation.ids.map(id => catalogItems.find(item => item.id === id)!);
  return <section className="cut-guide" id="guia-de-cortes" aria-labelledby="guide-title">
    <div className="cut-guide-copy">
      <p className="section-kicker">{t("Te ayudamos a elegir", "Let us help you choose", "Ajudamos você a escolher")}</p>
      <h2 id="guide-title">{t("¿Qué vas a cocinar?", "What are you cooking?", "O que você vai cozinhar?")}</h2>
      <p>{t("Elegí cómo vas a preparar la comida y descubrí algunos de nuestros cortes y elaboraciones recomendados.", "Choose your cooking method to discover some of our suggested cuts and house-made specialties.", "Escolha o preparo e descubra nossas sugestões.")}</p>
      <div className="guide-methods" aria-label={t("Método de cocción", "Cooking method", "Método de preparo")}>
        {preparations.map(item => <button type="button" key={item.id} aria-pressed={method === item.id} onClick={() => setMethod(item.id)}>{preparationName(locale, item.id)}</button>)}
      </div>
      <p className="guide-note">{t("Son sugerencias orientativas. Te asesoramos según tu receta y confirmamos disponibilidad.", "These are suggestions. We can advise you on your recipe and confirm availability.", "São sugestões; confirmamos a disponibilidade.")}</p>
    </div>
    <div className="cut-guide-results" aria-live="polite">
      <p className="section-kicker">{t("Nuestra selección", "Our selection", "Nossa seleção")}</p>
      <h3>{preparationName(locale, method)}</h3>
      <p>{choose(locale, ...recommendation.text)}</p>
      <ul>{items.map(item => <li key={item.id}><a href={localePath(locale, `/pedido?producto=${item.id}`)}><span>{itemName(locale, item)}</span><span className="guide-item-action">{t("Elegir", "Choose", "Escolher")}</span></a></li>)}</ul>
      <a className="button guide-all" href={localePath(locale, `/pedido?preparacion=${method}`)}>{t("Ver más opciones", "See more options", "Ver mais opções")}</a>
    </div>
  </section>;
}

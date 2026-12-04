"use client";

import { useState } from "react";
import { choose, type Locale } from "../i18n";

const categories = [
  { id: "vacuno", label: ["Carne vacuna", "Beef", "Carne bovina"] },
  { id: "cerdo", label: ["Cerdo", "Pork", "Carne suína"] },
  { id: "elaboraciones", label: ["Elaboraciones de la casa", "House-made specialties", "Especialidades da casa"] },
  { id: "veggie", label: ["Línea veggie", "Plant-based", "Linha veggie"] },
  { id: "otro", label: ["Otro producto", "Other product", "Outro produto"] },
] as const;
const limit = 350;

export function buildSuggestionUrl(locale: Locale, category: string, suggestion: string) {
  const content = suggestion.trim();
  if (!content || content.length > limit) return null;
  const group = categories.find(item => item.id === category);
  const lines = [
    ...(locale === "en" ? ["Hello! I'd like to suggest a product for Don Pedro.", ""] : []),
    "¡Hola, equipo de Don Pedro! Quisiera hacerles una sugerencia de producto:",
    ...(group ? [`Categoría: ${group.label[0]}${locale === "en" ? ` / ${group.label[1]}` : ""}`] : []),
    `Producto o idea: ${content}`,
    "¡Gracias por tenerla en cuenta!",
  ];
  const url = new URL("https://wa.me/59899398189");
  url.searchParams.set("text", lines.join("\n"));
  return url.toString();
}

export function ProductSuggestion({ locale = "es" }: { locale?: Locale }) {
  const [category, setCategory] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const t = (es: string, en: string, pt: string) => choose(locale, es, en, pt);
  const url = buildSuggestionUrl(locale, category, suggestion);
  return <section className="suggestion-section" id="sugerencias" aria-labelledby="suggestion-heading">
    <div className="suggestion-intro">
      <p className="section-kicker">{t("Tu opinión cuenta", "Your opinion matters", "Sua opinião conta")}</p>
      <h2 id="suggestion-heading">{t("Crecemos escuchándote.", "We grow by listening.", "Crescemos ouvindo você.")}</h2>
      <p>{t("¿Hay algún producto que te gustaría encontrar en Don Pedro? Contanos tu idea. Nos ayuda a conocer mejor lo que buscás y evaluar nuevas incorporaciones.", "Is there a product you'd like to see at Don Pedro? Tell us your idea. It helps us understand what you're looking for and consider new additions.", "Há algum produto que você gostaria de encontrar no Don Pedro? Conte sua ideia.")}</p>
      <p className="suggestion-thanks">{t("Gracias por ayudarnos a seguir mejorando.", "Thank you for helping us improve.", "Obrigado por nos ajudar a melhorar.")}</p>
    </div>
    <div className="suggestion-form" role="form" aria-label={t("Sugerencia de producto", "Product suggestion", "Sugestão de produto")}>
      <label htmlFor="suggestion-category">{t("Categoría (opcional)", "Category (optional)", "Categoria (opcional)")}</label>
      <select id="suggestion-category" value={category} onChange={event => setCategory(event.target.value)}>
        <option value="">{t("Elegí una categoría", "Choose a category", "Escolha uma categoria")}</option>
        {categories.map(item => <option key={item.id} value={item.id}>{choose(locale, item.label[0], item.label[1], item.label[2])}</option>)}
      </select>
      <label htmlFor="suggestion-text">{t("¿Qué te gustaría encontrar?", "What would you like to find?", "O que você gostaria de encontrar?")}</label>
      <textarea id="suggestion-text" aria-required="true" aria-describedby="suggestion-hint" maxLength={limit} rows={4} value={suggestion} onChange={event => setSuggestion(event.target.value)} placeholder={t("Escribí tu sugerencia…", "Write your suggestion…", "Escreva sua sugestão…")} />
      <p className="suggestion-count" id="suggestion-hint">{suggestion.length}/{limit} {t("caracteres", "characters", "caracteres")}</p>
      {url ? <a href={url} className="button suggestion-send" target="_blank" rel="noopener noreferrer" data-analytics-category="sugerencia_producto">{t("Enviar sugerencia por WhatsApp", "Send suggestion via WhatsApp", "Enviar sugestão pelo WhatsApp")}</a> : <button type="button" className="button suggestion-send" disabled>{t("Enviar sugerencia por WhatsApp", "Send suggestion via WhatsApp", "Enviar sugestão pelo WhatsApp")}</button>}
      <p className="suggestion-privacy">{t("Se abrirá WhatsApp con tu mensaje listo para revisar y enviar. No se envía nada automáticamente ni te pedimos datos personales en la web.", "WhatsApp will open with your message ready to review and send. Nothing is sent automatically, and we don't ask for personal details on the website.", "O WhatsApp será aberto com sua mensagem pronta para revisar e enviar.")}</p>
    </div>
  </section>;
}

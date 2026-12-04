"use client";

import { useEffect, useMemo, useState } from "react";
import { withBasePath } from "../base-path";
import { choose, localeTag, spanishLanguageNote, type Locale } from "../i18n";
import { montevideoDate, pickupSlots } from "../opening-hours";
import { catalogGroups, catalogItems, groupName, itemName, matchesPreparation, preparations, preparationName, type CategoryKey, type OrderItem, type Preparation, type Unit } from "./catalog";
import { emptyOrder, orderStorageKey, parseSavedOrder, validQuantity, type SavedOrder, type Selection } from "./order-state";

type GroupFilter = CategoryKey | "todos";
const normalize = (value: string) => value.toLocaleLowerCase("es-UY").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const formatQuantity = (quantity: number, unit: Unit) =>
  `${quantity.toLocaleString("es-UY", { maximumFractionDigits: 2 })} ${unit === "kg" ? "kg" : quantity === 1 ? "unidad" : "unidades"}`;

export function OrderBuilder({ locale = "es" }: { locale?: Locale }) {
  const t = (es: string, en: string, pt: string) => choose(locale, es, en, pt);
  const [filter, setFilter] = useState<GroupFilter>("todos");
  const [preparation, setPreparation] = useState<Preparation | "todos">("todos");
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState<SavedOrder>(emptyOrder);
  const [now, setNow] = useState<Date | null>(null);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const current = new Date();
    setNow(current);
    try { setOrder(parseSavedOrder(localStorage.getItem(orderStorageKey), current)); } catch { /* Storage can be unavailable. */ }
    const params = new URLSearchParams(window.location.search);
    const initial = params.get("categoria");
    if (catalogGroups.some(group => group.id === initial)) setFilter(initial as CategoryKey);
    const method = params.get("preparacion");
    if (preparations.some(item => item.id === method)) setPreparation(method as Preparation);
    setReady(true);
    const interval = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(interval);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(orderStorageKey, JSON.stringify({ version: 1, ...order }));
      setSaved(true);
    } catch { setSaved(false); }
  }, [order, ready]);

  const { selections, pickupDate, pickupTime } = order;
  const groups = useMemo(() => catalogGroups
    .filter(group => filter === "todos" || group.id === filter)
    .map(group => ({ ...group, items: group.items.filter(item =>
      matchesPreparation(item.id, preparation) &&
      normalize(`${group.name} ${groupName(locale, group.id)} ${item.name} ${itemName(locale, item)}`).includes(normalize(query.trim()))
    ) }))
    .filter(group => group.items.length), [filter, preparation, query, locale]);
  const selected = catalogItems.filter(item => selections[item.id]);
  const slots = pickupDate && now ? pickupSlots(pickupDate, now) : [];
  const dateValid = !pickupDate || (Boolean(now) && slots.length > 0 && (!pickupTime || slots.includes(pickupTime)));
  const complete = ready && selected.length > 0 && selected.every(item => validQuantity(selections[item.id])) && dateValid;
  const dateLabel = pickupDate.split("-").reverse().join("/");
  const message = [
    ...(locale !== "es" ? [t("", "Hello! I'd like to enquire about this order.", "Olá! Gostaria de consultar este pedido."), spanishLanguageNote(locale), ""] : []),
    "¡Hola! Quisiera consultar por este pedido de Carnicería Don Pedro:",
    "",
    ...selected.map(item => `• ${item.name}: ${formatQuantity(selections[item.id].quantity, selections[item.id].unit)}`),
    "",
    pickupDate ? `Día de retiro preferido: ${dateLabel}` : "Día de retiro: a coordinar",
    pickupDate && pickupTime ? `Hora de retiro preferida: ${pickupTime}` : "Hora de retiro: a coordinar",
    "",
    "¿Me podrían confirmar disponibilidad, precio y horario de retiro? Muchas gracias.",
  ].join("\n");
  const href = `https://wa.me/59899398189?text=${encodeURIComponent(message)}`;
  function add(item: OrderItem) {
    setOrder(current => current.selections[item.id] ? current : { ...current, selections: { ...current.selections, [item.id]: { quantity: 1, unit: item.units[0] } } });
  }
  function remove(id: string) {
    setOrder(current => {
      const next = { ...current.selections };
      delete next[id];
      return { ...current, selections: next };
    });
  }
  function update(id: string, selection: Selection) {
    setOrder(current => ({ ...current, selections: { ...current.selections, [id]: selection } }));
  }
  function updatePickupDate(value: string) {
    setOrder(current => current.pickupDate === value ? current : { ...current, pickupDate: value, pickupTime: "" });
  }
  const emptyText = t("Agregá los productos que quieras encargar. Podrás elegir la cantidad de cada uno.", "Add the products you want. You can choose the quantity of each.", "Adicione os produtos que deseja encomendar. Você pode escolher a quantidade de cada um.");
  const selectionTitle = t("Mi selección", "My selection", "Minha seleção");
  return (
    <div className="order-builder">
      <section className="order-products" aria-label={t("Productos disponibles para consulta", "Products available for enquiry", "Produtos para consulta")}>
        <div className="order-toolbar">
          <label className="order-search"><span>{t("Buscar un producto", "Search for a product", "Buscar um produto")}</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={t("Ej. chorizo, picaña, milanesas…", "E.g. sausage, picanha, cutlets…", "Ex.: linguiça, picanha, milanesas…")} /></label>
          <div className="order-filter-label">{t("Categorías", "Categories", "Categorias")}</div>
          <div className="order-filters" aria-label={t("Filtrar por categoría", "Filter by category", "Filtrar por categoria")}>
            <button type="button" className={filter === "todos" ? "selected" : ""} onClick={() => setFilter("todos")} aria-pressed={filter === "todos"}>{t("Todas", "All", "Todas")}</button>
            {catalogGroups.map(group => <button key={group.id} type="button" className={filter === group.id ? "selected" : ""} onClick={() => setFilter(group.id)} aria-pressed={filter === group.id}>{groupName(locale, group.id)}</button>)}
          </div>
          <div className="order-filter-label">{t("¿Cómo vas a cocinar?", "How will you cook?", "Como você vai preparar?")}</div>
          <div className="order-filters order-preparations" aria-label={t("Filtrar por preparación", "Filter by cooking method", "Filtrar por preparo")}>
            <button type="button" className={preparation === "todos" ? "selected" : ""} onClick={() => setPreparation("todos")} aria-pressed={preparation === "todos"}>{t("Todas", "All", "Todas")}</button>
            {preparations.map(item => <button key={item.id} type="button" className={preparation === item.id ? "selected" : ""} onClick={() => setPreparation(item.id)} aria-pressed={preparation === item.id}>{preparationName(locale, item.id)}</button>)}
          </div>
          {preparation !== "todos" && <p className="order-method-note">{t("Selección orientativa; te podemos asesorar según tu receta.", "Suggested cuts; we can advise you based on your recipe.", "Sugestões de cortes; podemos orientar conforme sua receita.")}</p>}
        </div>
        <a className="order-mobile-summary" href="#mi-seleccion">{selectionTitle} · {selected.length} {selected.length === 1 ? t("producto", "item", "produto") : t("productos", "items", "produtos")}</a>
        <div className="order-groups">
          {groups.map(group => (
            <section className="order-group" key={group.id}>
              <header><img src={withBasePath(group.image)} alt={groupName(locale, group.id)} loading="lazy" decoding="async" /><h2>{groupName(locale, group.id)}</h2></header>
              <ul>
                {group.items.map(item => (
                  <li key={item.id}>
                    <span>{itemName(locale, item)}{locale !== "es" && itemName(locale, item) !== item.name && !itemName(locale, item).includes(item.name) && <small className="local-cut-name">{item.name}</small>}</span>
                    <button type="button" aria-label={`${selections[item.id] ? t("Agregado", "Added", "Adicionado") : t("Agregar", "Add", "Adicionar")} ${itemName(locale, item)}`} className={selections[item.id] ? "added" : ""} disabled={Boolean(selections[item.id])} onClick={() => add({ ...item, category: group.id })}>{selections[item.id] ? t("Agregado", "Added", "Adicionado") : t("Agregar", "Add", "Adicionar")}</button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {!groups.length && <div className="order-empty"><p>{t("No encontramos productos con esos filtros.", "No products match these filters.", "Nenhum produto corresponde aos filtros.")}</p><button type="button" className="order-reset" onClick={() => { setFilter("todos"); setPreparation("todos"); setQuery(""); }}>{t("Limpiar filtros", "Clear filters", "Limpar filtros")}</button></div>}
        </div>
        <p className="order-catalog-note">{t("Selección inicial de nuestros productos. Las fotografías ilustran cada categoría.", "A selection of our products. Photos illustrate each category.", "Uma seleção dos nossos produtos. As fotos ilustram cada categoria.")}</p>
      </section>
      <aside id="mi-seleccion" className="order-summary">
        <p className="section-kicker">{t("Prepará tu consulta", "Prepare your enquiry", "Prepare sua consulta")}</p>
        <h2>{selectionTitle} <span>{selected.length}</span></h2>
        {saved && selected.length > 0 && <p className="order-saved"><span aria-hidden="true">✓</span> {t("Guardado en este dispositivo", "Saved on this device", "Salvo neste dispositivo")}</p>}
        {selected.length === 0 ? <p className="order-empty">{emptyText}</p> :
          <>
          <ul className="order-selected-list">
            {selected.map(item => {
              const selection = selections[item.id];
              const name = itemName(locale, item);
              return <li key={item.id}>
                <div className="order-item-head"><strong>{name}</strong><button type="button" onClick={() => remove(item.id)} aria-label={`${t("Quitar", "Remove", "Remover")} ${name}`}>{t("Quitar", "Remove", "Remover")}</button></div>
                <div className="order-quantity">
                  <label><span>{t("Cantidad", "Quantity", "Quantidade")}</span><input aria-label={`${t("Cantidad de", "Quantity of", "Quantidade de")} ${name}`} type="number" inputMode="decimal" lang={localeTag(locale)} min={selection.unit === "kg" ? 0.25 : 1} step={selection.unit === "kg" ? 0.25 : 1} value={selection.quantity || ""} onChange={event => update(item.id, { ...selection, quantity: Number(event.target.value) })} /></label>
                  <label><span>{t("Medida", "Unit", "Unidade")}</span><select aria-label={`${t("Medida de", "Unit for", "Unidade de")} ${name}`} value={selection.unit} onChange={event => {
                    const unit = event.target.value as Unit;
                    update(item.id, { quantity: unit === "unidad" ? Math.max(1, Math.ceil(selection.quantity)) : Math.max(0.25, selection.quantity), unit });
                  }}>{item.units.map(unit => <option key={unit} value={unit}>{unit === "kg" ? "kg" : t("unidades", "units", "unidades")}</option>)}</select></label>
                </div>
              </li>;
            })}
          </ul>
          <button type="button" className="order-clear" onClick={() => { if (window.confirm(t("¿Querés vaciar toda tu selección?", "Clear your entire selection?", "Limpar toda sua seleção?"))) setOrder(emptyOrder()); }}>{t("Vaciar selección", "Clear selection", "Limpar seleção")}</button>
          <div className="pickup-panel">
            <h3>{t("¿Cuándo lo retirás?", "When will you collect it?", "Quando vai retirar?")}</h3>
            <p>{t("Día y hora preferidos (opcionales).", "Preferred date and time (optional).", "Dia e horário preferidos (opcionais).")}</p>
            <div className="pickup-fields">
              <label><span>{t("Día de retiro", "Pickup date", "Dia de retirada")}</span><input type="date" min={now ? montevideoDate(now) : undefined} value={pickupDate} onInput={event => updatePickupDate(event.currentTarget.value)} onChange={event => updatePickupDate(event.currentTarget.value)} onBlur={event => updatePickupDate(event.currentTarget.value)} /></label>
              <label><span>{t("Hora de retiro", "Pickup time", "Horário de retirada")}</span><select disabled={!pickupDate || !slots.length} value={pickupTime} onChange={event => setOrder(current => ({ ...current, pickupTime: event.target.value }))}>
                <option value="">{t("A coordinar", "To be arranged", "A combinar")}</option>
                {pickupTime && !slots.includes(pickupTime) && <option value={pickupTime} disabled>{pickupTime} · {t("no disponible", "unavailable", "indisponível")}</option>}
                {slots.map(slot => <option key={slot} value={slot}>{slot}</option>)}
              </select></label>
            </div>
            {pickupDate && !dateValid && <p className="pickup-warning" role="status">{t("No hay horarios habituales disponibles para esa selección. Elegí otro día u horario, o dejalo a coordinar.", "No regular opening hours are available for this selection. Choose another date or time, or arrange it with us.", "Não há horários habituais disponíveis para essa seleção. Escolha outro dia ou horário, ou combine conosco.")}</p>}
            {pickupDate && <button type="button" className="order-reset" onClick={() => setOrder(current => ({ ...current, pickupDate: "", pickupTime: "" }))}>{t("Coordinar retiro por WhatsApp", "Arrange pickup via WhatsApp", "Combinar retirada pelo WhatsApp")}</button>}
          </div>
          </>
        }
        <p className="order-note">{t("Confirmamos el pedido y el retiro por WhatsApp. Sin cobros en la web.", "We confirm the order and pickup via WhatsApp. No online payments.", "Confirmamos o pedido e a retirada pelo WhatsApp. Sem pagamento online.")}{locale !== "es" && <small className="order-language-note">{t("", "The order details are also written in Spanish for our team.", "Os detalhes do pedido também são escritos em espanhol para nossa equipe.")}</small>}</p>
        {complete ? <a className="button order-send" href={href} data-analytics-category="pedido_personalizado">{t("Enviar consulta por WhatsApp", "Send enquiry via WhatsApp", "Enviar consulta pelo WhatsApp")}</a> : <button className="button order-send" type="button" disabled>{t("Enviar consulta por WhatsApp", "Send enquiry via WhatsApp", "Enviar consulta pelo WhatsApp")}</button>}
      </aside>
    </div>
  );
}

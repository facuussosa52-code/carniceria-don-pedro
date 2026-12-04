"use client";

import { useEffect, useMemo, useState } from "react";
import { photoProps } from "../photos";
import { choose, localeTag, spanishLanguageNote, type Locale } from "../i18n";
import { montevideoDate, pickupSlots } from "../opening-hours";
import { catalogGroups, catalogItems, groupName, itemName, matchesPreparation, matchesSearch, preparations, preparationName, type CategoryKey, type OrderItem, type Preparation, type Unit } from "./catalog";
import { emptyOrder, orderStorageKey, parseSavedOrder, validQuantity, type SavedOrder, type Selection } from "./order-state";

type GroupFilter = CategoryKey | "todos";
const formatQuantity = (quantity: number, unit: Unit, locale: Locale = "es") =>
  `${quantity.toLocaleString(localeTag(locale), { maximumFractionDigits: 2 })} ${unit === "kg" ? "kg" : quantity === 1 ? choose(locale, "unidad", "unit", "unidade") : choose(locale, "unidades", "units", "unidades")}`;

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
    const product = catalogItems.find(item => item.id === params.get("producto"));
    if (product) { setFilter(product.category); setQuery(itemName(locale, product)); }
    else if (params.get("buscar")) setQuery(locale === "en" && params.get("buscar") === "chorizo" ? "sausage" : params.get("buscar")!.slice(0, 100));
    setReady(true);
    const interval = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(interval);
  }, [locale]);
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
      matchesSearch(locale, { ...item, category: group.id }, query)
    ) }))
    .filter(group => group.items.length), [filter, preparation, query, locale]);
  const selected = catalogItems.filter(item => selections[item.id]);
  const resultCount = groups.reduce((sum, group) => sum + group.items.length, 0);
  const clearFilters = () => { setFilter("todos"); setPreparation("todos"); setQuery(""); };
  const slots = pickupDate && now ? pickupSlots(pickupDate, now) : [];
  const dateValid = !pickupDate || (Boolean(now) && slots.length > 0 && (!pickupTime || slots.includes(pickupTime)));
  const complete = ready && selected.length > 0 && selected.every(item => validQuantity(selections[item.id])) && dateValid;
  const dateLabel = pickupDate.split("-").reverse().join("/");
  const message = [
    ...(locale !== "es" ? [t("", "Hello! I'd like to enquire about this order:", "Olá! Gostaria de consultar este pedido:"), ...selected.map(item => `• ${itemName(locale, item)}: ${formatQuantity(selections[item.id].quantity, selections[item.id].unit, locale)}`), pickupDate ? `Pickup date: ${dateLabel}${pickupTime ? ` at ${pickupTime}` : ""}` : "Pickup: to be arranged", "Could you confirm the price and availability? Thank you!", "", spanishLanguageNote(locale), ""] : []),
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
  function adjust(id: string, delta: number) {
    setOrder(current => {
      const selection = current.selections[id];
      if (!selection) return current;
      const step = selection.unit === "kg" ? 0.25 : 1;
      const base = selection.unit === "unidad" ? Math.round(selection.quantity) : selection.quantity;
      const quantity = Math.max(step, Math.round((base + delta * step) * 100) / 100);
      return { ...current, selections: { ...current.selections, [id]: { ...selection, quantity } } };
    });
  }
  function updatePickupDate(value: string) {
    setOrder(current => current.pickupDate === value ? current : { ...current, pickupDate: value, pickupTime: "" });
  }
  const emptyText = t("Agregá los productos que quieras encargar. Podrás elegir la cantidad de cada uno.", "Add the products you want. You can choose the quantity of each.", "Adicione os produtos que deseja encomendar. Você pode escolher a quantidade de cada um.");
  const selectionTitle = t("Mi selección", "My selection", "Minha seleção");
  return (
    <div className="order-builder">
      <section className="order-products" id="catalogo-pedido" aria-label={t("Productos disponibles para consulta", "Products available for enquiry", "Produtos para consulta")}>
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
          <div className="order-results-status"><span role="status">{resultCount} {resultCount === 1 ? t("producto", "product", "produto") : t("productos", "products", "produtos")}</span>{(query || filter !== "todos" || preparation !== "todos") && <button type="button" className="order-reset" onClick={clearFilters}>{t("Limpiar filtros", "Clear filters", "Limpar filtros")}</button>}</div>
        </div>
        <a className="order-mobile-summary" href="#mi-seleccion"><span>{selectionTitle} · {selected.length} {selected.length === 1 ? t("producto", "item", "produto") : t("productos", "items", "produtos")}</span><strong>{t("Revisar", "Review", "Revisar")}</strong></a>
        <div className="order-groups">
          {groups.map(group => (
            <section className="order-group" key={group.id}>
              <header><img {...photoProps(group.image, "80px")} alt={groupName(locale, group.id)} loading="lazy" /><h2>{groupName(locale, group.id)}</h2><small>{group.items.length}</small></header>
              <ul>
                {group.items.map(item => (
                  <li key={item.id}>
                    <span>{itemName(locale, item)}{locale !== "es" && itemName(locale, item) !== item.name && !itemName(locale, item).includes(item.name) && <small className="local-cut-name">{item.name}</small>}</span>
                    {selections[item.id] ? <div className="quick-quantity"><button type="button" className="quantity-step" aria-label={`${selections[item.id].quantity <= (selections[item.id].unit === "kg" ? 0.25 : 1) ? t("Quitar", "Remove", "Remover") : t("Reducir cantidad de", "Decrease quantity of", "Reduzir quantidade de")} ${itemName(locale, item)}`} onClick={() => selections[item.id].quantity <= (selections[item.id].unit === "kg" ? 0.25 : 1) ? remove(item.id) : adjust(item.id, -1)}>−</button><span aria-live="polite">{formatQuantity(selections[item.id].quantity, selections[item.id].unit, locale)}</span><button type="button" className="quantity-step" aria-label={`${t("Aumentar cantidad de", "Increase quantity of", "Aumentar quantidade de")} ${itemName(locale, item)}`} onClick={() => adjust(item.id, 1)}>+</button></div> : <button type="button" aria-label={`${t("Agregar", "Add", "Adicionar")} ${itemName(locale, item)}`} onClick={() => add({ ...item, category: group.id })}>{t("Agregar", "Add", "Adicionar")}</button>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {!groups.length && <div className="order-empty"><p>{t("No encontramos productos con esos filtros.", "No products match these filters.", "Nenhum produto corresponde aos filtros.")}</p><button type="button" className="order-reset" onClick={clearFilters}>{t("Limpiar filtros", "Clear filters", "Limpar filtros")}</button></div>}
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
                  <label><span>{t("Cantidad", "Quantity", "Quantidade")}</span><input aria-label={`${t("Cantidad de", "Quantity of", "Quantidade de")} ${name}`} aria-invalid={!validQuantity(selection)} type="number" inputMode="decimal" lang={localeTag(locale)} min={selection.unit === "kg" ? 0.25 : 1} step={selection.unit === "kg" ? 0.01 : 1} value={selection.quantity || ""} onChange={event => update(item.id, { ...selection, quantity: Number(event.target.value) })} /></label>
                  <label><span>{t("Medida", "Unit", "Unidade")}</span><select aria-label={`${t("Medida de", "Unit for", "Unidade de")} ${name}`} value={selection.unit} onChange={event => {
                    const unit = event.target.value as Unit;
                    update(item.id, { quantity: unit === "unidad" ? Math.max(1, Math.ceil(selection.quantity)) : Math.max(0.25, selection.quantity), unit });
                  }}>{item.units.map(unit => <option key={unit} value={unit}>{unit === "kg" ? "kg" : t("unidades", "units", "unidades")}</option>)}</select></label>
                </div>
                {!validQuantity(selection) && <p className="quantity-warning">{t("Ingresá una cantidad válida.", "Enter a valid quantity.", "Digite uma quantidade válida.")}</p>}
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
        <a className="order-back-to-catalog" href="#catalogo-pedido">{t("Seguir eligiendo productos", "Continue choosing products", "Continuar escolhendo produtos")}</a>
      </aside>
    </div>
  );
}

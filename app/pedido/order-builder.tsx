"use client";

import { useEffect, useMemo, useState } from "react";
import { withBasePath } from "../base-path";
import { catalogGroups, catalogItems, type CategoryKey, type OrderItem, type Unit } from "./catalog";

type Selection = { quantity: number; unit: Unit };
type GroupFilter = CategoryKey | "todos";
const normalize = (value: string) => value.toLocaleLowerCase("es-UY").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const formatQuantity = (quantity: number, unit: Unit) =>
  `${quantity.toLocaleString("es-UY", { maximumFractionDigits: 2 })} ${unit === "kg" ? "kg" : quantity === 1 ? "unidad" : "unidades"}`;

export function OrderBuilder() {
  const [filter, setFilter] = useState<GroupFilter>("todos");
  const [query, setQuery] = useState("");
  const [selections, setSelections] = useState<Record<string, Selection>>({});
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("categoria");
    if (catalogGroups.some(group => group.id === initial)) setFilter(initial as CategoryKey);
  }, []);
  const groups = useMemo(() => catalogGroups
    .filter(group => filter === "todos" || group.id === filter)
    .map(group => ({ ...group, items: group.items.filter(item => normalize(`${group.name} ${item.name}`).includes(normalize(query.trim()))) }))
    .filter(group => group.items.length), [filter, query]);
  const selected = catalogItems.filter(item => selections[item.id]);
  const complete = selected.length > 0 && selected.every(item => {
    const value = selections[item.id];
    return Number.isFinite(value.quantity) && (value.unit === "kg" ? value.quantity >= 0.25 : value.quantity >= 1 && Number.isInteger(value.quantity));
  });
  const message = [
    "¡Hola! Quisiera consultar por este pedido de Carnicería Don Pedro:",
    "",
    ...selected.map(item => `• ${item.name}: ${formatQuantity(selections[item.id].quantity, selections[item.id].unit)}`),
    "",
    "¿Me podrían confirmar disponibilidad y precio? Muchas gracias.",
  ].join("\n");
  const href = `https://wa.me/59899398189?text=${encodeURIComponent(message)}`;
  function add(item: OrderItem) {
    setSelections(current => current[item.id] ? current : { ...current, [item.id]: { quantity: 1, unit: item.units[0] } });
  }
  function remove(id: string) {
    setSelections(current => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }
  function update(id: string, selection: Selection) {
    setSelections(current => ({ ...current, [id]: selection }));
  }
  return (
    <div className="order-builder">
      <section className="order-products" aria-label="Productos disponibles para consulta">
        <div className="order-toolbar">
          <label className="order-search"><span>Buscar un producto</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Ej. chorizo, picaña, milanesas…" /></label>
          <div className="order-filters" aria-label="Filtrar por categoría">
            <button type="button" className={filter === "todos" ? "selected" : ""} onClick={() => setFilter("todos")} aria-pressed={filter === "todos"}>Todos</button>
            {catalogGroups.map(group => <button key={group.id} type="button" className={filter === group.id ? "selected" : ""} onClick={() => setFilter(group.id)} aria-pressed={filter === group.id}>{group.name}</button>)}
          </div>
        </div>
        <a className="order-mobile-summary" href="#mi-seleccion">Mi selección · {selected.length} {selected.length === 1 ? "producto" : "productos"}</a>
        <div className="order-groups">
          {groups.map(group => (
            <section className="order-group" key={group.id}>
              <header><img src={withBasePath(group.image)} alt={group.alt} loading="lazy" /><h2>{group.name}</h2></header>
              <ul>
                {group.items.map(item => (
                  <li key={item.id}>
                    <span>{item.name}</span>
                    <button type="button" className={selections[item.id] ? "added" : ""} disabled={Boolean(selections[item.id])} onClick={() => add({ ...item, category: group.id })}>{selections[item.id] ? "Agregado" : "Agregar"}</button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {!groups.length && <p className="order-empty">No encontramos ese producto. Probá con otro nombre o consultanos por WhatsApp.</p>}
        </div>
        <p className="order-catalog-note">Selección inicial de nuestros productos. Las fotografías ilustran cada categoría.</p>
      </section>
      <aside id="mi-seleccion" className="order-summary">
        <p className="section-kicker">Prepará tu consulta</p>
        <h2>Mi selección <span>{selected.length}</span></h2>
        {selected.length === 0 ? <p className="order-empty">Agregá los productos que quieras encargar. Podrás elegir la cantidad de cada uno.</p> :
          <ul className="order-selected-list">
            {selected.map(item => {
              const selection = selections[item.id];
              return <li key={item.id}>
                <div className="order-item-head"><strong>{item.name}</strong><button type="button" onClick={() => remove(item.id)} aria-label={`Quitar ${item.name}`}>Quitar</button></div>
                <div className="order-quantity">
                  <label><span>Cantidad</span><input aria-label={`Cantidad de ${item.name}`} type="number" inputMode="decimal" min={selection.unit === "kg" ? 0.25 : 1} step={selection.unit === "kg" ? 0.25 : 1} value={selection.quantity || ""} onChange={event => update(item.id, { ...selection, quantity: Number(event.target.value) })} /></label>
                  <label><span>Medida</span><select aria-label={`Medida de ${item.name}`} value={selection.unit} onChange={event => {
                    const unit = event.target.value as Unit;
                    update(item.id, { quantity: unit === "unidad" ? Math.max(1, Math.ceil(selection.quantity)) : Math.max(0.25, selection.quantity), unit });
                  }}>{item.units.map(unit => <option key={unit} value={unit}>{unit === "kg" ? "kg" : "unidades"}</option>)}</select></label>
                </div>
              </li>;
            })}
          </ul>
        }
        <p className="order-note">El pedido se confirma por WhatsApp. No se realiza ningún cobro en la web.</p>
        {complete ? <a className="button order-send" href={href} data-analytics-category="pedido_personalizado">Enviar consulta por WhatsApp</a> : <button className="button order-send" type="button" disabled>Enviar consulta por WhatsApp</button>}
      </aside>
    </div>
  );
}

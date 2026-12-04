import { choose, localeTag, spanishLanguageNote, type Locale } from "../i18n";
import { catalogItems, itemName, type OrderItem, type Unit } from "./catalog";
import { cleanOrderNote, type SavedOrder, type Selection } from "./order-state";

export const formatQuantity = (quantity: number, unit: Unit, locale: Locale = "es") =>
  `${quantity.toLocaleString(localeTag(locale), { maximumFractionDigits: 2 })} ${unit === "kg" ? "kg" : quantity === 1 ? choose(locale, "unidad", "unit", "unidade") : choose(locale, "unidades", "units", "unidades")}`;

function itemLine(item: OrderItem, selection: Selection, locale: Locale) {
  const note = cleanOrderNote(selection.note).trim();
  return `• ${itemName(locale, item)}: ${formatQuantity(selection.quantity, selection.unit, locale)}${note ? `\n  ${choose(locale, "Indicaciones", "Special instructions", "Instruções")}: ${note}` : ""}`;
}

export function buildOrderMessage(order: SavedOrder, locale: Locale) {
  const { selections, pickupDate, pickupTime } = order;
  const selected = catalogItems.filter(item => selections[item.id]);
  const dateLabel = pickupDate.split("-").reverse().join("/");
  return [
    ...(locale !== "es" ? [choose(locale, "", "Hello! I'd like to enquire about this order:", "Olá! Gostaria de consultar este pedido:"), ...selected.map(item => itemLine(item, selections[item.id], locale)), pickupDate ? `Pickup date: ${dateLabel}${pickupTime ? ` at ${pickupTime}` : ""}` : "Pickup: to be arranged", "Could you confirm the price and availability? Thank you!", "", spanishLanguageNote(locale), ""] : []),
    "¡Hola! Quisiera consultar por este pedido de Carnicería Don Pedro:",
    "",
    ...selected.map(item => itemLine(item, selections[item.id], "es")),
    "",
    pickupDate ? `Día de retiro preferido: ${dateLabel}` : "Día de retiro: a coordinar",
    pickupDate && pickupTime ? `Hora de retiro preferida: ${pickupTime}` : "Hora de retiro: a coordinar",
    "",
    "¿Me podrían confirmar disponibilidad, precio y horario de retiro? Muchas gracias.",
  ].join("\n");
}

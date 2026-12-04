import { catalogItems, type Unit } from "./catalog";
import { montevideoDate } from "../opening-hours";

export type Selection = { quantity: number; unit: Unit; note?: string };
export type SavedOrder = { selections: Record<string, Selection>; pickupDate: string; pickupTime: string };
export const orderStorageKey = "don-pedro-order-v1";
export const emptyOrder = (): SavedOrder => ({ selections: {}, pickupDate: "", pickupTime: "" });
export const orderNoteLimit = 140;
export const cleanOrderNote = (value: unknown): string => typeof value === "string" ? value.replace(/[\r\n\t]+/g, " ").slice(0, orderNoteLimit) : "";

export function validQuantity(selection: Selection) {
  return Number.isFinite(selection.quantity) && (selection.unit === "kg"
    ? selection.quantity >= 0.25
    : selection.quantity >= 1 && Number.isInteger(selection.quantity));
}

export function parseSavedOrder(raw: string | null, now: Date): SavedOrder {
  const order = emptyOrder();
  if (!raw) return order;
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || data.version !== 1) return order;
    for (const item of catalogItems) {
      const value = data.selections?.[item.id];
      if (value && item.units.includes(value.unit) && typeof value.quantity === "number" && validQuantity(value)) {
        const note = cleanOrderNote(value.note);
        order.selections[item.id] = { quantity: value.quantity, unit: value.unit, ...(note ? { note } : {}) };
      }
    }
    if (typeof data.pickupDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data.pickupDate) && data.pickupDate >= montevideoDate(now)) {
      order.pickupDate = data.pickupDate;
      if (typeof data.pickupTime === "string" && /^\d{2}:\d{2}$/.test(data.pickupTime)) order.pickupTime = data.pickupTime;
    }
  } catch { /* A malformed or outdated draft should not prevent the page loading. */ }
  return order;
}

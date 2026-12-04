export type Unit = "kg" | "unidad";
export type CategoryKey = "elaboraciones" | "vacuno" | "cerdo" | "achuras" | "veggie";
type Item = { id: string; name: string; units: readonly Unit[] };
export type OrderItem = Item & { category: CategoryKey };

const kg = ["kg"] as const;
const both = ["kg", "unidad"] as const;
const unit = ["unidad"] as const;
export const catalogGroups: { id: CategoryKey; name: string; image: string; alt: string; items: Item[] }[] = [
  { id: "elaboraciones", name: "Elaboraciones de la casa", image: "/images/especiales-chorizos-nuevo.webp", alt: "Chorizos de elaboración propia", items: [
    { id: "chorizo-mezcla", name: "Chorizo casero de mezcla", units: both },
    { id: "chorizo-morron", name: "Chorizo de morrón y queso", units: both },
    { id: "chorizo-cerdo", name: "Chorizo puro cerdo al vino blanco", units: both },
    { id: "milanesas", name: "Milanesas artesanales", units: both },
    { id: "arrollados", name: "Arrollados de pollo", units: both },
    { id: "rellenos", name: "Rellenos y preparaciones", units: both },
  ] },
  { id: "vacuno", name: "Cortes vacunos", image: "/images/asado-nuevo.jpg", alt: "Asado fresco en el mostrador", items: [
    { id: "asado", name: "Asado", units: kg },
    { id: "costilla", name: "Costilla", units: kg },
    { id: "falda", name: "Falda", units: kg },
    { id: "nalga", name: "Nalga", units: kg },
    { id: "cuadril", name: "Cuadril", units: kg },
    { id: "bola-lomo", name: "Bola de lomo", units: kg },
    { id: "vacio", name: "Vacío", units: kg },
    { id: "entrana", name: "Entraña", units: kg },
    { id: "picana", name: "Picaña", units: kg },
    { id: "colita", name: "Colita de cuadril", units: kg },
  ] },
  { id: "cerdo", name: "Cortes de cerdo", image: "/images/cortes-de-cerdo.webp", alt: "Selección de cortes de cerdo", items: [
    { id: "matambrito", name: "Matambrito de cerdo", units: kg },
    { id: "asado-cerdo", name: "Asado de cerdo", units: kg },
    { id: "panceta", name: "Panceta", units: kg },
  ] },
  { id: "achuras", name: "Achuras", image: "/images/variedad-mostrador.jpg", alt: "Achuras del mostrador", items: [
    { id: "mollejas", name: "Mollejas", units: kg },
    { id: "chinchulines", name: "Chinchulines", units: kg },
    { id: "rinones", name: "Riñones", units: kg },
    { id: "chotos", name: "Chotos", units: kg },
    { id: "morcillas", name: "Morcillas", units: both },
  ] },
  { id: "veggie", name: "Línea veggie", image: "/images/beyond-burger.webp", alt: "Hamburguesa vegetal Beyond Burger", items: [
    { id: "beyond-burger", name: "Beyond Burger Original", units: unit },
    { id: "medallones", name: "Medallones Veggies Ártico", units: unit },
    { id: "beyond-sausage", name: "Beyond Sausage Original", units: unit },
    { id: "beyond-mince", name: "Beyond Mince Original", units: unit },
  ] },
];

export const catalogItems: OrderItem[] = catalogGroups.flatMap(group =>
  group.items.map(item => ({ ...item, category: group.id })),
);

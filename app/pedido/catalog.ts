import { choose, type Locale } from "../i18n";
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
  { id: "vacuno", name: "Cortes vacunos", image: "/images/asado-nuevo-web.webp", alt: "Asado fresco en el mostrador", items: [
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
  { id: "achuras", name: "Achuras", image: "/images/variedad-mostrador-web.webp", alt: "Achuras del mostrador", items: [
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

const groupNames: Record<CategoryKey, readonly [string, string]> = {
  elaboraciones: ["House-made specialties", "Especialidades da casa"],
  vacuno: ["Beef cuts", "Cortes bovinos"],
  cerdo: ["Pork cuts", "Cortes suínos"],
  achuras: ["Offal", "Miúdos"],
  veggie: ["Plant-based", "Linha veggie"],
};
export function groupName(locale: Locale, id: CategoryKey) {
  return locale === "es" ? catalogGroups.find(group => group.id === id)!.name : groupNames[id][locale === "en" ? 0 : 1];
}

// Regional cut names are also retained in the order message to avoid ambiguity.
const names: Record<string, readonly [string, string]> = {
  "chorizo-mezcla": ["Handmade mixed-meat sausage", "Linguiça artesanal mista"],
  "chorizo-morron": ["Bell pepper and cheese sausage", "Linguiça de pimentão e queijo"],
  "chorizo-cerdo": ["Pure pork sausage with white wine", "Linguiça de porco puro com vinho branco"],
  milanesas: ["Handmade breaded cutlets (milanesas)", "Milanesas artesanais (empanados)"],
  arrollados: ["Stuffed chicken rolls", "Rocamboles de frango"],
  rellenos: ["Stuffed meats and specialties", "Recheados e preparados"],
  asado: ["Beef rib cut (asado)", "Costela bovina (asado)"],
  costilla: ["Bone-in beef rib cut (costilla)", "Corte bovino com osso (costilla)"],
  falda: ["Beef cut (falda)", "Corte bovino (falda)"],
  nalga: ["Topside / inside round (nalga)", "Coxão mole (nalga)"],
  cuadril: ["Rump (cuadril)", "Alcatra (cuadril)"],
  "bola-lomo": ["Knuckle (bola de lomo)", "Patinho (bola de lomo)"],
  vacio: ["Flank cut (vacío)", "Vazio (vacío)"],
  entrana: ["Skirt steak (entraña)", "Entraña (corte do diafragma)"],
  picana: ["Picanha (rump cap)", "Picanha"],
  colita: ["Tri-tip (colita de cuadril)", "Maminha (colita de cuadril)"],
  matambrito: ["Pork matambrito (thin cut)", "Matambrito suíno"],
  "asado-cerdo": ["Pork ribs", "Costela suína"],
  panceta: ["Pork belly", "Panceta"],
  mollejas: ["Sweetbreads", "Mollejas (miúdos bovinos)"],
  chinchulines: ["Chitterlings", "Tripas (chinchulines)"],
  rinones: ["Kidneys", "Rins"],
  chotos: ["Traditional offal (chotos)", "Miúdos tradicionais (chotos)"],
  morcillas: ["Blood sausage", "Morcela"],
  medallones: ["Ártico veggie patties", "Medalhões Veggies Ártico"],
};
export function itemName(locale: Locale, item: { id: string; name: string }) {
  return locale === "es" ? item.name : names[item.id]?.[locale === "en" ? 0 : 1] ?? item.name;
}

export const preparations = [
  { id: "parrilla", label: ["Parrilla", "Barbecue", "Churrasco"] },
  { id: "horno", label: ["Horno", "Oven", "Forno"] },
  { id: "milanesas", label: ["Milanesas", "Breaded cutlets", "Milanesas"] },
  { id: "plancha", label: ["Plancha", "Pan or griddle", "Chapa"] },
  { id: "olla", label: ["Olla", "Stews", "Panela"] },
] as const;
export type Preparation = typeof preparations[number]["id"];
export function preparationName(locale: Locale, id: Preparation) {
  const label = preparations.find(item => item.id === id)!.label;
  return choose(locale, label[0], label[1], label[2]);
}
const preparationItems: Record<Preparation, readonly string[]> = {
  parrilla: ["chorizo-mezcla", "chorizo-morron", "chorizo-cerdo", "asado", "costilla", "falda", "cuadril", "vacio", "entrana", "picana", "colita", "matambrito", "asado-cerdo", "panceta", "mollejas", "chinchulines", "rinones", "chotos", "morcillas", "beyond-burger", "beyond-sausage"],
  horno: ["arrollados", "rellenos", "milanesas", "asado", "costilla", "nalga", "cuadril", "vacio", "colita", "matambrito", "asado-cerdo", "panceta", "medallones"],
  milanesas: ["milanesas", "nalga", "bola-lomo"],
  plancha: ["chorizo-mezcla", "chorizo-morron", "chorizo-cerdo", "milanesas", "nalga", "cuadril", "entrana", "picana", "matambrito", "panceta", "beyond-burger", "beyond-sausage", "medallones"],
  olla: ["falda", "costilla", "nalga", "bola-lomo", "panceta", "beyond-mince"],
};
export const matchesPreparation = (itemId: string, preparation: Preparation | "todos") =>
  preparation === "todos" || preparationItems[preparation].includes(itemId);

const searchAliases: Record<string, string> = {
  asado: "costillas tiras tira barbecue BBQ ribs",
  picana: "picanha rump cap tapa cuadril",
  entrana: "skirt parrilla",
  vacio: "flank parrilla",
  milanesas: "empanadas empanado cutlet schnitzel",
  arrollados: "pollo chicken relleno stuffed",
  medallones: "vegano vegan veggie hamburguesa patty patties",
  "beyond-burger": "vegano vegan veggie hamburguesa burger",
  "beyond-sausage": "vegano vegan veggie salchicha sausage",
  "beyond-mince": "vegano vegan veggie picada mince ground",
};
export function matchesSearch(locale: Locale, item: OrderItem, query: string) {
  const normalize = (value: string) => value.toLocaleLowerCase("es-UY").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const haystack = normalize([item.name, itemName(locale, item), groupName("es", item.category), groupName(locale, item.category), searchAliases[item.id] || ""].join(" "));
  return normalize(query).trim().split(/\s+/).every(word => haystack.includes(word));
}

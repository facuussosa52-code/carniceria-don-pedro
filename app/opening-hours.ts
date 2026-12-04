import { choose, type Locale } from "./i18n";

type Period = readonly [number, number];
const morning = [7 * 60, 13 * 60] as const;
const afternoon = [16 * 60, 20 * 60 + 30] as const;
const weeklyHours: readonly (readonly Period[])[] = [
  [morning], [morning, afternoon], [], [morning, afternoon],
  [morning, afternoon], [morning, afternoon], [morning, afternoon],
];

export const formatTime = (minutes: number) =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
const formatPeriods = (periods: readonly Period[]) =>
  periods.length ? periods.map(([start, end]) => `${formatTime(start)}–${formatTime(end)}`).join(" · ") : "Cerrado";

export const displayHours = [
  ["Lunes", formatPeriods(weeklyHours[1])],
  ["Martes", formatPeriods(weeklyHours[2])],
  ["Miércoles a sábado", formatPeriods(weeklyHours[3])],
  ["Domingo", formatPeriods(weeklyHours[0])],
] as const;

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const weekdaysEs = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const weekdaysEn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const weekdaysPt = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Montevideo", weekday: "short",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export function getStoreStatus(now: Date, locale: Locale = "es") {
  const parts = Object.fromEntries(formatter.formatToParts(now).map(({ type, value }) => [type, value]));
  const day = weekdays.indexOf(parts.weekday);
  const minute = Number(parts.hour) * 60 + Number(parts.minute);
  const active = weeklyHours[day].find(([start, end]) => start <= minute && minute < end);
  const closedLabel = choose(locale, "Cerrado ahora", "Closed now", "Fechado agora");
  if (active) return { open: true, label: choose(locale, "Abierto ahora", "Open now", "Aberto agora"), detail: choose(locale, `Hasta las ${formatTime(active[1])}`, `Until ${formatTime(active[1])}`, `Até as ${formatTime(active[1])}`) };
  for (let offset = 0; offset <= 7; offset++) {
    const nextDay = (day + offset) % 7;
    const next = weeklyHours[nextDay].find(([start]) => offset > 0 || start > minute);
    if (!next) continue;
    const whenEs = offset === 0 ? "" : offset === 1 ? " mañana" : ` el ${weekdaysEs[nextDay]}`;
    const whenEn = offset === 0 ? "" : offset === 1 ? " tomorrow" : ` on ${weekdaysEn[nextDay]}`;
    const whenPt = offset === 0 ? "" : offset === 1 ? " amanhã" : ` ${weekdaysPt[nextDay]}`;
    return { open: false, label: closedLabel, detail: choose(locale, `Abrimos${whenEs} a las ${formatTime(next[0])}`, `Opens${whenEn} at ${formatTime(next[0])}`, `Abrimos${whenPt} às ${formatTime(next[0])}`) };
  }
  return { open: false, label: closedLabel, detail: choose(locale, "Consultá nuestros horarios", "Check opening hours", "Confira nossos horários") };
}

export function montevideoDate(now: Date) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Montevideo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function pickupSlots(date: string, now: Date): string[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < montevideoDate(now)) return [];
  const parsed = new Date(`${date}T12:00:00Z`);
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return [];
  const periods = weeklyHours[parsed.getUTCDay()];
  const parts = Object.fromEntries(formatter.formatToParts(now).map(({ type, value }) => [type, value]));
  const min = date === montevideoDate(now) ? Number(parts.hour) * 60 + Number(parts.minute) : -1;
  return periods.flatMap(([start, end]) => {
    const values: string[] = [];
    for (let time = start; time < end; time += 15) {
      if (time > min) values.push(formatTime(time).padStart(5, "0"));
    }
    return values;
  });
}

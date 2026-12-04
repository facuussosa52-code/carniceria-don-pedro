type Period = readonly [number, number];
const morning = [7 * 60, 13 * 60] as const;
const afternoon = [16 * 60, 20 * 60 + 30] as const;
const weeklyHours: readonly (readonly Period[])[] = [
  [morning], [morning, afternoon], [], [morning, afternoon],
  [morning, afternoon], [morning, afternoon], [morning, afternoon],
];

const formatTime = (minutes: number) =>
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
const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Montevideo", weekday: "short",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export function getStoreStatus(now: Date) {
  const parts = Object.fromEntries(formatter.formatToParts(now).map(({ type, value }) => [type, value]));
  const day = weekdays.indexOf(parts.weekday);
  const minute = Number(parts.hour) * 60 + Number(parts.minute);
  const active = weeklyHours[day].find(([start, end]) => start <= minute && minute < end);
  if (active) return { open: true, label: "Abierto ahora", detail: `Hasta las ${formatTime(active[1])}` };
  for (let offset = 0; offset <= 7; offset++) {
    const nextDay = (day + offset) % 7;
    const next = weeklyHours[nextDay].find(([start]) => offset > 0 || start > minute);
    if (!next) continue;
    const when = offset === 0 ? "" : offset === 1 ? " mañana" : ` el ${weekdaysEs[nextDay]}`;
    return { open: false, label: "Cerrado ahora", detail: `Abrimos${when} a las ${formatTime(next[0])}` };
  }
  return { open: false, label: "Cerrado ahora", detail: "Consultá nuestros horarios" };
}

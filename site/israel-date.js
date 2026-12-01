const dateOptions = { day: "2-digit", month: "2-digit", year: "numeric" };
const timeOptions = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" };

export function israelDate(value, withTime = false) {
  if (value == null || value === "") return "—";
  // SimplyLog supplies local report times without an offset. Preserve their wall-clock values.
  const local = typeof value === "string" && /^\d{4}-\d{2}-\d{2}(?:T[\d:.]+)?$/.test(value);
  const date = local ? new Date(value.slice(0, 10) + (value.slice(10) || "T00:00:00") + "Z") : new Date(value);
  if (!Number.isFinite(date.getTime())) return "—";
  const zone = { timeZone: local ? "UTC" : "Asia/Jerusalem" };
  const parts = new Intl.DateTimeFormat("he-IL", { ...dateOptions, ...zone }).formatToParts(date);
  const fields = Object.fromEntries(parts.map(part => [part.type, part.value]));
  const day = [fields.day, fields.month, fields.year].join("/");
  if (!withTime) return day;
  return day + " " + new Intl.DateTimeFormat("he-IL", { ...timeOptions, ...zone }).format(date);
}

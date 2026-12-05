const tz = "Africa/Dakar";

export const formatDate = (d: Date, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) =>
  new Intl.DateTimeFormat("fr-FR", { timeZone: tz, ...opts }).format(d);

/** « 8 – 12 décembre 2026 », « 28 nov. – 2 déc. 2026 »… */
export function formatRange(start: Date, end?: Date) {
  if (!end || start.getTime() === end.getTime()) return formatDate(start);
  const sameYear = start.getUTCFullYear() === end.getUTCFullYear();
  const sameMonth = sameYear && start.getUTCMonth() === end.getUTCMonth();
  if (sameMonth) return `${start.getUTCDate()} – ${formatDate(end)}`;
  if (sameYear) return `${formatDate(start, { day: "numeric", month: "long" })} – ${formatDate(end)}`;
  return `${formatDate(start)} – ${formatDate(end)}`;
}

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Date de référence des contenus (dernière mise à jour des données). */
export const contentUpdatedAt = new Date("2026-12-05T00:00:00Z");

/** Un événement est « à venir » s'il n'est pas terminé à la date du build. */
export const isUpcoming = (start: Date, end?: Date, now = new Date()) =>
  (end ?? start).getTime() >= new Date(now.toISOString().slice(0, 10)).getTime();

export const initials = (name: string) =>
  name
    .replace(/[’']/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 || /^[A-Z]{2,}$/.test(w))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

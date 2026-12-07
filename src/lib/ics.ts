/**
 * Fichiers iCalendar (RFC 5545) de l'agenda : un par événement, et l'agenda complet.
 * Événements sur des journées entières ; la date de fin d'un VEVENT est exclusive (lendemain du dernier jour).
 */
import type { CollectionEntry } from "astro:content";
import { contentUpdatedAt } from "./format";

type Event = CollectionEntry<"agenda">;

const escape = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const day = (d: Date) => d.toISOString().slice(0, 10).replace(/-/g, "");
const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
const nextDay = (d: Date) => new Date(d.getTime() + 86_400_000);

/** Replie les lignes à 75 octets, comme l'exige la norme. */
function fold(line: string) {
  const enc = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  let bytes = 0;
  for (const ch of line) {
    const size = enc.encode(ch).length;
    if (bytes + size > (parts.length ? 74 : 75)) {
      parts.push(current);
      current = "";
      bytes = 0;
    }
    current += ch;
    bytes += size;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

function vevent(e: Event) {
  const { title, start, end, venue, city, country, description, website, source } = e.data;
  const location = [venue, city, country].filter(Boolean).join(", ");
  return [
    "BEGIN:VEVENT",
    `UID:${e.id}@respac.sn`,
    `DTSTAMP:${stamp(contentUpdatedAt)}`,
    `DTSTART;VALUE=DATE:${day(start)}`,
    `DTEND;VALUE=DATE:${day(nextDay(end ?? start))}`,
    `SUMMARY:${escape(title)}`,
    `LOCATION:${escape(location)}`,
    `DESCRIPTION:${escape(`${description}\n\nSource : ${source.name}, ${source.url}`)}`,
    `URL:${website ?? source.url}`,
    "TRANSP:TRANSPARENT",
    "END:VEVENT",
  ];
}

export function calendar(events: Event[], name: string) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RESPAC//Agenda du cinéma//FR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escape(name)}`,
    "X-WR-TIMEZONE:Africa/Dakar",
    ...events.flatMap(vevent),
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

export const icsHeaders = { "Content-Type": "text/calendar; charset=utf-8" };

/** Lien « ajouter à Google Agenda » (Android, Gmail), sans compte RESPAC. */
export function googleCalendarUrl(e: Event) {
  const { title, start, end, venue, city, country, description, website, source } = e.data;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${day(start)}/${day(nextDay(end ?? start))}`,
    details: `${description}\n\n${website ?? source.url}`,
    location: [venue, city, country].filter(Boolean).join(", "),
    ctz: "Africa/Dakar",
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

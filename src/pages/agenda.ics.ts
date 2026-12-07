import type { APIRoute } from "astro";
import { calendar, icsHeaders } from "../lib/ics";
import { getAgenda } from "../lib/content";

/** Tous les rendez-vous à venir, à importer dans un agenda : /agenda.ics */
export const GET: APIRoute = async () => {
  const { upcoming } = await getAgenda();
  return new Response(calendar(upcoming, "Agenda du RESPAC"), { headers: icsHeaders });
};

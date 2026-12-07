import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { calendar, icsHeaders } from "../../lib/ics";

/** Un fichier .ics par événement : /agenda/<id>.ics */
export const getStaticPaths = (async () =>
  (await getCollection("agenda")).map((event) => ({ params: { id: event.id }, props: { event } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const { event } = props as { event: CollectionEntry<"agenda"> };
  return new Response(calendar([event], event.data.title), { headers: icsHeaders });
};

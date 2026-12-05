import type { ImageMetadata } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { isUpcoming } from "./format";

export type Membre = CollectionEntry<"membres">;

/** Une fiche détaillée n'est publiée que si l'on dispose d'informations vérifiées au-delà du nom. */
export const hasProfile = (m: Membre) =>
  Boolean(m.data.description || m.data.productions.length || m.data.videos.length);

const collator = new Intl.Collator("fr", { sensitivity: "base" });

/** Membres triés : fiches détaillées, puis membres avec logo, puis les autres, par ordre alphabétique. */
export async function getMembres() {
  const all = await getCollection("membres");
  const rank = (m: Membre) => (hasProfile(m) ? 0 : m.data.logo ? 1 : 2);
  return all.sort((a, b) => rank(a) - rank(b) || collator.compare(a.data.name, b.data.name));
}

export async function getActualites() {
  const all = await getCollection("actualites");
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getAgenda() {
  const all = await getCollection("agenda");
  const upcoming = all
    .filter((e) => isUpcoming(e.data.start, e.data.end))
    .sort((a, b) => a.data.start.getTime() - b.data.start.getTime());
  const past = all
    .filter((e) => !isUpcoming(e.data.start, e.data.end))
    .sort((a, b) => b.data.start.getTime() - a.data.start.getTime());
  return { upcoming, past };
}

export async function getTextes() {
  const all = await getCollection("textes");
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const patheFilmUrl = (slug: string) => `https://www.pathe.sn/fr/films/${slug}`;

/** Titres Pathé souvent saisis en capitales : on les remet en casse de titre lisible. */
export function displayTitle(title: string) {
  if (title !== title.toUpperCase()) return title;
  const lower = title.toLocaleLowerCase("fr");
  return lower.charAt(0).toLocaleUpperCase("fr") + lower.slice(1);
}

/** Affiches des films (relevées sur pathe.sn), indexées par slug. */
const posters = import.meta.glob<{ default: ImageMetadata }>("../assets/films/*.jpg", { eager: true });
export const posterFor = (slug?: string) => (slug ? posters[`../assets/films/${slug}.jpg`]?.default : undefined);

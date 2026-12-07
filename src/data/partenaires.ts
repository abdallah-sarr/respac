import type { ImageMetadata } from "astro";
import atacs from "../assets/partners/atacs.jpg";
import fepaci from "../assets/partners/fepaci.jpg";
import ministereCulture from "../assets/partners/ministere-culture.jpg";

/**
 * Partenaires du RESPAC, repris de l'ancien site (section « Partenaires »).
 * Sans logo officiel disponible, un partenaire s'affiche en vignette : l'emblème de son État (armoiries du Sénégal,
 * fichier « Coat of arms of Senegal » de Wikimedia Commons, repris du paquet npm coat-of-arms ; drapeau français), la mention « République du Sénégal » ou
 * « République française », puis son nom (`short`). Aucun logo n'est redessiné.
 */
export interface Partenaire {
  name: string;
  short?: string;
  role?: string;
  logo?: ImageMetadata;
  website?: string;
  /** Institution publique : la vignette sans logo porte le drapeau et le nom de l'État. */
  country?: "senegal" | "france";
  ref?: { label: string; href: string };
}

export const partenaires: Partenaire[] = [
  {
    name: "Ministère de la Culture, de l’Artisanat et du Tourisme",
    short: "Culture",
    country: "senegal",
    // Logo repris de l'en-tête du site du ministère (mcat.gouv.sn)
    logo: ministereCulture,
    website: "https://mcat.gouv.sn/",
    role: "Tutelle du cinéma : délivre les autorisations de tournage et préside le comité de gestion du Fonds de promotion.",
    ref: { label: "Décret n° 2004-735, art. 3", href: "/textes-juridiques/decret-2004-735-autorisations-de-tournage#article-3" },
  },
  {
    name: "Direction de la Cinématographie",
    short: "Direction de la Cinématographie",
    country: "senegal",
    role: "Administration du cinéma : supervise le registre public de la cinématographie et siège au comité de gestion du Fonds.",
    ref: { label: "Décret n° 2004-733", href: "/textes-juridiques/decret-2004-733-registre-public" },
  },
  {
    name: "Direction des Arts",
    short: "Direction des Arts",
    country: "senegal",
    role: "Direction du ministère de la Culture chargée des arts.",
  },
  {
    name: "Association des techniciens de l’audiovisuel et du cinéma sénégalais",
    short: "ATACS",
    logo: atacs,
    role: "Défend les intérêts des techniciens de l’audiovisuel et du cinéma sénégalais.",
  },
  {
    name: "Ambassade de France au Sénégal",
    short: "Ambassade de France au Sénégal",
    country: "france",
    role: "Représentation diplomatique de la France au Sénégal.",
    website: "https://sn.ambafrance.org/",
  },
  {
    name: "Fédération panafricaine des cinéastes",
    short: "FEPACI",
    logo: fepaci,
    role: "Organisation continentale qui fédère les cinéastes africains.",
    website: "https://fepaci.africa/",
  },
  {
    name: "Confédération internationale des producteurs audiovisuels",
    short: "Confédération internationale des producteurs audiovisuels",
  },
];

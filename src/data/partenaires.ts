import type { ImageMetadata } from "astro";
import fepaci from "../assets/partners/fepaci.jpg";

/**
 * Institutions et organisations du secteur.
 * Le rôle de chacune est décrit d'après les textes juridiques publiés sur le site ou sa propre présentation.
 * Aucune n'est présentée comme partenaire contractuel du RESPAC tant que ce partenariat n'est pas confirmé.
 */
export interface Partenaire {
  name: string;
  short?: string;
  role: string;
  logo?: ImageMetadata;
  website?: string;
  ref?: { label: string; href: string };
}

export const partenaires: Partenaire[] = [
  {
    name: "Ministère chargé de la Culture",
    short: "Culture",
    role: "Tutelle du cinéma : délivre les autorisations de tournage et préside le comité de gestion du Fonds de promotion.",
    ref: { label: "Décret n° 2004-735, art. 3", href: "/textes-juridiques/decret-2004-735-autorisations-de-tournage#article-3" },
  },
  {
    name: "Direction de la Cinématographie",
    short: "Cinématographie",
    role: "Administration du cinéma : supervise le registre public de la cinématographie et siège au comité de gestion du Fonds.",
    ref: { label: "Décret n° 2004-733", href: "/textes-juridiques/decret-2004-733-registre-public" },
  },
  {
    name: "Fonds de promotion de l’industrie cinématographique et audiovisuelle",
    short: "FOPICA",
    role: "Concours financier de l’État à la production et à la coproduction de films, à la formation, à la promotion du cinéma national et à la rénovation des salles.",
    website: "https://www.fopica.sn/",
    ref: { label: "Décret n° 2004-736, art. 1er", href: "/textes-juridiques/decret-2004-736-fonds-de-promotion#article-premier" },
  },
  {
    name: "Fédération panafricaine des cinéastes",
    short: "FEPACI",
    role: "Organisation continentale qui fédère les cinéastes africains.",
    logo: fepaci,
    website: "https://fepaci.africa/",
  },
];

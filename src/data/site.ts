export const site = {
  name: "RESPAC",
  fullName:
    "Réseau des entreprises sénégalaises de production audiovisuelle et cinématographique",
  description:
    "Le RESPAC fédère les entreprises sénégalaises de production audiovisuelle et cinématographique : annuaire des membres, actualités du secteur, agenda des festivals, sorties en salle et textes juridiques du cinéma au Sénégal.",
  president: "Oumar Sall",
  email: "respac@respac.sn",
  address: "Villa 4684, Amitié III, Dakar, Sénégal",
  locale: "fr_SN",
} as const;

export interface NavItem {
  href: string;
  label: string;
  /** Sous-menu : sur ordinateur, un menu déroulant ; sur mobile, les liens à plat. */
  children?: NavItem[];
}

/**
 * Tous les onglets de l'ancien site y sont : Présentation (Le RESPAC), Actualité du secteur, Textes juridiques,
 * Tourner au Sénégal, Industrie & économie, Nos membres et Adhérer (bouton de l'en-tête).
 * Les trois pages de référence sur le secteur sont regroupées sous « Le secteur ».
 */
export const mainNav: NavItem[] = [
  { href: "/le-respac", label: "Le RESPAC" },
  { href: "/membres", label: "Membres" },
  { href: "/actualites", label: "Actualités" },
  { href: "/agenda", label: "Agenda" },
  { href: "/cinema", label: "Au cinéma" },
  {
    href: "/textes-juridiques",
    label: "Le secteur",
    children: [
      { href: "/textes-juridiques", label: "Textes juridiques" },
      { href: "/industrie-economie", label: "Industrie & économie" },
      { href: "/tourner-au-senegal", label: "Tourner au Sénégal" },
    ],
  },
  { href: "/contact", label: "Contact" },
];

/** Liens à plat (menu mobile, pied de page). */
export const flatNav: NavItem[] = mainNav.flatMap((item) => item.children ?? [item]);

export const secondaryNav: NavItem[] = [
  { href: "/adherer", label: "Adhérer au RESPAC" },
  { href: "/mentions-legales", label: "Mentions légales" },
];

export interface Social {
  network: "facebook" | "instagram" | "x" | "youtube";
  label: string;
  handle: string;
  /** Adresse du compte : à renseigner (l'ancien site affichait les comptes sans lien). */
  href?: string;
}

/** Réseaux sociaux affichés sur l'ancien site, repris tels quels en attendant les comptes définitifs. */
export const socials: Social[] = [
  { network: "facebook", label: "Facebook", handle: "@respac.senegal" },
  { network: "instagram", label: "Instagram", handle: "@respac_sn" },
  { network: "x", label: "X (Twitter)", handle: "@RESPAC_Senegal" },
  { network: "youtube", label: "YouTube", handle: "RESPAC Sénégal" },
];

/** Objets proposés dans le formulaire de contact. */
export const contactSubjects = [
  { value: "question", label: "Question générale" },
  { value: "adhesion", label: "Adhésion au RESPAC" },
  { value: "membre", label: "Mise à jour d’une fiche membre" },
  { value: "tournage", label: "Projet de tournage au Sénégal" },
  { value: "agenda", label: "Événement à signaler" },
  { value: "presse", label: "Presse et médias" },
];


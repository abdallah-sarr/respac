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
}

export const mainNav: NavItem[] = [
  { href: "/le-respac", label: "Le RESPAC" },
  { href: "/membres", label: "Membres" },
  { href: "/actualites", label: "Actualités" },
  { href: "/agenda", label: "Agenda" },
  { href: "/cinema", label: "Au cinéma" },
  { href: "/textes-juridiques", label: "Textes juridiques" },
  { href: "/contact", label: "Contact" },
];

export const secondaryNav: NavItem[] = [
  { href: "/adherer", label: "Adhérer au RESPAC" },
  { href: "/tourner-au-senegal", label: "Tourner au Sénégal" },
  { href: "/mentions-legales", label: "Mentions légales" },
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


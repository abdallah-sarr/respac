export type NavId =
  | "home"
  | "presentation"
  | "actualites"
  | "juridique"
  | "tournages"
  | "industrie"
  | "membres";

export interface NavItem {
  id: NavId;
  href: string;
  /** Nom Ionicons sans suffixe : la variante "-outline" est ajoutée pour l'état inactif. */
  icon: string;
  text: string;
  subtext: string;
  mobileTitle: string;
}

export const navItems: NavItem[] = [
  {
    id: "home",
    href: "/",
    icon: "home",
    text: "Accueil",
    subtext: "du site",
    mobileTitle: "Accueil du site",
  },
  {
    id: "presentation",
    href: "/presentation",
    icon: "information-circle",
    text: "Présentation",
    subtext: "du RESPAC",
    mobileTitle: "Présentation RESPAC",
  },
  {
    id: "actualites",
    href: "/actualites",
    icon: "newspaper",
    text: "Actualité",
    subtext: "du secteur",
    mobileTitle: "Actualité du secteur",
  },
  {
    id: "juridique",
    href: "/textes-juridiques",
    icon: "document-text",
    text: "Textes",
    subtext: "juridiques",
    mobileTitle: "Textes juridiques",
  },
  {
    id: "tournages",
    href: "/tourner-senegal",
    icon: "videocam",
    text: "Tourner au",
    subtext: "Sénégal",
    mobileTitle: "Tourner au Sénégal",
  },
  {
    id: "industrie",
    href: "/industrie-economie",
    icon: "stats-chart",
    text: "Industrie &",
    subtext: "Économie",
    mobileTitle: "Industrie & Économie",
  },
  {
    id: "membres",
    href: "/adherants",
    icon: "people",
    text: "Nos",
    subtext: "membres",
    mobileTitle: "Nos membres",
  },
];

/**
 * Textes du réseau repris de l'ancien site statique (pages Accueil et Présentation),
 * réutilisés par l'accueil, la page « Le RESPAC » et la page « Adhérer ».
 */

/** Accroche de la section mission (ancien accueil). */
export const espace = {
  title: "Un espace qui vous représente",
  text: "Le RESPAC soutient les entreprises sénégalaises dans la création, la production et la valorisation de leurs projets audiovisuels et cinématographiques.",
};

/** Présentation longue (ancienne page Présentation). */
export const presentation =
  "Un acteur central du paysage syndical, professionnel et institutionnel sénégalais. Le RESPAC fédère les sociétés de production, les créateurs, les techniciens et les autres professionnels de la chaîne audiovisuelle et cinématographique, en vue de défendre leurs droits, structurer leur environnement et accompagner la professionnalisation du secteur.";

/** Les six objectifs du réseau (ancienne page Présentation, « Nos objectifs »). */
export const missions = [
  {
    title: "Représenter et défendre la filière",
    text: "Porte-parole des professionnels auprès des institutions publiques, privées et internationales.",
  },
  {
    title: "Construire un cadre légal",
    text: "Négociation des textes législatifs et réglementaires qui encadrent la production et la diffusion.",
  },
  {
    title: "Soutenir l’innovation",
    text: "Accompagnement des sociétés de production et appui aux nouvelles formes de narration.",
  },
  {
    title: "Faciliter le financement",
    text: "Accès aux financements nationaux et internationaux, soutien aux coproductions.",
  },
  {
    title: "Former et professionnaliser",
    text: "Formation continue et développement des compétences dans le secteur.",
  },
  {
    title: "Rayonner à l’international",
    text: "Développement de la visibilité internationale des œuvres sénégalaises.",
  },
] as const;

/**
 * « Pourquoi devenir membre ? » (ancien accueil) : les quatre piliers de l'adhésion,
 * décrits à partir des objectifs du réseau.
 */
export const piliers = [
  {
    icon: "graduation",
    title: "Formation & développement",
    text: "Formation continue et développement des compétences, pour professionnaliser les métiers de la production.",
  },
  {
    icon: "network",
    title: "Réseau & opportunités",
    text: "Rencontres entre professionnels, présence dans les festivals et soutien aux coproductions nationales et internationales.",
  },
  {
    icon: "briefcase",
    title: "Accompagnement professionnel",
    text: "Appui aux projets de production, veille sur les textes qui encadrent le secteur et accès aux financements.",
  },
  {
    icon: "megaphone",
    title: "Promotion & visibilité",
    text: "Une fiche dans l’annuaire du réseau, vos films et vos actualités relayés, une voix portée auprès des institutions.",
  },
] as const;

export const adhesionIntro =
  "Rejoignez le RESPAC : formations, réseautage et accompagnement pour vos projets audiovisuels.";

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
  "Un acteur central du paysage syndical, professionnel et institutionnel sénégalais. Le RESPAC fédère les sociétés de production, les créateurs, les techniciens et autres professionnels de la chaîne audiovisuelle et cinématographique, en vue de défendre leurs droits, structurer leur environnement, et accompagner la professionnalisation du secteur.";

/** Les six objectifs du réseau (ancienne page Présentation, « Nos objectifs »). */
export const missions = [
  {
    icon: "megaphone",
    title: "Représenter et défendre la filière",
    text: "Porte-parole des professionnels auprès des institutions publiques, privées et internationales.",
  },
  {
    icon: "scale",
    title: "Construire un cadre légal",
    text: "Négociation des textes législatifs et réglementaires encadrant la production et la diffusion.",
  },
  {
    icon: "lightbulb",
    title: "Soutenir l’innovation",
    text: "Accompagnement des sociétés de production et appui aux nouvelles formes de narration.",
  },
  {
    icon: "coins",
    title: "Faciliter le financement",
    text: "Accès aux financements nationaux et internationaux, soutien aux coproductions.",
  },
  {
    icon: "graduation",
    title: "Former et professionnaliser",
    text: "Formation continue et développement des compétences dans le secteur.",
  },
  {
    icon: "globe",
    title: "Rayonner à l’international",
    text: "Développement de la visibilité internationale des œuvres sénégalaises.",
  },
] as const;

/** Accroche de l'ancien accueil, à la troisième personne comme le souhaite le RESPAC. */
export const accroche = "Le RESPAC fédère, accompagne et promeut les acteurs du secteur.";

/** « Notre Organisation » (ancienne page Présentation). */
export const organisation = [
  { title: "Bureau Exécutif", text: "Direction et coordination générale des activités du RESPAC" },
  { title: "Commission Juridique", text: "Négociation des textes législatifs et défense des droits" },
  { title: "Commission Production", text: "Accompagnement des projets de production et création" },
  { title: "Commission Innovation", text: "Soutien à l’innovation et aux nouvelles formes de narration" },
] as const;

/** « Pourquoi devenir membre ? » (ancien accueil) : les quatre piliers et leurs avantages, mot pour mot. */
export const piliers = [
  {
    icon: "graduation",
    title: "Formation & Développement",
    items: ["Ateliers pratiques", "Mentorat personnel", "Certifications tech"],
  },
  {
    icon: "network",
    title: "Réseau & Opportunités",
    items: ["Accès festivals", "Rencontres pro", "Coproductions"],
  },
  {
    icon: "briefcase",
    title: "Accompagnement Professionnel",
    items: ["Support production", "Conseils juridiques", "Aide distribution"],
  },
  {
    icon: "megaphone",
    title: "Promotion & Visibilité",
    items: ["Marketing ciblé", "Promotion globale", "Relations presse"],
  },
] as const;

/** Accroche de « Pourquoi devenir membre ? » (ancien accueil). */
export const adhesionIntro =
  "Rejoignez le RESPAC : formations, réseautage et accompagnement pour vos projets audiovisuels.";

/** Introduction de l'ancienne page « Adhérer au RESPAC ». */
export const adhesionLead =
  "Rejoignez le Réseau des entreprises et sociétés de production audiovisuelle et cinématographique du Sénégal pour renforcer vos connexions, partager des ressources et gagner en visibilité dans l’écosystème.";

/** Bloc « Contactez-nous » (ancien accueil). */
export const contactIntro = {
  title: "Contactez-nous",
  text: "Un projet, une question ou une proposition de partenariat ? Notre équipe vous répond rapidement.",
};

import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

/** Source vérifiable d'une information publiée sur le site. */
const source = z.object({
  name: z.string(),
  url: z.url(),
});

const video = z.object({
  /** Identifiant YouTube (11 caractères). */
  youtube: z.string().length(11),
  title: z.string(),
  credit: z.string().optional(),
});

/** Entreprises membres : un fichier YAML par membre dans src/content/membres. */
const membres = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/membres" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      representative: z.string().optional(),
      logo: image().optional(),
      tagline: z.string().optional(),
      description: z.string().optional(),
      founded: z.number().int().optional(),
      activities: z.array(z.string()).default([]),
      address: z.string().optional(),
      phone: z.string().optional(),
      email: z.email().optional(),
      website: z.url().optional(),
      socials: z
        .object({
          facebook: z.url().optional(),
          instagram: z.url().optional(),
          linkedin: z.url().optional(),
          youtube: z.url().optional(),
        })
        .default({}),
      productions: z
        .array(
          z.object({
            title: z.string(),
            year: z.number().int().optional(),
            director: z.string().optional(),
            role: z.string().optional(),
          }),
        )
        .default([]),
      videos: z.array(video).default([]),
      sources: z.array(source).default([]),
    }),
});

/** Actualités du secteur : résumés courts rédigés à partir d'articles de presse. */
const actualites = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/actualites" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    source,
    members: z.array(z.string()).default([]),
    /** Photo d’illustration (clé de src/data/photos.ts). */
    photo: z.string().optional(),
    /** Film du programme Pathé dont l’affiche illustre l’article (slug). */
    film: z.string().optional(),
  }),
});

/** Agenda : festivals, marchés, salons, avant-premières. */
const agenda = defineCollection({
  loader: file("./src/content/agenda.yaml"),
  schema: z.object({
    title: z.string(),
    category: z.enum(["Festival", "Marché du film", "Salon", "Avant-première", "Rencontre professionnelle"]),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    city: z.string(),
    country: z.string(),
    venue: z.string().optional(),
    description: z.string(),
    website: z.url().optional(),
    source,
    /** Photo d’illustration (clé de src/data/photos.ts). */
    photo: z.string().optional(),
  }),
});

/** Programme de Pathé Dakar (relevé manuel sur pathe.sn). */
const seances = defineCollection({
  loader: file("./src/content/cinema/pathe-dakar.json"),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    status: z.enum(["a-l-affiche", "prochainement"]),
    date: z.coerce.date().optional(),
    preview: z.boolean().default(false),
    note: z.string().optional(),
  }),
});

/** Salles de cinéma du Sénégal. */
const salles = defineCollection({
  loader: file("./src/content/cinema/salles.yaml"),
  schema: z.object({
    name: z.string(),
    city: z.string(),
    area: z.string().optional(),
    address: z.string().optional(),
    screens: z.number().int().optional(),
    seats: z.number().int().optional(),
    opened: z.string().optional(),
    status: z.enum(["ouverte", "fermée"]),
    note: z.string().optional(),
    website: z.url().optional(),
    sources: z.array(source),
  }),
});

/** Loi n° 2002-18 et décrets d'application. */
const textes = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/textes-juridiques" }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    number: z.string(),
    kind: z.enum(["loi", "décret"]),
    date: z.coerce.date(),
    order: z.number().int(),
    summary: z.string(),
  }),
});

export const collections = { membres, actualites, agenda, seances, salles, textes };

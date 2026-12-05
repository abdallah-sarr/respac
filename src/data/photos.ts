import type { ImageMetadata } from "astro";

import musee_civilisations_noires from "../assets/photos/musee-civilisations-noires.jpg";
import musee_civilisations_noires_2 from "../assets/photos/musee-civilisations-noires-2.jpg";
import jcc_ouverture from "../assets/photos/jcc-ouverture.jpg";
import fespaco_siege from "../assets/photos/fespaco-siege.jpg";
import pathe_dakar_nuit from "../assets/photos/pathe-dakar-nuit.jpg";
import pathe_dakar_facade from "../assets/photos/pathe-dakar-facade.jpg";
import pathe_dakar_neon from "../assets/photos/pathe-dakar-neon.jpg";
import pathe_dakar_hall from "../assets/photos/pathe-dakar-hall.jpg";
import saint_louis_pont_faidherbe from "../assets/photos/saint-louis-pont-faidherbe.jpg";
import cannes_palais from "../assets/photos/cannes-palais.jpg";
import berlinale_palast from "../assets/photos/berlinale-palast.jpg";
import casamance_fete from "../assets/photos/casamance-fete.jpg";
import monument_sembene from "../assets/photos/monument-sembene.jpg";

export interface Photo {
  src: ImageMetadata;
  alt: string;
  credit: { author: string; license: string; url: string };
}

/** Photos sous licence libre (Wikimedia Commons) : l’auteur et la licence s’affichent avec chaque image. */
export const photos = {
  "musee-civilisations-noires": {
    src: musee_civilisations_noires,
    alt: "Le Musée des Civilisations noires, à Dakar",
    credit: { author: "PMO Barbados", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_des_civilisations_noires_2022.jpg" },
  },
  "musee-civilisations-noires-2": {
    src: musee_civilisations_noires_2,
    alt: "Façade circulaire du Musée des Civilisations noires, à Dakar",
    credit: { author: "4MAPS", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_des_civilisations_noires_01.jpg" },
  },
  "jcc-ouverture": {
    src: jcc_ouverture,
    alt: "Cérémonie d’ouverture des Journées cinématographiques de Carthage, à Tunis",
    credit: { author: "Houssem Abida", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Carthage_film_festival_opening_03.jpg" },
  },
  "fespaco-siege": {
    src: fespaco_siege,
    alt: "Le siège du FESPACO, à Ouagadougou",
    credit: { author: "Sputniktilt", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Siege_FESPACO_Ouaga.jpg" },
  },
  "pathe-dakar-nuit": {
    src: pathe_dakar_nuit,
    alt: "Le cinéma Pathé Dakar, de nuit",
    credit: { author: "4MAPS", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Path%C3%A9_Dakar_01.jpg" },
  },
  "pathe-dakar-facade": {
    src: pathe_dakar_facade,
    alt: "Le parvis du cinéma Pathé Dakar",
    credit: { author: "4MAPS", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Path%C3%A9_Dakar_02.jpg" },
  },
  "pathe-dakar-neon": {
    src: pathe_dakar_neon,
    alt: "Spectateurs devant l’enseigne lumineuse du Pathé Dakar",
    credit: { author: "4MAPS", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Path%C3%A9_Dakar_07.jpg" },
  },
  "pathe-dakar-hall": {
    src: pathe_dakar_hall,
    alt: "Le hall du cinéma Pathé Dakar",
    credit: { author: "4MAPS", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Path%C3%A9_Dakar_10.jpg" },
  },
  "saint-louis-pont-faidherbe": {
    src: saint_louis_pont_faidherbe,
    alt: "Le pont Faidherbe sur le fleuve Sénégal, à Saint-Louis",
    credit: { author: "Fawaz.tairou", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Pont_Faidherbe_%C3%A0_Saint-Louis_au_S%C3%A9n%C3%A9gal_01.jpg" },
  },
  "cannes-palais": {
    src: cannes_palais,
    alt: "Le Palais des festivals et le port de Cannes",
    credit: { author: "Alexander Migl", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Palais_des_festivals_et_des_congres_de_Cannes_IMG_1306.jpg" },
  },
  "berlinale-palast": {
    src: berlinale_palast,
    alt: "Le Berlinale Palast, à Berlin",
    credit: { author: "Martin Kraft", license: "CC BY-SA 2.5", url: "https://commons.wikimedia.org/wiki/File:BerlinalePalast.jpg" },
  },
  "casamance-fete": {
    src: casamance_fete,
    alt: "Fête traditionnelle en Casamance",
    credit: { author: "Opapayer", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Danses_traditionnelles_d%27une_f%C3%AAte_d%27initiation_en_Casamance,_S%C3%A9n%C3%A9gal.webp" },
  },
  "monument-sembene": {
    src: monument_sembene,
    alt: "Le monument à Ousmane Sembène, à l’UCAD (Dakar)",
    credit: { author: "4MAPS", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Monument_Ousmane_Sembene_%C3%A0_l%27UCAD_03.jpg" },
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const getPhoto = (key?: string): Photo | undefined => (key ? photos[key as PhotoKey] : undefined);

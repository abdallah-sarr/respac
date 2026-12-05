// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: "https://respac.sn",
  // Pages générées en fichiers plats (membres.html) servies sans extension : /membres
  build: { format: "file" },
  trailingSlash: "never",

  // Tout le site est statique ; seul /api/contact s'exécute à la demande sur Cloudflare Workers.
  adapter: cloudflare({
    imageService: "compile",
    prerenderEnvironment: "node",
  }),
  session: false,

  integrations: [
    sitemap({
      filter: (page) => !/\/contact\/(merci|erreur)$/.test(page),
    }),
  ],

  prefetch: { prefetchAll: true, defaultStrategy: "hover" },

  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Raleway",
      cssVariable: "--font-raleway",
      weights: ["300 600"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],

  // Anciennes adresses du site statique
  redirects: {
    "/index.html": "/",
    "/presentation": "/le-respac",
    "/presentation.html": "/le-respac",
    "/actualites.html": "/actualites",
    "/adherants": "/membres",
    "/textes-juridiques.html": "/textes-juridiques",
    "/tourner-senegal": "/tourner-au-senegal",
    "/tourner-senegal.html": "/tourner-au-senegal",
    "/industrie-economie": "/",
    "/industrie-economie.html": "/",
  },
});

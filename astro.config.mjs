// @ts-check
import { defineConfig } from "astro/config";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: "https://www.respac.sn",
  // Pages générées en fichiers plats (presentation.html) servies sans extension : /presentation
  build: { format: "file" },
  trailingSlash: "never",
  // Conserve les espaces entre éléments inline comme dans le HTML d'origine
  // (Astro 7 utilise "jsx" par défaut, qui les supprime).
  compressHTML: true,
});

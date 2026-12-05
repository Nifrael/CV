// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { fileURLToPath } from "node:url";

// https://astro.build/config
export default defineConfig({
  // CSS écrit directement dans la page : une requête bloquante de moins avant
  // l'affichage. Le CSS du CV est léger (~9 Ko), le perdre du cache coûte peu.
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    resolve: {
      // Alias partagés par les imports TS/Astro et les @use SCSS
      // (Vite les applique aussi dans les fichiers .scss).
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        "@styles": fileURLToPath(new URL("./src/styles", import.meta.url)),
      },
    },
  },
  // Polices auto-hébergées : téléchargées au build, aucun appel à Google à l'exécution.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Instrument Serif",
      cssVariable: "--font-title",
      weights: ["400"],
      styles: ["normal", "italic"],
    },
    {
      provider: fontProviders.google(),
      name: "Instrument Sans",
      cssVariable: "--font-text",
      weights: ["400", "500", "600"],
    },
  ],
});

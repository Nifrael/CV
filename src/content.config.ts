import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Une entrée = une casquette (un onglet + son panneau).
// L'identifiant est le nom du fichier : il sert aussi d'ancre dans l'URL (#pharmacie).
const univers = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/univers" }),
  schema: z.object({
    ordre: z.number(),
    couleur: z.enum(["pharma", "web"]),
    onglet: z.object({
      libelle: z.string(),
      libelleCourt: z.string(), // affiché sur téléphone
      resume: z.string(),
    }),
    titre: z.string(),
    intro: z.string(),
    blocs: z.array(
      z.object({
        titre: z.string(),
        lignes: z.array(
          z.object({
            titre: z.string(),
            detail: z.string(),
            // Facultatif : si présent, la ligne devient dépliable
            missions: z.array(z.string()).optional(),
          }),
        ),
      }),
    ),
    // Lien discret vers l'autre casquette, en bas du panneau
    passerelle: z.object({
      vers: reference("univers"),
      label: z.string(),
      phrase: z.string(),
    }),
  }),
});

export const collections = { univers };

import type { CollectionEntry } from "astro:content";

type Univers = CollectionEntry<"univers">;

export type Couleur = Univers["data"]["couleur"];

/** Casquettes dans l'ordre des onglets. */
export function universTries(liste: Univers[]): Univers[] {
  return [...liste].sort((a, b) => a.data.ordre - b.data.ordre);
}

/** Casquette vers laquelle pointe la passerelle d'un panneau. */
export function cibleDePasserelle(liste: Univers[], source: Univers): Univers {
  const cible = liste.find((u) => u.id === source.data.passerelle.vers.id);
  if (!cible) throw new Error(`Passerelle de « ${source.id} » : univers introuvable.`);
  return cible;
}

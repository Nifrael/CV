// Textes de l'accueil et du contact : hors collections car uniques.
// Tout ce qui est entre crochets est à compléter.

export const profil = {
  prenom: "Julien",
  nom: "Marchand",
  titrePharma: "Docteur en pharmacie",
  titreWeb: "& développeur web.",
  accroche:
    "Six ans d'études de pharmacie, puis le code. Deux métiers, un même goût du travail rigoureux.",
  photoAlt: "Portrait dessiné de Julien, souriant",
  invitation: "Choisissez une casquette pour commencer",
  description: "CV de Julien, docteur en pharmacie et développeur web.",
};

// Loisirs : un seul panneau, hors collection « univers » (ce n'est pas une casquette).
// Les tailles des mots varient d'un loisir à l'autre : c'est le CSS qui les alterne.
export const loisirs = {
  onglet: { libelle: "Loisirs", resume: "" },
  titre: "Hors des heures de travail.",
  liste: [
    {
      nom: "Le Sport",
      detail:
        "Le pratiquer (en salle), mais également le regarder (à l'écran) : le Liverpool Football Club est le plus grand club du Monde.",
    },
    {
      nom: "La Lecture",
      detail:
        "« Lire, c'est boire et manger. L'esprit qui ne lit pas maigrit comme le corps qui ne mange pas. »",
    },
    { nom: "La Musique", detail: "« La musique est la langue des émotions. »" },
    { nom: "Cinéma et Séries", detail: "[UNE PHRASE]" },
    {
      nom: "Les Voyages",
      detail: "« On voyage pour changer, non de lieu, mais d’idées. »",
    },
  ],
};

export const contact = {
  onglet: { libelle: "Contact", resume: "E-mail, GitHub, LinkedIn" },
  titre: "Parlons-en.",
  liens: [
    { libelle: "[EMAIL]", url: "mailto:[EMAIL]" },
    { libelle: "GitHub", url: "https://github.com/Nifrael" },
    {
      libelle: "LinkedIn",
      url: "https://www.linkedin.com/in/julien-marchand-m66",
    },
  ],
};

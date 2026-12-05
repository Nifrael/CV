// Onglets du CV (amélioration progressive).
// Sans JS : les panneaux sont tous affichés et les onglets sont des liens d'ancre.
// Avec JS : un seul panneau visible, rôles ARIA des onglets, flèches du clavier,
// et l'ancre de l'URL ouvre directement le bon onglet (cv.fr/#pharmacie).

const ACCUEIL = "accueil";

const liste = document.querySelector<HTMLElement>("[data-onglets]");
const onglets = [...document.querySelectorAll<HTMLAnchorElement>("[data-onglets] a")];
const panneaux = [...document.querySelectorAll<HTMLElement>("[data-panneau]")];
const navigation = document.querySelector<HTMLElement>("[data-navigation]");

const idDe = (onglet: HTMLAnchorElement) => onglet.hash.slice(1);
const existe = (id: string) => panneaux.some((p) => p.id === id);

function afficher(id: string, { focus = false } = {}) {
  const cible = existe(id) ? id : ACCUEIL;

  for (const panneau of panneaux) {
    panneau.toggleAttribute("data-actif", panneau.id === cible);
  }

  // La bande prend la couleur de l'univers ouvert (aucun = bleu fjord)
  const univers = panneaux.find((p) => p.id === cible)?.dataset.univers;
  if (navigation) {
    if (univers) navigation.dataset.univers = univers;
    else delete navigation.dataset.univers;
  }

  for (const onglet of onglets) {
    const actif = idDe(onglet) === cible;
    onglet.setAttribute("aria-selected", String(actif));
    onglet.tabIndex = actif ? 0 : -1;
    if (actif && focus) onglet.focus();
  }
  // Sur l'accueil aucun onglet n'est actif : le premier reste atteignable au clavier
  if (cible === ACCUEIL && onglets[0]) onglets[0].tabIndex = 0;

  history.replaceState(null, "", cible === ACCUEIL ? location.pathname : `#${cible}`);
  window.scrollTo({ top: 0 });
}

function initialiser() {
  if (!liste) return;

  liste.setAttribute("role", "tablist");
  for (const onglet of onglets) {
    onglet.parentElement?.setAttribute("role", "presentation");
    onglet.setAttribute("role", "tab");
    onglet.setAttribute("aria-controls", idDe(onglet));
  }
  for (const panneau of panneaux) {
    if (panneau.id === ACCUEIL) continue;
    panneau.setAttribute("role", "tabpanel");
    panneau.setAttribute("aria-labelledby", `onglet-${panneau.id}`);
  }

  // Un seul écouteur pour tous les liens internes : onglets, nom, passerelles
  document.addEventListener("click", (evenement) => {
    const lien = (evenement.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!lien || !existe(lien.hash.slice(1))) return;
    evenement.preventDefault();
    afficher(lien.hash.slice(1));
  });

  // Flèches : verticales sur ordinateur, horizontales sur téléphone, on accepte les deux
  liste.addEventListener("keydown", (evenement) => {
    const index = onglets.indexOf(document.activeElement as HTMLAnchorElement);
    if (index === -1) return;
    const dernier = onglets.length - 1;
    const suivant = {
      ArrowDown: index === dernier ? 0 : index + 1,
      ArrowRight: index === dernier ? 0 : index + 1,
      ArrowUp: index === 0 ? dernier : index - 1,
      ArrowLeft: index === 0 ? dernier : index - 1,
      Home: 0,
      End: dernier,
    }[evenement.key];
    if (suivant === undefined) return;
    evenement.preventDefault();
    afficher(idDe(onglets[suivant]), { focus: true });
  });

  window.addEventListener("hashchange", () => afficher(location.hash.slice(1)));

  afficher(location.hash.slice(1));
}

initialiser();

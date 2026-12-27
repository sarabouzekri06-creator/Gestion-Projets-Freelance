/* =====================================================
   FREEBIRD - PAGE TÂCHES
   Les tâches sont stockées dans le localStorage avec la clé
   "freebird_taches" (la même que le dashboard).
   Chaque tâche est liée à un projet grâce au champ id_projet.
   Les projets viennent de la clé "freebird_projets"
   (page créée par votre binôme).
   ===================================================== */


/* =====================================================
   1. LOCALSTORAGE : lire et écrire
   ===================================================== */
const CLE_TACHES = "freebird_taches";
const CLE_PROJETS = "freebird_projets";

function lire(cle) {
  try {
    const texte = localStorage.getItem(cle);
    return texte ? JSON.parse(texte) : [];
  } catch (erreur) {
    return [];
  }
}

function ecrire(cle, tableau) {
  localStorage.setItem(cle, JSON.stringify(tableau));
}


/* =====================================================
   2. ÉLÉMENTS DE LA PAGE
   ===================================================== */
const listeTaches     = document.getElementById("liste-taches");
const messageVide     = document.getElementById("message-vide");
const compteur        = document.getElementById("compteur");
const alerteProjets   = document.getElementById("alerte-projets");
const boutonNouveau   = document.getElementById("btn-nouveau");

// Recherche et filtres
const champRecherche = document.getElementById("recherche");
const filtreProjet   = document.getElementById("filtre-projet");
const filtreStatut   = document.getElementById("filtre-statut");
const filtrePriorite = document.getElementById("filtre-priorite");

// Si la page est ouverte avec  taches.html?projet=3  on filtre sur le projet 3
// (la page Projets de votre binôme peut faire un lien comme ça)
let projetDansUrl = new URLSearchParams(window.location.search).get("projet");

// Pagination
const PAR_PAGE = 10;
let pageActuelle = 1;
const pagination = document.getElementById("pagination");


/* =====================================================
   3. PETITS OUTILS
   ===================================================== */

// Empêche d'injecter du HTML dans le tableau (sécurité)
function echapper(texte) {
  const div = document.createElement("div");
  div.textContent = texte;
  return div.innerHTML;
}

// Date du jour au format YYYY-MM-DD
function aujourdhui() {
  return new Date().toISOString().slice(0, 10);
}

// 2026-12-26 -> 26/12/2026
function formaterDate(date) {
  if (!date) return "—";
  const morceaux = date.split("-");
  return morceaux[2] + "/" + morceaux[1] + "/" + morceaux[0];
}

// Trouve le titre d'un projet à partir de son id
function titreProjet(idProjet, projets) {
  const projet = projets.find(function (p) { return p.id_projet === idProjet; });
  return projet ? projet.titre : null;
}


/* =====================================================
   4. REMPLIR LES LISTES DÉROULANTES DE PROJETS
   (le filtre du haut et le choix dans le formulaire)
   ===================================================== */
function remplirListesProjets() {
  const projets = lire(CLE_PROJETS);

  // On garde les choix actuels pour ne pas les perdre
  const choixFiltre = filtreProjet.value || (projetDansUrl || "");

  let optionsFiltre = '<option value="">Tous les projets</option>';

  for (const p of projets) {
    const option = '<option value="' + p.id_projet + '">' + echapper(p.titre) + "</option>";
    optionsFiltre += option;
  }

  filtreProjet.innerHTML = optionsFiltre;

  filtreProjet.value = choixFiltre;
  projetDansUrl = null;   // l'adresse n'est utilisée qu'une seule fois

  // S'il n'y a aucun projet : message d'alerte + bouton bloqué
  alerteProjets.hidden = projets.length > 0;
  boutonNouveau.disabled = projets.length === 0;
}


/* =====================================================
   5. AFFICHER LE TABLEAU
   ===================================================== */
function afficherTaches() {
  const taches = lire(CLE_TACHES);
  const projets = lire(CLE_PROJETS);
  const today = aujourdhui();

  // Valeurs des filtres
  const recherche = champRecherche.value.trim().toLowerCase();
  const projetChoisi = filtreProjet.value;
  const statutChoisi = filtreStatut.value;
  const prioriteChoisie = filtrePriorite.value;

  // On garde les tâches qui correspondent à tous les filtres
  const resultat = taches.filter(function (t) {
    if (projetChoisi !== "" && String(t.id_projet) !== projetChoisi) return false;
    if (statutChoisi !== "" && t.statut !== statutChoisi) return false;
    if (prioriteChoisie !== "" && t.priorite !== prioriteChoisie) return false;

    const texte = (t.titre + " " + (t.description || "")).toLowerCase();
    return texte.includes(recherche);
  });

  // Tri : échéance la plus proche en premier
  resultat.sort(function (a, b) {
    return (a.date_echeance || "").localeCompare(b.date_echeance || "");
  });

  // Pagination : on garde seulement les éléments de la page actuelle
  const nombrePages = Math.ceil(resultat.length / PAR_PAGE);
  if (pageActuelle > nombrePages) pageActuelle = nombrePages || 1;
  const debut = (pageActuelle - 1) * PAR_PAGE;
  const elementsPage = resultat.slice(debut, debut + PAR_PAGE);

  // On fabrique une ligne de tableau pour chaque tâche
  let html = "";
  for (const t of elementsPage) {
    const nomProjet = titreProjet(t.id_projet, projets);
    const enRetard = t.statut !== "Terminée" && t.date_echeance && t.date_echeance < today;

    html += "<tr>" +
      // Titre + description
      '<td class="' + (t.statut === "Terminée" ? "terminee" : "") + '">' +
        "<b>" + echapper(t.titre) + "</b>" +
        (t.description ? '<div class="description">' + echapper(t.description) + "</div>" : "") +
      "</td>" +
      // Projet
      "<td>" + (nomProjet !== null ? echapper(nomProjet) : '<span class="projet-supprime">Projet supprimé</span>') + "</td>" +
      // Dates
      "<td>" + formaterDate(t.date_debut) + "</td>" +
      '<td class="' + (enRetard ? "retard" : "") + '">' +
        formaterDate(t.date_echeance) + (enRetard ? " ⚠ en retard" : "") +
      "</td>" +
      // Priorité
      '<td><span class="etiquette ' + echapper((t.priorite || "").toLowerCase()) + '">' + echapper(t.priorite) + "</span></td>" +
      // Statut : liste déroulante pour changer rapidement
      "<td>" + listeStatut(t) + "</td>" +
      // Boutons
      "<td>" +
        '<button class="btn-petit btn-modifier" data-action="modifier" data-id="' + t.id_tache + '">Modifier</button>' +
        '<button class="btn-petit btn-supprimer" data-action="supprimer" data-id="' + t.id_tache + '">Supprimer</button>' +
      "</td>" +
    "</tr>";
  }
  listeTaches.innerHTML = html;

  compteur.textContent = resultat.length + " tâche(s) affichée(s) sur " + taches.length;
  messageVide.hidden = resultat.length > 0;

  afficherPagination(nombrePages);
}

// Fabrique la petite liste déroulante du statut d'une tâche
function listeStatut(tache) {
  const statuts = ["À faire", "En cours", "Terminée"];
  let html = '<select class="choix-statut" data-action="statut" data-id="' + tache.id_tache + '">';
  for (const s of statuts) {
    html += "<option" + (s === tache.statut ? " selected" : "") + ">" + s + "</option>";
  }
  return html + "</select>";
}


/* =====================================================
   8. CHANGER LE STATUT / SUPPRIMER
   ===================================================== */
function changerStatut(id, nouveauStatut) {
  const taches = lire(CLE_TACHES);
  for (const t of taches) {
    if (t.id_tache === id) t.statut = nouveauStatut;
  }
  ecrire(CLE_TACHES, taches);
  afficherTaches();
}

function supprimerTache(id) {
  if (!confirm("Voulez-vous vraiment supprimer cette tâche ?")) {
    return;
  }
  const taches = lire(CLE_TACHES).filter(function (t) {
    return t.id_tache !== id;
  });
  ecrire(CLE_TACHES, taches);
  afficherTaches();
}


// Boutons : Précédent, 1, 2, 3..., Suivant
function afficherPagination(nombrePages) {
  pagination.innerHTML = "";
  if (nombrePages === 0) return;

  function creerBouton(texte, page, desactive) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = texte;
    bouton.disabled = desactive;
    if (texte === page && page === pageActuelle) bouton.classList.add("active");
    bouton.addEventListener("click", function () {
      pageActuelle = page;
      afficherTaches();
    });
    pagination.appendChild(bouton);
  }

  creerBouton("Précédent", pageActuelle - 1, pageActuelle === 1);
  for (let i = 1; i <= nombrePages; i++) creerBouton(i, i, false);
  creerBouton("Suivant", pageActuelle + 1, pageActuelle === nombrePages);
}


/* =====================================================
   9. ÉVÉNEMENTS (clics, recherche...)
   ===================================================== */

// Bouton "+ Nouvelle tâche" (garde le projet filtré)
boutonNouveau.addEventListener("click", function () {
  window.location.href = "ajouterTache.html?projet=" + filtreProjet.value;
});

// Recherche et filtres : on réaffiche à chaque changement
champRecherche.addEventListener("input", revenirPage1);
filtreProjet.addEventListener("change", revenirPage1);
filtreStatut.addEventListener("change", revenirPage1);
filtrePriorite.addEventListener("change", revenirPage1);

// Clics sur "Modifier" et "Supprimer" dans le tableau
listeTaches.addEventListener("click", function (evenement) {
  const bouton = evenement.target.closest("button");
  if (!bouton) return;

  const id = Number(bouton.dataset.id);

  if (bouton.dataset.action === "modifier") {
    window.location.href = "modifierTache.html?id=" + id;
  }

  if (bouton.dataset.action === "supprimer") {
    supprimerTache(id);
  }
});

// Changement du statut depuis la liste déroulante du tableau
listeTaches.addEventListener("change", function (evenement) {
  const liste = evenement.target;
  if (liste.dataset.action === "statut") {
    changerStatut(Number(liste.dataset.id), liste.value);
  }
});

// Si les données changent dans un autre onglet, on met à jour
window.addEventListener("storage", function () {
  remplirListesProjets();
  afficherTaches();
});


// Un nouveau filtre ou une nouvelle recherche : retour à la page 1
function revenirPage1() {
  pageActuelle = 1;
  afficherTaches();
}


/* =====================================================
   10. DÉMARRAGE
   ===================================================== */
remplirListesProjets();
afficherTaches();

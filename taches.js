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
const zoneFormulaire  = document.getElementById("zone-formulaire");
const formulaire      = document.getElementById("formulaire");
const titreFormulaire = document.getElementById("titre-formulaire");
const messageErreur   = document.getElementById("message-erreur");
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

// Champs du formulaire
const champTitre       = document.getElementById("titre");
const champProjet      = document.getElementById("projet");
const champDateDebut   = document.getElementById("date_debut");
const champDateEcheance = document.getElementById("date_echeance");
const champStatut      = document.getElementById("statut");
const champPriorite    = document.getElementById("priorite");
const champDescription = document.getElementById("description");

// Si on modifie une tâche, on garde son id ici. Sinon : null (= nouvelle tâche)
let idEnModification = null;

// Si la page est ouverte avec  taches.html?projet=3  on filtre sur le projet 3
// (la page Projets de votre binôme peut faire un lien comme ça)
let projetDansUrl = new URLSearchParams(window.location.search).get("projet");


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

// Prochain identifiant = le plus grand id existant + 1
function prochainId(taches) {
  let max = 0;
  for (const t of taches) {
    if (t.id_tache > max) max = t.id_tache;
  }
  return max + 1;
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
  const choixForm = champProjet.value;

  let optionsFiltre = '<option value="">Tous les projets</option>';
  let optionsForm = '<option value="">-- Choisir un projet --</option>';

  for (const p of projets) {
    const option = '<option value="' + p.id_projet + '">' + echapper(p.titre) + "</option>";
    optionsFiltre += option;
    optionsForm += option;
  }

  filtreProjet.innerHTML = optionsFiltre;
  champProjet.innerHTML = optionsForm;

  filtreProjet.value = choixFiltre;
  champProjet.value = choixForm;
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

  // On fabrique une ligne de tableau pour chaque tâche
  let html = "";
  for (const t of resultat) {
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
   6. FORMULAIRE : ouvrir, fermer, remplir
   ===================================================== */
function ouvrirFormulaire(tache) {
  messageErreur.textContent = "";
  remplirListesProjets();

  if (tache) {
    // Modification : on remplit les champs avec les infos de la tâche
    idEnModification = tache.id_tache;
    titreFormulaire.textContent = "Modifier la tâche";
    champTitre.value        = tache.titre;
    champProjet.value       = tache.id_projet;
    champDateDebut.value    = tache.date_debut;
    champDateEcheance.value = tache.date_echeance;
    champStatut.value       = tache.statut;
    champPriorite.value     = tache.priorite;
    champDescription.value  = tache.description || "";
  } else {
    // Nouvelle tâche : champs vides
    idEnModification = null;
    titreFormulaire.textContent = "Nouvelle tâche";
    formulaire.reset();
    champDateDebut.value = aujourdhui();
    // Si on filtre déjà sur un projet, on le choisit d'office
    champProjet.value = filtreProjet.value;
  }

  zoneFormulaire.hidden = false;
  champTitre.focus();
  zoneFormulaire.scrollIntoView({ behavior: "smooth", block: "center" });
}

function fermerFormulaire() {
  zoneFormulaire.hidden = true;
  formulaire.reset();
  idEnModification = null;
  messageErreur.textContent = "";
}


/* =====================================================
   7. ENREGISTRER (ajout ou modification)
   ===================================================== */
formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();   // empêche le rechargement de la page

  // On récupère ce que l'utilisateur a écrit
  const titre        = champTitre.value.trim();
  const idProjet     = Number(champProjet.value);
  const dateDebut    = champDateDebut.value;
  const dateEcheance = champDateEcheance.value;

  // --- Vérifications ---
  if (titre === "") {
    messageErreur.textContent = "Le titre est obligatoire.";
    return;
  }
  if (champProjet.value === "") {
    messageErreur.textContent = "Choisissez un projet.";
    return;
  }
  if (dateDebut === "" || dateEcheance === "") {
    messageErreur.textContent = "Les dates de début et d'échéance sont obligatoires.";
    return;
  }
  if (dateEcheance < dateDebut) {
    messageErreur.textContent = "L'échéance ne peut pas être avant la date de début.";
    return;
  }

  const taches = lire(CLE_TACHES);

  // --- Enregistrement ---
  if (idEnModification === null) {
    // NOUVELLE tâche
    taches.push({
      id_tache: prochainId(taches),
      titre: titre,
      description: champDescription.value.trim(),
      id_projet: idProjet,
      date_debut: dateDebut,
      date_echeance: dateEcheance,
      statut: champStatut.value,
      priorite: champPriorite.value
    });
  } else {
    // MODIFICATION : on cherche la tâche et on change ses champs
    for (const t of taches) {
      if (t.id_tache === idEnModification) {
        t.titre = titre;
        t.description = champDescription.value.trim();
        t.id_projet = idProjet;
        t.date_debut = dateDebut;
        t.date_echeance = dateEcheance;
        t.statut = champStatut.value;
        t.priorite = champPriorite.value;
      }
    }
  }

  ecrire(CLE_TACHES, taches);
  fermerFormulaire();
  afficherTaches();
});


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


/* =====================================================
   9. ÉVÉNEMENTS (clics, recherche...)
   ===================================================== */

// Bouton "+ Nouvelle tâche"
boutonNouveau.addEventListener("click", function () {
  ouvrirFormulaire(null);
});

// Bouton "Annuler"
document.getElementById("btn-annuler").addEventListener("click", fermerFormulaire);

// Recherche et filtres : on réaffiche à chaque changement
champRecherche.addEventListener("input", afficherTaches);
filtreProjet.addEventListener("change", afficherTaches);
filtreStatut.addEventListener("change", afficherTaches);
filtrePriorite.addEventListener("change", afficherTaches);

// Clics sur "Modifier" et "Supprimer" dans le tableau
listeTaches.addEventListener("click", function (evenement) {
  const bouton = evenement.target.closest("button");
  if (!bouton) return;

  const id = Number(bouton.dataset.id);

  if (bouton.dataset.action === "modifier") {
    const tache = lire(CLE_TACHES).find(function (t) { return t.id_tache === id; });
    if (tache) ouvrirFormulaire(tache);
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


/* =====================================================
   10. DÉMARRAGE
   ===================================================== */
remplirListesProjets();
afficherTaches();

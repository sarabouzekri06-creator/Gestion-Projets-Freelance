/* Freebird - modifierTache.js */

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
   ÉLÉMENTS DE LA PAGE
   ===================================================== */
const formulaire      = document.getElementById("formulaire");
const messageErreur   = document.getElementById("message-erreur");

const champTitre       = document.getElementById("titre");
const champProjet      = document.getElementById("projet");
const champDateDebut   = document.getElementById("date_debut");
const champDateEcheance = document.getElementById("date_echeance");
const champStatut      = document.getElementById("statut");
const champPriorite    = document.getElementById("priorite");
const champDescription = document.getElementById("description");

// L'id est dans l'adresse (?id=3)
const params = new URLSearchParams(window.location.search);
const idEnModification = Number(params.get("id"));

document.getElementById("btn-annuler").addEventListener("click", function () {
  window.location.href = "taches.html";
});

/* =====================================================
   ENREGISTRER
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

  ecrire(CLE_TACHES, taches);
  window.location.href = "taches.html";
});

const projets = lire(CLE_PROJETS);
for (const p of projets) {
  champProjet.add(new Option(p.titre, p.id_projet));
}

// Sans projet, on ne peut pas enregistrer de tâche
document.getElementById("alerte-projets").hidden = projets.length > 0;
document.getElementById("btn-enregistrer").disabled = projets.length === 0;

const tache = lire(CLE_TACHES).find(function (t) { return t.id_tache === idEnModification; });

if (!tache) {
  window.location.href = "taches.html";
} else {
  champTitre.value        = tache.titre;
  champProjet.value       = tache.id_projet;
  champDateDebut.value    = tache.date_debut;
  champDateEcheance.value = tache.date_echeance;
  champStatut.value       = tache.statut;
  champPriorite.value     = tache.priorite;
  champDescription.value  = tache.description || "";
}

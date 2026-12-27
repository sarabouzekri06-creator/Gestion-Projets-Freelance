/* =====================================================
   FREEBIRD - PAGE CLIENTS
   Les clients sont stockés dans le localStorage,
   avec la clé "freebird_clients" (la même que le dashboard).
   ===================================================== */


/* =====================================================
   1. LOCALSTORAGE : lire et écrire
   ===================================================== */
const CLE_CLIENTS  = "freebird_clients";
const CLE_PROJETS  = "freebird_projets";
const CLE_FACTURES = "freebird_factures";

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
const listeClients   = document.getElementById("liste-clients");
const messageVide    = document.getElementById("message-vide");
const compteur       = document.getElementById("compteur");
const champRecherche = document.getElementById("recherche");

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
  if (!date) return "";
  const morceaux = date.split("-");
  return morceaux[2] + "/" + morceaux[1] + "/" + morceaux[0];
}

/* =====================================================
   4. AFFICHER LE TABLEAU
   ===================================================== */
function afficherClients() {
  const clients = lire(CLE_CLIENTS);
  const recherche = champRecherche.value.trim().toLowerCase();

  // Filtre : on garde les clients qui contiennent le texte recherché
  const resultat = clients.filter(function (c) {
    const texte = (c.nom + " " + c.entreprise + " " + c.email + " " +
                   c.telephone + " " + c.adresse).toLowerCase();
    return texte.includes(recherche);
  });

  // Pagination : on garde seulement les éléments de la page actuelle
  const nombrePages = Math.ceil(resultat.length / PAR_PAGE);
  if (pageActuelle > nombrePages) pageActuelle = nombrePages || 1;
  const debut = (pageActuelle - 1) * PAR_PAGE;
  const elementsPage = resultat.slice(debut, debut + PAR_PAGE);

  // On fabrique une ligne de tableau pour chaque client
  let html = "";
  for (const c of elementsPage) {
    html += "<tr>" +
              "<td><b>" + echapper(c.nom) + "</b></td>" +
              "<td>" + echapper(c.entreprise || "—") + "</td>" +
              "<td>" + echapper(c.email) + "</td>" +
              "<td>" + echapper(c.telephone) + "</td>" +
              "<td>" + echapper(c.adresse || "—") + "</td>" +
              "<td>" + formaterDate(c.date_creation) + "</td>" +
              "<td>" +
                '<button class="btn-petit btn-modifier" data-action="modifier" data-id="' + c.id_client + '">Modifier</button>' +
                '<button class="btn-petit btn-supprimer" data-action="supprimer" data-id="' + c.id_client + '">Supprimer</button>' +
              "</td>" +
            "</tr>";
  }
  listeClients.innerHTML = html;

  // Compteur et message "aucun client"
  compteur.textContent = resultat.length + " client(s) affiché(s) sur " + clients.length;
  messageVide.hidden = resultat.length > 0;

  afficherPagination(nombrePages);
}


/* =====================================================
   7. SUPPRIMER
   ===================================================== */
function supprimerClient(id) {
  // On ne supprime pas un client qui a encore des projets ou des factures
  const projets  = lire(CLE_PROJETS).filter(function (p) { return p.id_client === id; });
  const factures = lire(CLE_FACTURES).filter(function (f) { return f.id_client === id; });

  if (projets.length > 0 || factures.length > 0) {
    alert("Impossible de supprimer ce client : il a " + projets.length +
          " projet(s) et " + factures.length + " facture(s). Supprimez-les d'abord.");
    return;
  }

  if (!confirm("Voulez-vous vraiment supprimer ce client ?")) {
    return;
  }

  const clients = lire(CLE_CLIENTS).filter(function (c) {
    return c.id_client !== id;
  });
  ecrire(CLE_CLIENTS, clients);
  afficherClients();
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
      afficherClients();
    });
    pagination.appendChild(bouton);
  }

  creerBouton("Précédent", pageActuelle - 1, pageActuelle === 1);
  for (let i = 1; i <= nombrePages; i++) creerBouton(i, i, false);
  creerBouton("Suivant", pageActuelle + 1, pageActuelle === nombrePages);
}


/* =====================================================
   8. ÉVÉNEMENTS (clics, recherche...)
   ===================================================== */

// Bouton "+ Nouveau client"
document.getElementById("btn-nouveau").addEventListener("click", function () {
  window.location.href = "ajouterClient.html";
});

// Recherche : on réaffiche à chaque lettre tapée
champRecherche.addEventListener("input", revenirPage1);

// Clics sur "Modifier" et "Supprimer" dans le tableau
listeClients.addEventListener("click", function (evenement) {
  const bouton = evenement.target.closest("button");
  if (!bouton) return;

  const id = Number(bouton.dataset.id);

  if (bouton.dataset.action === "modifier") {
    window.location.href = "modifierClient.html?id=" + id;
  }

  if (bouton.dataset.action === "supprimer") {
    supprimerClient(id);
  }
});

// Si les données changent dans un autre onglet, on met à jour
window.addEventListener("storage", afficherClients);


// Un nouveau filtre ou une nouvelle recherche : retour à la page 1
function revenirPage1() {
  pageActuelle = 1;
  afficherClients();
}


/* =====================================================
   9. DÉMARRAGE
   ===================================================== */
afficherClients();

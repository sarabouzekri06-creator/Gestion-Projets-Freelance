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
const zoneFormulaire = document.getElementById("zone-formulaire");
const formulaire     = document.getElementById("formulaire");
const titreFormulaire = document.getElementById("titre-formulaire");
const messageErreur  = document.getElementById("message-erreur");
const listeClients   = document.getElementById("liste-clients");
const messageVide    = document.getElementById("message-vide");
const compteur       = document.getElementById("compteur");
const champRecherche = document.getElementById("recherche");

const champNom        = document.getElementById("nom");
const champEntreprise = document.getElementById("entreprise");
const champEmail      = document.getElementById("email");
const champTelephone  = document.getElementById("telephone");
const champAdresse    = document.getElementById("adresse");

// Si on modifie un client, on garde son id ici. Sinon : null (= nouveau client)
let idEnModification = null;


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

// Prochain identifiant = le plus grand id existant + 1
function prochainId(clients) {
  let max = 0;
  for (const c of clients) {
    if (c.id_client > max) max = c.id_client;
  }
  return max + 1;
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

  // On fabrique une ligne de tableau pour chaque client
  let html = "";
  for (const c of resultat) {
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
}


/* =====================================================
   5. FORMULAIRE : ouvrir, fermer, remplir
   ===================================================== */
function ouvrirFormulaire(client) {
  messageErreur.textContent = "";

  if (client) {
    // Modification : on remplit les champs avec les infos du client
    idEnModification = client.id_client;
    titreFormulaire.textContent = "Modifier le client";
    champNom.value        = client.nom;
    champEntreprise.value = client.entreprise || "";
    champEmail.value      = client.email;
    champTelephone.value  = client.telephone;
    champAdresse.value    = client.adresse || "";
  } else {
    // Nouveau client : champs vides
    idEnModification = null;
    titreFormulaire.textContent = "Nouveau client";
    formulaire.reset();
  }

  zoneFormulaire.hidden = false;
  champNom.focus();
  zoneFormulaire.scrollIntoView({ behavior: "smooth", block: "center" });
}

function fermerFormulaire() {
  zoneFormulaire.hidden = true;
  formulaire.reset();
  idEnModification = null;
  messageErreur.textContent = "";
}


/* =====================================================
   6. ENREGISTRER (ajout ou modification)
   ===================================================== */
formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();   // empêche le rechargement de la page

  // On récupère ce que l'utilisateur a écrit
  const nom        = champNom.value.trim();
  const entreprise = champEntreprise.value.trim();
  const email      = champEmail.value.trim();
  const telephone  = champTelephone.value.trim();
  const adresse    = champAdresse.value.trim();

  // --- Vérifications ---
  if (nom === "") {
    messageErreur.textContent = "Le nom est obligatoire.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    messageErreur.textContent = "L'adresse e-mail n'est pas valide.";
    return;
  }
  if (telephone === "") {
    messageErreur.textContent = "Le téléphone est obligatoire.";
    return;
  }

  const clients = lire(CLE_CLIENTS);

  // Deux clients ne doivent pas avoir le même e-mail
  const emailDejaUtilise = clients.some(function (c) {
    return c.email.toLowerCase() === email.toLowerCase() && c.id_client !== idEnModification;
  });
  if (emailDejaUtilise) {
    messageErreur.textContent = "Un client avec cet e-mail existe déjà.";
    return;
  }

  // --- Enregistrement ---
  if (idEnModification === null) {
    // NOUVEAU client
    clients.push({
      id_client: prochainId(clients),
      nom: nom,
      email: email,
      telephone: telephone,
      entreprise: entreprise,
      adresse: adresse,
      date_creation: aujourdhui()
    });
  } else {
    // MODIFICATION : on cherche le client et on change ses champs
    for (const c of clients) {
      if (c.id_client === idEnModification) {
        c.nom = nom;
        c.email = email;
        c.telephone = telephone;
        c.entreprise = entreprise;
        c.adresse = adresse;
      }
    }
  }

  ecrire(CLE_CLIENTS, clients);
  fermerFormulaire();
  afficherClients();
});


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


/* =====================================================
   8. ÉVÉNEMENTS (clics, recherche...)
   ===================================================== */

// Bouton "+ Nouveau client"
document.getElementById("btn-nouveau").addEventListener("click", function () {
  ouvrirFormulaire(null);
});

// Bouton "Annuler"
document.getElementById("btn-annuler").addEventListener("click", fermerFormulaire);

// Recherche : on réaffiche à chaque lettre tapée
champRecherche.addEventListener("input", afficherClients);

// Clics sur "Modifier" et "Supprimer" dans le tableau
listeClients.addEventListener("click", function (evenement) {
  const bouton = evenement.target.closest("button");
  if (!bouton) return;

  const id = Number(bouton.dataset.id);

  if (bouton.dataset.action === "modifier") {
    const client = lire(CLE_CLIENTS).find(function (c) { return c.id_client === id; });
    if (client) ouvrirFormulaire(client);
  }

  if (bouton.dataset.action === "supprimer") {
    supprimerClient(id);
  }
});

// Si les données changent dans un autre onglet, on met à jour
window.addEventListener("storage", afficherClients);


/* =====================================================
   9. DÉMARRAGE
   ===================================================== */
afficherClients();

/* Freebird - modifierClient.js */

const CLE_CLIENTS  = "freebird_clients";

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
const formulaire     = document.getElementById("formulaire");
const messageErreur  = document.getElementById("message-erreur");

const champNom        = document.getElementById("nom");
const champEntreprise = document.getElementById("entreprise");
const champEmail      = document.getElementById("email");
const champTelephone  = document.getElementById("telephone");
const champAdresse    = document.getElementById("adresse");

// L'id est dans l'adresse (?id=3)
const params = new URLSearchParams(window.location.search);
const idEnModification = Number(params.get("id"));

document.getElementById("btn-annuler").addEventListener("click", function () {
  window.location.href = "clients.html";
});

/* =====================================================
   ENREGISTRER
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

  ecrire(CLE_CLIENTS, clients);
  window.location.href = "clients.html";
});

const client = lire(CLE_CLIENTS).find(function (c) { return c.id_client === idEnModification; });

if (!client) {
  window.location.href = "clients.html";
} else {
  champNom.value        = client.nom;
  champEntreprise.value = client.entreprise || "";
  champEmail.value      = client.email;
  champTelephone.value  = client.telephone;
  champAdresse.value    = client.adresse || "";
}

/* Freebird - ajouterClient.js */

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

document.getElementById("btn-annuler").addEventListener("click", function () {
  window.location.href = "clients.html";
});

/* =====================================================
   PETITS OUTILS
   ===================================================== */

// Date du jour au format YYYY-MM-DD
function aujourdhui() {
  return new Date().toISOString().slice(0, 10);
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
    return c.email.toLowerCase() === email.toLowerCase();
  });
  if (emailDejaUtilise) {
    messageErreur.textContent = "Un client avec cet e-mail existe déjà.";
    return;
  }

  // --- Enregistrement ---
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

  ecrire(CLE_CLIENTS, clients);
  window.location.href = "clients.html";
});

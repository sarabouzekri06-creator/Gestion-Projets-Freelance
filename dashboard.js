/* =====================================================
   FREEBIRD - TABLEAU DE BORD
   Tout est en JavaScript simple (sans bibliothèque).
   Les données sont stockées dans le localStorage.
   ===================================================== */


/* =====================================================
   1. LOCALSTORAGE : lire et écrire les données
   Chaque entité a sa propre clé.
   Vos autres pages (clients, projets...) doivent utiliser
   les MÊMES clés pour que le dashboard se mette à jour.
   ===================================================== */
const CLES = {
  clients:   "freebird_clients",
  projets:   "freebird_projets",
  taches:    "freebird_taches",
  factures:  "freebird_factures",
  paiements: "freebird_paiements"
};

// Lire un tableau depuis le localStorage
function lire(cle) {
  try {
    const texte = localStorage.getItem(cle);
    return texte ? JSON.parse(texte) : [];
  } catch (erreur) {
    return [];
  }
}

// Écrire un tableau dans le localStorage
function ecrire(cle, tableau) {
  localStorage.setItem(cle, JSON.stringify(tableau));
}


/* =====================================================
   2. DONNÉES DE DÉMONSTRATION
   Créées une seule fois, si le localStorage est vide.
   ===================================================== */

// Donne une date au format YYYY-MM-DD (décalée de "n" jours par rapport à aujourd'hui)
function jour(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

function creerDonneesDemo() {

  ecrire(CLES.clients, [
    { id_client: 1, nom: "Sara Alaoui",   email: "sara@mail.com",  telephone: "0600000001", entreprise: "Atlas Design", adresse: "Casablanca", date_creation: jour(-200) },
    { id_client: 2, nom: "Youssef Idrissi", email: "youssef@mail.com", telephone: "0600000002", entreprise: "", adresse: "Rabat", date_creation: jour(-150) },
    { id_client: 3, nom: "Nadia Benali",  email: "nadia@mail.com", telephone: "0600000003", entreprise: "Sahara Tech", adresse: "Marrakech", date_creation: jour(-90) },
    { id_client: 4, nom: "Omar Tazi",     email: "omar@mail.com",  telephone: "0600000004", entreprise: "Tazi Market", adresse: "Tanger", date_creation: jour(-30) }
  ]);

  ecrire(CLES.projets, [
    { id_projet: 1, titre: "Site e-commerce",   description: "Refonte du site",     id_client: 1, budget: 12000, date_debut: jour(-170), date_fin: jour(-100), statut: "Terminé",    priorite: "Haute" },
    { id_projet: 2, titre: "Application mobile", description: "App de livraison",   id_client: 3, budget: 20000, date_debut: jour(-80),  date_fin: jour(30),   statut: "En cours",   priorite: "Haute" },
    { id_projet: 3, titre: "Logo et charte",     description: "Identité visuelle",  id_client: 2, budget: 4000,  date_debut: jour(-40),  date_fin: jour(10),   statut: "En cours",   priorite: "Moyenne" },
    { id_projet: 4, titre: "Site vitrine",       description: "Site de présentation", id_client: 4, budget: 6000, date_debut: jour(5),   date_fin: jour(60),   statut: "En attente", priorite: "Basse" },
    { id_projet: 5, titre: "Campagne réseaux",   description: "Contenu social media", id_client: 2, budget: 3000, date_debut: jour(-120), date_fin: jour(-90), statut: "Annulé",     priorite: "Basse" }
  ]);

  ecrire(CLES.taches, [
    { id_tache: 1,  titre: "Maquettes",         description: "", id_projet: 2, date_debut: jour(-80), date_echeance: jour(-60), statut: "Terminée", priorite: "Haute" },
    { id_tache: 2,  titre: "Écrans principaux", description: "", id_projet: 2, date_debut: jour(-55), date_echeance: jour(-20), statut: "Terminée", priorite: "Haute" },
    { id_tache: 3,  titre: "API de commandes",  description: "", id_projet: 2, date_debut: jour(-20), date_echeance: jour(15),  statut: "En cours", priorite: "Haute" },
    { id_tache: 4,  titre: "Tests et livraison", description: "", id_projet: 2, date_debut: jour(10), date_echeance: jour(30),  statut: "À faire",  priorite: "Moyenne" },
    { id_tache: 5,  titre: "Proposition de logos", description: "", id_projet: 3, date_debut: jour(-40), date_echeance: jour(-25), statut: "Terminée", priorite: "Haute" },
    { id_tache: 6,  titre: "Charte graphique",  description: "", id_projet: 3, date_debut: jour(-20), date_echeance: jour(8),   statut: "En cours", priorite: "Moyenne" },
    { id_tache: 7,  titre: "Cahier des charges", description: "", id_projet: 4, date_debut: jour(5),  date_echeance: jour(15),  statut: "À faire",  priorite: "Basse" },
    { id_tache: 8,  titre: "Choix de l'hébergeur", description: "", id_projet: 4, date_debut: jour(10), date_echeance: jour(20), statut: "À faire",  priorite: "Basse" },
    { id_tache: 9,  titre: "Page produits",     description: "", id_projet: 1, date_debut: jour(-160), date_echeance: jour(-130), statut: "Terminée", priorite: "Haute" },
    { id_tache: 10, titre: "Paiement en ligne", description: "", id_projet: 1, date_debut: jour(-130), date_echeance: jour(-105), statut: "Terminée", priorite: "Haute" }
  ]);

  ecrire(CLES.factures, [
    { id_facture: 1, numero_facture: "FB-001", id_client: 1, id_projet: 1, date_emission: jour(-150), date_echeance: jour(-120), montant_total: 6000,  statut: "Payée" },
    { id_facture: 2, numero_facture: "FB-002", id_client: 1, id_projet: 1, date_emission: jour(-100), date_echeance: jour(-70),  montant_total: 6000,  statut: "Payée" },
    { id_facture: 3, numero_facture: "FB-003", id_client: 3, id_projet: 2, date_emission: jour(-60),  date_echeance: jour(-30),  montant_total: 8000,  statut: "Payée" },
    { id_facture: 4, numero_facture: "FB-004", id_client: 3, id_projet: 2, date_emission: jour(-20),  date_echeance: jour(10),   montant_total: 6000,  statut: "Partiellement payée" },
    { id_facture: 5, numero_facture: "FB-005", id_client: 2, id_projet: 3, date_emission: jour(-35),  date_echeance: jour(-5),   montant_total: 2000,  statut: "En retard" },
    { id_facture: 6, numero_facture: "FB-006", id_client: 2, id_projet: 3, date_emission: jour(-2),   date_echeance: jour(28),   montant_total: 2000,  statut: "En attente" }
  ]);

  ecrire(CLES.paiements, [
    { id_paiement: 1, id_facture: 1, montant_paye: 6000, date_paiement: jour(-125), methode_paiement: "Virement",      statut: "Confirmé" },
    { id_paiement: 2, id_facture: 2, montant_paye: 6000, date_paiement: jour(-75),  methode_paiement: "Virement",      statut: "Confirmé" },
    { id_paiement: 3, id_facture: 3, montant_paye: 4000, date_paiement: jour(-50),  methode_paiement: "Carte bancaire", statut: "Confirmé" },
    { id_paiement: 4, id_facture: 3, montant_paye: 4000, date_paiement: jour(-33),  methode_paiement: "Virement",      statut: "Confirmé" },
    { id_paiement: 5, id_facture: 4, montant_paye: 3000, date_paiement: jour(-8),   methode_paiement: "Espèces",       statut: "Confirmé" },
    { id_paiement: 6, id_facture: 5, montant_paye: 500,  date_paiement: jour(-12),  methode_paiement: "Espèces",       statut: "En attente" },
    { id_paiement: 7, id_facture: 6, montant_paye: 1000, date_paiement: jour(-1),   methode_paiement: "Virement",      statut: "Refusé" }
  ]);
}

// On crée les données de démo seulement la toute première fois
function verifierDonnees() {
  if (localStorage.getItem(CLES.clients) === null) {
    creerDonneesDemo();
  }
}


/* =====================================================
   3. CALCULS (règles du document)
   ===================================================== */

// Total payé pour une facture (seulement les paiements "Confirmé")
function totalPayePourFacture(idFacture, paiements) {
  let total = 0;
  for (const p of paiements) {
    if (p.id_facture === idFacture && p.statut === "Confirmé") {
      total += p.montant_paye;
    }
  }
  return total;
}

// Statut d'une facture, calculé à partir des paiements et de la date d'échéance
function statutFacture(facture, paiements) {
  const paye = totalPayePourFacture(facture.id_facture, paiements);
  const reste = facture.montant_total - paye;
  const aujourdhui = new Date().toISOString().slice(0, 10);

  if (reste <= 0)                         return "Payée";
  if (facture.date_echeance < aujourdhui) return "En retard";
  if (paye > 0)                           return "Partiellement payée";
  return "En attente";
}

// Compter combien d'éléments ont chaque statut
// exemple : compter(projets, ["En cours", "Terminé"]) -> [2, 1]
function compter(liste, statuts) {
  return statuts.map(function (s) {
    return liste.filter(function (element) { return element.statut === s; }).length;
  });
}

// Écrire un montant : 12000 -> "12 000 DH"
function dh(montant) {
  return montant.toLocaleString("fr-FR") + " DH";
}

// Somme d'une liste de nombres
function somme(nombres) {
  return nombres.reduce(function (a, b) { return a + b; }, 0);
}


/* =====================================================
   4. COULEURS DES GRAPHIQUES
   ===================================================== */
const VERT   = "#16a34a";
const ORANGE = "#d97706";
const ROUGE  = "#e11d48";
const GRIS   = "#94a3b8";


/* =====================================================
   5. LES 6 CARTES
   ===================================================== */
function afficherCartes(clients, projets, taches, factures, paiements) {

  // Calculs
  const projetsEnCours = projets.filter(function (p) { return p.statut === "En cours"; }).length;
  const tachesTerminees = taches.filter(function (t) { return t.statut === "Terminée"; }).length;
  const tachesRestantes = taches.length - tachesTerminees;

  const totalFacture = somme(factures.map(function (f) { return f.montant_total; }));
  const totalEncaisse = somme(paiements
    .filter(function (p) { return p.statut === "Confirmé"; })
    .map(function (p) { return p.montant_paye; }));
  const resteAPayer = totalFacture - totalEncaisse;

  // Les 6 cartes : titre, valeur, détail, couleur de la bande
  const cartes = [
    { titre: "👥 Clients",           valeur: clients.length,        detail: "clients enregistrés",              couleur: "vert" },
    { titre: "📋 Projets en cours",  valeur: projetsEnCours,        detail: "sur " + projets.length + " projets au total", couleur: "rouge" },
    { titre: "✅ Tâches à terminer",  valeur: tachesRestantes,       detail: tachesTerminees + " tâches terminées",        couleur: "vert" },
    { titre: "🧾 Total facturé",     valeur: dh(totalFacture),      detail: factures.length + " factures émises",         couleur: "rouge" },
    { titre: "💰 Total encaissé",    valeur: dh(totalEncaisse),     detail: "paiements confirmés",              couleur: "vert" },
    { titre: "⏳ Reste à payer",     valeur: dh(resteAPayer),       detail: "montant encore dû par les clients", couleur: "rouge" }
  ];

  // On fabrique le HTML de chaque carte
  let html = "";
  for (const c of cartes) {
    html += '<div class="carte ' + (c.couleur === "rouge" ? "rouge" : "") + '">' +
              '<div class="titre">' + c.titre + '</div>' +
              '<div class="valeur">' + c.valeur + '</div>' +
              '<div class="detail">' + c.detail + '</div>' +
            '</div>';
  }
  document.getElementById("cartes").innerHTML = html;
}


/* =====================================================
   6. OUTILS POUR LES GRAPHIQUES
   ===================================================== */

// Donne une "belle" valeur max pour l'axe vertical (4 graduations entières)
function maxAxe(valeurMax) {
  const quart = Math.max(valeurMax, 1) / 4;
  const unite = Math.max(1, Math.pow(10, Math.floor(Math.log10(quart))));
  return Math.ceil(quart / unite) * unite * 4;
}

// Dessine le fond d'un graphique (lignes horizontales + chiffres à gauche)
// Retourne le code SVG de la grille
function dessinerGrille(L, H, mg, md, mh, mb, max) {
  let svg = "";
  for (let i = 0; i <= 4; i++) {
    const y = mh + (H - mh - mb) * (1 - i / 4);
    svg += '<line x1="' + mg + '" y1="' + y + '" x2="' + (L - md) + '" y2="' + y +
           '" stroke="#e5e7eb" stroke-width="1"/>';
    svg += '<text x="' + (mg - 6) + '" y="' + (y + 4) + '" text-anchor="end">' +
           (max * i / 4).toLocaleString("fr-FR") + '</text>';
  }
  return svg;
}

// Légende (liste avec une couleur, un nom et le nombre)
function legende(noms, valeurs, couleurs) {
  let html = '<ul class="legende">';
  for (let i = 0; i < noms.length; i++) {
    html += '<li><span class="point" style="background:' + couleurs[i] + '"></span>' +
            noms[i] + '<b>' + valeurs[i] + '</b></li>';
  }
  return html + '</ul>';
}


/* =====================================================
   7. GRAPHIQUE 1 : BARRES
   ===================================================== */
function graphiqueBarres(noms, valeurs, couleurs) {
  const L = 420, H = 250;                       // largeur et hauteur du dessin
  const mg = 40, md = 10, mh = 20, mb = 35;     // marges (gauche, droite, haut, bas)
  const max = maxAxe(Math.max.apply(null, valeurs));
  const zoneL = L - mg - md;
  const zoneH = H - mh - mb;
  const pas = zoneL / noms.length;              // place pour chaque barre
  const largeurBarre = Math.min(pas * 0.55, 60);

  let svg = '<svg viewBox="0 0 ' + L + ' ' + H + '" role="img" aria-label="Projets par statut">';
  svg += dessinerGrille(L, H, mg, md, mh, mb, max);

  for (let i = 0; i < noms.length; i++) {
    const hauteur = zoneH * valeurs[i] / max;
    const x = mg + pas * i + (pas - largeurBarre) / 2;
    const y = mh + zoneH - hauteur;

    // la barre (coins arrondis grâce à rx)
    svg += '<rect x="' + x + '" y="' + y + '" width="' + largeurBarre + '" height="' + hauteur +
           '" rx="4" fill="' + couleurs[i] + '"><title>' + noms[i] + " : " + valeurs[i] + '</title></rect>';
    // le chiffre au-dessus de la barre
    svg += '<text class="valeur-barre" x="' + (x + largeurBarre / 2) + '" y="' + (y - 6) +
           '" text-anchor="middle">' + valeurs[i] + '</text>';
    // le nom sous la barre
    svg += '<text x="' + (x + largeurBarre / 2) + '" y="' + (H - 12) +
           '" text-anchor="middle">' + noms[i] + '</text>';
  }

  svg += '</svg>';
  return svg;
}


/* =====================================================
   8. GRAPHIQUES 2 et 3 : DONUT et PIE (camembert)
   Même code : le donut a juste un trou au milieu.
   ===================================================== */
function graphiqueCirculaire(noms, valeurs, couleurs, estDonut) {
  const total = somme(valeurs);
  const centre = 100, rayon = 95;

  let svg = '<svg viewBox="0 0 200 200" role="img" aria-label="Graphique circulaire">';

  if (total === 0) {
    // Aucune donnée : un cercle gris
    svg += '<circle cx="100" cy="100" r="' + rayon + '" fill="#e5e7eb"/>';
  } else {
    let angle = -Math.PI / 2;   // on commence en haut

    for (let i = 0; i < valeurs.length; i++) {
      if (valeurs[i] === 0) continue;   // pas de part vide

      const part = valeurs[i] / total;
      const fin = angle + part * 2 * Math.PI;
      const titre = '<title>' + noms[i] + " : " + valeurs[i] + " (" + Math.round(part * 100) + " %)" + '</title>';

      if (part === 1) {
        // une seule part = cercle complet
        svg += '<circle cx="100" cy="100" r="' + rayon + '" fill="' + couleurs[i] + '">' + titre + '</circle>';
      } else {
        const x1 = centre + rayon * Math.cos(angle);
        const y1 = centre + rayon * Math.sin(angle);
        const x2 = centre + rayon * Math.cos(fin);
        const y2 = centre + rayon * Math.sin(fin);
        const grandArc = part > 0.5 ? 1 : 0;

        svg += '<path d="M ' + centre + ' ' + centre + ' L ' + x1 + ' ' + y1 +
               ' A ' + rayon + ' ' + rayon + ' 0 ' + grandArc + ' 1 ' + x2 + ' ' + y2 + ' Z"' +
               ' fill="' + couleurs[i] + '" stroke="#fff" stroke-width="2">' + titre + '</path>';
      }
      angle = fin;
    }
  }

  // Le donut : on ajoute un cercle blanc au milieu + le total
  if (estDonut) {
    svg += '<circle cx="100" cy="100" r="58" fill="#fff"/>';
    svg += '<text class="total-donut" x="100" y="102" text-anchor="middle">' + total + '</text>';
    svg += '<text class="petit" x="100" y="120" text-anchor="middle">au total</text>';
  }

  svg += '</svg>';
  return svg;
}

// Cercle + légende côte à côte
function blocCirculaire(noms, valeurs, couleurs, estDonut) {
  return '<div class="circulaire">' +
           graphiqueCirculaire(noms, valeurs, couleurs, estDonut) +
           legende(noms, valeurs, couleurs) +
         '</div>';
}


/* =====================================================
   9. GRAPHIQUE 4 : COURBE (paiements par mois)
   ===================================================== */
function graphiqueCourbe(noms, valeurs) {
  const L = 420, H = 250;
  const mg = 55, md = 15, mh = 20, mb = 35;
  const max = maxAxe(Math.max.apply(null, valeurs));
  const zoneL = L - mg - md;
  const zoneH = H - mh - mb;
  const pas = zoneL / (noms.length - 1);

  // Calcul des points (x, y)
  const points = valeurs.map(function (v, i) {
    return { x: mg + pas * i, y: mh + zoneH - zoneH * v / max };
  });

  let svg = '<svg viewBox="0 0 ' + L + ' ' + H + '" role="img" aria-label="Paiements par mois">';
  svg += dessinerGrille(L, H, mg, md, mh, mb, max);

  // La ligne qui relie les points
  const ligne = points.map(function (p) { return p.x + "," + p.y; }).join(" ");
  svg += '<polyline points="' + ligne + '" fill="none" stroke="' + VERT +
         '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';

  // Les points + les noms des mois
  for (let i = 0; i < points.length; i++) {
    svg += '<circle cx="' + points[i].x + '" cy="' + points[i].y + '" r="5" fill="' + VERT +
           '" stroke="#fff" stroke-width="2"><title>' + noms[i] + " : " + dh(valeurs[i]) + '</title></circle>';
    svg += '<text x="' + points[i].x + '" y="' + (H - 12) + '" text-anchor="middle">' + noms[i] + '</text>';
  }

  svg += '</svg>';
  return svg;
}

// Calcule le total des paiements confirmés pour chacun des 6 derniers mois
function paiementsParMois(paiements) {
  const noms = [];
  const cles = [];   // exemple : "2026-12"
  const totaux = [];

  const maintenant = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(maintenant.getFullYear(), maintenant.getMonth() - i, 1);
    const mois = String(d.getMonth() + 1).padStart(2, "0");
    cles.push(d.getFullYear() + "-" + mois);
    noms.push(d.toLocaleDateString("fr-FR", { month: "short" }));
    totaux.push(0);
  }

  for (const p of paiements) {
    if (p.statut !== "Confirmé") continue;
    const position = cles.indexOf(p.date_paiement.slice(0, 7));
    if (position !== -1) totaux[position] += p.montant_paye;
  }

  return { noms: noms, valeurs: totaux };
}


/* =====================================================
   10. TOUT AFFICHER
   ===================================================== */
function afficherTout() {

  // 1) On lit les données
  const clients   = lire(CLES.clients);
  const projets   = lire(CLES.projets);
  const taches    = lire(CLES.taches);
  const paiements = lire(CLES.paiements);

  // Le statut des factures est recalculé avec les règles du document
  const factures = lire(CLES.factures).map(function (f) {
    f.statut = statutFacture(f, paiements);
    return f;
  });

  // 2) Les cartes
  afficherCartes(clients, projets, taches, factures, paiements);

  // 3) Graphique en barres : projets par statut
  const statutsProjet = ["En attente", "En cours", "Terminé", "Annulé"];
  const couleursProjet = [GRIS, ORANGE, VERT, ROUGE];
  document.getElementById("graph-barres").innerHTML =
    graphiqueBarres(statutsProjet, compter(projets, statutsProjet), couleursProjet);

  // 4) Donut : factures par statut
  const statutsFacture = ["En attente", "Partiellement payée", "Payée", "En retard"];
  const couleursFacture = [GRIS, ORANGE, VERT, ROUGE];
  document.getElementById("graph-donut").innerHTML =
    blocCirculaire(statutsFacture, compter(factures, statutsFacture), couleursFacture, true);

  // 5) Pie : tâches par statut
  const statutsTache = ["À faire", "En cours", "Terminée"];
  const couleursTache = [GRIS, ORANGE, VERT];
  document.getElementById("graph-pie").innerHTML =
    blocCirculaire(statutsTache, compter(taches, statutsTache), couleursTache, false);

  // 6) Courbe : paiements reçus par mois
  const mois = paiementsParMois(paiements);
  document.getElementById("graph-ligne").innerHTML = graphiqueCourbe(mois.noms, mois.valeurs);
}


/* =====================================================
   11. DÉMARRAGE
   ===================================================== */

// Bouton "Réinitialiser" : efface tout et remet les données de démo
document.getElementById("btn-reset").addEventListener("click", function () {
  if (confirm("Remplacer toutes les données par les données de démonstration ?")) {
    for (const cle in CLES) {
      localStorage.removeItem(CLES[cle]);
    }
    creerDonneesDemo();
    afficherTout();
  }
});

// Si les données changent dans un autre onglet, on met à jour le dashboard
window.addEventListener("storage", afficherTout);

// Au chargement de la page
verifierDonnees();
afficherTout();

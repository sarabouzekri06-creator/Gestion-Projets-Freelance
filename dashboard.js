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
  clients:   "clients",
  projets:   "projets",
  taches:    "taches",
  factures:  "factures",
  paiements: "paiements"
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
// Les icônes des cartes (dessins SVG)
function icone(dessin) {
  return '<svg class="icone" viewBox="0 0 24 24">' + dessin + '</svg>';
}

const ICONES = {
  clients: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 2.5-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c3 0 5 2.2 5 5"/>',
  projets: '<path d="M3 6h6l2 2h10v11H3z"/>',
  taches: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  facture: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  argent: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
  attente: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};

function afficherCartes(clients, projets, taches, factures, paiements) {

  // Calculs
  const projetsEnCours = projets.filter(function (p) { return p.statut === "En cours"; }).length;
  const tachesTerminees = taches.filter(function (t) { return t.statut === "Terminée"; }).length;
  const tachesRestantes = taches.length - tachesTerminees;

  const totalFacture = somme(factures.map(function (f) { return f.montant_total; }));
  const totalEncaisse = somme(factures
  .filter(function (f) { return f.statut === "Payée"; })
  .map(function (f) { return f.montant_total; }));
  const resteAPayer = totalFacture - totalEncaisse;

  // Les 6 cartes : titre, valeur, détail, couleur de la bande
  const cartes = [
    { titre: icone(ICONES.clients) + "Clients",           valeur: clients.length,        detail: "clients enregistrés",              couleur: "vert" },
    { titre: icone(ICONES.projets) + "Projets en cours",  valeur: projetsEnCours,        detail: "sur " + projets.length + " projets au total", couleur: "rouge" },
    { titre: icone(ICONES.taches) + "Tâches à terminer",  valeur: tachesRestantes,       detail: tachesTerminees + " tâches terminées",        couleur: "vert" },
    { titre: icone(ICONES.facture) + "Total facturé",     valeur: dh(totalFacture),      detail: factures.length + " factures émises",         couleur: "rouge" },
    { titre: icone(ICONES.argent) + "Total encaissé",    valeur: dh(totalEncaisse),     detail: "factures payées",                 couleur: "vert" },
    { titre: icone(ICONES.attente) + "Reste à payer",     valeur: dh(resteAPayer),       detail: "montant encore dû par les clients", couleur: "rouge" }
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
   FILTRES DYNAMIQUES
   ===================================================== */

// Date au format "2026-12-27"
function texteDate(d) {
  const mois = String(d.getMonth() + 1).padStart(2, "0");
  const jour = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + mois + "-" + jour;
}

// Vrai si la date est dans la période choisie (jour, semaine, mois, année)
function dansPeriode(date, periode) {
  if (periode === "tout") return true;
  if (!date) return false;

  const aujourdhui = new Date();
  const texte = texteDate(aujourdhui);

  if (periode === "jour")  return date === texte;
  if (periode === "mois")  return date.slice(0, 7) === texte.slice(0, 7);
  if (periode === "annee") return date.slice(0, 4) === texte.slice(0, 4);

  // semaine : du lundi au dimanche
  const depuisLundi = (aujourdhui.getDay() + 6) % 7;
  const lundi = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate() - depuisLundi);
  const dimanche = new Date(lundi.getFullYear(), lundi.getMonth(), lundi.getDate() + 6);
  return date >= texteDate(lundi) && date <= texteDate(dimanche);
}


/* =====================================================
   10. TOUT AFFICHER
   ===================================================== */
function afficherTout() {

  // 1) On lit les données
  let clients     = lire(CLES.clients);
  let projets     = lire(CLES.projets);
  let taches      = lire(CLES.taches);
  let factures    = lire(CLES.factures);
  const paiements = lire(CLES.paiements);

  // Les choix de l'utilisateur
  const periode  = document.getElementById("filtre-periode").value;
  const priorite = document.getElementById("filtre-priorite").value;

  // La priorité d'une facture est celle de son projet
  const idsProjets = projets
    .filter(function (p) { return priorite === "toutes" || p.priorite === priorite; })
    .map(function (p) { return String(p.id_projet); });

  // Filtre par période
  clients  = clients.filter(function (c) { return dansPeriode(c.date_creation, periode); });
  projets  = projets.filter(function (p) { return dansPeriode(p.date_debut, periode); });
  taches   = taches.filter(function (t) { return dansPeriode(t.date_debut, periode); });
  factures = factures.filter(function (f) { return dansPeriode(f.date_emission, periode); });

  // Filtre par priorité (les clients n'ont pas de priorité)
  if (priorite !== "toutes") {
    projets  = projets.filter(function (p) { return p.priorite === priorite; });
    taches   = taches.filter(function (t) { return t.priorite === priorite; });
    factures = factures.filter(function (f) { return idsProjets.includes(String(f.id_projet)); });
  }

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
  const mois = paiementsParMois(factures
  .filter(function (f) { return f.statut === "Payée"; })
  .map(function (f) {
    return { statut: "Confirmé", date_paiement: f.date_emission, montant_paye: f.montant_total };
  }));
  document.getElementById("graph-ligne").innerHTML = graphiqueCourbe(mois.noms, mois.valeurs);
}


/* =====================================================
   11. DÉMARRAGE
   ===================================================== */

// Bouton "Réinitialiser" : recharge les données des fichiers JSON
document.getElementById("btn-reset")?.addEventListener("click", function () {
  if (confirm("Recharger les données de départ ?")) {
    for (const cle in CLES) {
      localStorage.removeItem(CLES[cle]);
    }
    window.location.reload();
  }
});

// Quand on change un filtre, les cartes et les graphiques se mettent à jour
document.getElementById("filtre-periode").addEventListener("change", afficherTout);
document.getElementById("filtre-priorite").addEventListener("change", afficherTout);

// Si les données changent dans un autre onglet, on met à jour le dashboard
window.addEventListener("storage", afficherTout);

// Au chargement de la page
afficherTout();
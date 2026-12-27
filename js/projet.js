const projetsTable = document.getElementById("projetsTable");
const emptyMessage = document.getElementById("emptyMessage");

const rechercheProjet = document.getElementById("rechercheProjet");
const filtreStatut = document.getElementById("filtreStatut");
const filtreClient = document.getElementById("filtreClient");
const triBudget = document.getElementById("triBudget");

let ordreTri = "croissant";

const precedent = document.getElementById("precedent");
const suivant = document.getElementById("suivant");
const numerosPages = document.getElementById("numerosPages");

const modalProjet = document.getElementById("modalProjet");
const fermerModal = document.getElementById("fermerModal");

let listeProjets = [];
let listeClients = [];

let pageActuelle = 1;
const nombreParPage = 10;


// 1. Récupérer les projets

async function getProjets() {

    let projets = localStorage.getItem("projets");

    if (projets != null) {
        return JSON.parse(projets);
    }

    const resp = await fetch("/Gestion-Projets-Freelance/data/projet.json");

    if (!resp.ok) {
        throw new Error("Erreur de chargement des projets");
    }

    projets = await resp.json();

    localStorage.setItem("projets", JSON.stringify(projets));

    return projets;
}


// 2. Récupérer les clients

async function getClients() {

    let clients = localStorage.getItem("clients");

    if (clients != null) {
        return JSON.parse(clients);
    }

    const resp = await fetch("/Gestion-Projets-Freelance/data/clients.json");

    if (!resp.ok) {
        throw new Error("Erreur de chargement des clients");
    }

    clients = await resp.json();

    localStorage.setItem("clients", JSON.stringify(clients));

    return clients;
}


// 3. Récupérer le nom du client

function trouverClient(idClient) {

    return listeClients.find(function(client) {
        return Number(client.id_client) === Number(idClient);
    });

}


// 4. Remplir le filtre des clients

function remplirFiltreClients() {

    listeClients.forEach(client => {

        const option = document.createElement("option");

        option.value = client.id_client;
        option.textContent = client.nom;

        filtreClient.appendChild(option);

    });

}


// 5. Afficher les projets

function afficherProjets() {

    const recherche = rechercheProjet.value.toLowerCase().trim();

    const statut = filtreStatut.value;
    const client = filtreClient.value;

    // Filtrer les projets

    let projetsFiltres = listeProjets.filter(projet => {

        const clientProjet = trouverClient(projet.id_client);

        const nomClient = clientProjet
            ? String(clientProjet.nom).toLowerCase()
            : "";

        const titre = String(projet.titre).toLowerCase();

        // Recherche par titre ou nom du client

        const rechercheValide =
            titre.includes(recherche) ||
            nomClient.includes(recherche);

        // Filtre par statut

        const statutValide =
            statut === "" || projet.statut === statut;

        // Filtre par client

        const clientValide =
            client === "" ||
            Number(projet.id_client) === Number(client);

        return rechercheValide &&
               statutValide &&
               clientValide;

    });

    // 6. Trier par budget

    if (ordreTri === "croissant") {

        projetsFiltres.sort((a, b) => {
            return Number(a.budget) - Number(b.budget);
        });

    } else {

        projetsFiltres.sort((a, b) => {
            return Number(b.budget) - Number(a.budget);
        });

    }

    // 7. Pagination

    const nombrePages = Math.ceil(projetsFiltres.length / nombreParPage);

    if (pageActuelle > nombrePages) {
        pageActuelle = nombrePages || 1;
    }

    const debut = (pageActuelle - 1) * nombreParPage;

    const projetsAffiches = projetsFiltres.slice(
        debut,
        debut + nombreParPage
    );

    // 8. Vider le tableau

    projetsTable.innerHTML = "";

    if (projetsFiltres.length === 0) {

        dire(emptyMessage, "aucun_projet");

    } else {

        delete emptyMessage.dataset.i18n;
        emptyMessage.textContent = "";

    }

    // 9. Afficher les projets dans le tableau

    projetsAffiches.forEach(projet => {

        const ligne = document.createElement("tr");

        const tdId = document.createElement("td");
        tdId.textContent = projet.id_projet;

        const tdTitre = document.createElement("td");
        tdTitre.textContent = projet.titre;

        const tdClient = document.createElement("td");

        const clientProjet = trouverClient(projet.id_client);

        if (clientProjet) {
            tdClient.textContent = clientProjet.nom;
        } else {
            dire(tdClient, "client_inconnu");
        }

        const tdBudget = document.createElement("td");
        tdBudget.textContent = projet.budget + " DH";

        const tdStatut = document.createElement("td");

const selectStatut = document.createElement("select");

["En attente", "En cours", "Terminé", "Annulé"].forEach(valeur => {

    const option = document.createElement("option");

    option.value = valeur;          // valeur enregistrée
    dire(option, CLES[valeur]);     // texte traduit

    selectStatut.appendChild(option);

});

selectStatut.value = projet.statut;

selectStatut.addEventListener("change", function() {

    projet.statut = selectStatut.value;

    localStorage.setItem("projets", JSON.stringify(listeProjets));

    afficherProjets();

    afficherMessage(t("projet_modifie"));

});

tdStatut.appendChild(selectStatut);

        // Boutons d'action

        const tdActions = document.createElement("td");

        // Bouton Voir

        const btnVoir = document.createElement("button");

        dire(btnVoir, "voir");

        btnVoir.addEventListener("click", function() {
            voirProjet(projet);
        });

        // Bouton Modifier

        const btnModifier = document.createElement("button");

        dire(btnModifier, "modifier");

        btnModifier.addEventListener("click", function() {

            window.location.href =
                "editProjet.html?id=" + projet.id_projet;

        });

        // Bouton Supprimer

        const btnSupprimer = document.createElement("button");

        dire(btnSupprimer, "supprimer");

        btnSupprimer.addEventListener("click", function() {

            supprimerProjet(projet.id_projet);

        });

        const btnAjouterTache = document.createElement("button");

        dire(btnAjouterTache, "tache");

        btnAjouterTache.addEventListener("click", function() {

            window.location.href =
                "../../ajouterTache.html?projet=" + projet.id_projet;

        });

        tdActions.append(btnVoir, btnModifier, btnSupprimer,btnAjouterTache);

        // Ajouter les cellules dans la ligne

        ligne.append(
            tdId,
            tdTitre,
            tdClient,
            tdBudget,
            tdStatut,
            tdActions
        );

        projetsTable.appendChild(ligne);

    });

    // 10. Afficher les numéros des pages

    numerosPages.innerHTML = "";

    for (let i = 1; i <= nombrePages; i++) {

        const btnPage = document.createElement("button");

        btnPage.textContent = i;

        if (i === pageActuelle) {
            btnPage.classList.add("active");
        }

        btnPage.addEventListener("click", function() {

            pageActuelle = i;

            afficherProjets();

        });

        numerosPages.appendChild(btnPage);

    }

    // Activer et désactiver les boutons

    precedent.disabled = pageActuelle === 1;

    suivant.disabled =
        pageActuelle === nombrePages || nombrePages === 0;

}


// 11. Supprimer un projet

async function supprimerProjet(id) {

    const confirmation = await demanderConfirmation(
        t("confirm_suppr")
    );

    if (!confirmation) {
        return;
    }

    listeProjets = listeProjets.filter(function(projet) {
        return Number(projet.id_projet) !== Number(id);
    });

    localStorage.setItem("projets", JSON.stringify(listeProjets));

    afficherProjets();

    afficherMessage(t("projet_supprime"));
}

// 12. Voir les détails d'un projet

function voirProjet(projet) {

    const clientProjet = trouverClient(projet.id_client);

    document.getElementById("detailId").textContent = projet.id_projet;

    document.getElementById("detailTitre").textContent = projet.titre;

    document.getElementById("detailDescription").textContent =
        projet.description;

    const detailClient = document.getElementById("detailClient");

    if (clientProjet) {
        delete detailClient.dataset.i18n;
        detailClient.textContent = clientProjet.nom;
    } else {
        dire(detailClient, "client_inconnu");
    }

    document.getElementById("detailBudget").textContent =
        projet.budget + " DH";

    document.getElementById("detailDebut").textContent =
        projet.date_debut;

    document.getElementById("detailFin").textContent =
        projet.date_fin;

    dire(document.getElementById("detailStatut"),
        CLES[projet.statut] || projet.statut);

    dire(document.getElementById("detailPriorite"),
        CLES[projet.priorite] || projet.priorite);

    modalProjet.style.display = "flex";

}


// 13. Fermer la fenêtre des détails

fermerModal.addEventListener("click", function() {

    modalProjet.style.display = "none";

});

const btnRetourner = document.getElementById("btnRetourner");

if (btnRetourner) {
    btnRetourner.addEventListener("click", function() {
        modalProjet.style.display = "none";
    });
}

modalProjet.addEventListener("click", function(event) {

    if (event.target === modalProjet) {
        modalProjet.style.display = "none";
    }

});


// 14. Recherche et filtres

rechercheProjet.addEventListener("input", function() {

    pageActuelle = 1;

    afficherProjets();

});

filtreStatut.addEventListener("change", function() {

    pageActuelle = 1;

    afficherProjets();

});

filtreClient.addEventListener("change", function() {

    pageActuelle = 1;

    afficherProjets();

});

triBudget.addEventListener("click", function() {

    if (ordreTri === "croissant") {
        ordreTri = "decroissant";
        dire(triBudget, "tri_desc");
    } else {
        ordreTri = "croissant";
        dire(triBudget, "tri_asc");
    }

    pageActuelle = 1;

    afficherProjets();

});


// 15. Pagination Previous

precedent.addEventListener("click", function() {

    if (pageActuelle > 1) {

        pageActuelle--;

        afficherProjets();

    }

});


// 16. Pagination Next

suivant.addEventListener("click", function() {

    pageActuelle++;

    afficherProjets();

});


// 17. Initialisation

async function initialiser() {

    try {

        listeProjets = await getProjets();

        listeClients = await getClients();

        remplirFiltreClients();

        afficherProjets();

    } catch (error) {

        console.error(error);

        dire(emptyMessage, "err_chargement");

    }

}

initialiser();

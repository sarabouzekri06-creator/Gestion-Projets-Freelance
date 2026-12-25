const projetsTable = document.getElementById("projetsTable");
const emptyMessage = document.getElementById("emptyMessage");

const rechercheProjet = document.getElementById("rechercheProjet");
const filtreStatut = document.getElementById("filtreStatut");
const filtreClient = document.getElementById("filtreClient");
const filtrePriorite = document.getElementById("filtrePriorite");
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
    const priorite = filtrePriorite.value;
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


        // Filtre par priorité

        const prioriteValide =
            priorite === "" || projet.priorite === priorite;


        // Filtre par client

        const clientValide =
            client === "" ||
            Number(projet.id_client) === Number(client);


        return rechercheValide &&
               statutValide &&
               prioriteValide &&
               clientValide;

    });


    // 6. Trier par budget

   // Trier par budget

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

        emptyMessage.textContent = "Aucun projet disponible.";

    } else {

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

        tdClient.textContent = clientProjet
            ? clientProjet.nom
            : "Client introuvable";

        const tdBudget = document.createElement("td");
        tdBudget.textContent = projet.budget + " DH";

        const tdStatut = document.createElement("td");
        tdStatut.textContent = projet.statut;


        // Boutons d'action

        const tdActions = document.createElement("td");


        // Bouton Voir

        const btnVoir = document.createElement("button");

        btnVoir.textContent = "Voir";

        btnVoir.addEventListener("click", function() {
            voirProjet(projet);
        });


        // Bouton Modifier

        const btnModifier = document.createElement("button");

        btnModifier.textContent = "Modifier";

        btnModifier.addEventListener("click", function() {

            window.location.href =
                "editProjet.html?id=" + projet.id_projet;

        });


        // Bouton Supprimer

        const btnSupprimer = document.createElement("button");

        btnSupprimer.textContent = "Supprimer";

        btnSupprimer.addEventListener("click", function() {

            supprimerProjet(projet.id_projet);

        });


        tdActions.append(btnVoir, btnModifier, btnSupprimer);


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

function supprimerProjet(id) {

    if (confirm("Voulez-vous vraiment supprimer ce projet ?")) {

        listeProjets = listeProjets.filter(projet => {

            return Number(projet.id_projet) !== Number(id);

        });

        localStorage.setItem(
            "projets",
            JSON.stringify(listeProjets)
        );

        afficherProjets();

    }

}


// 12. Voir les détails d'un projet

function voirProjet(projet) {

    const clientProjet = trouverClient(projet.id_client);

    document.getElementById("detailId").textContent = projet.id_projet;

    document.getElementById("detailTitre").textContent = projet.titre;

    document.getElementById("detailDescription").textContent =
        projet.description;

    document.getElementById("detailClient").textContent =
        clientProjet ? clientProjet.nom : "Client introuvable";

    document.getElementById("detailBudget").textContent =
        projet.budget + " DH";

    document.getElementById("detailDebut").textContent =
        projet.date_debut;

    document.getElementById("detailFin").textContent =
        projet.date_fin;

    document.getElementById("detailStatut").textContent =
        projet.statut;

    document.getElementById("detailPriorite").textContent =
        projet.priorite;

    modalProjet.style.display = "flex";

}


// 13. Fermer la fenêtre des détails

fermerModal.addEventListener("click", function() {

    modalProjet.style.display = "none";

});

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

filtrePriorite.addEventListener("change", function() {

    pageActuelle = 1;

    afficherProjets();

});

triBudget.addEventListener("click", function() {

    if (ordreTri === "croissant") {
        ordreTri = "decroissant";
        triBudget.textContent = "Budget ↓";
    } else {
        ordreTri = "croissant";
        triBudget.textContent = "Budget ↑";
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

        emptyMessage.textContent =
            "Erreur lors du chargement des projets ou des clients.";

    }

}

initialiser();
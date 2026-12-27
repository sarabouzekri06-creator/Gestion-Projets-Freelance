
const facturesTable = document.getElementById("facturesTable");
const emptyMessage = document.getElementById("emptyMessage");

const rechercheFacture = document.getElementById("rechercheFacture");
const filtreStatut = document.getElementById("filtreStatut");
const filtreClient = document.getElementById("filtreClient");

const precedent = document.getElementById("precedent");
const suivant = document.getElementById("suivant");
const numerosPages = document.getElementById("numerosPages");

const factureModal = document.getElementById("factureModal");
const fermerModal = document.getElementById("fermerModal");

let listeFactures = [];
let listeClients = [];
let listeProjets = [];

let pageActuelle = 1;
const nombreParPage = 10;

let ordreTri = {
    numero: "croissant",
    client: "croissant",
    montant: "croissant"
};

let triActuel = "";


// CHARGER LES FACTURES

async function getFactures() {

    let factures = localStorage.getItem("factures");

    if (factures !== null) {
        return JSON.parse(factures);
    }

    const response = await fetch("/Gestion-Projets-Freelance/data/facture.json");

    if (!response.ok) {
        throw new Error("Erreur de chargement des factures");
    }

    factures = await response.json();

    localStorage.setItem("factures", JSON.stringify(factures));

    return factures;
}


// CHARGER LES CLIENTS

async function getClients() {

    let clients = localStorage.getItem("clients");

    if (clients !== null) {
        return JSON.parse(clients);
    }

    const response = await fetch("/Gestion-Projets-Freelance/data/clients.json");

    if (!response.ok) {
        throw new Error("Erreur de chargement des clients");
    }

    clients = await response.json();

    localStorage.setItem("clients", JSON.stringify(clients));

    return clients;
}


// CHARGER LES PROJETS

async function getProjets() {

    let projets = localStorage.getItem("projets");

    if (projets !== null) {
        return JSON.parse(projets);
    }

    const response = await fetch("/Gestion-Projets-Freelance/data/projet.json");

    if (!response.ok) {
        throw new Error("Erreur de chargement des projets");
    }

    projets = await response.json();

    localStorage.setItem("projets", JSON.stringify(projets));

    return projets;
}


// TROUVER UN CLIENT

function trouverClient(idClient) {

    return listeClients.find(function(client) {
        return Number(client.id_client) === Number(idClient);
    });
}


// TROUVER UN PROJET

function trouverProjet(idProjet) {

    return listeProjets.find(function(projet) {
        return Number(projet.id_projet) === Number(idProjet);
    });
}


// REMPLIR LE FILTRE CLIENT

function remplirFiltreClients() {

    listeClients.forEach(function(client) {

        const option = document.createElement("option");

        option.value = client.id_client;
        option.textContent = client.nom;

        filtreClient.append(option);

    });

}


// AFFICHER LES FACTURES

function afficherFactures() {

    let recherche = rechercheFacture.value.toLowerCase().trim();

    let statut = filtreStatut.value;
    let clientSelectionne = filtreClient.value;


    // RECHERCHE ET FILTRES

    let facturesFiltrees = listeFactures.filter(function(facture) {

        const client = trouverClient(facture.id_client);
        const projet = trouverProjet(facture.id_projet);

        const nomClient = client ? client.nom.toLowerCase() : "";
        const titreProjet = projet ? projet.titre.toLowerCase() : "";

        const rechercheCorrespond =
            facture.numero_facture.toLowerCase().includes(recherche) ||
            nomClient.includes(recherche) ||
            titreProjet.includes(recherche);

        const statutCorrespond =
            statut === "" || facture.statut === statut;

        const clientCorrespond =
            clientSelectionne === "" ||
            Number(facture.id_client) === Number(clientSelectionne);

        return rechercheCorrespond &&
               statutCorrespond &&
               clientCorrespond;

    });


    // TRI

    if (triActuel === "numero") {

        facturesFiltrees.sort(function(a, b) {

            if (ordreTri.numero === "croissant") {
                return a.numero_facture.localeCompare(b.numero_facture);
            }

            return b.numero_facture.localeCompare(a.numero_facture);

        });

    }

    if (triActuel === "client") {

        facturesFiltrees.sort(function(a, b) {

            const clientA = trouverClient(a.id_client);
            const clientB = trouverClient(b.id_client);

            const nomA = clientA ? clientA.nom : "";
            const nomB = clientB ? clientB.nom : "";

            if (ordreTri.client === "croissant") {
                return nomA.localeCompare(nomB);
            }

            return nomB.localeCompare(nomA);

        });

    }

    if (triActuel === "montant") {

        facturesFiltrees.sort(function(a, b) {

            if (ordreTri.montant === "croissant") {
                return Number(a.montant_total) - Number(b.montant_total);
            }

            return Number(b.montant_total) - Number(a.montant_total);

        });

    }


    // PAGINATION

    const nombrePages = Math.ceil(facturesFiltrees.length / nombreParPage);

    if (pageActuelle > nombrePages && nombrePages > 0) {
        pageActuelle = nombrePages;
    }

    const debut = (pageActuelle - 1) * nombreParPage;

    const facturesPage = facturesFiltrees.slice(
        debut,
        debut + nombreParPage
    );


    // AFFICHAGE

    facturesTable.innerHTML = "";

    if (facturesPage.length === 0) {

        emptyMessage.textContent = "Aucune facture trouvée.";

    } else {

        emptyMessage.textContent = "";

    }


    facturesPage.forEach(function(facture) {

        const client = trouverClient(facture.id_client);
        const projet = trouverProjet(facture.id_projet);

        const ligne = document.createElement("tr");


        // NUMERO

        const tdNumero = document.createElement("td");
        tdNumero.textContent = facture.numero_facture;


        // CLIENT

        const tdClient = document.createElement("td");
        tdClient.textContent = client ? client.nom : "Client inconnu";


        // PROJET

        const tdProjet = document.createElement("td");
        tdProjet.textContent = projet ? projet.titre : "Projet inconnu";


        // MONTANT

        const tdMontant = document.createElement("td");
        tdMontant.textContent = facture.montant_total + " DH";


        // DATE EMISSION

        const tdEmission = document.createElement("td");
        tdEmission.textContent = facture.date_emission;


        // STATUT

        // STATUT MODIFIABLE
const tdStatut = document.createElement("td");

const selectStatut = document.createElement("select");

const statuts = [
    "En attente",
    "Payée",
    "Partiellement payée",
    "En retard"
];

statuts.forEach(function(statut) {
    const option = document.createElement("option");

    option.value = statut;
    option.textContent = statut;

    if (facture.statut === statut) {
        option.selected = true;
    }

    selectStatut.append(option);
});

selectStatut.addEventListener("change", function() {

    facture.statut = selectStatut.value;

    localStorage.setItem(
        "factures",
        JSON.stringify(listeFactures)
    );

});

tdStatut.append(selectStatut);


        // ACTIONS

        const tdActions = document.createElement("td");


        // BOUTON VOIR

        const btnVoir = document.createElement("button");
        btnVoir.textContent = "Voir";

        btnVoir.addEventListener("click", function() {
            voirFacture(facture);
        });


        // BOUTON MODIFIER

        const btnModifier = document.createElement("button");
        btnModifier.textContent = "Modifier";

        btnModifier.addEventListener("click", function() {

            window.location.href =
                "editFacture.html?id=" + facture.id_facture;

        });


        // BOUTON SUPPRIMER

        const btnSupprimer = document.createElement("button");
        btnSupprimer.textContent = "Supprimer";

        btnSupprimer.addEventListener("click", function() {

            supprimerFacture(facture.id_facture);

        });


        // BOUTON CSV
        const btnCsv = document.createElement("button");
        btnCsv.textContent = "CSV";

        btnCsv.addEventListener("click", function() {
            exporterFacture(facture);
        });


        tdActions.append(btnVoir, btnModifier, btnSupprimer, btnCsv);

        ligne.append(
            tdNumero,
            tdClient,
            tdProjet,
            tdMontant,
            tdEmission,
            tdStatut,
            tdActions
        );

        facturesTable.append(ligne);

    });


    afficherPagination(nombrePages);

}


// AFFICHER LA PAGINATION

function afficherPagination(nombrePages) {

    numerosPages.innerHTML = "";

    for (let i = 1; i <= nombrePages; i++) {

        const bouton = document.createElement("button");

        bouton.textContent = i;

        if (i === pageActuelle) {
            bouton.classList.add("active");
        }

        bouton.addEventListener("click", function() {

            pageActuelle = i;
            afficherFactures();

        });

        numerosPages.append(bouton);

    }

    precedent.disabled = pageActuelle <= 1;
    suivant.disabled = pageActuelle >= nombrePages || nombrePages === 0;

}


// VOIR LES DETAILS D'UNE FACTURE

function voirFacture(facture) {

    const client = trouverClient(facture.id_client);
    const projet = trouverProjet(facture.id_projet);

    document.getElementById("voirNumero").textContent =
        facture.numero_facture;

    document.getElementById("voirEmission").textContent =
        facture.date_emission;

    document.getElementById("voirEcheance").textContent =
        facture.date_echeance;

    document.getElementById("voirClient").textContent =
        client ? client.nom : "Client inconnu";

    document.getElementById("voirEmail").textContent =
        client ? client.email || "" : "";

    document.getElementById("voirTelephone").textContent =
        client ? client.telephone || "" : "";

    document.getElementById("voirProjet").textContent =
        projet ? projet.titre : "Projet inconnu";

    document.getElementById("voirDescription").textContent =
        projet ? projet.description || "" : "";

    document.getElementById("voirMontant").textContent =
        facture.montant_total + " DH";

    document.getElementById("voirStatut").textContent =
        facture.statut;

    factureModal.classList.add("active");

}


// FERMER LA MODALE

fermerModal.addEventListener("click", function() {

    factureModal.classList.remove("active");

});


const btnRetourner = document.getElementById("btnRetourner");

if (btnRetourner) {
    btnRetourner.addEventListener("click", function() {
        factureModal.classList.remove("active");
    });
}



// SUPPRIMER UNE FACTURE

async function supprimerFacture(id) {

    const confirmation = await demanderConfirmation(
        "Voulez-vous vraiment supprimer cette facture ?"
    );

    if (!confirmation) {
        return;
    }

    listeFactures = listeFactures.filter(function(facture) {
        return Number(facture.id_facture) !== Number(id);
    });

    localStorage.setItem("factures", JSON.stringify(listeFactures));

    afficherFactures();

    afficherMessage("Facture supprimée avec succès !");
}


// RECHERCHE

rechercheFacture.addEventListener("input", function() {

    pageActuelle = 1;
    afficherFactures();

});


// FILTRE STATUT

filtreStatut.addEventListener("change", function() {

    pageActuelle = 1;
    afficherFactures();

});


// FILTRE CLIENT

filtreClient.addEventListener("change", function() {

    pageActuelle = 1;
    afficherFactures();

});


// TRI EN CLIQUANT SUR LES TH

document.querySelectorAll("th[data-sort]").forEach(function(th) {

    th.addEventListener("click", function() {

        const type = th.dataset.sort;

        if (ordreTri[type] === "croissant") {

            ordreTri[type] = "decroissant";
            th.textContent = th.textContent.replace("↑", "↓").replace("↕", "↓");

        } else {

            ordreTri[type] = "croissant";
            th.textContent = th.textContent.replace("↓", "↑").replace("↕", "↑");

        }

        triActuel = type;
        pageActuelle = 1;

        afficherFactures();

    });

});


// BOUTON PRECEDENT

precedent.addEventListener("click", function() {

    if (pageActuelle > 1) {

        pageActuelle--;
        afficherFactures();

    }

});


// BOUTON SUIVANT

suivant.addEventListener("click", function() {

    pageActuelle++;
    afficherFactures();

});


// EXPORTER UNE FACTURE EN CSV

function exporterFacture(facture) {

    const client = trouverClient(facture.id_client);
    const projet = trouverProjet(facture.id_projet);

    const lignes = [
        ["Numéro", "Client", "Email", "Téléphone", "Projet", "Montant (DH)",
         "Date d'émission", "Date d'échéance", "Statut"],
        [facture.numero_facture,
         client ? client.nom : "", client ? client.email : "", client ? client.telephone : "",
         projet ? projet.titre : "", facture.montant_total,
         facture.date_emission, facture.date_echeance, facture.statut]
    ];

    // point-virgule pour Excel en français
    const csv = lignes.map(function(ligne) {
        return ligne.map(function(valeur) {
            return '"' + String(valeur ?? "").replace(/"/g, '""') + '"';
        }).join(";");
    }).join("\r\n");

    // \uFEFF : pour les accents et l'arabe
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const lien = document.createElement("a");
    lien.href = URL.createObjectURL(blob);
    lien.download = facture.numero_facture + ".csv";
    lien.click();
    URL.revokeObjectURL(lien.href);
}


// INITIALISATION

async function initialiser() {

    try {

        listeFactures = await getFactures();
        listeClients = await getClients();
        listeProjets = await getProjets();

        remplirFiltreClients();

        afficherFactures();

    } catch (error) {

        console.log(error);
        emptyMessage.textContent = "Erreur lors du chargement des données.";

    }

}

initialiser();

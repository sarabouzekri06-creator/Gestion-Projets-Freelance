
const factureForm = document.getElementById("factureForm");
const errorMessage = document.getElementById("errorMessage");

// Recuperer les factures
async function getFacture() {
    let factures = localStorage.getItem("factures");

    if (factures != null) {
        return JSON.parse(factures);
    }

    const resp = await fetch("/Gestion-Projets-Freelance/data/facture.json");

    if (!resp.ok) {
        throw new Error("Erreur de chargement des factures");
    }

    factures = await resp.json();
    localStorage.setItem("factures", JSON.stringify(factures));

    return factures;
}

// Recuperer les clients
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

// Recuperer les projets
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

// Recuperer l'ID de la facture depuis l'URL
const id = Number(window.location.search.split("=")[1]);

// Charger les listes des clients et des projets
async function chargerListes() {
    const clients = await getClients();
    const projets = await getProjets();

    const clientSelect = document.getElementById("id_client");
    const projetSelect = document.getElementById("id_projet");

    clients.forEach(client => {
        const option = document.createElement("option");
        option.value = client.id_client;
        option.textContent = client.nom;
        clientSelect.appendChild(option);
    });

    projets.forEach(projet => {
        const option = document.createElement("option");
        option.value = projet.id_projet;
        option.textContent = projet.titre;
        projetSelect.appendChild(option);
    });
}

// Afficher les informations de la facture
async function afficherFacture() {
    try {
        await chargerListes();

        const factures = await getFacture();

        const facture = factures.find(f =>
            Number(f.id_facture) === id
        );

        if (!facture) {
            afficherMessage("Facture introuvable.", "error");
            return;
        }

        document.getElementById("numero_facture").value = facture.numero_facture;
        document.getElementById("id_client").value = facture.id_client;
        document.getElementById("id_projet").value = facture.id_projet;
        document.getElementById("date_emission").value = facture.date_emission;
        document.getElementById("date_echeance").value = facture.date_echeance;
        document.getElementById("montant_total").value = facture.montant_total;
        document.getElementById("statut").value = facture.statut;

    } catch (error) {
        console.error(error);
        afficherMessage("Erreur lors du chargement de la facture.", "error");
    }
}

// Modifier la facture
async function modifierFacture() {

    const numero_facture = document.getElementById("numero_facture").value;
    const id_client = Number(document.getElementById("id_client").value);
    const id_projet = Number(document.getElementById("id_projet").value);
    const date_emission = document.getElementById("date_emission").value;
    const date_echeance = document.getElementById("date_echeance").value;
    const montant_total = Number(document.getElementById("montant_total").value);
    const statut = document.getElementById("statut").value;

    // Vérifier les dates
    if (date_echeance < date_emission) {
        afficherMessage(
            "La date d'échéance doit être après la date d'émission.",
            "error"
        );
        return;
    }

    const factures = await getFacture();

    const index = factures.findIndex(f =>
        Number(f.id_facture) === id
    );

    if (index === -1) {
        afficherMessage("Facture introuvable.", "error");
        return;
    }

    factures[index] = {
        ...factures[index],
        numero_facture: numero_facture,
        id_client: id_client,
        id_projet: id_projet,
        date_emission: date_emission,
        date_echeance: date_echeance,
        montant_total: montant_total,
        statut: statut
    };

    // Enregistrer dans localStorage
    localStorage.setItem("factures", JSON.stringify(factures));

    // Afficher le message de succès
    afficherMessage("Facture modifiée avec succès !");

    // Redirection vers la liste
    setTimeout(function() {
        window.location.href = "listFacture.html";
    }, 1500);
}

// Charger les informations au démarrage
afficherFacture();

// Evenement du formulaire
factureForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    try {
        await modifierFacture();
    } catch (error) {
        console.error(error);
        afficherMessage("Erreur lors de la modification de la facture.", "error");
    }
});

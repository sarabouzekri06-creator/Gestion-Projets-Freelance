
const factureForm = document.getElementById("factureForm");
const errorMessage = document.getElementById("errorMessage");

const clientSelect = document.getElementById("id_client");
const projetSelect = document.getElementById("id_projet");


// Charger les clients
async function getClients() {

    let clients = localStorage.getItem("clients");

    if (clients != null) {
        return JSON.parse(clients);
    }

    const resp = await fetch("/Gestion-Projets-Freelance/data/clients.json");

    if (resp.ok) {
        clients = await resp.json();

        localStorage.setItem("clients", JSON.stringify(clients));

        return clients;
    } else {
        throw new Error("Erreur de chargement des clients");
    }
}


// Charger les projets
async function getProjets() {

    let projets = localStorage.getItem("projets");

    if (projets != null) {
        return JSON.parse(projets);
    }

    const resp = await fetch("/Gestion-Projets-Freelance/data/projet.json");

    if (resp.ok) {
        projets = await resp.json();

        localStorage.setItem("projets", JSON.stringify(projets));

        return projets;
    } else {
        throw new Error("Erreur de chargement des projets");
    }
}


// Charger les factures
async function getFacture() {

    let factures = localStorage.getItem("factures");

    if (factures != null) {
        return JSON.parse(factures);
    }

    const resp = await fetch("/Gestion-Projets-Freelance/data/facture.json");

    if (resp.ok) {
        factures = await resp.json();

        localStorage.setItem("factures", JSON.stringify(factures));

        return factures;
    } else {
        throw new Error("Erreur de chargement des factures");
    }
}


// Remplir la liste des clients et des projets
async function chargerListes() {

    try {

        const clients = await getClients();
        const projets = await getProjets();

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

    } catch (error) {

        console.log(error);
        afficherMessage("Erreur lors du chargement des clients et projets.", "error");

    }
}


// Ajouter une facture
factureForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    try {

        let factures = await getFacture();

        // Générer le nouvel ID
        let nouvelId = 1;

        if (factures.length > 0) {
            nouvelId = Math.max(...factures.map(f => Number(f.id_facture))) + 1;
        }

        // Récupérer les valeurs du formulaire
        const numero = document.getElementById("numero_facture").value.trim();
        const idClient = Number(clientSelect.value);
        const idProjet = Number(projetSelect.value);
        const dateEmission = document.getElementById("date_emission").value;
        const dateEcheance = document.getElementById("date_echeance").value;
        const montant = Number(document.getElementById("montant_total").value);
        const statut = document.getElementById("statut").value;


        // Vérifier les dates
        if (dateEcheance < dateEmission) {
            afficherMessage("La date d'échéance doit être après la date d'émission.", "error");
            return;
        }

        // Créer la nouvelle facture
        const nouvelleFacture = {
            id_facture: nouvelId,
            numero_facture: numero,
            id_client: idClient,
            id_projet: idProjet,
            date_emission: dateEmission,
            date_echeance: dateEcheance,
            montant_total: montant,
            statut: statut
        };

        // Ajouter la facture au tableau
        factures.push(nouvelleFacture);

        // Enregistrer dans localStorage
        localStorage.setItem("factures", JSON.stringify(factures));

        // Afficher le message de succès
        afficherMessage("Facture ajoutée avec succès !");

        // Redirection vers la liste
        setTimeout(function() {
            window.location.href = "listFacture.html";
        }, 1500);

    } catch (error) {

        console.log(error);
        afficherMessage("Erreur lors de l'ajout de la facture.", "error");

    }

});


// Appeler la fonction pour remplir les listes
chargerListes();

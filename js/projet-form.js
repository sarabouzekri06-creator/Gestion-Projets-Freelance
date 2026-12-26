const projetForm = document.getElementById("projetForm");
const errorMessage = document.getElementById("errorMessage");


// Récupérer les projets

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



// Récupérer les clients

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


// Remplir la liste des clients

async function remplirClients() {

    const clients = await getClients();

    const selectClient = document.getElementById("id_client");

    clients.forEach(client => {

        const option = document.createElement("option");

        option.value = client.id_client;
        option.textContent = client.nom;

        selectClient.appendChild(option);

    });

}


// Ajouter un projet

async function ajouterProjet() {

    delete errorMessage.dataset.i18n;
    errorMessage.textContent = "";

    const titre = document.getElementById("titre").value;
    const description = document.getElementById("description").value;
    const id_client = document.getElementById("id_client").value;
    const budget = document.getElementById("budget").value;
    const date_debut = document.getElementById("date_debut").value;
    const date_fin = document.getElementById("date_fin").value;
    const statut = document.getElementById("statut").value;
    const priorite = document.getElementById("priorite").value;

    // Vérifier les dates

    if (date_debut > date_fin) {

        dire(errorMessage, "date_invalide");

        return false;
    }

    const projets = await getProjets();

    // Générer un nouvel ID

    let nouvelId = 1;

    if (projets.length > 0) {

        nouvelId = Math.max(
            ...projets.map(p => Number(p.id_projet))
        ) + 1;

    }

    // Créer le nouveau projet

    const nvprojet = {

        id_projet: nouvelId,
        titre: titre,
        description: description,
        id_client: Number(id_client),
        budget: Number(budget),
        date_debut: date_debut,
        date_fin: date_fin,
        statut: statut,
        priorite: priorite

    };

    // Ajouter le projet

    projets.push(nvprojet);

    localStorage.setItem(
        "projets",
        JSON.stringify(projets)
    );

    console.log("Projet ajouté :", nvprojet);

    return true;

}


// Événement submit

projetForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    try {

        const resultat = await ajouterProjet();

        if (resultat) {

            afficherMessage(t("projet_ajoute"));

            setTimeout(function() {
                window.location.href = "listProjet.html";
            }, 1500);

        }

    } catch (error) {

        dire(errorMessage, CLES[error.message] || error.message);

    }

});


// Initialisation

async function initialiser() {

    try {

        await remplirClients();

    } catch (error) {

        dire(errorMessage, CLES[error.message] || error.message);

    }

}

initialiser();

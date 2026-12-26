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


// Récupérer l'ID depuis l'URL
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));


// Charger les informations du projet
async function chargerProjet() {

    try {

        const projets = await getProjets();
        const clients = await getClients();

        const select = document.getElementById("id_client");

        // Remplir la liste des clients
        clients.forEach(client => {

            const option = document.createElement("option");

            option.value = client.id_client;
            option.textContent = client.nom;

            select.appendChild(option);

        });

        // Chercher le projet
        const projet = projets.find(p => Number(p.id_projet) === id);

        if (!projet) {
            afficherMessage(t("projet_introuvable"), "error");
            return;
        }

        // Remplir les champs
        document.getElementById("titre").value = projet.titre;
        document.getElementById("description").value = projet.description;
        select.value = projet.id_client;
        document.getElementById("budget").value = projet.budget;
        document.getElementById("date_debut").value = projet.date_debut;
        document.getElementById("date_fin").value = projet.date_fin;
        document.getElementById("statut").value = projet.statut;
        document.getElementById("priorite").value = projet.priorite;

    } catch (error) {

        console.error(error);
        afficherMessage(t("err_chargement"), "error");

    }
}

chargerProjet();


const form = document.getElementById("modifierProjetForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    try {

        let projets = await getProjets();

        const projet = projets.find(p => Number(p.id_projet) === id);

        if (!projet) {
            afficherMessage(t("projet_introuvable"), "error");
            return;
        }

        const date_debut = document.getElementById("date_debut").value;
        const date_fin = document.getElementById("date_fin").value;

        // Vérifier les dates
        if (date_debut > date_fin) {
            afficherMessage(t("date_invalide"), "error");
            return;
        }

        // Modifier les informations du projet
        Object.assign(projet, {

            titre: document.getElementById("titre").value,
            description: document.getElementById("description").value,
            id_client: Number(document.getElementById("id_client").value),
            budget: Number(document.getElementById("budget").value),
            date_debut: date_debut,
            date_fin: date_fin,
            statut: document.getElementById("statut").value,
            priorite: document.getElementById("priorite").value

        });

        // Enregistrer dans localStorage
        localStorage.setItem("projets", JSON.stringify(projets));

        afficherMessage(t("projet_modifie"));

        setTimeout(function() {
            window.location.href = "listProjet.html";
        }, 1500);

    } catch (error) {
        console.error(error);
        afficherMessage(t("err_modif"), "error");
    }

});

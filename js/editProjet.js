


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

// 1. Récupérer les projets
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


// 2. Récupérer l'ID depuis l'URL
const id = Number(window.location.search.split("=")[1]);


// 3. Charger les informations du projet dans le formulaire
async function chargerProjet() {
const select=document.getElementById('id_client')


    try {
        let projets = await getProjets();
        let client = await getClients();

        client.forEach(c => {
            const option=document.createElement('option')
            option.value=c.id_client;
            option.textContent=c.nom;
            select.append(option)
        });

        const projet = projets.find(p => Number(p.id_projet) === id);

        if (projet) {

            document.getElementById("titre").value = projet.titre;
            document.getElementById("description").value = projet.description;
            select.value = projet.id_client;
            document.getElementById("budget").value = projet.budget;
            document.getElementById("date_debut").value = projet.date_debut;
            document.getElementById("date_fin").value = projet.date_fin;
            document.getElementById("statut").value = projet.statut;
            document.getElementById("priorite").value = projet.priorite;

        } else {
            alert("Projet introuvable");
        }

    } catch (error) {
        console.error(error);
        alert("Erreur lors du chargement du projet");
    }
}


// Appeler la fonction au chargement de la page
chargerProjet();


// 4. Modifier le projet
const form = document.getElementById("modifierProjetForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    try {

        let projets = await getProjets();

        const projet = projets.find(p => Number(p.id_projet) === id);

        if (!projet) {
            alert("Projet introuvable");
            return;
        }

        // Modifier les informations du projet
        Object.assign(projet, {

            titre: document.getElementById("titre").value,
            description: document.getElementById("description").value,
            id_client: Number(document.getElementById("id_client").value),
            budget: Number(document.getElementById("budget").value),
            date_debut: document.getElementById("date_debut").value,
            date_fin: document.getElementById("date_fin").value,
            statut: document.getElementById("statut").value,
            priorite: document.getElementById("priorite").value

        });

        // Enregistrer dans localStorage
        localStorage.setItem("projets", JSON.stringify(projets));

        alert("Projet modifié avec succès");

        // Retour à la liste des projets
        window.location.href = "listProjet.html";

    } catch (error) {
        console.error(error);
        alert("Erreur lors de la modification");
    }

});

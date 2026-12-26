async function chargerNavbar() {
    const conteneur = document.getElementById("navbar");
    if (!conteneur) return;

    const response = await fetch("/Gestion-Projets-Freelance/pages/navbar.html");
    if (!response.ok) {
        console.log("Erreur de chargement du navbar");
        return;
    }
    conteneur.innerHTML = await response.text();

    // La langue est gérée par i18n.js
    appliquerLangue();

    const accountBtn = document.getElementById("accountBtn");
    const accountModal = document.getElementById("accountModal");
    const userName = document.getElementById("userName");
    const userEmail = document.getElementById("userEmail");
    const modalAvatar = document.getElementById("modalAvatar");
    const editNameBtn = document.getElementById("editNameBtn");
    const editNameModal = document.getElementById("editNameModal");
    const editNameForm = document.getElementById("editNameForm");
    const newName = document.getElementById("newName");

    const user = JSON.parse(localStorage.getItem("currentUser"));

    function afficherCompte() {
        const nom = user && user.name;
        if (nom) {
            delete userName.dataset.i18n;
            userName.textContent = nom;
        } else {
            userName.dataset.i18n = "utilisateur";
            userName.textContent = t("utilisateur");
        }
        userEmail.textContent = user ? user.email : "";
        const initiale = (nom || "U").charAt(0).toUpperCase();
        accountBtn.textContent = initiale;
        modalAvatar.textContent = initiale;
    }

    afficherCompte();

    accountBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        accountModal.classList.toggle("active");
    });

    editNameBtn.addEventListener("click", function () {
        if (!user) return;
        newName.value = user.name || "";
        editNameModal.classList.add("active");
        accountModal.classList.remove("active");
    });

    editNameForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!user) return;
        const name = newName.value.trim();
        if (name === "") return;

        user.name = name;
        localStorage.setItem("currentUser", JSON.stringify(user));

        const users = JSON.parse(localStorage.getItem("user")) || [];
        const index = users.findIndex(u => u.id === user.id);
        if (index !== -1) {
            users[index].name = name;
            localStorage.setItem("user", JSON.stringify(users));
        }

        afficherCompte();
        editNameModal.classList.remove("active");
    });

    document.getElementById("cancelEdit").addEventListener("click", function () {
        editNameModal.classList.remove("active");
    });

    document.getElementById("logoutBtn").addEventListener("click", function () {
        localStorage.removeItem("currentUser");
        window.location.href = "/Gestion-Projets-Freelance/pages/login.html";
    });

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".account-container")) {
            accountModal.classList.remove("active");
        }
    });
}

chargerNavbar();


const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
);

// Vérifier si un utilisateur est connecté
if (!currentUser) {

    window.location.href = "login.html";

} else {

    document.getElementById("userName").textContent =
        currentUser.name || "Non renseigné";

    document.getElementById("userEmail").textContent =
        currentUser.email;

   
}

// Déconnexion
document.getElementById("logoutBtn").addEventListener("click", function() {

    localStorage.removeItem("currentUser");

    window.location.href = "login.html";

});

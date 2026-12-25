///LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        const errorMessage = document.getElementById("errorMessage");

        try {

            await verifiezUser();

            //recuperer users
            const users = getUser();

            
            const user = users.find(function(u) {
                return u.email.toLowerCase() === email &&
                       u.password === password;
            });

            if (user) {

                // Enregistrer la session sans le mot de passe
                const currentUser = {
                    id: user.id,
                    email: user.email,
                    name: user.name || ""
                };

                localStorage.setItem(
                    "currentUser",
                    JSON.stringify(currentUser)
                );

                // Redirection vers compt
                window.location.href = "navbar.html";

            } else {

                errorMessage.textContent =
                    "Email ou mot de passe incorrect.";

            }

        } catch (error) {

           errorMessage.textContent = error.message;

           console.error("ERREUR LOGIN :", error);

        }

    });

}


// INSCRIPTION


const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const errorMessage = document.getElementById("errorMessage");

        errorMessage.textContent = "";

        try {

            await verifiezUser();

            const users = getUser();

            if (password !== confirmPassword) {

                errorMessage.textContent =
                    "Les mots de passe ne correspondent pas.";

                return;
            }

            // Vérifier la longueur du mdp
            if (password.length < 6) {

                errorMessage.textContent =
                    "Le mot de passe doit contenir au moins 6 caractères.";

                return;
            }

            // Vérifier si l'email existe déjà
            const verifierEmail = users.find(function(u) {
                return u.email.toLowerCase() === email;
            });

            if (verifierEmail) {

                errorMessage.textContent =
                    "Cette adresse email existe déjà.";

                return;
            }

            // Créer le nouvel utilisateur
            const newUser = {
                id: Date.now(),
                name: name,
                email: email,
                password: password,
            };

            // Ajouter l'utilisateur au tableau
            users.push(newUser);

            // Sauvegarder les utilisateurs
            saveUser(users);

            // Message de confirmation
            alert("Votre compte a été créé avec succès !");

            // Redirection vers la connexion
            window.location.href = "login.html";

        } catch (error) {

            errorMessage.textContent =
                "Une erreur est survenue pendant l'inscription.";

            console.error(error);

        }

    });

}

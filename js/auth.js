
// ======================
// LOGIN
// ======================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        try {
            await verifiezUser();

            const users = await getUser();

            const user = users.find(function(u) {
                return u.email.toLowerCase() === email &&
                       u.password === password;
            });

            if (user) {
                const currentUser = {
                    id: user.id,
                    email: user.email,
                    name: user.name || ""
                };

                localStorage.setItem(
                    "currentUser",
                    JSON.stringify(currentUser)
                );

                afficherMessage("Connexion réussie ! Bienvenue.", "success");

                setTimeout(function() {
                    window.location.href = "/Gestion-Projets-Freelance/dashboard.html";
                }, 1500);

            } else {
                afficherMessage(
                    "Email ou mot de passe incorrect.",
                    "error"
                );
            }

        } catch (error) {
            console.error("ERREUR LOGIN :", error);

            afficherMessage(
                "Une erreur est survenue pendant la connexion.",
                "error"
            );
        }
    });
}


// ======================
// INSCRIPTION
// ======================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        try {
            await verifiezUser();

            const users = await getUser();

            if (name === "" || email === "" || password === "" || confirmPassword === "") {
                afficherMessage("Veuillez remplir tous les champs.", "error");
                return;
            }

            if (password !== confirmPassword) {
                afficherMessage("Les mots de passe ne correspondent pas.", "error");
                return;
            }

            if (password.length < 6) {
                afficherMessage("Le mot de passe doit contenir au moins 6 caractères.", "error");
                return;
            }

            const verifierEmail = users.find(function(u) {
                return u.email.toLowerCase() === email;
            });

            if (verifierEmail) {
                afficherMessage("Cette adresse email existe déjà.", "error");
                return;
            }

            const newUser = {
                id: Date.now(),
                name: name,
                email: email,
                password: password
            };

            users.push(newUser);

            await saveUser(users);

            afficherMessage(
                "Votre compte a été créé avec succès !",
                "success"
            );

            setTimeout(function() {
                window.location.href = "login.html";
            }, 1500);

        } catch (error) {
            console.error("ERREUR INSCRIPTION :", error);

            afficherMessage(
                "Une erreur est survenue pendant l'inscription.",
                "error"
            );
        }
    });
}

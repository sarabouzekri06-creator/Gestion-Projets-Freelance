
const title = "user";

async function verifiezUser() {
    const savedUser = localStorage.getItem(title);

    if (savedUser !== null) {
        return JSON.parse(savedUser);
    }

    const response = await fetch("../data/users.json");

    if (!response.ok) {
        throw new Error("Impossible de charger les utilisateurs");
    }

    const user = await response.json();

    localStorage.setItem(title, JSON.stringify(user));

    return user;
}
//getuser
function getUser() {
    return JSON.parse(localStorage.getItem(title)) || [];
}

//add user
function saveUser(user) {
    localStorage.setItem(title, JSON.stringify(user));
}

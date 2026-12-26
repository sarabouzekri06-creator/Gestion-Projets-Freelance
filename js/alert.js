
function afficherMessage(message, type = "success") {
    let toast = document.getElementById("toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.className = "toast " + type;
    toast.style.display = "block";

    setTimeout(function () {
        toast.style.display = "none";
    }, 3000);
}

function demanderConfirmation(message) {
    return new Promise(function (resolve) {
        let modal = document.createElement("div");

        modal.className = "confirmation-overlay";

        modal.innerHTML = `
            <div class="confirmation-box">
                <h2>Confirmation</h2>
                <p>${message}</p>

                <div class="confirmation-actions">
                    <button class="btn-annuler">Annuler</button>
                    <button class="btn-confirmer">Confirmer</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        modal.querySelector(".btn-annuler").addEventListener("click", function () {
            modal.remove();
            resolve(false);
        });

        modal.querySelector(".btn-confirmer").addEventListener("click", function () {
            modal.remove();
            resolve(true);
        });
    });
}

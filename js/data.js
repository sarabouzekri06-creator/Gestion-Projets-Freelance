// Charge les fichiers JSON si les données ne sont pas encore dans le localStorage
(async function () {
  const fichiers = { clients: "clients.json", projets: "projet.json", factures: "facture.json", taches: "taches.json" };

  for (const cle in fichiers) {
    if (localStorage.getItem(cle) !== null) continue;

    const resp = await fetch("/Gestion-Projets-Freelance/data/" + fichiers[cle]);
    if (resp.ok) {
      localStorage.setItem(cle, JSON.stringify(await resp.json()));
    }
  }

  // réaffiche la page avec les données
  window.dispatchEvent(new Event("storage"));
})();

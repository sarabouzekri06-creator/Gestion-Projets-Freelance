// Traduction des pages clients et tâches. À charger après js/i18n.js
(function () {
  // français : [arabe, anglais]
  const MOTS = {
    // tableau de bord
    "Tableau de bord":["لوحة التحكم","Dashboard"],"Vue d'ensemble de votre activité freelance.":["نظرة عامة على نشاطك الحر.","Overview of your freelance activity."],
    "Réinitialiser":["إعادة التعيين","Reset"],"Recharger les données de départ ?":["هل تريد إعادة تحميل البيانات الأصلية؟","Reload the starting data?"],
    "+ client":["+ عميل","+ client"],"Période :":["الفترة :","Period:"],"Priorité :":["الأولوية :","Priority:"],
    "Tout":["الكل","All"],"Aujourd'hui":["اليوم","Today"],"Cette semaine":["هذا الأسبوع","This week"],"Ce mois":["هذا الشهر","This month"],"Cette année":["هذه السنة","This year"],"Toutes":["الكل","All"],
    "Projets par statut":["المشاريع حسب الحالة","Projects by status"],"Factures par statut":["الفواتير حسب الحالة","Invoices by status"],
    "Tâches par statut":["المهام حسب الحالة","Tasks by status"],"Paiements reçus par mois (DH)":["المدفوعات المستلمة شهريا (درهم)","Payments received per month (DH)"],
    "Projets en cours":["المشاريع الجارية","Ongoing projects"],"Tâches à terminer":["المهام المتبقية","Tasks to finish"],"Total facturé":["مجموع الفواتير","Total invoiced"],
    "Total encaissé":["المبلغ المحصل","Total collected"],"Reste à payer":["المبلغ المتبقي","Outstanding"],"clients enregistrés":["عملاء مسجلون","registered clients"],
    "factures payées":["فواتير مدفوعة","paid invoices"],"paiements confirmés":["مدفوعات مؤكدة","confirmed payments"],"montant encore dû par les clients":["المبلغ المستحق على العملاء","amount still owed by clients"],
    "En attente":["في الانتظار","Pending"],"Terminé":["منتهي","Completed"],"Annulé":["ملغى","Cancelled"],"Partiellement payée":["مدفوعة جزئيا","Partially paid"],"Payée":["مدفوعة","Paid"],"En retard":["متأخرة","Overdue"],"au total":["في المجموع","in total"],
    "janv.":["يناير","Jan"],"févr.":["فبراير","Feb"],"mars":["مارس","Mar"],"avr.":["أبريل","Apr"],"mai":["ماي","May"],"juin":["يونيو","Jun"],
    "juil.":["يوليوز","Jul"],"août":["غشت","Aug"],"sept.":["شتنبر","Sep"],"oct.":["أكتوبر","Oct"],"nov.":["نونبر","Nov"],"déc.":["دجنبر","Dec"],
    "Modifier":["تعديل","Edit"],"Supprimer":["حذف","Delete"],"Enregistrer":["حفظ","Save"],"Annuler":["إلغاء","Cancel"],"Actions":["الإجراءات","Actions"],
    "Précédent":["السابق","Previous"],"Suivant":["التالي","Next"],"© 2026 Freebird – Tous droits réservés":["© 2026 Freebird – جميع الحقوق محفوظة","© 2026 Freebird – All rights reserved"],
    "Clients":["العملاء","Clients"],"Gérez la liste de vos clients.":["دبر قائمة عملائك.","Manage your client list."],
    "+ Nouveau client":["+ عميل جديد","+ New client"],"Nouveau client":["عميل جديد","New client"],"Modifier le client":["تعديل العميل","Edit client"],
    "Nom":["الاسم","Name"],"Nom *":["الاسم *","Name *"],"Entreprise":["الشركة","Company"],"Entreprise (facultatif)":["الشركة (اختياري)","Company (optional)"],
    "E-mail":["البريد الإلكتروني","Email"],"E-mail *":["البريد الإلكتروني *","Email *"],"Téléphone":["الهاتف","Phone"],"Téléphone *":["الهاتف *","Phone *"],
    "Adresse":["العنوان","Address"],"Ajouté le":["تاريخ الإضافة","Added on"],"Aucun client à afficher.":["لا يوجد عملاء.","No clients to show."],
    "🔍 Rechercher (nom, entreprise, e-mail...)":["🔍 ابحث (الاسم، الشركة، البريد...)","🔍 Search (name, company, email...)"],
    "Tâches":["المهام","Tasks"],"Tâche":["المهمة","Task"],"Projet":["المشروع","Project"],"Suivez les tâches de chacun de vos projets.":["تتبع مهام كل مشروع.","Track the tasks of each project."],
    "+ Nouvelle tâche":["+ مهمة جديدة","+ New task"],"Nouvelle tâche":["مهمة جديدة","New task"],"Modifier la tâche":["تعديل المهمة","Edit task"],
    "Titre *":["العنوان *","Title *"],"Projet *":["المشروع *","Project *"],"Date de début *":["تاريخ البداية *","Start date *"],"Date d'échéance *":["تاريخ الاستحقاق *","Due date *"],
    "Début":["البداية","Start"],"Échéance":["الاستحقاق","Due date"],"Statut":["الحالة","Status"],"Priorité":["الأولوية","Priority"],"Description":["الوصف","Description"],
    "À faire":["للإنجاز","To do"],"En cours":["قيد الإنجاز","In progress"],"Terminée":["منتهية","Done"],"Basse":["منخفضة","Low"],"Moyenne":["متوسطة","Medium"],"Haute":["عالية","High"],
    "Tous les projets":["كل المشاريع","All projects"],"Tous les statuts":["كل الحالات","All statuses"],"Toutes les priorités":["كل الأولويات","All priorities"],
    "-- Choisir un projet --":["-- اختر مشروعا --","-- Choose a project --"],"🔍 Rechercher une tâche...":["🔍 ابحث عن مهمة...","🔍 Search a task..."],
    "Aucune tâche à afficher.":["لا توجد مهام.","No tasks to show."],"Projet supprimé":["مشروع محذوف","Deleted project"],"⚠ en retard":["⚠ متأخرة","⚠ overdue"],
    "⚠️ Vous n'avez encore aucun projet. Créez d'abord un projet dans la":["⚠️ ليس لديك أي مشروع. أنشئ مشروعا أولا في","⚠️ You have no project yet. First create one on the"],
    "page Projets":["صفحة المشاريع","Projects page"],"pour pouvoir y ajouter des tâches.":["لتتمكن من إضافة المهام.","to be able to add tasks."],
    "Ex : Sara Alaoui":["مثال: Sara Alaoui","E.g. Sara Alaoui"],"Ex : Atlas Design":["مثال: Atlas Design","E.g. Atlas Design"],
    "exemple@mail.com":["exemple@mail.com","example@mail.com"],"Ex : 12 rue des Roses, Casablanca":["مثال: 12 زنقة الورود، الدار البيضاء","E.g. 12 rue des Roses, Casablanca"],
    "Ex : Créer les maquettes":["مثال: إنشاء النماذج","E.g. Create the mockups"],"Détails de la tâche (facultatif)":["تفاصيل المهمة (اختياري)","Task details (optional)"],
    "Le nom est obligatoire.":["الاسم إجباري.","Name is required."],"L'adresse e-mail n'est pas valide.":["البريد الإلكتروني غير صالح.","Invalid email address."],
    "Le téléphone est obligatoire.":["الهاتف إجباري.","Phone is required."],"Un client avec cet e-mail existe déjà.":["يوجد عميل بهذا البريد.","A client with this email already exists."],
    "Le titre est obligatoire.":["العنوان إجباري.","Title is required."],"Choisissez un projet.":["اختر مشروعا.","Choose a project."],
    "Les dates de début et d'échéance sont obligatoires.":["تاريخ البداية والاستحقاق إجباريان.","Start and due dates are required."],
    "L'échéance ne peut pas être avant la date de début.":["لا يمكن أن يسبق الاستحقاق تاريخ البداية.","The due date cannot be before the start date."],
    "Voulez-vous vraiment supprimer ce client ?":["هل تريد حقا حذف هذا العميل؟","Do you really want to delete this client?"],
    "Voulez-vous vraiment supprimer cette tâche ?":["هل تريد حقا حذف هذه المهمة؟","Do you really want to delete this task?"]
  };
  // textes qui contiennent des nombres
  const MODELES = [
    [/^sur (\d+) projets au total$/, "من أصل $1 مشروع", "out of $1 projects"],
    [/^(\d+) tâches terminées$/, "$1 مهام منتهية", "$1 tasks done"],
    [/^(\d+) factures émises$/, "$1 فاتورة صادرة", "$1 invoices issued"],
    [/^(\d+) client\(s\) affiché\(s\) sur (\d+)$/, "عرض $1 من أصل $2 عميل", "$1 of $2 client(s) shown"],
    [/^(\d+) tâche\(s\) affichée\(s\) sur (\d+)$/, "عرض $1 من أصل $2 مهمة", "$1 of $2 task(s) shown"],
    [/^Impossible de supprimer ce client : il a (\d+) projet\(s\) et (\d+) facture\(s\)\. Supprimez-les d'abord\.$/,
      "لا يمكن حذف العميل: لديه $1 مشروع و $2 فاتورة. احذفها أولا.", "Cannot delete this client: it has $1 project(s) and $2 invoice(s). Delete them first."]
  ];

  function traduire(texte) {
    const langue = getLangue();
    const fr = texte.replace(/\s+/g, " ").trim();
    if (langue === "fr" || !fr) return texte;
    const i = langue === "ar" ? 0 : 1;
    if (MOTS[fr]) return MOTS[fr][i];
    for (const m of MODELES) {
      if (m[0].test(fr)) return fr.replace(m[0], m[i + 1]);
    }
    return texte;
  }

  function traduirePage() {
    const marcheur = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let noeud;
    while ((noeud = marcheur.nextNode())) {
      const parent = noeud.parentElement;
      // on ne touche pas à la navbar ni aux données saisies (titres, noms)
      if (parent.closest("#navbar, script, b, .description")) continue;
      // la valeur d'une option reste en français
      if (parent.tagName === "OPTION" && !parent.hasAttribute("value")) {
        parent.setAttribute("value", noeud.nodeValue.trim());
      }
      if (noeud.nodeValue !== noeud.traduit) noeud.original = noeud.nodeValue;
      noeud.traduit = traduire(noeud.original);
      if (noeud.nodeValue !== noeud.traduit) noeud.nodeValue = noeud.traduit;
    }
    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(function (champ) {
      champ.dataset.original = champ.dataset.original || champ.placeholder;
      champ.placeholder = traduire(champ.dataset.original);
    });
  }

  const confirmer = window.confirm.bind(window);
  const alerter = window.alert.bind(window);
  window.confirm = function (message) { return confirmer(traduire(message)); };
  window.alert = function (message) { alerter(traduire(message)); };

  document.addEventListener("change", function (e) {
    if (e.target.id === "languageSelect") traduirePage();
  });
  document.addEventListener("DOMContentLoaded", function () {
    traduirePage();
    new MutationObserver(traduirePage).observe(document.body, { childList: true, subtree: true });
  });
})();
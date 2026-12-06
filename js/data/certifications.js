/* =========================================================
   📝 Page CERTIFICATIONS
   ---------------------------------------------------------
   Page en attente : tant que la liste est vide, le site affiche
   « Certifications en préparation ».
   ========================================================= */
window.PORTFOLIO = window.PORTFOLIO || {};
Object.assign(PORTFOLIO, {
  /* ===================== CERTIFICATIONS =====================
     statut : "Obtenue" ou "En cours"
     Pour en ajouter une, copie ce modèle dans la liste (sans les //) :
     // { nom: "SecNumacadémie", organisme: "ANSSI", date: "", statut: "En cours", description: "MOOC de sensibilisation à la cybersécurité." }
  */
  certifications: [ { nom: "Introduction à la cybersécurité", organisme: "Cisco Networking Academy", date: "Obtenue le 6 décembre 2026", statut: "Obtenue", description: "Les bases de la cybersécurité : menaces et attaques courantes, protection des données personnelles et des appareils, bonnes pratiques de sécurité au quotidien.", fichier: "images/certif-cisco-intro-cybersecurite.webp" } ]
});

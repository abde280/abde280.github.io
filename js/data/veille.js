/* =========================================================
   📝 Page VEILLE TECHNOLOGIQUE
   ---------------------------------------------------------
   Sujet : la double authentification (MFA).
   Pour ajouter un article : copie un bloc { ... } en haut de
   la liste "articles" (du plus récent au plus ancien).
   ========================================================= */
window.PORTFOLIO = window.PORTFOLIO || {};
Object.assign(PORTFOLIO, {
  /* ===================== VEILLE TECHNOLOGIQUE ===================== */
  veille: {
    miseAJour: "9 décembre 2026",
    sujet: "La double authentification (MFA) : protéger les comptes des utilisateurs",
    problematique: "La double authentification suffit-elle à protéger les comptes des utilisateurs ?",
    pourquoi:
      "En alternance, je gère les comptes utilisateurs sur Microsoft Entra ID, là où la MFA se configure. " +
      "C'est un sujet précis, qui touche tout le monde au quotidien, et qui me prépare à l'épreuve E7 de cybersécurité. Pour suivre ce sujet, je m'informe principalement sur le site IT-Connect (it-connect.fr) et grâce à des alertes Google Alerts sur l'actualité de la MFA.",
    axes: [
      "La MFA devient obligatoire dans les organisations",
      "La fin du SMS au profit de l'application et des passkeys",
      "Sur le terrain : la gestion des comptes dans Entra ID",
      "Accompagner les utilisateurs pendant le déploiement"
    ],
    articles: [
      {
        date: "02/12/2026", source: "eSecurity Planet",
        titre: "Microsoft ajoute un CAPTCHA à l'authentification MFA par téléphone d'Entra ID",
        url: "https://www.esecurityplanet.com/fr/cybersecurity/microsoft-ajoute-un-captcha-a-lauthentification-mfa-par-telephone-dentra-id-ce-que-les-equipes-it-doivent-verifier/",
        resume:
          "Depuis mi-novembre 2026, quand Entra ID détecte une tentative suspecte, l'utilisateur doit résoudre un CAPTCHA avant de recevoir son code par SMS ou son appel. " +
          "Le but est de bloquer la fraude automatisée, où des robots déclenchent des milliers de SMS et d'appels. Si un pare-feu ou un proxy bloque le CAPTCHA, le code n'arrive jamais.",
        retenu:
          "Si un utilisateur m'appelle parce qu'il ne reçoit plus son code SMS, il faut penser au CAPTCHA bloqué par le filtrage. Et ça confirme que le SMS est en fin de vie : mieux vaut passer les utilisateurs sur l'application ou une passkey."
      },
      {
        date: "16/11/2026", source: "Université de Pau (UPPA)",
        titre: "Activez l'authentification à double facteur sur votre compte UPPA",
        url: "https://organisation.univ-pau.fr/fr/securite/evenements/secnum-2026-12-activez-l-authentification-a-double-facteur-sur-votre-compte-uppa.html",
        resume:
          "Après de nombreux comptes piratés par hameçonnage depuis début 2026, l'université déploie la MFA par étapes : activation libre dès le 1ᵉʳ décembre 2026, " +
          "accompagnement en janvier, puis MFA obligatoire pour tous les comptes le 1ᵉʳ février 2027 (code d'une application ou notification push).",
        retenu:
          "Un vrai exemple de déploiement : on ne force pas la MFA du jour au lendemain. On laisse du temps, on documente et on accompagne les utilisateurs, sinon le support est débordé."
      },
      {
        date: "19/10/2026", source: "IT-Connect",
        titre: "SSPR et Entra Connect Sync : Microsoft modifie le calendrier, les nouvelles dates à retenir",
        url: "https://www.it-connect.fr/sspr-et-entra-connect-sync-microsoft-modifie-le-calendrier-les-nouvelles-dates-a-retenir/",
        resume:
          "Depuis novembre 2026, la réinitialisation de mot de passe en libre-service (SSPR) d'Entra ID n'accepte plus le téléphone ou l'e-mail de l'annuaire : " +
          "l'utilisateur doit avoir enregistré ses méthodes d'authentification, sinon il ne peut plus réinitialiser son mot de passe seul.",
        retenu:
          "Ça touche directement les comptes que je gère dans Entra ID : il faut vérifier que chaque utilisateur a bien enregistré ses méthodes, sinon ce sont des tickets « mot de passe oublié » en plus."
      }
    ],
    synthese: {
      constat:
        "La MFA devient la règle : des organisations comme l'Université de Pau la rendent obligatoire pour tous les comptes, " +
        "et Microsoft fait évoluer Entra ID pour pousser les méthodes les plus solides.",
      effets:
        "Le SMS et l'appel sont de plus en plus encadrés : Microsoft ajoute un CAPTCHA contre la fraude automatisée et pousse les utilisateurs vers l'application ou les passkeys. " +
        "Les méthodes d'authentification servent aussi à réinitialiser son mot de passe : un utilisateur qui ne les a pas enregistrées se retrouve bloqué. " +
        "Et un déploiement trop brutal crée des blocages et des appels au support.",
      pourAdmin: [
        "Vérifier dans Entra ID que chaque utilisateur a bien enregistré ses méthodes d'authentification",
        "Faire passer les utilisateurs du SMS à l'application ou à une passkey",
        "Vérifier que le pare-feu et le proxy laissent passer les vérifications de Microsoft",
        "Déployer la MFA par étapes : information, période d'activation libre, puis obligation",
        "Préparer le support : documentation, aide à l'enregistrement, réponse aux codes non reçus"
      ],
      avis:
        "Pour moi, la MFA reste la base : un mot de passe seul ne suffit plus. Mais l'activer ne suffit pas : il faut choisir des méthodes solides " +
        "et accompagner les utilisateurs, sinon ils se retrouvent bloqués et le support est débordé. Dans mon alternance, je gère des comptes " +
        "sur Entra ID : c'est exactement là que ces réglages se font."
    },
    methode: {
      outils: [
        "IT-Connect — consultation régulière du site (actualités et tutoriels)",
        "Google Alerts — alertes sur « MFA », « double authentification », « passkey », « Entra ID »"
      ],
      sources: ["IT-Connect", "eSecurity Planet", "Sites officiels des organisations (ex. Université de Pau)"],
      regle: "Aucun chiffre sans sa source.",
      rythme: "Un passage rapide chaque semaine, et un nouvel article ajouté au journal dès qu'une actualité est importante."
    }
  }
});

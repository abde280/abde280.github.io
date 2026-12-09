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
      "La MFA devient obligatoire (Microsoft, Google…)",
      "Comment les pirates la contournent",
      "Les méthodes : SMS, application, passkeys",
      "Sur le terrain : la gestion des comptes dans Entra ID"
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
        date: "24/11/2026", source: "IT-Connect",
        titre: "privacyIDEA : un serveur MFA open source pour sécuriser Windows et l'Active Directory",
        url: "https://www.it-connect.fr/tuto-privacyidea-serveur-mfa-open-source/",
        resume:
          "Tutoriel qui installe privacyIDEA, un serveur MFA gratuit et open source, sur une VM Linux reliée à un contrôleur de domaine Active Directory. " +
          "Grâce à un plugin installé sur le poste, l'ouverture de session Windows demande le mot de passe AD puis un second facteur (code TOTP, push, clé FIDO2…).",
        retenu:
          "La MFA ne sert pas qu'à Microsoft 365 : on peut aussi la mettre à l'ouverture de session Windows d'un domaine AD, avec un outil gratuit. C'est un bon projet à refaire sur mes VM."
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
        date: "09/11/2026", source: "IT-Connect",
        titre: "SonicWall : une faille dans le VPN SSL permet de contourner le MFA et elle est exploitée",
        url: "https://www.it-connect.fr/sonicwall-vpn-ssl-faille-saml-mfa-cve-2026-19868/",
        resume:
          "La faille CVE-2026-19868 touche le VPN SSL des pare-feux SonicWall configurés avec SAML : un attaquant peut se connecter sans passer par le MFA. " +
          "Elle est déjà exploitée et il n'existe pas de solution de contournement : il faut mettre à jour le pare-feu.",
        retenu:
          "Activer la MFA ne suffit pas si l'équipement qui l'applique a une faille. Il faut aussi tenir à jour les pare-feux et VPN et suivre les alertes de sécurité."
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
        "La MFA devient la règle : Microsoft et Google l'imposent progressivement, et elle bloque la grande majorité des piratages de comptes.",
      effets:
        "Les pirates s'adaptent avec des kits qui volent la session après la MFA. Et dans beaucoup d'entreprises, la MFA protège la messagerie " +
        "mais pas le VPN, le bureau à distance ou les consoles d'administration. Les méthodes faibles comme le SMS sont abandonnées au profit des passkeys.",
      pourAdmin: [
        "Activer la MFA pour tous les comptes, en commençant par les administrateurs",
        "Préférer l'application ou les passkeys plutôt que le SMS",
        "Couvrir aussi le VPN, le bureau à distance et les consoles d'administration",
        "En cas de compte piraté : nouveau mot de passe ET révocation des sessions",
        "Apprendre aux utilisateurs à ne jamais valider une demande qu'ils n'ont pas faite"
      ],
      avis:
        "Pour moi, la MFA reste la base : un mot de passe seul ne suffit plus. Mais ce n'est pas une protection magique. " +
        "Il faut l'activer partout, choisir des méthodes solides et former les utilisateurs. Dans mon alternance, je gère des comptes " +
        "sur Entra ID : c'est exactement là que ces réglages se font."
    },
    methode: {
      outils: [
        "Feedly — flux RSS des sites spécialisés",
        "Google Alerts — alertes sur « MFA », « double authentification », « passkey », « Entra ID »",
        "LinkedIn — publications de professionnels de la cybersécurité"
      ],
      sources: ["IT-Connect", "eSecurity Planet", "Sites officiels des organisations (ex. Université de Pau)", "CERT-FR et ANSSI", "Documentation Microsoft Learn"],
      regle: "Aucun chiffre sans sa source.",
      rythme: "Un passage rapide chaque semaine, et un nouvel article ajouté au journal dès qu'une actualité est importante."
    }
  }
});

import type { Messages } from "..";
import type { Translation } from "../../types";

// The home page, in French.
export default {
  meta: {
    title: "Vérificateur et créateur de CV ATS gratuit, avec IA",
    description:
      "Vérifie et crée ton CV ATS gratuitement avec l'aide de l'IA d'Otto, plus des offres classées selon ton CV, le suivi de tes candidatures, la préparation aux entretiens et un site portfolio.",
  },
  cta: {
    check: "Vérifier mon CV",
    continueWith: "Continuer avec {title}",
  },
  hero: {
    title: "Toute ta recherche d'emploi,",
    titleEm: "au <b>même endroit</b>.",
    lead: "Corrige les problèmes avec l'aide d'Otto, puis découvre {count} offres ouvertes classées pour toi.",
    leadNoCount:
      "Corrige les problèmes avec l'aide d'Otto, puis découvre des offres ouvertes classées pour toi.",
    screenAlt:
      "La vérification du CV de Maya Chen par Otto : deux alertes à corriger d'abord, une mise en page en deux colonnes et une image, chacune avec sa raison.",
    noSignup: "Gratuit, sans inscription. Ton fichier est lu, puis supprimé.",
    another: "Ou <link>vérifie un autre fichier</link>. Il est lu, puis supprimé.",
    jobPost: "Tu as une offre d'emploi ? <link>Teste ta compatibilité</link>",
  },
  upload: {
    opening: "Ouverture de {name} dans le studio.",
    oneFile: "Choisis un seul fichier à la fois.",
    problems: {
      unsupported: "Ce type de fichier n'est pas pris en charge.",
      unsupportedKinds: "Ce type de fichier n'est pas pris en charge. Choisis un fichier {kinds}.",
      kinds: "{first} ou {last}",
      empty: "Ce fichier est vide. Choisis-en un autre.",
      tooBig: "Ce fichier est trop lourd. La limite est de {limit}.",
    },
    drop: "Dépose ton CV pour le vérifier",
    formats: "PDF ou Word (.docx), jusqu'à {size}",
  },
  features: {
    proIncluded: "Inclus dans {pro} et {max}",
    chrome: "Otto pour Chrome",
    chromeSoon: "Otto pour Chrome, bientôt disponible",
    newTab: "(s'ouvre dans un nouvel onglet)",
    check: {
      title: "Les colonnes peuvent brouiller ce que lit le logiciel",
      text: "Importe un PDF ou un Word et vois le texte brut qu'en tire le logiciel de recrutement, avec la raison de chaque contrôle.",
      see: "Ce que tu vois",
      reads: "Ce que lit le logiciel",
      seeAlt:
        "Le CV de Maya Chen en deux colonnes, en PDF : compétences, langues et formation à gauche, ses postes à droite.",
      readsAlt:
        "Le même CV tel que le lit le logiciel de recrutement : les compétences de la colonne de gauche se mêlent aux lignes de ses postes.",
      link: "Comment un logiciel de recrutement lit un CV",
    },
    lineFix: {
      title: "Renforce les lignes faibles avec tes propres faits",
      text: "Otto montre ce qui est faible dans une ligne et te demande le fait qui manque. Puis il la réécrit à partir de ta réponse, et tu la gardes, la modifies ou l'ignores.",
      fact: "{fixes} corrections par mois gratuites avec un compte",
      answeredAlt:
        "Otto demande combien de clients la personne servait ; réponse : 'About 150 a day'.",
      resultAlt:
        "La version d'Otto à partir de cette réponse : 'Served about 150 customers daily, making every smoothie to order and keeping service fast through weekend rush periods'.",
      link: "Essaie avec ton CV",
    },
    jobs: {
      title: "{count} offres ouvertes, classées selon ton CV",
      titleNoCount: "Des offres ouvertes, classées selon ton CV",
      text: "Otto lit chaque jour les pages carrières des entreprises et des flux d'offres publics, et classe les offres de ton métier. Un compte gratuit montre tes {free} meilleures ; Pro les montre toutes.",
      link: "Trouver mes offres",
    },
    match: {
      title: "Ta compatibilité, directement sur l'offre",
      text: "Sur LinkedIn, Indeed et les pages carrières, Otto montre quelles compétences de l'offre ton CV possède et lesquelles manquent. C'est gratuit avec un compte, et l'offre ne quitte jamais ton navigateur.",
      alt: "Otto pour Chrome à côté d'une offre de Senior Product Designer sur LinkedIn, avec les compétences que le CV possède et celles qui manquent.",
      link: "Ajouter à Chrome",
    },
    fill: {
      title: "Des formulaires remplis, pas envoyés",
      text: "Sur Greenhouse, Lever, Ashby et Workday, Otto remplit tes informations depuis ton CV et tes réponses enregistrées, et joint ton CV. Tu vérifies chaque réponse et tu cliques toi-même sur Envoyer.",
      alt: "Un formulaire Greenhouse rempli avec les informations et le CV de Maya Chen. Le panneau d'Otto indique 13 champs remplis, des questions d'auto-identification laissées pour elle, et lui demande de tout vérifier avant d'envoyer.",
    },
    inbox: {
      title: "Les e-mails de recrutement déplacent les cartes de ton tableau",
      text: "Crée un filtre Gmail qui transfère les e-mails de recrutement à Otto. Un remerciement ajoute l'offre, une invitation la passe en entretiens et un refus la clôt.",
      alt: "Le tableau des candidatures de Maya Chen après ses e-mails : Quill passé en entretiens avec la date de l'invitation, et Northwind en refusé.",
      link: "Comment fonctionne le suivi",
    },
    interview: {
      title: "Un dossier de préparation pour chaque entretien",
      text: "Otto lit l'offre et ton CV, puis écrit les questions probables et des histoires tirées de tes propres lignes. Entraîne-toi à voix haute, avec Otto dans le rôle du recruteur.",
      link: "En savoir plus sur la préparation aux entretiens",
    },
    portfolio: {
      title: "Un site portfolio, pas un CV en page web",
      text: "Choisis l'un des {count} designs et Otto le remplit avec tes projets, ton parcours et tes liens. On l'héberge sur ottosensei.com/p/ton-nom.",
      paperAlt:
        "Le portfolio de Maya Chen dans le design Paper : son nom au marqueur au-dessus d'un renard au bord de la mer.",
      gazetteAlt:
        "Le même portfolio dans le design Gazette, composé comme un vieux journal : The Daily Chen.",
      link: "Créer mon portfolio",
    },
  },
  wontDo: {
    title: "Ce qu'Otto ne fera pas",
    pledges: {
      score: {
        claim: "Inventer un score.",
        reason: "Tu as des vérifications claires avec leurs raisons, pas une note mystère sur 100.",
      },
      numbers: {
        claim: "Inventer tes chiffres.",
        reason:
          "Otto te demande tes vrais chiffres et résultats, et tu valides chaque modification.",
      },
      download: {
        claim: "Te faire payer le téléchargement.",
        reason:
          "Modifie et télécharge autant de PDF que tu veux. Aucun mur payant à la dernière étape.",
      },
      file: {
        claim: "Garder ton fichier.",
        reason:
          "On lit ton fichier pour en extraire le texte, puis on s'en débarrasse. Tes CV restent dans ton navigateur, sauf si tu te connectes pour les sauvegarder. <link>Notre gestion des données</link>",
      },
    },
  },
  pricingTeaser: {
    title: "Gratuit pour l'essentiel.",
    titleEm: "Plus d'aide quand la recherche s'intensifie.",
    free: "<b>{plan} :</b> vérifie, corrige et télécharge {resumes} en PDF, avec {fixes} corrections de ligne d'Otto par mois.",
    pro: "<b>{plan}, {price} par mois :</b> adaptation, lettres de motivation, toutes les offres compatibles, jusqu'à {resumes} et {applications}. {close}",
    resumes: { one: "{count} CV", other: "{count} CV" },
    trackedApplications: {
      one: "{count} candidature suivie",
      other: "{count} candidatures suivies",
    },
    trial: "Essaie {days} jours pour {price}.",
    link: "Voir les tarifs",
  },
  faq: {
    title: "Avant de commencer",
    applications: { one: "{count} candidature", other: "{count} candidatures" },
    items: {
      free: {
        question: "Le téléchargement est-il vraiment gratuit ?",
        answer:
          "Oui. La modification, les vérifications de la vue recruteur et les téléchargements PDF sont gratuits, sans mur payant à la dernière étape, et Free inclut {fixes} corrections de ligne par mois avec Otto. Pro et Max ajoutent le reste de l'aide IA d'Otto, plus de formats, plus de CV et les téléchargements Word.",
      },
      ats: {
        question: "Qu'est-ce qu'un ATS ?",
        answer:
          "Un système de suivi des candidatures (applicant tracking system) : le logiciel que la plupart des employeurs utilisent pour recevoir et trier les candidatures. Il lit le texte de ton fichier, et les mises en page trop élaborées peuvent le brouiller. Otto te montre exactement ce qu'il lit.",
      },
      invent: {
        question: "Otto va-t-il inventer des choses sur mon CV ?",
        answer:
          "Non. Otto te demande des faits, comme des chiffres et des résultats, et n'utilise que ce que tu lui dis. Tu relis chaque modification avant qu'elle n'arrive sur ton CV.",
      },
      talk: {
        question: "Je peux parler au lieu de taper ?",
        answer:
          "Oui. Les champs où tu écris pour Otto ont un micro, y compris les questions d'Otto quand il corrige une ligne. Appuie dessus et parle, puis appuie à nouveau quand tu as fini. Ça marche dans tous les navigateurs récents. Dans certains, comme Brave et Firefox, il faut te connecter à ton compte. Otto ne garde que le texte.",
      },
      account: {
        question: "Ai-je besoin d'un compte ?",
        answer:
          "Pas pour vérifier, modifier ou télécharger. Les sauvegardes et les {fixes} corrections de ligne d'Otto par mois demandent un compte gratuit : connecte-toi avec Google ou avec un code à 6 chiffres reçu par e-mail, sans mot de passe. Le reste de l'aide IA d'Otto, la liste complète des offres compatibles (Free affiche tes {matches} plus proches) et le suivi de plus de {applications} sont inclus avec {pro}. {trialHeadline} : {trialSentence}",
      },
      data: {
        question: "Où sont stockées mes données ?",
        answer:
          "Tes CV sont enregistrés dans ton navigateur. Si tu te connectes, on en garde aussi une sauvegarde pour que tu puisses les ouvrir sur n'importe quel appareil. On lit les fichiers importés pour en extraire le texte, puis on s'en débarrasse. Tous les détails sont dans notre <link>politique de confidentialité</link>.",
      },
      cancel: {
        question: "Puis-je annuler à tout moment ?",
        answer:
          "Oui. Annule ton forfait depuis la page de ton compte quand tu veux. Tu le gardes jusqu'à la fin de la période payée, et on ne te prélève plus rien.",
      },
      anyJob: {
        question: "Ça marche pour tous les métiers ?",
        answer:
          "Oui, du premier emploi aux postes seniors, dans tous les domaines. L'adaptation fonctionne avec n'importe quelle offre d'emploi que tu colles. Otto lit le mieux les CV rédigés en anglais. Les <link>exemples de CV</link> couvrent {count} métiers, des jeunes diplômés à la vente.",
      },
    },
  },
  finalCta: {
    otto: "Otto la loutre, en train de lire un CV",
    title: "Vois ce que voit le logiciel.",
  },
} satisfies Translation<Messages["home"]>;

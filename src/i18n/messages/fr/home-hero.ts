import type { Messages } from "..";
import type { Translation } from "../../types";

// The home page's hero, product window, floating cards, open-jobs strip and Works-with marquee, in French.
export default {
  announce: {
    tag: "Nouveau",
    text: "<b>Aujourd'hui</b> · tes prochaines étapes sur un seul écran",
  },
  title: { line1: "Toute ta recherche d'emploi,", line2: "au même endroit." },
  sub: "Otto vérifie ton CV, classe les offres pour toi et prépare chaque étape suivante. <b>Tu relis, puis tu envoies.</b>",
  cta: {
    check: "Vérifier mon CV",
    continueWith: "Continuer avec {title}",
    sample: "Voir une journée type",
  },
  assure: {
    card: "Sans carte bancaire",
    submit: "C'est toujours toi qui cliques sur Envoyer",
    deleted: "Ton fichier est lu, puis supprimé",
  },
  tabs: {
    label: "Voir Otto au travail",
    long: {
      home: "Accueil",
      check: "Vérification du CV",
      jobs: "Emplois",
      chrome: "Otto pour Chrome",
    },
    short: {
      home: "Accueil",
      check: "CV",
      jobs: "Emplois",
      chrome: "Chrome",
    },
  },
  sample: {
    data: "Données d'exemple",
    tag: "Exemple",
    site: "Site d'exemple",
    form: "Formulaire d'exemple",
  },
  // The app's own sidebar words (dashboard nav), so the sample screens match the app.
  app: {
    newResume: "Nouveau CV",
    nav: {
      home: "Accueil",
      resumes: "CV",
      jobs: "Emplois",
      applications: "Candidatures",
      letters: "Lettres",
      interview: "Entretiens",
      portfolio: "Portfolio",
      careerLog: "Journal de carrière",
    },
  },
  jobs: {
    northwind: {
      title: "Designer produit senior",
      place: "Londres · Hybride",
      why: "Demande des design systems, comme ton dernier poste.",
    },
    fabrikam: {
      title: "Designer produit, Paiements",
      place: "Télétravail (Royaume-Uni)",
      why: "Le même type de poste que le tien.",
    },
    tailspin: {
      title: "Designer UX, Croissance",
      place: "Londres · Sur site",
      why: "Cherche de la recherche utilisateur, que ton CV montre.",
    },
  },
  match: {
    strong: "Très bonne correspondance",
    good: "Bonne correspondance",
  },
  home: {
    sr: "Exemple de la page d'accueil d'Otto : un mot de bienvenue, la prochaine étape (préparer l'entretien d'aujourd'hui chez Woodgrove) et trois outils : vérifier un CV, l'adapter à une offre et choisir un modèle.",
    meta: "3 CV",
    title: "Bon retour",
    phrase: "Reprends là où tu en étais, ou adapte un CV à une nouvelle offre.",
    upNext: "Prochaines étapes",
    when: "Aujourd'hui · 14 h 30",
    step: "Prépare ton entretien chez {company}",
    role: "Designer produit",
    start: "Commencer la préparation",
    month: "Déc",
    weekday: "Mardi",
    tools: {
      check: {
        tab: "Vue recruteur",
        title: "Vérifier un CV",
      },
      tailor: {
        tab: "Adapter",
        title: "Adapter à une offre",
      },
      formats: {
        tab: "Modèles",
        title: "Choisir un modèle",
      },
    },
  },
  check: {
    sr: "Exemple de vérification du CV dans Otto : le logiciel de recrutement lit le nom, l'expérience et les intitulés de poste, mais pas les compétences dans un tableau, et les dates mélangent deux formats. Deux points à corriger d'abord.",
    title: "Vérification du CV",
    fix: "Les corriger",
    steps: {
      upload: "Importer",
      review: "Vue recruteur",
      fix: "Corriger les lignes",
      tailor: "Adapter",
      download: "Télécharger",
    },
    stepOf: "Étape 2 sur 5",
    read: "lu 1 page, 212 mots",
    says: "Le logiciel de recrutement lit presque tout. Un recruteur remarquerait d'abord 2 points.",
    toFix: "2 points à corriger",
    passed: "11 vérifications du fichier réussies",
    first: {
      title: "À corriger en premier",
      note: "Les quelques points à changer avant tout.",
      skills: {
        title: "Tes compétences sont dans un tableau",
        detail:
          "Les logiciels de recrutement sautent les tableaux. Mets tes compétences dans une simple liste.",
      },
      dates: {
        title: "Tes dates mélangent deux formats",
        detail: "Choisis un format, comme mars 2023, et garde-le partout.",
      },
      show: "Voir la ligne",
    },
    notices: {
      title: "Ce que remarque un recruteur",
      line: "1 ligne ne dit pas ce qui a changé",
    },
    reads: {
      title: "Ce que lit le logiciel de recrutement",
      meta: "PDF · 1 page · 212 mots",
      contact: "{email} · Londres",
      work: "Expérience",
      role: "Designer produit, Tailspin · 2021 – aujourd'hui",
      line: "Refonte de la page de paiement avec l'équipe paiements.",
    },
    fields: {
      work: {
        label: "Expérience",
        value: "4 postes",
      },
      dates: {
        label: "Dates",
        value: "2 formats mélangés",
        short: "2 formats",
      },
      skills: {
        label: "Compétences",
        value: "Dans un tableau, non lues",
        short: "Non lues",
      },
    },
  },
  jobsView: {
    sr: "Exemple de la page Emplois d'Otto : des offres classées selon le CV, chacune avec la raison pour laquelle elle correspond, dans une liste à côté d'une carte.",
    eyebrow: "Tes correspondances",
    open: "{count} offres ouvertes",
    updated: "mis à jour le {date}",
    ranked: "Classées selon ton CV",
    title: "Emplois",
    lede: "Des offres ouvertes issues des pages carrières des entreprises, classées selon leur correspondance avec ton CV.",
    list: "Liste",
    map: "Carte",
    found: "<b>J'ai trouvé 6 offres qui correspondent à ton CV.</b> 6 sont nouvelles aujourd'hui.",
    looking: "Tu cherches :",
    chips: {
      level: "Senior",
      field: "Designer produit",
      place: "Londres ou télétravail",
    },
    tailor: "Adapter mon CV",
    save: "Enregistrer",
  },
  chrome: {
    sr: "Exemple de formulaire de candidature sur {site}, rempli par Otto pour Chrome à partir d'un CV adapté et de réponses enregistrées. La question sur le visa t'attend, et Otto ne clique jamais sur Envoyer.",
    nav: { careers: "Carrières", teams: "Équipes", life: "La vie chez {company}" },
    kicker: "Design · Londres · Hybride",
    apply: "Postuler",
    fields: {
      name: "Nom complet",
      email: "E-mail",
      resume: "CV",
      visa: "As-tu besoin d'un visa pour travailler au Royaume-Uni ?",
      select: "Choisir…",
      why: "Pourquoi veux-tu travailler ici ?",
    },
    needs: "À toi de répondre",
    answer:
      "Mon travail sur le tunnel de paiement chez {before} portait sur des systèmes de design qui passent à l'échelle, et c'est exactement ce que {company} recherche",
    fromSaved: "Tiré de tes réponses enregistrées",
    submit: "Envoyer la candidature",
    onlyYou: "C'est toi qui cliques ici",
    filling: "<b>Remplissage du formulaire.</b> Vérifie chaque réponse avant d'envoyer.",
    steps: {
      contact: "Coordonnées",
      resume: "CV adapté",
      links: "Liens",
      answers: "Réponses enregistrées",
      visa: "Question sur le visa",
      review: "Ta relecture",
    },
    never: "<b>Otto ne clique jamais sur Envoyer.</b> Il s'arrête ici et t'attend.",
  },
  phone: {
    home: {
      sr: "Exemple de la page d'accueil d'Otto : un mot de bienvenue et la prochaine étape, préparer l'entretien d'aujourd'hui chez Woodgrove.",
    },
    check: {
      sr: "Exemple de vérification du CV dans Otto : les compétences dans un tableau ne sont pas lues et les dates mélangent deux formats, ce sont donc les deux points à corriger d'abord.",
    },
    jobs: {
      sr: "Exemple de la page Emplois d'Otto : des offres classées selon le CV, chacune avec la raison pour laquelle elle correspond.",
    },
    chrome: {
      sr: "Exemple de formulaire de candidature sur {site}, rempli par Otto pour Chrome. La question sur le visa t'attend, et c'est toi qui cliques sur Envoyer.",
      lede: "<b>Rempli par Otto.</b> C'est toi qui cliques sur Envoyer.",
      why: "Pourquoi {company}",
      saved: "Réponse enregistrée",
    },
  },
  cards: {
    toFix: "<b>2 choses</b> à corriger",
    moved: "{company} est passé à Entretien",
    fromEmail: "Exemple · depuis tes e-mails",
  },
  proof: {
    region: "Offres ouvertes et où Otto fonctionne",
    label: "Offres ouvertes qu'Otto peut classer pour toi",
    count: "{count} offres ouvertes",
    source: "Depuis notre liste d'offres",
    updated: "· mise à jour le {date}",
    worksWith: "Fonctionne avec",
    fillsOn: "Remplit les formulaires sur",
    findFrom: "Trouve des offres depuis",
  },
  promises: {
    submit: {
      title: "C'est toi qui envoies.",
      text: "Otto remplit les formulaires et rédige les messages. Rien ne part avant que tu l'envoies.",
    },
    deleted: {
      title: "Lu, puis supprimé.",
      text: "La vérification gratuite lit ton fichier, puis le supprime.",
    },
    numbers: {
      title: "Aucun chiffre inventé.",
      text: "Quand une ligne a besoin d'un chiffre, Otto te demande le vrai.",
    },
  },
  marquee: {
    lead: {
      sites: "Otto fonctionne sur <b>les sites d'emploi que tu utilises déjà</b>",
      apps: "et dans <b>les applis d'IA avec lesquelles tu discutes</b>.",
    },
    label: "Sites et applis avec lesquels Otto fonctionne",
    kinds: {
      fills: "Remplit les formulaires",
      inside: "Fonctionne dedans",
      matches: "Montre les offres",
      source: "Source d'offres",
    },
  },
} satisfies Translation<Messages["homeHero"]>;

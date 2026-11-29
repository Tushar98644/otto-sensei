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
      today: "Aujourd'hui",
      check: "Vérification du CV",
      jobs: "Carte des offres",
      chrome: "Otto pour Chrome",
    },
    short: { today: "Aujourd'hui", check: "CV", jobs: "Offres", chrome: "Chrome" },
  },
  sample: {
    data: "Données d'exemple",
    tag: "Exemple",
    site: "Site d'exemple",
    form: "Formulaire d'exemple",
  },
  app: {
    search: "Demander à Otto",
    nav: {
      today: "Aujourd'hui",
      jobs: "Emplois",
      resumes: "CV",
      applications: "Candidatures",
      prep: "Entretiens",
      letters: "Lettres",
    },
    plan: "Forfait Pro",
  },
  jobs: {
    northwind: {
      title: "Designer produit senior",
      place: "Londres · Hybride",
      why: "Systèmes de design",
    },
    fabrikam: {
      title: "Designer produit",
      long: "Designer produit, Paiements",
      place: "Télétravail (Royaume-Uni)",
      why: "Tunnel de paiement",
    },
    tailspin: {
      title: "Designer UX, Croissance",
      place: "Londres · Sur site",
      why: "Recherche utilisateur",
    },
    adatum: {
      title: "Designer produit, Mobile",
      place: "Londres · Hybride",
      why: "Systèmes de design",
    },
  },
  match: { strong: "Très compatible", good: "Compatible" },
  today: {
    sr: "Exemple de l'écran Aujourd'hui d'Otto : six choses sont prêtes, les offres les plus compatibles avec le CV et une carte des nouvelles offres.",
    date: "Mardi · 1er décembre",
    hello: "Bonjour {name}",
    ready: "<b>6 choses sont prêtes.</b> Otto a tout préparé. Tu vérifies, puis tu envoies.",
    stats: {
      matches: { label: "Nouvelles offres", note: "depuis hier" },
      review: { label: "CV à vérifier", note: "prêts" },
      followUps: { label: "Relances à faire", note: "messages écrits" },
      interview: { label: "Entretien aujourd'hui", time: "14 h 30" },
    },
    top: { title: "Meilleures offres", note: "classées selon ton CV", all: "Les 6 nouvelles" },
    review: "Vérifier le CV",
    map: {
      title: "Nouvelles depuis hier",
      open: "Ouvrir la carte",
      top: "Les 3 meilleures",
      fresh: "Nouvelle offre",
      saved: "Enregistrée",
    },
  },
  check: {
    sr: "Exemple de vérification de CV : le nom, l'expérience et les intitulés de poste sont lus ; les dates mélangent deux formats ; les compétences dans un tableau ne sont pas lues. Deux choses à corriger.",
    file: "{file} · une page",
    title: "Vérification du CV",
    lede: "<b>2 choses à corriger.</b> Voici ce que les logiciels de recrutement lisent dans ton fichier.",
    keep: "Laisser tel quel",
    fix: "Les corriger",
    zones: {
      name: "Nom",
      work: "Expérience",
      dates: "Dates",
      table: "Tableau · non lu",
    },
    reads: "Comment les logiciels de recrutement le lisent",
    fields: {
      contact: { label: "Nom et coordonnées", value: "Trouvés" },
      work: { label: "Expérience", value: "4 postes" },
      titles: { label: "Intitulés de poste", value: "4 trouvés" },
      dates: { label: "Dates", value: "2 formats mélangés", short: "2 formats" },
      skills: {
        label: "Compétences",
        value: "Dans un tableau, non lues",
        short: "Non lues",
      },
    },
    lineFix: {
      title: "Ligne améliorée",
      section: "Expérience",
      use: "Utiliser cette ligne",
      before: "Avant",
      after: "Après",
      old: "Responsable de la refonte de la page de paiement.",
      fixed:
        "Refonte de la page de paiement, avec un taux d'abandon réduit de <b>[ton chiffre] %</b>.",
    },
  },
  jobsView: {
    sr: "Exemple de la vue des offres : des offres classées selon le CV, chacune avec la raison pour laquelle elle correspond, en liste et sur une carte.",
    open: "{count} offres ouvertes",
    updated: "mis à jour le {date}",
    ranked: "Classées selon ton CV",
    title: "Offres pour toi",
    lede: "<b>6 nouvelles depuis hier.</b> Classées selon ton CV, chacune avec la raison pour laquelle elle correspond.",
    list: "Liste",
    map: "Carte",
    chips: { field: "Design produit", place: "Londres + télétravail", level: "Confirmé" },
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
    today: {
      sr: "Exemple de l'écran Aujourd'hui d'Otto : 6 nouvelles offres, 2 relances écrites et un entretien à 14 h 30.",
      ready: "<b>6 choses sont prêtes.</b> Tout est préparé.",
      matches: { title: "6 nouvelles offres", note: "Classées selon ton CV" },
      followUps: { title: "2 relances écrites", note: "Sans réponse depuis 7 jours" },
      interview: { title: "Entretien à 14 h 30", note: "{company} · préparation prête" },
    },
    check: {
      sr: "Exemple de vérification de CV : le nom, l'expérience et les intitulés de poste sont lus ; les dates mélangent deux formats ; les compétences dans un tableau ne sont pas lues.",
      title: "2 choses à corriger",
      lede: "Ce que les logiciels de recrutement lisent dans ton fichier.",
    },
    jobs: {
      sr: "Exemple de liste d'offres : des offres classées selon le CV, chacune avec la raison pour laquelle elle correspond.",
      title: "6 nouvelles depuis hier",
      lede: "Chacune dit pourquoi elle correspond.",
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

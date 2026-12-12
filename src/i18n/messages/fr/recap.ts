import type { Messages } from "..";
import type { Translation } from "../../types";

// Your week with Otto, in French.
export default {
  title: "Ta semaine avec Otto",
  titleWeek: "Ta semaine avec Otto · {week}",
  titleWeekSpoken: "Ta semaine avec Otto, {week}",
  facts: {
    applications: { one: "{count} candidature", other: "{count} candidatures" },
    offers: { one: "{count} offre", other: "{count} offres" },
    interviews: { one: "{count} entretien", other: "{count} entretiens" },
    tailored: { one: "{count} version adaptée", other: "{count} versions adaptées" },
    letters: { one: "{count} lettre", other: "{count} lettres" },
    days: { one: "{count} jour avec Otto", other: "{count} jours avec Otto" },
  },
  list: { two: "{first} et {second}", three: "{first}, {second} et {third}" },
  summary: {
    facts: "{facts}.",
    quiet: "Une semaine calme, et une petite idée pour celle-ci.",
    empty: "Quelques pages sur ta semaine.",
  },
  ready: { title: "Ta semaine avec Otto est prête", body: "{week} : {summary}" },
  compare: {
    more: "{count} de plus que la semaine dernière",
    same: "Comme la semaine dernière",
    last: "La semaine dernière : {fact}",
  },
  effort: {
    applications: { one: "candidature envoyée", other: "candidatures envoyées" },
    tailored: { one: "version adaptée", other: "versions adaptées" },
    letters: { one: "lettre de motivation écrite", other: "lettres de motivation écrites" },
    messages: { one: "réponse ou message écrit", other: "réponses et messages écrits" },
    preps: { one: "entretien préparé", other: "entretiens préparés" },
  },
  move: "{company} : {journey}",
  journey: "{from}, puis {to}",
  card: {
    quiet: "Calme",
    open: "Ouvrir ta semaine",
    earlier: "Semaines précédentes",
    quietWeek: "Une semaine calme",
    cantOpen: "Impossible d'ouvrir cette semaine",
    tryAgain: "Réessaie.",
  },
  story: {
    previous: "Page précédente",
    next: "Page suivante",
    role: "page",
    slide: "{at} sur {count} : {tab}",
    announce: "{at} sur {count}. {text}",
    end: "Voilà ta semaine.",
    touchHint: "Touche ou balaie pour tourner la page",
    keyHint: "Appuie sur → ou Espace pour la page suivante",
    save: "Enregistrer en image",
    done: "Terminé",
  },
  tabs: {
    opening: "Ta semaine",
    effort: "Le travail",
    momentum: "Réponses",
    attention: "Qui a regardé",
    working: "Ce qui marche",
    jobs: "Emplois",
    days: "Tes jours",
    next: "Semaine prochaine",
    quiet: "Ta semaine",
  },
  opening: {
    lead: "{summary} Voici comment ça s'est passé, page par page.",
    see: "Voir ta semaine",
    later: "Voir plus tard",
  },
  momentum: {
    good: "{good} cette semaine.",
    heard: {
      one: "{count} entreprise t'a répondu.",
      other: "{count} entreprises t'ont répondu.",
    },
    heardWith: {
      one: "{count} entreprise t'a répondu, avec {good}.",
      other: "{count} entreprises t'ont répondu, avec {good}.",
    },
  },
  views: {
    shareTotal: {
      one: "ouverture du lien de ton CV jusqu'ici",
      other: "ouvertures du lien de ton CV jusqu'ici",
    },
    share: { one: "ouverture de ton CV", other: "ouvertures de ton CV" },
    portfolioTotal: {
      one: "vue sur ton portfolio jusqu'ici",
      other: "vues sur ton portfolio jusqu'ici",
    },
    portfolio: { one: "vue sur ton portfolio", other: "vues sur ton portfolio" },
    sinceStart: "Depuis sa mise en ligne",
    since: "Depuis le {date}",
    note: "Sans compter tes visites, les aperçus de liens ni les moteurs de recherche.",
  },
  working: {
    eyebrow: "D'après tes propres candidatures",
    note: "Otto ne dit ce qui marche le mieux que lorsqu'il y en a assez pour le savoir.",
  },
  jobs: {
    matches: {
      one: "nouvelle correspondance publiée cette semaine",
      other: "nouvelles correspondances publiées cette semaine",
    },
    saved: { one: "offre enregistrée", other: "offres enregistrées" },
    best: "Ta meilleure correspondance",
    savedToo: {
      one: "Tu as enregistré {count} offre pour y revenir.",
      other: "Tu as enregistré {count} offres pour y revenir.",
    },
  },
  days: {
    label: { one: "jour avec Otto. {line}", other: "jours avec Otto. {line}" },
    every: "Tous les jours.",
    most: "Presque toute la semaine.",
    steady: "Une semaine régulière.",
    few: "Chaque visite te fait avancer.",
    on: "{day} : avec Otto",
    off: "{day} : jour de repos",
  },
  next: { title: { one: "Ta prochaine étape.", other: "Tes {count} prochaines étapes." } },
  steps: {
    // No full stop: the short date already ends in one ("23 nov.").
    prep: { title: "Ton entretien chez {company}", detail: "C'est le {day}", cta: "Ouvrir" },
    followUp: {
      title: "Relance {company}",
      detail: "Un petit mot aimable te garde sur leur liste.",
      cta: "Ouvrir",
    },
    tailor: {
      title: "Adapte ton CV pour {company}",
      detail: "{title}, toujours en attente dans tes offres enregistrées.",
      detailBlank: "Une offre que tu as enregistrée.",
      cta: "Adapter",
    },
    jobs: {
      title: "Choisis une offre où postuler",
      detail: "Tes meilleures correspondances t'attendent dans l'onglet Emplois.",
      cta: "Ouvrir Emplois",
    },
    log: {
      title: "Améliore une ligne de ton CV",
      detail: "Otto repère les lignes à corriger en premier.",
      cta: "Ouvrir CV",
    },
    upload: {
      title: "Ajoute ton CV",
      detail: "Otto le lit et te montre quoi corriger en premier.",
      cta: "Importer",
    },
  },
  quiet: {
    title: "Une semaine calme.",
    body: "Ça arrive, et tes CV et tes offres sont là où tu les as laissés.",
    step: "Quand tu veux, voici un petit pas.",
  },
  // The week sits before a colon or in brackets: its short month already ends in a full stop.
  spoken: {
    opening: "Ta semaine avec Otto, {week} : {summary}",
    counted: "{count} {label}",
    shareTotal: {
      one: "Le lien de ton CV a été ouvert {count} fois jusqu'ici.",
      other: "Le lien de ton CV a été ouvert {count} fois jusqu'ici.",
    },
    share: {
      one: "Ton CV a été ouvert {count} fois.",
      other: "Ton CV a été ouvert {count} fois.",
    },
    portfolioTotal: {
      one: "Ton portfolio compte {count} vue jusqu'ici.",
      other: "Ton portfolio compte {count} vues jusqu'ici.",
    },
    portfolio: {
      one: "Ton portfolio a reçu {count} vue.",
      other: "Ton portfolio a reçu {count} vues.",
    },
    matches: {
      one: "{count} nouvelle correspondance cette semaine.",
      other: "{count} nouvelles correspondances cette semaine.",
    },
    best: "Meilleure correspondance : {title} chez {company}.",
    saved: {
      one: "Tu as enregistré {count} offre.",
      other: "Tu as enregistré {count} offres.",
    },
    days: {
      one: "{count} jour avec Otto cette semaine.",
      other: "{count} jours avec Otto cette semaine.",
    },
    next: "Pour la semaine prochaine : {steps}.",
    quiet: "Une semaine calme ({week}). Ça arrive.",
    quietIdea: "Une idée pour cette semaine : {step}.",
  },
  image: {
    preview: "Aperçu de l'image",
    title: "Enregistre ta semaine en image",
    failed: "Ce navigateur n'a pas pu créer l'image.",
    about:
      "1080 × 1920, créée ici dans ton navigateur. Seulement des chiffres, sauf si tu ajoutes les noms.",
    names: "Inclure les noms",
    back: "Retour",
    download: "Télécharger l'image",
    madeWith: "Créé avec {brand}",
    best: "Meilleure correspondance : {title}, {company}",
    stats: {
      letters: { one: "lettre de motivation", other: "lettres de motivation" },
      interviews: { one: "entretien", other: "entretiens" },
      offers: { one: "offre", other: "offres" },
      days: { one: "jour avec Otto", other: "jours avec Otto" },
      matches: { one: "nouvelle correspondance", other: "nouvelles correspondances" },
      opens: { one: "ouverture du CV", other: "ouvertures du CV" },
      views: { one: "vue du portfolio", other: "vues du portfolio" },
    },
  },
} satisfies Translation<Messages["recap"]>;

import type { Messages } from "..";
import type { Translation } from "../../types";

export default {
  cta: {
    check: "Vérifier mon CV",
    continueWith: "Continuer avec {title}",
  },
  day: {
    eyebrow: "Une journée avec Otto",
    title: "Commence ta journée avec des offres qui te vont.",
    dim: "Chaque étape suivante, rédigée pour que tu la vérifies.",
    lead: "<b>Une courte liste chaque jour.</b> Otto trouve les offres qui te correspondent et rédige les prochaines étapes. Tu relis chaque brouillon, tu modifies ce que tu veux, puis tu envoies.",
    sample: "Journée d'exemple",
    steps: {
      checked: { title: "CV vérifié", text: "Deux lignes corrigées" },
      jobs: { title: "6 nouvelles offres qui te vont", text: "Les 3 meilleures adaptées" },
      filled: { title: "Formulaire {company} rempli", text: "Tu as cliqué sur Envoyer" },
      interview: { title: "Entretien chez {company}", text: "Dossier de préparation prêt" },
    },
    done: "Fait",
    next: "Ensuite",
    now: "Maintenant",
    progress: "Fait aujourd'hui <b>{done} sur {total}</b>",
    caption:
      "Données d'exemple. L'adaptation, le remplissage des formulaires et les dossiers de préparation font partie de {plans}.",
  },
  pricing: {
    eyebrow: "Tarifs",
    title: "Commence gratuitement.",
    dim: "Paie quand la recherche s'intensifie.",
    lead: "<b>{free} couvre la vérification du CV et tes {matches} offres les plus proches.</b> {pro} ajoute l'adaptation, les lettres et les relances.",
    trialLead: "Essaie {pro} {days} jours pour {price}.",
    compare: "Comparer tous les forfaits",
    audience: {
      free: "Pour un premier aperçu.",
      pro: "Pour une recherche active.",
      max: "Pour une recherche intense.",
    },
    noCard: "Sans carte bancaire",
    perMonth: "/ mois",
    perMonthSpoken: "par mois",
    perYear: "/ an",
    perYearSpoken: "par an",
    yearly: "ou {price} par an",
    trialTag: "{price} pour {days} jours",
    tryFor: "Essayer {plan} pour {price}",
    choose: "Choisir {plan}",
    eachMonth: "Chaque mois",
    features: {
      check: "<b>Vérification du CV</b>, tel que le lit le logiciel de recrutement",
      fixes: {
        one: "<b>{count}</b> correction de ligne",
        other: "<b>{count}</b> corrections de ligne",
      },
      matches: "Tes <b>{count} offres</b> les plus proches",
      freeFiles: "{resumes}, {templates}, en PDF",
      tailored: { one: "<b>{count}</b> CV adapté", other: "<b>{count}</b> CV adaptés" },
      letters: "<b>{count}</b> lettres, relances et dossiers de préparation",
      everyMatch: "<b>Toutes</b> les offres compatibles, avec filtres",
      proFiles: "{resumes}, fichiers Word, site portfolio",
      everything: "Tout {plan}, et plus encore :",
      resumes: { one: "{count} CV", other: "{count} CV" },
      templates: { one: "{count} modèle", other: "{count} modèles" },
      tracked: { one: "{count} offre suivie", other: "{count} offres suivies" },
    },
    notes: {
      dollars: "Prix en dollars américains",
      trial: {
        one: "L'essai à {price} inclut {count} CV adapté",
        other: "L'essai à {price} inclut {count} CV adaptés",
      },
      cancel: "Résiliable à tout moment",
    },
  },
  closing: {
    otterAlt: "Otto la loutre",
    title: "Savoir quoi faire aujourd'hui.",
    lead: "Commence par une vérification gratuite de ton CV. <b>Sans carte bancaire.</b>",
    sample: "Voir une journée d'exemple",
  },
  footer: {
    tagline: "Toute ta recherche d'emploi, au même endroit. Otto rédige. Tu décides.",
    groups: {
      explore: "Explorer",
      company: "Entreprise",
    },
    links: {
      resumeCheck: "Vérification du CV",
      jobs: "Offres et carte",
      chrome: "Otto pour Chrome",
      resumeChecker: "Vérificateur de CV",
      connector: "Connecteur Otto Jobs",
      contact: "Nous contacter",
    },
  },
} satisfies Translation<Messages["homeClose"]>;

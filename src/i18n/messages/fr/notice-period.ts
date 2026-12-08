import type { Messages } from "..";
import type { Translation } from "../../types";

// The notice period calculator page in French.
export default {
  meta: {
    title: "Calcul du préavis : ton dernier jour",
    description:
      "Indique le jour de ta démission et ton préavis en jours, semaines ou mois pour voir ton dernier jour de travail et les jours ouvrés restants.",
  },
  toolName: "Calculateur de préavis {brand}",
  eyebrow: "Gratuit, sans inscription",
  title: "Quand est ton",
  titleEm: "dernier jour de travail ?",
  intro:
    "Indique le jour où tu remets ta démission et la durée de ton préavis. Otto calcule ton dernier jour, le jour de la semaine où il tombe et les jours ouvrés restants.",
  tool: {
    given: "Jour de la démission",
    amount: "Préavis",
    unit: "En",
    units: { days: "Jours", weeks: "Semaines", months: "Mois" },
    countFirstDay: "Compter le jour de la démission comme jour 1",
    countFirstDayHint:
      "En France, le préavis commence en général le lendemain de la remise de la lettre. Certains employeurs à l'étranger comptent ce jour, et le préavis finit alors un jour plus tôt.",
    result: {
      title: "Ton dernier jour de travail",
      calendar: {
        one: "{count} jour calendaire de préavis",
        other: "{count} jours calendaires de préavis",
      },
      working: {
        one: "{count} jour ouvré, du lundi au vendredi",
        other: "{count} jours ouvrés, du lundi au vendredi",
      },
      weekend:
        "Il tombe un week-end, ton dernier jour au bureau sera peut-être le vendredi d'avant. Demande aux RH.",
      note: "Les jours fériés ne sont pas retirés. C'est ton contrat qui fixe le calcul du préavis.",
    },
    empty: "Choisis le jour de la démission et une durée de préavis.",
    invalid: "Indique un préavis de 1 à 365 jours, 52 semaines ou 12 mois.",
  },
  faqTitle: "À propos du préavis",
  faq: {
    count: {
      question: "Le préavis commence-t-il le jour de la démission ?",
      answer:
        "En France, il commence en général le jour où l'employeur reçoit la lettre ou le lendemain, selon ta convention. Laisse la case décochée dans la plupart des cas.",
    },
    months: {
      question: "Comment se compte un préavis en mois ?",
      answer:
        "Jusqu'à la même date un mois plus tard : un mois à partir du 15 mars finit le 15 avril. Si le mois est plus court, il finit le dernier jour, donc un mois à partir du 31 janvier finit le 28 février.",
    },
    common: {
      question: "Quelle est la durée habituelle du préavis ?",
      answer:
        "Elle dépend de ta convention collective : souvent un mois pour les employés, deux pour les agents de maîtrise et trois pour les cadres. Elle est plus courte en période d'essai.",
    },
    holidays: {
      question: "Les week-ends et jours fériés comptent-ils ?",
      answer:
        "Le préavis court en jours calendaires, week-ends compris. Les jours ouvrés t'aident à préparer la passation. Les jours fériés ne sont pas retirés.",
    },
    stored: {
      question: "Ce que je saisis est-il enregistré ?",
      answer: "Non. Le calcul se fait dans ton navigateur. Tu n'as pas besoin de compte.",
    },
  },
  closing: {
    otto: "Otto la loutre, en train de lire un CV",
    title: "Tu pars pour mieux ? Vois les offres qui correspondent à ton CV.",
    cta: "Voir les offres qui correspondent à ton CV",
    note: "Otto trouve chaque jour des offres qui correspondent à ton CV.",
  },
} satisfies Translation<Messages["noticePeriod"]>;

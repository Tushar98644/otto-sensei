import type { Messages } from "..";
import type { Translation } from "../../types";

// The job post checker page for people hiring, and the tool on it, in French.
export default {
  meta: {
    title: "Vérifie ton offre d'emploi gratuitement face aux offres ouvertes",
    description:
      "Colle une offre d'emploi pour voir comment les années d'expérience et les compétences qu'elle demande se comparent aux offres ouvertes similaires du même niveau. Des comptes tirés d'offres réelles. Gratuit, sans connexion.",
  },
  toolName: "Vérificateur d'offres d'emploi {brand}",
  eyebrow: "Gratuit, pour qui recrute",
  title: "Comment se situe",
  titleEm: "ton offre d'emploi ?",
  intro:
    "Vois combien d'années demandent les offres ouvertes similaires et quelles compétences elles citent que la tienne ne cite pas. Des comptes tirés d'offres réelles, pas des conseils.",
  faqTitle: "Comment marche le vérificateur",
  faq: {
    compared: {
      question: "Que compare le vérificateur ?",
      answer:
        "Les années d'expérience minimales que ton offre demande et les compétences qu'elle cite, face aux offres ouvertes pour le même type de poste au même niveau. Otto lit dans ton titre la famille de métier et le niveau, comme pour chaque offre qu'il collecte, et tu peux changer les deux.",
    },
    similar: {
      question: "Quelles offres comptent comme similaires ?",
      answer:
        "Les offres ouvertes des {days} derniers jours avec la même famille de métier et le même niveau. Un poste publié dans plusieurs villes compte une fois, et les candidatures spontanées comme « rejoins notre vivier de talents » ne comptent pas.",
    },
    sample: {
      question: "Pourquoi dit-il qu'il n'y a pas assez d'offres similaires ?",
      answer:
        "Sous {min} offres similaires, une part ou une médiane en dit plus sur le hasard que sur le marché, alors Otto n'affiche aucun chiffre. Essaie un niveau voisin ou une autre famille de métier.",
    },
    years: {
      question: "Comment les années d'expérience sont-elles lues ?",
      answer:
        "À partir de formules comme « 3 ans d'expérience minimum » ou « 5+ years of experience », en retenant le plus petit nombre demandé. Beaucoup d'offres n'en citent aucun, donc « Aucune ou 1 an » regroupe les deux.",
    },
    skills: {
      question: "Quelles compétences affiche-t-il ?",
      answer:
        "Jusqu'à {top} compétences, outils et certifications que les offres similaires citent le plus, chacun avec la part des offres qui le citent, séparés entre ceux que ton offre cite et ceux qu'elle ne cite pas.",
    },
    stored: {
      question: "Mon offre est-elle gardée ou partagée ?",
      answer:
        "Non. Ton offre est lue sur notre serveur pour trouver ses années et ses compétences, puis supprimée. Les résultats sont des comptes sur de nombreuses offres : le texte, l'entreprise ou le lien d'un autre poste ne sont jamais affichés.",
    },
    advice: {
      question: "Mon offre doit-elle demander la même chose que les autres ?",
      answer:
        "Pas pour cette seule raison. Ces chiffres montrent ce que demandent les offres similaires, pas ce dont ton poste a besoin ni qui postulera. Sers-t'en pour repérer une exigence inhabituelle, puis décide pour ton poste.",
    },
  },
  families: {
    engineering: "Ingénierie",
    data: "Data et IA",
    design: "Design",
    product: "Produit",
    marketing: "Marketing",
    sales: "Vente",
    support: "Support client",
    operations: "Opérations",
    people: "RH et recrutement",
    finance: "Finance",
    legal: "Juridique",
  },
  levels: {
    entry: "Débutant",
    mid: "Intermédiaire",
    senior: "Confirmé",
    lead: "Lead et plus",
  },
  tool: {
    privacy: "Ton offre est lue sur notre serveur, puis supprimée.",
    jobTitle: {
      label: "Intitulé du poste",
      placeholder: "Développeuse backend confirmée",
      missing: "Ajoute l'intitulé du poste, par exemple « Product designer ».",
    },
    post: {
      label: "Offre ou exigences",
      hint: "Facultatif. Colle l'offre entière ou seulement ce qu'elle demande.",
    },
    family: { label: "Famille de métier", read: "La lire dans le titre" },
    level: { label: "Niveau", read: "Le lire dans le titre" },
    submit: "Comparer aux offres ouvertes",
    errors: {
      busy: "Ça fait beaucoup de vérifications d'un coup. Réessaie dans un moment.",
      invalid: "Vérifie l'intitulé et l'offre, puis réessaie.",
      failed: "Impossible de comparer ton offre pour l'instant. Réessaie dans une minute.",
    },
    noFamily: {
      title: "Otto n'a pas reconnu le type de poste",
      body: "Choisis une famille de métier ci-dessus et compare à nouveau.",
    },
    notEnough: {
      title: "Pas assez d'offres similaires",
      body: "Moins de {min} offres ouvertes correspondent à cette famille de métier et à ce niveau, trop peu pour des chiffres justes. Essaie un niveau voisin ou une autre famille de métier.",
    },
    result: {
      family: "Famille de métier",
      level: "Niveau",
      similar: {
        one: "{count} offre ouverte similaire",
        other: "{count} offres ouvertes similaires",
      },
      years: {
        title: "Années d'expérience",
        asked: {
          one: "Ton offre demande au moins {count} an d'expérience.",
          other: "Ton offre demande au moins {count} ans d'expérience.",
        },
        none: "Ton offre ne cite pas de nombre d'années minimum.",
        atLeast: "{share} des offres similaires demandent autant d'années ou plus.",
        naming: "{share} des offres similaires citent un minimum.",
        median: {
          one: "Parmi elles, la médiane est de {count} an.",
          other: "Parmi elles, la médiane est de {count} ans.",
        },
        noMedian: "Trop peu d'entre elles citent un minimum pour donner une médiane.",
        buckets: {
          upToOne: "Aucune ou 1 an",
          two: "2 ans",
          threeToFour: "3 à 4 ans",
          fivePlus: "5 ans ou plus",
        },
      },
      skills: {
        title: "Compétences courantes",
        intro:
          "Les plus citées dans les offres similaires, avec la part des offres qui citent chacune.",
        missing: "Absentes de ton offre",
        named: "Aussi dans ton offre",
        allNamed: "Ton offre cite toutes les compétences courantes d'ici.",
        none: "Aucune compétence ne revient assez souvent dans ces offres pour être dite courante.",
        share: "{name}, dans {share} des offres",
      },
      source:
        "D'après les offres ouvertes qu'Otto a lues ces {days} derniers jours. Des comptes seulement : aucun texte, aucune entreprise ni aucun lien d'un poste.",
    },
  },
} satisfies Translation<Messages["jobPostChecker"]>;

import type { ExampleWords } from "../../../examples";

export const bartender: ExampleWords<"bartender"> = {
  role: "Barman",
  card: "Cocktails par heure, coût matière et cartes de cocktails, d'un bar très fréquenté à chef barman.",
  description:
    "Exemple de CV de barman : cocktails par heure, coût matière et cartes de cocktails, plus les compétences de mixologie, de stock et de service des offres.",
  intro:
    "Un responsable de bar lit le CV d'un barman pour trois choses : la rapidité, le soin du stock et le jugement face aux clients. Les verres servis par heure, le coût matière et un contrôle d'identité sans faute montrent les trois. Cet exemple va d'un bar à huîtres très fréquenté à la direction du bar d'un lounge à cocktails.",
  person:
    "Devon est inventé : un chef barman avec 6 ans derrière des bars très fréquentés à Savannah. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV de barman",
    basics: {
      headline: "Chef barman",
      links: [{ label: "Instagram" }],
    },
    summary:
      "Barman avec 6 ans dans des bars à fort volume, aujourd'hui chef barman d'un lounge à cocktails de 90 places. Rapide sur un poste chargé, précis à chaque dose et ferme avec les clients qui ont assez bu.",
    experience: [
      {
        title: "Chef barman",
        bullets: [
          "Encadre une équipe de 3 barmen dans un lounge de 90 places qui réalise 1,1 M$ de ventes de boissons par an.",
          "Réduit le coût matière de 24 % à 19 % en 8 mois en imposant le jigger pour chaque dose et en comptant les bouteilles chaque semaine.",
          "Créé 4 cartes de cocktails de saison avec le chef ; celle du printemps a augmenté les ventes de cocktails de 14 % sur un an.",
          "Formé 6 barmen aux fiches recettes, au contrôle des pièces d'identité et aux limites de service, sans aucun contrôle de conformité échoué.",
        ],
      },
      {
        title: "Barman",
        bullets: [
          "Préparé 120 à 150 verres par heure les soirs de week-end, en tenant à la fois un comptoir de 14 places et le poste de service.",
          "Vendu le plus d'accords avec le bar à huîtres des 9 barmen pendant 2 ans en proposant un vin ou une bière pour chaque huître.",
        ],
      },
    ],
    education: [{ degree: "Certificat", field: "Management de l'hôtellerie-restauration" }],
    skills: [
      {
        label: "Bar",
        items: [
          "Mixologie",
          "Cartes de cocktails",
          "Gestion des stocks",
          "Maîtrise du coût matière",
        ],
      },
      {
        label: "Service",
        items: ["Service client", "Vente additionnelle", "Maniement des espèces"],
      },
      { label: "Outils", items: ["Toast", "Encaissement", "Excel"] },
    ],
    certifications: [{ name: "TIPS On-Premise" }],
  },
  lines: [
    {
      weak: "Chargé de préparer les boissons et de servir les clients.",
      strong:
        "Préparé 120 à 150 verres par heure les soirs de week-end, en tenant à la fois un comptoir de 14 places et le poste de service.",
    },
    {
      weak: "Aidé à gérer le stock et les commandes.",
      strong:
        "Réduit le coût matière de 24 % à 19 % en 8 mois en imposant le jigger pour chaque dose et en comptant les bouteilles chaque semaine.",
    },
    {
      weak: "Travaillé sur de nouvelles cartes de cocktails.",
      strong:
        "Créé 4 cartes de cocktails de saison avec le chef ; celle du printemps a augmenté les ventes de cocktails de 14 % sur un an.",
    },
  ],
  skills: [{ label: "Bar" }, { label: "Service" }, { label: "Sécurité" }],
  tips: [
    {
      title: "Mesure le bar",
      text: "Places, verres par heure, ventes du bar et coût matière. Un responsable de bar lit ces chiffres en premier, car ils montrent à la fois la rapidité et le soin du stock.",
    },
    {
      title: "Montre ta palette de cocktails, en bref",
      text: "Donne le style du bar et une carte que tu as créée ou tenue. Une ligne sur une carte qui s'est bien vendue vaut mieux que la liste de tous les classiques que tu sais faire.",
    },
    {
      title: "Ajoute ta formation au service de l'alcool",
      text: "Une formation au service responsable de l'alcool, comme TIPS, ServSafe Alcohol ou un cours de l'État, compte pour les employeurs, et aux États-Unis certains États et villes l'exigent. Vérifie la règle locale et indique l'attestation avec son année.",
    },
  ],
  mistakes: [
    {
      title: "« Passionné de cocktails »",
      text: "La plupart des barmen le sont. Une carte que tu as écrite et ce qu'elle a fait pour les ventes disent la même chose, avec la preuve.",
    },
    {
      title: "Oublier le contrôle d'identité et la sécurité",
      text: "Les bars prennent au sérieux le contrôle des pièces d'identité et l'arrêt du service à un client. Une ligne sur ta façon de gérer les deux montre le jugement que le responsable veut recruter.",
    },
    {
      title: "Seulement la partie fun",
      text: "Le métier de barman, c'est aussi réapprovisionner, compter et fermer. Montre le travail de stock et de fermeture, surtout pour un poste de chef barman.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV de barman ?",
      answer:
        "Les bars et leur style, ton volume (verres par heure, ventes du bar), ton travail sur les cocktails ou les cartes, tes résultats de coût matière ou de stock et ta formation au service de l'alcool.",
    },
    {
      question: "Quel âge faut-il pour être barman ?",
      answer:
        "Aux États-Unis, cela dépend de l'État. Beaucoup fixent 21 ans pour travailler au bar, et certains autorisent des personnes plus jeunes à servir ou verser de l'alcool. Vérifie auprès de l'autorité de contrôle de l'alcool de ton État avant de postuler.",
    },
    {
      question: "Comment passer de barback à barman ?",
      answer:
        "Indique le poste de barback avec le travail de bar que tu fais déjà : réapprovisionner les postes, préparer les garnitures, tenir le poste de service. Ajoute toute formation de bar, et dis dans ton résumé que tu veux des services comme barman.",
    },
  ],
};

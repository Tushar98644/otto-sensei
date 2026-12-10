import type { ExampleWords } from "../../../examples";

export const lineCook: ExampleWords<"line-cook"> = {
  role: "Cuisinier",
  card: "Couverts, temps d'envoi et coût matière, de commis de préparation au poste grill.",
  description:
    "Exemple de CV de cuisinier : couverts, temps d'envoi et pertes, plus les compétences de poste, de découpe et d'hygiène demandées par les offres.",
  intro:
    "Un chef qui lit le CV d'un cuisinier veut savoir trois choses : quels postes tu peux tenir, quel volume tu encaisses, et si tu respectes le coût matière et l'hygiène. Cet exemple répond à chacune avec un chiffre, de la préparation et de la friteuse au poste grill un soir à 180 couverts.",
  person:
    "Victor est inventé : un cuisinier avec 6 ans dans deux restaurants de Tulsa, aujourd'hui au grill et au sauté. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV de cuisinier",
    basics: {
      headline: "Cuisinier, postes grill et sauté",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Cuisinier avec 6 ans en cuisine à fort volume, aujourd'hui au grill et au sauté sur un service du soir de 180 couverts. Tient le rythme des bons les soirs de rush, dresse selon les fiches techniques et surveille de près les pertes et les températures.",
    experience: [
      {
        title: "Cuisinier, postes grill et sauté",
        bullets: [
          "Tient le poste grill sur un service du soir de 180 couverts, avec des temps d'envoi sous 14 minutes les vendredis et samedis soir.",
          "Réduit les pertes de protéines de 18 % avec une fiche de niveaux de stock basée sur 6 semaines de ventes pour chaque jour de la semaine.",
          "Formé 5 nouveaux cuisiniers aux cuissons du grill, aux fiches de dressage et aux bons avec allergènes ; tous tenaient le poste seuls en moins de 4 semaines.",
          "Relevé les températures des chambres froides et du maintien au chaud toutes les 2 heures, sans aucune infraction sur 3 inspections sanitaires du comté.",
        ],
      },
      {
        title: "Commis de préparation et friteuse",
        bullets: [
          "Préparé 40 à 60 mises en place chaque matin selon la liste du jour, des sauces jusqu'à 30 livres de frites coupées à la main.",
          "Tenu la friteuse, les salades et le passe les soirs de sous-effectif, avec jusqu'à 3 postes sur un même service.",
        ],
      },
    ],
    education: [{ degree: "Certificat", field: "Arts culinaires" }],
    skills: [
      {
        label: "Cuisine",
        items: ["Grill", "Sauté", "Préparation culinaire", "Techniques de découpe", "Dressage"],
      },
      { label: "Hygiène", items: ["Hygiène alimentaire", "HACCP", "Gestion des allergènes"] },
      { label: "Gestion de cuisine", items: ["Fiches de niveaux de stock", "Gestion des stocks"] },
      { label: "Langues", items: ["Espagnol", "Anglais"] },
    ],
    certifications: [{ name: "ServSafe Food Protection Manager" }],
  },
  lines: [
    {
      weak: "Responsable du poste grill.",
      strong:
        "Tient le poste grill sur un service du soir de 180 couverts, avec des temps d'envoi sous 14 minutes les vendredis et samedis soir.",
    },
    {
      weak: "Aidé à la mise en place le matin.",
      strong:
        "Préparé 40 à 60 mises en place chaque matin selon la liste du jour, des sauces jusqu'à 30 livres de frites coupées à la main.",
    },
    {
      weak: "Travaillé sur la réduction du gaspillage.",
      strong:
        "Réduit les pertes de protéines de 18 % avec une fiche de niveaux de stock basée sur 6 semaines de ventes pour chaque jour de la semaine.",
    },
  ],
  skills: [{ label: "Cuisine" }, { label: "Hygiène" }, { label: "Gestion de cuisine" }],
  tips: [
    {
      title: "Nomme tes postes",
      text: "Grill, sauté, friteuse, garde-manger, préparation. Un chef qui recrute pour un poste veut le voir en haut de ton CV.",
    },
    {
      title: "Donne le volume et les temps d'envoi",
      text: "Les couverts par soir et la vitesse à laquelle ton poste a suivi en disent plus à un chef qu'une description de la carte.",
    },
    {
      title: "Montre que tu tiens au coût et à l'hygiène",
      text: "Pertes réduites, fiches de stock, relevés de température, inspections sans remarque. C'est ce travail qui rapproche un cuisinier du poste de sous-chef.",
    },
  ],
  mistakes: [
    {
      title: "« Travailleur dans une cuisine au rythme soutenu »",
      text: "Toutes les cuisines vont vite, et tous les cuisiniers l'écrivent. Tes couverts par soir et tes temps d'envoi le prouvent.",
    },
    {
      title: "Recopier la carte",
      text: "Une liste de plats ne montre pas ta part. Dis quel poste tu tenais et combien d'assiettes partaient.",
    },
    {
      title: "Oublier la formation à l'hygiène",
      text: "Aux États-Unis, de nombreux États et comtés exigent une formation à la manipulation des aliments, et beaucoup de cuisines demandent un certificat de manager pour les chefs de poste. Indique la carte ou le certificat que tu as, avec son année.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV de cuisinier ?",
      answer:
        "Les cuisines et leur style, les postes que tu as tenus, les couverts par service, les temps d'envoi, la mise en place et ta formation à l'hygiène alimentaire.",
    },
    {
      question: "Un cuisinier a-t-il besoin d'une carte d'hygiène alimentaire ?",
      answer:
        "Aux États-Unis, dans de nombreux États et comtés, oui, en général dans un délai fixé après l'embauche. Les règles varient : vérifie auprès du service de santé local. Les certificats ServSafe sont largement reconnus.",
    },
    {
      question: "Comment passer de cuisinier à sous-chef ?",
      answer:
        "Montre le travail de chef que tu fais déjà : former des cuisiniers, passer les commandes, les listes de mise en place, les résultats sur les pertes et les coûts, tenir la ligne quand le chef est absent. Donne un chiffre pour chacun.",
    },
  ],
};

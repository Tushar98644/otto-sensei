import type { ExampleWords } from "../../../examples";

export const salesRepresentative: ExampleWords<"sales-representative"> = {
  role: "Commercial terrain",
  card: "Croissance du secteur, objectifs et nouveaux comptes pour une commerciale terrain qui vend des fournitures.",
  description:
    "Exemple de CV de commercial terrain : croissance du secteur, objectifs et nouveaux comptes chiffrés, plus les compétences CRM et vente demandées.",
  intro:
    "Un CV de commercial terrain tient par ses chiffres : taille du secteur, croissance des ventes, objectifs, nouveaux comptes. Les directeurs commerciaux lisent ça en premier, et le reste seulement si les chiffres tiennent. Cet exemple suit une commerciale de la vente sédentaire jusqu'à un secteur terrain dans les fournitures médicales.",
  person:
    "Monique est inventée : une commerciale terrain avec 8 ans d'expérience, d'abord en vente sédentaire pour un distributeur industriel, puis dans la vente de fournitures médicales aux cliniques de la région de Cincinnati. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV de commerciale terrain",
    basics: {
      headline: "Commerciale terrain, fournitures médicales",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Commerciale terrain avec 8 ans dans la distribution B2B, aujourd'hui en charge d'un secteur de 9 comtés pour un grossiste en fournitures médicales. Ouvre de nouveaux comptes en face à face, garde les comptes existants approvisionnés et fidèles, et atteint ses objectifs année après année.",
    experience: [
      {
        title: "Commerciale terrain",
        bullets: [
          "Développé un secteur de 9 comtés de 2,1 M$ à 3,4 M$ de ventes annuelles en 3 ans en ouvrant 38 nouvelles cliniques et centres de chirurgie.",
          "Atteint 118 % de l'objectif en 2025 grâce à des revues trimestrielles avec les 20 premiers comptes, pour la 2e place sur 14 commerciaux de la région.",
          "Remporté un contrat de 3 ans à 780 000 $ par an auprès d'un groupe d'orthopédie de 6 sites grâce à des revues de stock mensuelles qui ont mis fin aux ruptures.",
          "Visité environ 25 comptes par semaine et saisi chaque visite dans Salesforce, avec un pipeline égal à 3 fois l'objectif.",
        ],
      },
      {
        title: "Commerciale sédentaire",
        bullets: [
          "Passé 60 appels de prospection par jour auprès d'acheteurs d'usines, en décrochant 15 rendez-vous par mois pour l'équipe terrain.",
          "Vendu des fournitures de sécurité et de maintenance en plus à 120 comptes existants, en faisant passer le panier moyen de 640 $ à 910 $.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Gestion des entreprises" }],
    skills: [
      {
        label: "Vente",
        items: [
          "Gestion de secteur",
          "Prospection",
          "Prospection téléphonique",
          "Négociation",
          "Gestion de comptes",
          "Vente additionnelle",
        ],
      },
      { label: "Outils", items: ["Salesforce", "HubSpot", "Excel"] },
    ],
  },
  lines: [
    {
      weak: "Aidé à développer les ventes de mon secteur.",
      strong:
        "Développé un secteur de 9 comtés de 2,1 M$ à 3,4 M$ de ventes annuelles en 3 ans en ouvrant 38 nouvelles cliniques et centres de chirurgie.",
    },
    {
      weak: "Atteint ou dépassé régulièrement les objectifs de vente.",
      strong:
        "Atteint 118 % de l'objectif en 2025 grâce à des revues trimestrielles avec les 20 premiers comptes, pour la 2e place sur 14 commerciaux de la région.",
    },
    {
      weak: "Effectué des appels de prospection.",
      strong:
        "Passé 60 appels de prospection par jour auprès d'acheteurs d'usines, en décrochant 15 rendez-vous par mois pour l'équipe terrain.",
    },
  ],
  skills: [{ label: "Vente" }, { label: "CRM" }, { label: "Planification" }],
  tips: [
    {
      title: "Décris le secteur",
      text: "Dis ce que tu vendais, à qui et où : la gamme de produits, le type d'acheteur, les comtés ou les États. Un responsable peut alors comparer ton secteur au sien.",
    },
    {
      title: "Commence par les objectifs et la croissance",
      text: "Pourcentage de l'objectif par année, croissance des ventes en dollars, classement dans l'équipe. Mets le chiffre le plus fort dans ton résumé pour qu'il soit lu en premier.",
    },
    {
      title: "Compte les nouveaux comptes et les gros contrats",
      text: "Combien de nouveaux comptes tu as ouverts, et un ou deux contrats qui ont compté, avec leur montant et la façon dont tu les as gagnés. Ça montre comment tu vends, pas seulement combien.",
    },
  ],
  mistakes: [
    {
      title: "« Atteint ou dépassé régulièrement les objectifs »",
      text: "Sans les chiffres, ça ressemble à tous les CV de commercial. Donne le pourcentage de l'objectif pour chaque année possible, même les années où tu en étais seulement proche.",
    },
    {
      title: "Cacher le produit",
      text: "Les acheteurs et les managers veulent savoir ce que tu vendais. Fournitures médicales, pièces industrielles et produits pour la restauration sont des ventes différentes : nomme la gamme.",
    },
    {
      title: "Oublier le suivi des comptes",
      text: "Un commercial terrain garde ses comptes autant qu'il en gagne. Ajoute les taux de réachat, les revues de comptes ou les programmes de stock qui ont fait revenir les clients.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV de commercial terrain ?",
      answer:
        "Ton secteur et ta gamme de produits, l'atteinte des objectifs par année, la croissance des ventes, les nouveaux comptes, les contrats clés, ton CRM et le type d'acheteurs à qui tu vends.",
    },
    {
      question:
        "Comment montrer mes résultats si mon entreprise garde les chiffres confidentiels ?",
      answer:
        "Utilise des pourcentages, des classements et des fourchettes plutôt que des montants exacts, comme « 118 % de l'objectif » ou « 2e sur 14 commerciaux ». Ils montrent le résultat sans dévoiler de chiffres privés.",
    },
    {
      question: "Comment passer de la vente sédentaire au terrain ?",
      answer:
        "Montre les parts du métier que tu fais déjà : prise de rendez-vous, suivi de comptes, vente additionnelle, petites affaires conclues par téléphone. Donne des chiffres pour chacune et dis dans ton résumé que tu vises un secteur terrain.",
    },
  ],
};

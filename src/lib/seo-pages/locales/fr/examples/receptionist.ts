import type { ExampleWords } from "../../../examples";

export const receptionist: ExampleWords<"receptionist"> = {
  role: "Réceptionniste",
  card: "Les appels, les visiteurs et les agendas bien tenus : la première impression d'une entreprise.",
  description:
    "Exemple de CV de réceptionniste avec des chiffres sur les appels, les visiteurs et les agendas, plus le service client et Microsoft Office demandés.",
  intro:
    "La réceptionniste est la première personne que voit un client et la voix de la ligne principale. Un bon CV montre l'activité de cet accueil et la façon dont tu le tiens : appels par jour, visiteurs, salles réservées et les petits systèmes qui gardent les bureaux sereins.",
  person:
    "Jenna est inventée : une réceptionniste avec 6 ans dans une concession automobile puis un cabinet d'avocats à Tampa. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV de réceptionniste",
    basics: {
      headline: "Réceptionniste en entreprise",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Réceptionniste avec 6 ans à des accueils très fréquentés, bilingue anglais et espagnol. Garde le standard répondu, les visiteurs bien reçus, et les salles de réunion et les agendas en ordre pour des bureaux de 70 personnes.",
    experience: [
      {
        title: "Réceptionniste en entreprise",
        bullets: [
          "Prend 80 à 100 appels par jour sur un standard de 12 lignes pour 25 avocats, en transférant chaque appel en moins d'une minute avec des messages clairs.",
          "Accueilli et enregistré environ 40 clients et visiteurs par jour, en réduisant l'attente dans le hall de 12 minutes à 5 grâce à un avis d'arrivée par SMS.",
          "Réservé 6 salles de réunion dans Outlook pour 70 personnes, en mettant fin aux doubles réservations qui arrivaient environ 3 fois par semaine.",
          "Rédigé un guide d'accueil avec 30 demandes fréquentes, pour que les intérimaires tiennent l'accueil seuls après 1 jour de passation.",
        ],
      },
      {
        title: "Réceptionniste",
        bullets: [
          "Répondu à 120 appels par jour en anglais et en espagnol pour la vente et l'atelier, et planifié 35 rendez-vous d'entretien par jour dans le logiciel de la concession.",
          "Appelé les clients 1 jour avant leur rendez-vous d'entretien, ce qui a réduit les absences de 14 % à 6 % en 4 mois.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Gestion des entreprises" }],
    skills: [
      {
        label: "Accueil",
        items: [
          "Standard multiligne",
          "Enregistrement des visiteurs",
          "Gestion d'agendas",
          "Saisie de données",
          "Courrier et coursiers",
          "Service client",
        ],
      },
      {
        label: "Logiciels",
        items: ["Microsoft Outlook", "Microsoft Word", "Excel", "Microsoft Teams"],
      },
      { label: "Langues", items: ["Anglais", "Espagnol"] },
    ],
  },
  lines: [
    {
      weak: "Répondu au téléphone et accueilli les visiteurs.",
      strong:
        "Accueilli et enregistré environ 40 clients et visiteurs par jour, en réduisant l'attente dans le hall de 12 minutes à 5 grâce à un avis d'arrivée par SMS.",
    },
    {
      weak: "Chargée de la réservation des salles de réunion.",
      strong:
        "Réservé 6 salles de réunion dans Outlook pour 70 personnes, en mettant fin aux doubles réservations qui arrivaient environ 3 fois par semaine.",
    },
    {
      weak: "Souriante et professionnelle, avec un excellent relationnel.",
      strong:
        "Appelé les clients 1 jour avant leur rendez-vous d'entretien, ce qui a réduit les absences de 14 % à 6 % en 4 mois.",
    },
  ],
  skills: [{ label: "Accueil" }, { label: "Logiciels de bureau" }],
  tips: [
    {
      title: "Montre l'activité de ton accueil",
      text: "Appels par jour, lignes du standard, visiteurs, taille des bureaux. Ces chiffres montrent à un responsable des services généraux que tu tiens son accueil un matin chargé.",
    },
    {
      title: "Nomme les systèmes que tu utilises",
      text: "Standard, enregistrement des visiteurs, réservation de salles, agenda ou logiciel de cabinet. Une réceptionniste qui connaît déjà les outils a besoin de moins de formation.",
    },
    {
      title: "Indique tes langues",
      text: "Beaucoup d'accueils reçoivent des appels dans plus d'une langue. Nomme chaque langue dans laquelle tu peux répondre, dans le résumé et les compétences.",
    },
  ],
  mistakes: [
    {
      title: "Seulement « répondu au téléphone »",
      text: "Toute réceptionniste répond au téléphone. Ajoute combien d'appels, pour combien de personnes, et ce que tu as mis en place pour simplifier.",
    },
    {
      title: "Des formules toutes faites pour le savoir-être",
      text: "« Souriante et professionnelle » figure sur la plupart des CV d'accueil. Moins d'absences ou une attente plus courte dans le hall le prouvent.",
    },
    {
      title: "Oublier ce que tu fais hors du téléphone",
      text: "Courrier, livraisons, commandes de fournitures, préparation des réunions et badges des nouveaux arrivants, c'est du vrai travail. Une ligne chiffrée montre que tu gères les bureaux, pas seulement le comptoir.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV de réceptionniste ?",
      answer:
        "Le type d'entreprise, le volume d'appels et de visiteurs, les systèmes de téléphonie et d'agenda utilisés, tes logiciels de bureau, tes langues et les tâches que tu as prises en charge pour les autres.",
    },
    {
      question: "Comment rédiger un CV de réceptionniste sans expérience ?",
      answer:
        "Commence par ton expérience en service client dans le commerce, la restauration ou un centre d'appels. Montre le volume et ta façon de gérer les coups de feu, et ajoute ta frappe et tes compétences sur Microsoft Office ou Google Workspace.",
    },
    {
      question: "Comment passer de réceptionniste à assistante administrative ?",
      answer:
        "Montre le travail administratif que tu fais déjà : agendas, déplacements, commandes de fournitures, saisie de données et rapports. Donne un chiffre à chacun, et indique dans ton résumé le poste visé.",
    },
  ],
};

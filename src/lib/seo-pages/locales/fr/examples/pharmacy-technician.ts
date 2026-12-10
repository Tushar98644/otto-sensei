import type { ExampleWords } from "../../../examples";

export const pharmacyTechnician: ExampleWords<"pharmacy-technician"> = {
  role: "Préparateur en pharmacie",
  card: "Des délivrances justes, une salle de préparation propre et moins d'attente, de l'officine à l'hôpital.",
  description:
    "Exemple de CV de préparateur en pharmacie avec des chiffres sur les ordonnances, la précision et la préparation stérile, plus la CPhT demandée.",
  intro:
    "Le travail en pharmacie se juge sur deux choses : la vitesse et la précision. Un CV de préparateur qui montre les deux, en ordonnances par jour et en erreurs repérées, se lit comme celui de quelqu'un à qui un pharmacien peut faire confiance. Cet exemple passe du comptoir d'une officine à la salle de préparation des injectables d'un hôpital.",
  person:
    "Jordan est inventé : un préparateur en pharmacie certifié avec 6 ans, d'abord en officine puis dans la pharmacie d'un hôpital à Kansas City. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV de préparateur en pharmacie",
    basics: {
      headline: "Préparateur en pharmacie certifié, CPhT, CSPT",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Préparateur en pharmacie certifié avec 6 ans en officine et en pharmacie hospitalière, qui prépare aujourd'hui des médicaments injectables dans un hôpital de 400 lits. Travaille vite sans sauter d'étape, et garde stocks et registres prêts pour toute inspection.",
    experience: [
      {
        title: "Préparateur en pharmacie II, salle des injectables",
        bullets: [
          "Préparé 90 à 120 doses injectables stériles par garde selon l'USP 797, sans aucun échec aux tests de remplissage aseptique ni d'empreintes de gants en 3 ans.",
          "Recueilli l'historique médicamenteux de 25 nouvelles admissions par jour aux urgences, avec en moyenne 2 erreurs de liste par patient repérées pour le pharmacien.",
          "Réduit les périmés dans 14 armoires automatisées de 38 000 $ par an à 11 000 $ en fixant des niveaux de stock à partir de 6 mois de données Pyxis.",
          "Rédigé 8 guides pas à pas pour la salle des injectables et formé 5 nouveaux préparateurs à y travailler seuls en moins de 6 semaines.",
        ],
      },
      {
        title: "Préparateur en pharmacie",
        bullets: [
          "Saisi et préparé 250 à 300 ordonnances par jour avec 2 pharmaciens, en repérant les mauvais dosages et les doublons avant la vérification finale.",
          "Géré avec les assureurs et les médecins 40 demandes d'autorisation préalable par semaine, réduisant l'attente des patients de 5 jours à 2.",
        ],
      },
    ],
    education: [{ degree: "Certificat", field: "Préparation en pharmacie" }],
    skills: [
      {
        label: "Pharmacie",
        items: [
          "Préparation stérile (USP 797)",
          "Saisie des ordonnances",
          "Historique médicamenteux",
          "Gestion des stocks",
          "Autorisations préalables",
        ],
      },
      { label: "Systèmes", items: ["Epic Willow", "Pyxis", "PioneerRx"] },
    ],
    certifications: [
      { name: "Certified Pharmacy Technician (CPhT)" },
      { name: "Compounded Sterile Preparation Technician (CSPT)" },
      { name: "Enregistrement de préparateur en pharmacie" },
    ],
  },
  lines: [
    {
      weak: "Préparé des ordonnances dans une pharmacie très fréquentée.",
      strong:
        "Saisi et préparé 250 à 300 ordonnances par jour avec 2 pharmaciens, en repérant les mauvais dosages et les doublons avant la vérification finale.",
    },
    {
      weak: "Chargé de la préparation des injectables.",
      strong:
        "Préparé 90 à 120 doses injectables stériles par garde selon l'USP 797, sans aucun échec aux tests de remplissage aseptique ni d'empreintes de gants en 3 ans.",
    },
    {
      weak: "Aidé à gérer les stocks de la pharmacie.",
      strong:
        "Réduit les périmés dans 14 armoires automatisées de 38 000 $ par an à 11 000 $ en fixant des niveaux de stock à partir de 6 mois de données Pyxis.",
    },
  ],
  skills: [
    { label: "Travail en pharmacie" },
    { label: "Dossiers et confidentialité" },
    { label: "Certifications" },
  ],
  tips: [
    {
      title: "Donne le volume et la précision ensemble",
      text: "Les ordonnances par jour ou les doses injectables par garde montrent la vitesse. Les erreurs repérées, les audits sans remarque ou les tests stériles réussis montrent le soin. Un responsable de pharmacie veut voir les deux.",
    },
    {
      title: "Écris en entier ta certification et ton enregistrement",
      text: "Indique la CPhT du PTCB ou l'ExCPT de la NHA, plus ta licence ou ton enregistrement auprès de l'État, avec l'État et l'année. Les règles changent d'un État à l'autre, alors vérifie auprès de ton ordre des pharmaciens.",
    },
    {
      title: "Nomme le lieu et les systèmes",
      text: "Officine, hôpital, établissement de long séjour ou pharmacie par correspondance, et les logiciels et armoires utilisés. Passer de l'officine à l'hôpital est plus facile quand le lecteur voit ce qui se recoupe.",
    },
  ],
  mistakes: [
    {
      title: "Seulement « compté et préparé des ordonnances »",
      text: "C'est l'intitulé du poste en une phrase. Ajoute combien, avec combien de pharmaciens, et ce que tu as repéré avant la vérification finale.",
    },
    {
      title: "Oublier le travail stérile ou sur médicaments dangereux",
      text: "La salle des injectables, la chimiothérapie ou une autre préparation stérile est une compétence à part que les hôpitaux recrutent. Si tu l'as pratiquée, cite la norme (USP 797 ou 800) et la durée.",
    },
    {
      title: "Cacher le travail avec les assureurs",
      text: "Autorisations préalables, demandes rejetées et appels aux assureurs prennent une grande part de la journée d'un préparateur en officine. Donne-leur une ligne avec un chiffre.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV de préparateur en pharmacie ?",
      answer:
        "Ta certification (CPhT ou ExCPT), ta licence ou ton enregistrement auprès de l'État, le type de pharmacie, le volume d'ordonnances ou de doses, la précision et les logiciels de pharmacie utilisés.",
    },
    {
      question: "Faut-il être certifié pour travailler comme préparateur en pharmacie ?",
      answer:
        "Cela dépend de l'État. Beaucoup d'États exigent un enregistrement ou une licence, et certains demandent aussi une certification nationale. Beaucoup d'hôpitaux demandent la CPhT même quand l'État ne l'exige pas, alors vérifie auprès de l'ordre des pharmaciens de ton État.",
    },
    {
      question: "Comment passer de l'officine à une pharmacie hospitalière ?",
      answer:
        "Montre ce qui se recoupe : volume, précision, stocks et travail avec les assureurs. Ajoute toute formation à la préparation stérile, une CSPT ou un cours sur les injectables, car les pharmacies hospitalières recrutent pour cela.",
    },
  ],
};

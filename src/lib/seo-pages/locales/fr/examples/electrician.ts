import type { ExampleWords } from "../../../examples";

export const electrician: ExampleWords<"electrician"> = {
  role: "Électricien",
  card: "Chantiers câblés, contrôles réussis et arrêts réduits, d'apprenti à électricien qualifié.",
  description:
    "Exemple de CV d'électricien : chantiers tertiaires, contrôles et arrêts d'usine chiffrés, plus les compétences NEC, automates et sécurité demandées.",
  intro:
    "La plupart des CV d'électricien disent la même chose : câblage, lecture de plans, respect des normes. Un chef de chantier qui recrute pour le prochain projet veut savoir quel type de travaux tu as menés, de quelle taille, et s'ils ont passé le contrôle. Cet exemple compte les chantiers, les contrôles et les arrêts.",
  person:
    "Tyler est inventé : un électricien qualifié et titulaire d'une licence (journeyman) avec 10 ans d'expérience, d'apprenti sur des chantiers tertiaires à la maintenance d'usine à Fort Worth. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV d'électricien",
    basics: {
      headline: "Électricien qualifié (journeyman), tertiaire et industrie",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Électricien qualifié et licencié avec 10 ans dans le bâtiment tertiaire et la maintenance d'usine. Lit les plans, câble selon le NEC appliqué par la ville et maintient les lignes de production en marche avec moins d'arrêts imprévus.",
    experience: [
      {
        title: "Électricien de maintenance",
        bullets: [
          "Réduit les arrêts électriques imprévus sur 14 lignes de moulage de 31 à 12 heures par trimestre en ajoutant thermographies et contrôles moteurs au plan de maintenance préventive.",
          "Recâblé les commandes moteurs et remplacé 22 démarreurs usés par des variateurs de fréquence, en baissant de 18 % la consommation des pompes de refroidissement.",
          "Remonté un défaut récurrent d'automate jusqu'à une masse desserrée dans un coffret de terrain, en supprimant 40 déclenchements intempestifs par mois sur la ligne d'emballage.",
          "Formé 6 opérateurs à la consignation pour les travaux électriques, sans aucun accident déclaré en 3 ans.",
        ],
      },
      {
        title: "Électricien qualifié",
        bullets: [
          "Dirigé une équipe de 4 sur le câblage d'un centre médical de 3 étages et 60 000 pieds carrés, en passant chaque contrôle municipal dès la première visite.",
          "Cintré et posé 9 000 pieds de conduits EMT et rigides pour l'aménagement d'un entrepôt, en terminant 6 jours avant le planning.",
        ],
      },
      {
        title: "Apprenti électricien",
        bullets: [
          "Cumulé 8 000 heures encadrées sur 25 chantiers de commerces et de bureaux, des réservations au raccordement des tableaux.",
          "Tiré et repéré 300 circuits pour la rénovation d'une école, ce qui a permis à l'équipe de finir l'appareillage 2 jours plus tôt.",
        ],
      },
    ],
    education: [{ degree: "Certificat", field: "Électrotechnique" }],
    skills: [
      {
        label: "Électricité",
        items: [
          "NEC",
          "Lecture de plans",
          "Cintrage de conduits",
          "Commande de moteurs",
          "Variateurs de fréquence",
          "Automates (PLC)",
        ],
      },
      {
        label: "Maintenance et sécurité",
        items: ["Maintenance préventive", "Thermographie", "Consignation (LOTO)", "OSHA 30"],
      },
    ],
    certifications: [
      { name: "Licence d'électricien qualifié (Journeyman Electrician License)" },
      { name: "OSHA 30 heures, construction" },
    ],
  },
  lines: [
    {
      weak: "Responsable de la maintenance électrique de l'usine.",
      strong:
        "Réduit les arrêts électriques imprévus sur 14 lignes de moulage de 31 à 12 heures par trimestre en ajoutant thermographies et contrôles moteurs au plan de maintenance préventive.",
    },
    {
      weak: "Installé du câblage et des conduits sur des chantiers tertiaires.",
      strong:
        "Dirigé une équipe de 4 sur le câblage d'un centre médical de 3 étages et 60 000 pieds carrés, en passant chaque contrôle municipal dès la première visite.",
    },
    {
      weak: "Aidé à dépanner les automates.",
      strong:
        "Remonté un défaut récurrent d'automate jusqu'à une masse desserrée dans un coffret de terrain, en supprimant 40 déclenchements intempestifs par mois sur la ligne d'emballage.",
    },
  ],
  skills: [
    { label: "Normes et plans" },
    { label: "Automatismes" },
    { label: "Sécurité et maintenance" },
  ],
  tips: [
    {
      title: "Dis quel type de travaux tu as faits",
      text: "Le résidentiel, le tertiaire et l'industrie demandent des compétences différentes. Nomme les types de bâtiments, les tensions et les systèmes, comme l'alarme incendie, la commande de moteurs ou le remplacement de branchements.",
    },
    {
      title: "Mets la licence en haut",
      text: "Indique ta licence avec l'État et l'année. La plupart des États américains délivrent une licence aux électriciens, mais certains laissent ce rôle aux villes : écris donc la licence exacte et qui l'a délivrée. Si tu es encore apprenti, donne tes heures à ce jour.",
    },
    {
      title: "Compte chantiers, contrôles et arrêts",
      text: "Pieds carrés câblés, taille de l'équipe, contrôles réussis dès la première visite, arrêts avant et après. Ce sont les chiffres que regarde un chef de chantier ou un responsable d'usine.",
    },
  ],
  mistakes: [
    {
      title: "Une liste de tâches du métier",
      text: "« Pose de prises, tirage de câbles, lecture de plans » décrit n'importe quel électricien. Choisis les chantiers dont tu es fier et dis leur taille et leur résultat.",
    },
    {
      title: "Oublier la sécurité",
      text: "Les entreprises et les usines regardent le bilan sécurité. Ajoute ta carte OSHA, ta formation à la consignation et toute période de travail sans accident.",
    },
    {
      title: "Cacher l'apprentissage",
      text: "Tes années d'apprenti sont une vraie expérience. Mets-les comme un poste, avec les heures cumulées et les travaux faits, pas seulement comme une ligne dans la formation.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV d'électricien ?",
      answer:
        "Ta licence et l'État, le type de travaux que tu as faits, les chantiers ou systèmes que tu maîtrises le mieux, ta formation sécurité et des chiffres sur la taille des chantiers, de l'équipe et les contrôles.",
    },
    {
      question: "Faut-il citer l'édition du NEC avec laquelle je travaille ?",
      answer:
        "Ça peut aider. Les États et les villes adoptent des éditions différentes du NEC, souvent avec des modifications locales : dire que tu travailles avec l'édition de ta région montre que tu suis les évolutions de la norme.",
    },
    {
      question: "Comment passer du chantier à un poste d'électricien de maintenance ?",
      answer:
        "Commence par le dépannage : moteurs, commandes, automates et les pannes que tu as résolues. Les usines cherchent quelqu'un qui trouve vite un problème et garde une ligne en marche, alors mets ces lignes en premier.",
    },
  ],
};

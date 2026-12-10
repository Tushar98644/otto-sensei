import type { ExampleWords } from "../../../examples";

export const socialWorker: ExampleWords<"social-worker"> = {
  role: "Assistant social",
  card: "Des dossiers suivis, des sorties sûres et des situations de crise, de l'hôpital au centre de soins.",
  description:
    "Exemple de CV d'assistant social avec des chiffres sur les dossiers, les sorties et les crises, plus la licence LCSW et la gestion de cas demandées.",
  intro:
    "Les CV de travail social ressemblent souvent à une liste de tâches : évaluations, orientations, notes de suivi. Les recruteurs veulent le nombre de dossiers que tu suis, les personnes accompagnées et ce qui a changé pour elles. Cet exemple suit une assistante sociale hospitalière de son master jusqu'à la licence LCSW.",
  person:
    "Lauren est inventée : une assistante sociale clinicienne diplômée d'État avec 8 ans dans une association de quartier puis dans un hôpital à Richmond. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV d'assistante sociale",
    basics: {
      headline: "Assistante sociale hospitalière, LCSW",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Assistante sociale clinicienne avec 8 ans en milieu associatif et hospitalier, aujourd'hui dans un service de médecine et d'oncologie. Prépare des sorties sûres, soutient les familles en crise et sait quels services locaux répondent vraiment au téléphone.",
    experience: [
      {
        title: "Assistante sociale hospitalière, LCSW",
        bullets: [
          "Suivi une file active de 18 à 22 patients dans 2 services de médecine et d'oncologie, avec chaque évaluation psychosociale bouclée sous 24 heures après la demande.",
          "Organisé la sortie d'environ 60 patients par mois avec les infirmières et les coordinateurs de parcours, réduisant le retard moyen lié au placement de 3,1 jours à 1,8.",
          "Mené les interventions de crise auprès des patients et des familles après un diagnostic de cancer ou un décès, avec environ 15 interventions par mois.",
          "Construit une liste partagée de 120 dispositifs locaux de logement, de transport et d'aide alimentaire avec des contacts à jour, utilisée par les 9 assistants sociaux de l'hôpital.",
        ],
      },
      {
        title: "Chargée d'accompagnement, LMSW",
        bullets: [
          "Accompagné 35 adultes souffrant de troubles psychiques sévères, en utilisant l'entretien motivationnel pour faire passer les rendez-vous honorés de 58 % à 79 %.",
          "Relogé 26 personnes dans un logement stable en 2 ans en nouant des liens avec 4 propriétaires locaux et un programme d'aide au loyer.",
        ],
      },
    ],
    education: [
      { degree: "MSW", field: "Travail social" },
      { degree: "BSW", field: "Travail social" },
    ],
    skills: [
      {
        label: "Pratique",
        items: [
          "Évaluation psychosociale",
          "Préparation de la sortie",
          "Intervention de crise",
          "Entretien motivationnel",
          "Approche tenant compte des traumatismes",
          "Directives anticipées",
        ],
      },
      { label: "Systèmes", items: ["Epic", "Microsoft Office"] },
    ],
    certifications: [{ name: "Licensed Clinical Social Worker (LCSW)" }],
  },
  lines: [
    {
      weak: "Chargée de la préparation des sorties.",
      strong:
        "Organisé la sortie d'environ 60 patients par mois avec les infirmières et les coordinateurs de parcours, réduisant le retard moyen lié au placement de 3,1 jours à 1,8.",
    },
    {
      weak: "Responsable d'un portefeuille de dossiers.",
      strong:
        "Accompagné 35 adultes souffrant de troubles psychiques sévères, en utilisant l'entretien motivationnel pour faire passer les rendez-vous honorés de 58 % à 79 %.",
    },
    {
      weak: "Aidé des personnes à trouver un logement.",
      strong:
        "Relogé 26 personnes dans un logement stable en 2 ans en nouant des liens avec 4 propriétaires locaux et un programme d'aide au loyer.",
    },
  ],
  skills: [{ label: "Pratique" }, { label: "Licences" }, { label: "Dossiers" }],
  tips: [
    {
      title: "Donne ta file active et ton public",
      text: "Combien de personnes suivies à la fois, et qui : personnes âgées, enfants et familles, adultes souffrant de troubles psychiques sévères, patients hospitalisés. Ces deux informations te situent vite.",
    },
    {
      title: "Écris ta licence en entier",
      text: "Indique la licence (LMSW, LCSW ou le titre de ton État) avec l'État et l'année. Si tu prépares la licence clinique, dis-le, avec le nombre d'heures supervisées déjà faites.",
    },
    {
      title: "Montre des résultats, pas seulement des contacts",
      text: "Sorties sans retard, relogements, rendez-vous honorés ou moins de réhospitalisations montrent ce que ton travail a changé. Choisis ceux que ton service suit.",
    },
  ],
  mistakes: [
    {
      title: "Écrire comme dans une note de suivi",
      text: "Le jargon clinique et les longues listes de démarches se lisent mal. Utilise des mots simples et un résultat par ligne.",
    },
    {
      title: "Des détails sur les personnes suivies",
      text: "N'inclus jamais de noms ou d'histoires qui permettraient d'identifier quelqu'un. Utilise des chiffres et des groupes, comme 35 adultes souffrant de troubles psychiques sévères.",
    },
    {
      title: "Oublier les stages",
      text: "En début de carrière, les stages du MSW et du BSW sont du vrai travail social. Indique la structure, les heures et le public accompagné.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV d'assistant social ?",
      answer:
        "Ton diplôme (BSW ou MSW), ta licence et son État, tes lieux d'exercice et tes publics, la taille de ta file active, tes méthodes, comme l'entretien motivationnel, et des résultats chiffrés.",
    },
    {
      question: "Quelle différence entre LMSW et LCSW ?",
      answer:
        "Dans beaucoup d'États, la LMSW est la licence qu'on obtient après un MSW et l'examen de niveau master de l'ASWB. La LCSW demande en général des heures cliniques supervisées et l'examen clinique de l'ASWB, et permet d'exercer en clinique de façon autonome. Les titres et les règles varient, alors vérifie auprès de l'organisme de ton État.",
    },
    {
      question: "Comment présenter les stages ?",
      answer:
        "Traite chacun comme un emploi : la structure, ton rôle, les dates et les heures. Ajoute 2 lignes sur les personnes accompagnées et ce que tu as fait.",
    },
  ],
};

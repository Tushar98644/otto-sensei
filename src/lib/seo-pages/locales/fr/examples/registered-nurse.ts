import type { ExampleWords } from "../../../examples";

export const registeredNurse: ExampleWords<"registered-nurse"> = {
  role: "Infirmier",
  card: "Des soins sûrs en chiffres : patients par garde, chutes, réhospitalisations et l'unité derrière.",
  description:
    "Exemple de CV d'infirmier avec des chiffres sur les patients par garde, les chutes et l'éducation à la sortie, plus la licence, l'EHR et le BLS demandés.",
  intro:
    "La plupart des CV d'infirmier listent les mêmes tâches : évaluations, médicaments, transmissions. Un recruteur sait déjà ce que fait une infirmière. Ce qu'il cherche, c'est ton service, ta charge de patients, ta licence et ce qui est devenu plus sûr ou meilleur pendant que tu y étais. Cet exemple montre chacun de ces points.",
  person:
    "Grace est inventée : une infirmière avec 7 ans en service de médecine-chirurgie puis en soins intermédiaires à Omaha, aujourd'hui infirmière responsable de garde. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV d'infirmière",
    basics: {
      headline: "Infirmière diplômée (RN), BSN, PCCN",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Infirmière avec 7 ans en médecine-chirurgie et en soins intermédiaires dans un hôpital de 300 lits, aujourd'hui responsable de garde dans une unité de 32 lits. Connue pour des gardes calmes, des transmissions claires et des patients qui rentrent chez eux en comprenant leur plan de soins.",
    experience: [
      {
        title: "Infirmière responsable de garde, soins intermédiaires",
        bullets: [
          "Coordonne des gardes de 12 heures dans une unité de soins intermédiaires de 32 lits, en répartissant les patients entre 9 infirmières et 4 aides-soignantes dans des ratios sûrs.",
          "Réduit les chutes de patients dans l'unité de 11 par an à 4 grâce à des tournées horaires et au contrôle des alarmes de lit à chaque briefing de garde.",
          "Encadré comme tutrice 14 infirmières jeunes diplômées pendant des intégrations de 12 semaines, dont 13 étaient toujours dans l'unité après leur première année.",
          "Piloté avec 2 autres infirmières un projet de transmissions au lit du patient qui a fait baisser les oublis relevés en audit de 22 % à 6 %.",
        ],
      },
      {
        title: "Infirmière, service de médecine-chirurgie",
        bullets: [
          "Pris en charge 5 à 6 patients adultes par garde après une chirurgie, avec administration de traitements IV et suivi des plaies, des drains et de la douleur.",
          "Rédigé avec l'infirmière formatrice une fiche de sortie d'une page pour les patients insuffisants cardiaques, qui a aidé à faire baisser les réhospitalisations à 30 jours de 19 % à 13 %.",
        ],
      },
      {
        title: "Étudiante infirmière en contrat",
        bullets: [
          "Relevé les constantes et assuré les soins quotidiens de 20 résidents de long séjour par garde, en signalant 3 signes précoces de sepsis à l'infirmière responsable.",
          "Réorganisé les réserves de 2 couloirs avec une liste de stocks minimums, ce qui a réduit les allers-retours du week-end vers la pharmacie centrale d'environ 8 à 2.",
        ],
      },
    ],
    education: [{ degree: "BSN", field: "Soins infirmiers" }],
    skills: [
      {
        label: "Soins",
        items: [
          "Évaluation clinique",
          "Administration des médicaments",
          "Perfusions IV",
          "Soins des plaies",
          "Télémétrie",
          "Éducation thérapeutique",
        ],
      },
      { label: "Systèmes", items: ["Epic", "Pyxis", "Microsoft Office"] },
      {
        label: "Encadrement",
        items: ["Responsable de garde", "Tutorat", "Planification des effectifs"],
      },
    ],
    certifications: [
      { name: "Registered Nurse (RN), licence multi-États" },
      { name: "Progressive Care Certified Nurse (PCCN)" },
      { name: "BLS et ACLS Provider" },
    ],
  },
  lines: [
    {
      weak: "Responsable des soins aux patients dans un service chargé.",
      strong:
        "Pris en charge 5 à 6 patients adultes par garde après une chirurgie, avec administration de traitements IV et suivi des plaies, des drains et de la douleur.",
    },
    {
      weak: "Aidé à réduire les chutes dans le service.",
      strong:
        "Réduit les chutes de patients dans l'unité de 11 par an à 4 grâce à des tournées horaires et au contrôle des alarmes de lit à chaque briefing de garde.",
    },
    {
      weak: "Formé de nouvelles infirmières.",
      strong:
        "Encadré comme tutrice 14 infirmières jeunes diplômées pendant des intégrations de 12 semaines, dont 13 étaient toujours dans l'unité après leur première année.",
    },
  ],
  skills: [{ label: "Soins cliniques" }, { label: "Dossiers et sécurité" }, { label: "Licences" }],
  tips: [
    {
      title: "Nomme le service et la charge",
      text: "Médecine-chirurgie, réanimation, soins intermédiaires, urgences ou maternité, le nombre de lits et le nombre de patients par garde. Une cadre de santé lit cela en premier pour voir si tu conviens à son service.",
    },
    {
      title: "Mets ta licence près du haut",
      text: "Indique la licence de RN avec son État, et précise si c'est une licence multi-États du compact. Ajoute BLS, ACLS ou PALS avec l'année, et toute certification de spécialité comme PCCN ou CCRN.",
    },
    {
      title: "Montre la qualité, pas seulement les tâches",
      text: "Chutes, escarres, réhospitalisations, audits de transmissions et enquêtes de satisfaction : c'est ainsi qu'une unité mesure les soins. Si un projet auquel tu as participé en a fait bouger un, donne l'avant et l'après.",
    },
  ],
  mistakes: [
    {
      title: "Chaque compétence de l'école d'infirmières",
      text: "Prendre les constantes et tenir le dossier, tout RN le fait. Garde les compétences qui correspondent au service visé, comme la télémétrie, les drains thoraciques ou la thérapie par pression négative.",
    },
    {
      title: "Oublier la responsabilité de garde et le tutorat",
      text: "Prendre la responsabilité d'une garde, encadrer des étudiants et siéger dans un comité d'unité, c'est de l'encadrement. Cela compte quand tu postules comme responsable de garde ou dans un service spécialisé, alors donne une ligne à chacun.",
    },
    {
      title: "Des données de patients sur le CV",
      text: "Ne nomme jamais un patient et ne donne aucun détail qui permettrait de l'identifier. Parle de groupes et de chiffres, comme les patients par garde ou les taux de réhospitalisation.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV d'infirmier ?",
      answer:
        "Ta licence de RN et son État, ton diplôme (ADN ou BSN), les services et spécialités où tu as travaillé, ta charge de patients, ton logiciel de dossier patient (EHR) et des certifications comme BLS et ACLS.",
    },
    {
      question: "Comment rédiger un CV d'infirmière jeune diplômée ?",
      answer:
        "Commence par ton diplôme, ton résultat au NCLEX-RN ou la date de l'examen, et tes stages cliniques avec le service et les heures. Ajoute tout travail comme aide-soignante, étudiante en contrat ou technicienne, car cela montre que tu connais déjà un service hospitalier.",
    },
    {
      question: "Dois-je indiquer une licence du compact (multi-États) ?",
      answer:
        "Oui. Écris l'État qui l'a délivrée et précise qu'elle est multi-États. Les postes en mission et en télésanté la demandent souvent. Vérifie les règles du Nurse Licensure Compact si tu déménages, car c'est ton État de résidence qui détermine ta licence.",
    },
  ],
};

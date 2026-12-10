import type { ExampleWords } from "../../../examples";

export const medicalAssistant: ExampleWords<"medical-assistant"> = {
  role: "Assistant médical",
  card: "Des patients préparés, des prélèvements faits et des plannings tenus, à l'accueil comme en consultation.",
  description:
    "Exemple de CV d'assistant médical avec des chiffres sur les patients, les prises de sang et les rendez-vous, plus l'EHR, l'ECG et la CMA demandés.",
  intro:
    "Les assistants médicaux travaillent des deux côtés d'un cabinet : ils préparent les patients, font les prises de sang et les injections en salle, puis gèrent les rendez-vous et vérifient les assurances à l'accueil. Un bon CV dit quel côté tu connais, combien de patients par jour tu vois et ce qui a mieux fonctionné grâce à toi.",
  person:
    "Alicia est inventée : une assistante médicale certifiée avec 5 ans en médecine générale et en centre de soins non programmés à Tucson. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV d'assistante médicale",
    basics: {
      headline: "Assistante médicale certifiée (CMA)",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Assistante médicale certifiée avec 5 ans en médecine générale et en soins non programmés, bilingue anglais et espagnol. Fait tourner les salles, garde les dossiers complets et laisse les patients clairs sur la suite.",
    experience: [
      {
        title: "Assistante médicale référente",
        bullets: [
          "Prépare 28 à 32 patients par jour pour 2 médecins, avec constantes, antécédents et liste de traitements saisis dans eClinicalWorks avant l'arrivée du médecin.",
          "Réalisé des prises de sang et des tests rapides pour environ 25 patients par jour, avec 2 prélèvements à refaire en 6 mois après révision de l'ordre des tubes et des étiquettes.",
          "Mis en place une check-list avant les bilans annuels qui a fait passer la part de dossiers avec dépistages à jour de 61 % à 84 %.",
          "Formé 6 nouveaux assistants médicaux à la préparation des patients, aux injections et aux ECG avec un plan de doublure de 3 semaines.",
        ],
      },
      {
        title: "Assistante médicale",
        bullets: [
          "Réalisé des ECG 12 dérivations, des tests de streptocoque et de grippe et des pansements pour jusqu'à 60 patients sans rendez-vous par garde.",
          "Vérifié l'assurance de chaque patient à l'accueil le week-end, réduisant les refus de remboursement pour droits non ouverts de 9 % à 3 %.",
        ],
      },
    ],
    education: [{ degree: "Diplôme", field: "Assistance médicale" }],
    skills: [
      {
        label: "Clinique",
        items: [
          "Constantes",
          "Prises de sang",
          "Injections",
          "ECG 12 dérivations",
          "Tests rapides",
        ],
      },
      {
        label: "Accueil",
        items: [
          "Prise de rendez-vous",
          "Vérification des assurances",
          "Codage ICD-10",
          "eClinicalWorks",
          "Epic",
        ],
      },
      { label: "Langues", items: ["Anglais", "Espagnol"] },
    ],
    certifications: [{ name: "Certified Medical Assistant (CMA)" }, { name: "BLS Provider" }],
  },
  lines: [
    {
      weak: "Pris les constantes et préparé les patients pour le médecin.",
      strong:
        "Prépare 28 à 32 patients par jour pour 2 médecins, avec constantes, antécédents et liste de traitements saisis dans eClinicalWorks avant l'arrivée du médecin.",
    },
    {
      weak: "Chargée de la vérification des assurances.",
      strong:
        "Vérifié l'assurance de chaque patient à l'accueil le week-end, réduisant les refus de remboursement pour droits non ouverts de 9 % à 3 %.",
    },
    {
      weak: "Aidé à former le personnel nouveau.",
      strong:
        "Formé 6 nouveaux assistants médicaux à la préparation des patients, aux injections et aux ECG avec un plan de doublure de 3 semaines.",
    },
  ],
  skills: [{ label: "Clinique" }, { label: "Accueil" }, { label: "Sécurité et confidentialité" }],
  tips: [
    {
      title: "Dis quel côté du cabinet tu connais",
      text: "La salle de soins, l'accueil ou les deux. Les cabinets recrutent souvent pour un côté, et un poste mixte mérite d'être nommé clairement dans le titre ou le résumé.",
    },
    {
      title: "Compte ta journée",
      text: "Patients préparés, prises de sang, ECG, injections ou appels par jour. Le volume montre à un responsable de cabinet que tu tiens le rythme de son planning.",
    },
    {
      title: "Nomme le logiciel de dossier patient",
      text: "Epic, eClinicalWorks, athenahealth ou un autre système. Apprendre un nouveau logiciel prend du temps, donc les recruteurs cherchent quelqu'un qui connaît déjà le leur.",
    },
  ],
  mistakes: [
    {
      title: "Passer sur les détails de la certification",
      text: "Écris le nom complet et l'organisme qui l'a délivrée, comme CMA (AAMA), RMA (AMT) ou CCMA (NHA), avec l'année. Beaucoup d'employeurs en demandent une, même là où l'État ne l'exige pas.",
    },
    {
      title: "Des tâches cliniques sans contexte",
      text: "Faire des prises de sang dans un centre de soins non programmés bondé n'a rien à voir avec un cabinet de spécialiste calme. Nomme le type de cabinet et le nombre de patients vus.",
    },
    {
      title: "Cacher une deuxième langue",
      text: "Un assistant médical qui accueille des patients en espagnol, en vietnamien ou dans une autre langue est très recherché dans beaucoup de cabinets. Mets-la dans ton résumé et tes compétences.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV d'assistant médical ?",
      answer:
        "Ta certification, ta formation, les types de cabinet où tu as travaillé, les patients par jour, les compétences cliniques comme les prises de sang et les ECG, les compétences d'accueil et ton logiciel de dossier patient.",
    },
    {
      question: "Les assistants médicaux ont-ils besoin d'une certification ?",
      answer:
        "La plupart des États ne délivrent pas de licence aux assistants médicaux, mais beaucoup d'employeurs préfèrent ou exigent une certification comme CMA, RMA ou CCMA. Certains États réservent des actes comme les injections ou les radios à des personnes formées, alors vérifie les règles de ton État.",
    },
    {
      question: "Comment rédiger un CV d'assistant médical sans expérience ?",
      answer:
        "Commence par ta formation et son stage : le cabinet, les heures et les gestes pratiqués sur de vrais patients. Ajoute toute expérience de service client ou d'accueil, car les cabinets l'apprécient.",
    },
  ],
};

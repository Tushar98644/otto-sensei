import type { ExampleWords } from "../../../examples";

export const dentalAssistant: ExampleWords<"dental-assistant"> = {
  role: "Assistante dentaire",
  card: "Le travail au fauteuil, les radios et la stérilisation qui gardent un planning dentaire à l'heure.",
  description:
    "Exemple de CV d'assistante dentaire avec des chiffres sur le travail au fauteuil, les radios et la stérilisation, plus le RDA et Dentrix demandés.",
  intro:
    "Les dentistes recrutent des assistantes qui font tourner la journée : salles prêtes à l'heure, radios réussies du premier coup, instruments prêts, patients rassurés. Cet exemple montre ce travail en patients par jour, en radios à refaire et en minutes gagnées entre deux rendez-vous.",
  person:
    "Kayla est inventée : une assistante dentaire enregistrée avec 5 ans dans un cabinet de dentisterie générale et un cabinet de pédodontie à Fresno. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV d'assistante dentaire",
    basics: {
      headline: "Assistante dentaire enregistrée (RDA)",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Assistante dentaire enregistrée avec 5 ans en dentisterie générale et pédiatrique. Garde le fauteuil prêt, les radios nettes et les patients anxieux calmes, pour que le dentiste tienne son planning.",
    experience: [
      {
        title: "Assistante dentaire enregistrée",
        bullets: [
          "Travaille au fauteuil avec 2 dentistes sur 14 à 18 patients par jour, des composites et couronnes aux extractions et traitements de canal.",
          "Réalisé des radios rétro-coronaires, rétro-alvéolaires et panoramiques pour environ 20 patients par jour, avec moins de 3 % de clichés à refaire aux revues mensuelles.",
          "Mis en place avec 3 autres assistantes une routine de plateaux et de remise en état des salles qui a réduit le temps entre patients de 15 minutes à 9.",
          "Géré la zone de stérilisation et les tests de spores hebdomadaires, sans test échoué ni remarque lors de 2 audits externes d'hygiène.",
        ],
      },
      {
        title: "Assistante dentaire",
        bullets: [
          "Préparé les salles et assisté le praticien pour 20 à 25 enfants par jour avec la méthode dire-montrer-faire, ce qui a réduit les soins interrompus d'environ 6 par semaine à 2.",
          "Numérisé 1 800 dossiers papier dans Dentrix en 4 mois, pour que l'accueil retrouve n'importe quel dossier en moins d'une minute.",
        ],
      },
    ],
    education: [{ degree: "Certificat", field: "Assistance dentaire" }],
    skills: [
      {
        label: "Clinique",
        items: [
          "Travail à quatre mains",
          "Radiographie dentaire",
          "Polissage coronaire",
          "Scellements de sillons",
          "Empreintes",
          "Stérilisation",
        ],
      },
      { label: "Logiciels", items: ["Dentrix", "Dexis", "Microsoft Office"] },
      { label: "Langues", items: ["Anglais", "Espagnol"] },
    ],
    certifications: [{ name: "Registered Dental Assistant (RDA)" }, { name: "BLS Provider" }],
  },
  lines: [
    {
      weak: "Assisté le dentiste pendant les soins.",
      strong:
        "Travaille au fauteuil avec 2 dentistes sur 14 à 18 patients par jour, des composites et couronnes aux extractions et traitements de canal.",
    },
    {
      weak: "Chargée de faire les radios.",
      strong:
        "Réalisé des radios rétro-coronaires, rétro-alvéolaires et panoramiques pour environ 20 patients par jour, avec moins de 3 % de clichés à refaire aux revues mensuelles.",
    },
    {
      weak: "Responsable de la stérilisation des instruments.",
      strong:
        "Géré la zone de stérilisation et les tests de spores hebdomadaires, sans test échoué ni remarque lors de 2 audits externes d'hygiène.",
    },
  ],
  skills: [{ label: "Au fauteuil" }, { label: "Cabinet" }, { label: "Sécurité" }],
  tips: [
    {
      title: "Mets d'abord ton titre reconnu par l'État",
      text: "Les règles pour les assistantes dentaires varient beaucoup d'un État à l'autre. Certains États enregistrent ou délivrent une licence aux assistantes, et la plupart exigent une formation ou un examen avant de faire des radios. Indique ce que tu as, avec l'État et l'année.",
    },
    {
      title: "Nomme les actes où tu assistes",
      text: "Dentisterie générale, pédodontie, chirurgie orale, orthodontie ou endodontie. Un cabinet spécialisé veut voir que tu connais déjà ses plateaux et ses étapes.",
    },
    {
      title: "Montre que tu tiens la journée à l'heure",
      text: "Patients par jour, temps de remise en état des salles et radios à refaire sont les chiffres qu'un dentiste ressent. Utilise-les dans tes lignes.",
    },
  ],
  mistakes: [
    {
      title: "Lister des tâches que tout le monde devine",
      text: "« Nettoyé les salles et passé les instruments » n'apprend rien. Dis combien de patients, quels actes, et ce que tu as rendu plus rapide ou plus sûr.",
    },
    {
      title: "Oublier les fonctions étendues",
      text: "Le polissage coronaire, les scellements de sillons et d'autres fonctions étendues ne sont permis qu'avec l'autorisation ou la formation requise par l'État. Si tu les as, indique-les clairement, car elles élargissent ce qu'un cabinet peut te confier.",
    },
    {
      title: "Oublier le logiciel",
      text: "Dentrix, Eaglesoft, Open Dental ou Dexis servent chaque jour pour les dossiers et les images. Connaître le même logiciel évite de la formation au cabinet, alors indique le tien.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV d'assistante dentaire ?",
      answer:
        "Ton titre reconnu par l'État (comme un RDA, une autorisation de radiographie ou la CDA de la DANB), les types de cabinet où tu as travaillé, les actes où tu assistes, la radiographie et la stérilisation, et ton logiciel de cabinet.",
    },
    {
      question: "Quelle différence entre un RDA et une CDA ?",
      answer:
        "Le RDA (registered dental assistant) est un titre délivré par certains États. La CDA (Certified Dental Assistant) est une certification nationale de la DANB. Certains États reconnaissent la CDA dans leurs propres règles, alors vérifie auprès de l'ordre dentaire de ton État.",
    },
    {
      question: "Comment rédiger un CV d'assistante dentaire sans expérience ?",
      answer:
        "Commence par ta formation, ses heures de stage et le cabinet où tu l'as fait, plus toute formation en radiographie et ta carte de RCP. Ajoute ton expérience en service client, car rassurer les patients fait partie du métier.",
    },
  ],
};

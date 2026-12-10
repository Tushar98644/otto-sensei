import type { ExampleWords } from "../../../examples";

export const warehouseWorker: ExampleWords<"warehouse-worker"> = {
  role: "Magasinier",
  card: "Cadence de préparation, fiabilité et sécurité sans faute, du quai au chariot élévateur.",
  description:
    "Exemple de CV de magasinier : cadence de préparation, fiabilité et sécurité, plus les compétences en chariot, scanner RF et expédition des offres.",
  intro:
    "Les entrepôts mesurent presque tout ce que fait un magasinier : unités par heure, taux d'erreur, remorques déchargées, jours sans accident. Un CV de magasinier qui reprend ces chiffres se lit comme un bon rapport de poste. Cet exemple va du quai de réception à la préparation de commandes et au chariot élévateur dans un grand entrepôt e-commerce.",
  person:
    "Jamal est inventé : un magasinier avec 5 ans dans des centres de distribution et des entrepôts e-commerce à Memphis. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV de magasinier",
    basics: {
      headline: "Magasinier cariste",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Magasinier avec 5 ans en réception, préparation de commandes et conduite de chariots dans des centres de distribution. Tient une cadence élevée sans perdre en fiabilité, avec un dossier sécurité sans accident sur chaque engin.",
    experience: [
      {
        title: "Magasinier",
        bullets: [
          "Prépare 140 à 160 unités par heure au scanner RF avec 99,8 % de fiabilité dans un entrepôt e-commerce de 600 000 pieds carrés.",
          "Déplace 60 à 80 palettes par poste en chariot à mât rétractable et en chariot frontal, sans aucun incident de sécurité en 3 ans.",
          "Formé 12 nouvelles recrues à la préparation au scanner et au filmage des palettes, en portant leur cadence du premier mois de 85 à 110 unités par heure.",
          "Réalisé des inventaires tournants hebdomadaires sur 2 allées, en retrouvant 18 000 $ de marchandise mal adressée avant l'inventaire annuel.",
        ],
      },
      {
        title: "Agent d'entrepôt",
        bullets: [
          "Déchargé 8 à 10 remorques par poste au quai de réception, en contrôlant chaque chargement avec la liste de colisage.",
          "Réduit les erreurs de chargement de 9 par mois à 2 en étiquetant les portes de quai par tournée et en contrôlant les palettes avant filmage.",
        ],
      },
    ],
    education: [{ degree: "Certificat", field: "Logistique et chaîne d'approvisionnement" }],
    skills: [
      {
        label: "Entrepôt",
        items: [
          "Préparation de commandes",
          "Réception et expédition",
          "Inventaires tournants",
          "Filmage des palettes",
        ],
      },
      {
        label: "Engins",
        items: ["Chariot frontal", "Chariot à mât rétractable", "Transpalette", "Scanner RF"],
      },
      { label: "Systèmes et sécurité", items: ["Manhattan WMS", "Règles de sécurité OSHA"] },
    ],
    certifications: [
      { name: "Formation de conducteur de chariot élévateur (frontal et à mât rétractable)" },
      { name: "OSHA 10-Hour General Industry" },
    ],
  },
  lines: [
    {
      weak: "Chargé de préparer et d'emballer les commandes.",
      strong:
        "Prépare 140 à 160 unités par heure au scanner RF avec 99,8 % de fiabilité dans un entrepôt e-commerce de 600 000 pieds carrés.",
    },
    {
      weak: "Aidé à décharger les camions.",
      strong:
        "Déchargé 8 à 10 remorques par poste au quai de réception, en contrôlant chaque chargement avec la liste de colisage.",
    },
    {
      weak: "Responsable de la conduite du chariot élévateur.",
      strong:
        "Déplace 60 à 80 palettes par poste en chariot à mât rétractable et en chariot frontal, sans aucun incident de sécurité en 3 ans.",
    },
  ],
  skills: [{ label: "Entrepôt" }, { label: "Engins" }, { label: "Sécurité" }],
  tips: [
    {
      title: "Donne ta cadence et ta fiabilité",
      text: "Unités ou colis par heure, taux de fiabilité, remorques par poste. Les entrepôts suivent ces chiffres chaque jour, et un chef d'équipe les lit en premier.",
    },
    {
      title: "Nomme les engins",
      text: "Chariot frontal, chariot à mât rétractable, préparateur de commandes, transpalette, scanner RF, le WMS. Dis sur lesquels tu es formé, car un site a souvent besoin d'un engin précis.",
    },
    {
      title: "Chiffre ton dossier sécurité",
      text: "Mois ou années sans accident, audits sans remarque, place au comité sécurité. Aux États-Unis, le travail en entrepôt relève des règles de l'OSHA, et les employeurs remarquent un dossier propre.",
    },
  ],
  mistakes: [
    {
      title: "« Capable de porter 50 livres »",
      text: "C'est une ligne de l'offre, pas quelque chose que tu as fait. Si l'offre le demande, dis-le une fois dans le résumé et garde les puces pour les résultats.",
    },
    {
      title: "Appeler permis une formation au chariot",
      text: "Aux États-Unis, il n'existe pas de permis cariste délivré par l'État : selon les règles de l'OSHA, c'est l'employeur qui te forme et t'évalue sur chaque type d'engin. Indique les engins, qui t'a formé et l'année.",
    },
    {
      title: "Oublier l'intérim",
      text: "Les missions d'intérim comptent. Indique l'agence avec les sites où tu as travaillé et les cadences que tu y as tenues.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV de magasinier ?",
      answer:
        "Le type d'entrepôt, ta cadence de préparation ou de chargement, ta fiabilité, les engins et scanners utilisés, les horaires et heures supplémentaires possibles, et ton dossier sécurité.",
    },
    {
      question: "Faut-il une certification cariste pour travailler en entrepôt ?",
      answer:
        "Pas pour tous les postes, mais il faut une formation pour conduire un chariot. Aux États-Unis, selon les règles de l'OSHA, l'employeur doit te former et t'évaluer, puis te réévaluer au moins tous les 3 ans. Beaucoup d'entrepôts forment leurs nouvelles recrues sur place.",
    },
    {
      question: "Comment évoluer après un poste de magasinier ?",
      answer:
        "Montre du travail de chef d'équipe : former les nouvelles recrues, inventaires tournants, gestion des stocks, remplacer le responsable de quai ou d'expédition. Des chiffres de cadence, de fiabilité et de sécurité justifient un poste de chef d'équipe.",
    },
  ],
};

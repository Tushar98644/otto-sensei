import type { ExampleWords } from "../../../examples";

export const truckDriver: ExampleWords<"truck-driver"> = {
  role: "Chauffeur poids lourd",
  card: "Miles, livraisons à l'heure et dossier sans accident, de la livraison locale à la classe A régionale.",
  description:
    "Exemple de CV de chauffeur poids lourd : miles, livraisons à l'heure et sécurité, plus le permis CDL, les mentions et les règles DOT des offres.",
  intro:
    "Les transporteurs recrutent un chauffeur sur quelques faits : classe de permis et mentions, années et miles, type de fret et tournées, et un dossier propre. Un CV de chauffeur qui donne ces faits d'emblée évite un appel au recruteur. Cet exemple va de la livraison locale en classe B au fret régional en classe A.",
  person:
    "Curtis est inventé : un chauffeur titulaire du CDL classe A avec 8 ans en livraison locale et en fret régional, basé à Toledo. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV de chauffeur poids lourd",
    basics: {
      headline: "Chauffeur CDL classe A, mentions matières dangereuses et citerne",
    },
    summary:
      "Chauffeur CDL classe A avec 8 ans et 650 000 miles en livraison locale et en fret sec régional. Planifie chaque trajet selon les limites de temps de conduite, contrôle chaque chargement et garde un dossier sans accident.",
    experience: [
      {
        title: "Chauffeur CDL classe A, régional",
        bullets: [
          "Parcourt 2 300 à 2 600 miles par semaine sur des tournées régionales en semi-remorque fourgon dans 5 États du Midwest, avec retour chaque week-end.",
          "Livré 98,6 % des chargements à l'heure sur 2 ans en planifiant avant chaque trajet les arrêts carburant et repos selon les limites de temps de conduite.",
          "Parcouru 560 000 miles sans accident ni infraction, avec un contrôle complet du véhicule avant et après chaque journée.",
          "Amélioré la consommation de 6,9 à 7,6 miles par gallon en réduisant le temps au ralenti et en utilisant le régulateur sur route dégagée.",
        ],
      },
      {
        title: "Chauffeur-livreur local, classe B",
        bullets: [
          "Assuré 12 à 18 arrêts par jour en porteur classe B, en livrant électroménager et meubles avec moins de 0,5 % des commandes en litige pour casse.",
          "Formé 4 nouveaux chauffeurs à la sécurité du hayon élévateur et aux documents de livraison ; aucun n'a eu de litige pour casse le premier mois.",
        ],
      },
    ],
    education: [{ degree: "Certificat", field: "Formation au CDL classe A" }],
    skills: [
      {
        label: "Conduite",
        items: [
          "Conduite défensive",
          "Contrôles avant départ",
          "Planification des trajets",
          "Manœuvres et mise à quai",
        ],
      },
      {
        label: "Réglementation",
        items: [
          "Règles DOT",
          "Temps de conduite et de repos",
          "Enregistreurs électroniques (ELD)",
          "Matières dangereuses",
        ],
      },
      { label: "Fret", items: ["Semi-remorque fourgon", "Citerne", "Livraison avec hayon"] },
    ],
    certifications: [
      { name: "Permis de conduire commercial (CDL) classe A, mentions H et N" },
      { name: "Certificat médical DOT" },
    ],
  },
  lines: [
    {
      weak: "Chargé de livrer les marchandises dans les délais.",
      strong:
        "Livré 98,6 % des chargements à l'heure sur 2 ans en planifiant avant chaque trajet les arrêts carburant et repos selon les limites de temps de conduite.",
    },
    {
      weak: "Responsable du carburant et de la planification des trajets.",
      strong:
        "Amélioré la consommation de 6,9 à 7,6 miles par gallon en réduisant le temps au ralenti et en utilisant le régulateur sur route dégagée.",
    },
    {
      weak: "Participé aux livraisons locales.",
      strong:
        "Assuré 12 à 18 arrêts par jour en porteur classe B, en livrant électroménager et meubles avec moins de 0,5 % des commandes en litige pour casse.",
    },
  ],
  skills: [{ label: "Permis" }, { label: "Conduite et sécurité" }, { label: "Fret" }],
  tips: [
    {
      title: "Mets le permis et les mentions en haut",
      text: "Classe, mentions comme H, N, T ou X, et toute restriction. Les recruteurs filtrent d'abord là-dessus : indique-les dans ton titre en plus de la rubrique permis.",
    },
    {
      title: "Donne tes miles et ton dossier sécurité",
      text: "Miles parcourus, années sans accident, taux de livraison à l'heure, contrôles routiers sans remarque. Les transporteurs vérifient de toute façon ton dossier de conduite : laisse le CV le raconter en premier.",
    },
    {
      title: "Précise le fret et les tournées",
      text: "Fourgon sec, frigorifique, plateau ou citerne ; local, régional ou longue distance. Colle à l'offre : un poste régional en frigorifique veut voir de l'expérience régionale en frigorifique.",
    },
  ],
  mistakes: [
    {
      title: "« Chauffeur prudent et fiable »",
      text: "Tous les chauffeurs l'écrivent. Les miles sans accident et un taux de livraison à l'heure le prouvent.",
    },
    {
      title: "Des trous sans un mot",
      text: "Les transporteurs regardent de près les trous entre deux postes de conduite. Une ligne courte, comme une formation, un congé familial ou un emploi local sans conduite, répond à la question.",
    },
    {
      title: "Indiquer un certificat médical expiré",
      text: "Le certificat médical DOT est valable jusqu'à 2 ans, et certains chauffeurs en reçoivent un plus court. Garde le tien à jour et indique sa date d'expiration si l'offre la demande.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV de chauffeur poids lourd ?",
      answer:
        "La classe de ton CDL et tes mentions, tes années et tes miles, les types de fret et de tournées, ton taux de livraison à l'heure et ton dossier sécurité, et la validité de ton certificat médical DOT.",
    },
    {
      question: "Que faut-il pour obtenir un CDL classe A ?",
      answer:
        "Aux États-Unis : un permis d'apprentissage commercial, la formation initiale des conducteurs auprès d'un organisme inscrit au registre de la FMCSA, un certificat médical DOT et la réussite de l'examen pratique. La plupart des États délivrent le permis dès 18 ans pour conduire dans l'État, mais il faut avoir 21 ans pour passer d'un État à l'autre.",
    },
    {
      question: "Faut-il indiquer tous les transporteurs pour qui j'ai roulé ?",
      answer:
        "Les dossiers de candidature des transporteurs demandent jusqu'à 10 ans d'emplois de conduite commerciale : ton CV doit correspondre à cette liste. Si elle s'allonge, regroupe les postes courts sur une ligne.",
    },
  ],
};

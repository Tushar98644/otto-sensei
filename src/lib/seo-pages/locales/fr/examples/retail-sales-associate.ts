import type { ExampleWords } from "../../../examples";

export const retailSalesAssociate: ExampleWords<"retail-sales-associate"> = {
  role: "Vendeur en magasin",
  card: "Ventes par service, articles par ticket et implantations, en chaussures et maison.",
  description:
    "Exemple de CV de vendeur en magasin : ventes par service, articles par ticket et implantations, plus les compétences de vente demandées par les offres.",
  intro:
    "Les magasins mesurent leurs vendeurs chaque jour : ventes par heure, articles par ticket, cartes ouvertes, retours. Un CV de vendeur qui reprend ces chiffres se lit comme le propre rapport du magasin. Cet exemple va d'un magasin de chaussures à un poste de vendeuse senior dans une enseigne d'équipement de la maison.",
  person:
    "Alyssa est inventée : une vendeuse senior avec 5 ans en magasin de chaussures et d'équipement de la maison à El Paso. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV de vendeuse en magasin",
    basics: {
      headline: "Vendeuse senior",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Vendeuse en magasin avec 5 ans en surface de vente, en chaussures et en équipement de la maison. Vend en écoutant d'abord, garde le magasin prêt pour le prochain rush et connaît la réserve aussi bien que la caisse.",
    experience: [
      {
        title: "Vendeuse senior",
        bullets: [
          "Réalise en moyenne 1 900 $ de ventes par service, 18 % au-dessus de la moyenne du magasin, en présentant des ambiances complètes plutôt que des articles isolés.",
          "Porté les articles par ticket de 2,1 à 2,8 en 6 mois en associant linge de lit et luminaires au moment du passage en caisse.",
          "Ouvert 140 cartes de crédit magasin en 2025 en expliquant la remise sur le premier achat en caisse, le meilleur total des 22 vendeurs.",
          "Réalisé 4 implantations saisonnières à partir des planogrammes du siège, chacune terminée un jour avant le lancement.",
        ],
      },
      {
        title: "Vendeuse",
        bullets: [
          "Conseillé 25 à 40 clients par service en mesurant les deux pieds et en observant la foulée, avec des retours à 6 % des ventes contre 10 % en moyenne régionale.",
          "Réduit l'écart d'inventaire en réserve de 3 % à moins de 1 % en mettant en place un contrôle des pointures après chaque livraison.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Gestion des entreprises" }],
    skills: [
      {
        label: "Vente",
        items: [
          "Service client",
          "Vente additionnelle",
          "Vente de la carte magasin",
          "Merchandising visuel",
        ],
      },
      {
        label: "Magasin",
        items: [
          "Encaissement",
          "Maniement des espèces",
          "Gestion des stocks",
          "Prévention des pertes",
        ],
      },
      { label: "Langues", items: ["Espagnol", "Anglais"] },
    ],
  },
  lines: [
    {
      weak: "Aidé les clients en surface de vente.",
      strong:
        "Réalise en moyenne 1 900 $ de ventes par service, 18 % au-dessus de la moyenne du magasin, en présentant des ambiances complètes plutôt que des articles isolés.",
    },
    {
      weak: "Responsable du merchandising et des implantations.",
      strong:
        "Réalisé 4 implantations saisonnières à partir des planogrammes du siège, chacune terminée un jour avant le lancement.",
    },
    {
      weak: "Aidé à gérer les stocks en réserve.",
      strong:
        "Réduit l'écart d'inventaire en réserve de 3 % à moins de 1 % en mettant en place un contrôle des pointures après chaque livraison.",
    },
  ],
  skills: [{ label: "Vente" }, { label: "Magasin" }, { label: "Outils" }],
  tips: [
    {
      title: "Reprends les chiffres de ton rapport de ventes",
      text: "Ventes par heure ou par service, articles par ticket, taux de transformation, cartes ou adhésions au programme de fidélité. Les responsables de magasin les suivent chaque jour : ils savent ce qu'est un bon chiffre.",
    },
    {
      title: "Montre aussi le travail en surface",
      text: "Implantations, planogrammes, inventaires, réception des livraisons. Un vendeur capable de mener une implantation ou une livraison, c'est quelqu'un à qui le responsable peut confier un rayon.",
    },
    {
      title: "Adapte-toi au magasin visé",
      text: "Le luxe, la grande distribution et les magasins spécialisés ne vendent pas de la même façon. Commence par l'expérience la plus proche de la leur et reprends leurs mots, comme « client » ou « invité », là où l'offre les emploie.",
    },
  ],
  mistakes: [
    {
      title: "« Excellent relationnel »",
      text: "Tous les CV de vendeur le disent. Les articles par ticket ou ton rang dans le classement des ventes de l'équipe le disent avec la preuve.",
    },
    {
      title: "Ne parler que de la caisse",
      text: "Presque tous les vendeurs passent en caisse ; peu vendent vraiment. Si tes chiffres de vente sont bons, mets-les en premier et garde la caisse en une ligne.",
    },
    {
      title: "Oublier la période des fêtes",
      text: "La haute saison montre que tu tiens les semaines les plus chargées de l'année. Mentionne le volume ou les services en plus s'ils sortent du lot.",
    },
  ],
  faq: [
    {
      question: "Quelles compétences doit montrer un CV de vendeur en magasin ?",
      answer:
        "La vente et le service client, les logiciels de caisse et de stock que tu as utilisés, le merchandising visuel et le maniement des espèces. Appuie chacune sur un chiffre tiré des rapports de ton magasin.",
    },
    {
      question: "Comment décrire un poste en magasin sans objectifs de vente ?",
      answer:
        "Sers-toi de ce qui était compté : clients conseillés par service, retours traités, adhésions, livraisons réceptionnées ou implantations terminées. Tout chiffre honnête vaut mieux qu'une liste de missions.",
    },
    {
      question: "Faut-il indiquer les jobs saisonniers et à temps partiel en magasin ?",
      answer:
        "Oui, avec leurs dates. Plusieurs jobs courts en magasin montrent une expérience suivie dans le même domaine. Si la liste s'allonge, regroupe les plus anciens sur une seule ligne.",
    },
  ],
};

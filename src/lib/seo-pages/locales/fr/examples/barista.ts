import type { ExampleWords } from "../../../examples";

export const barista: ExampleWords<"barista"> = {
  role: "Barista",
  card: "Boissons par service, temps de préparation et formation, de barista à barista principale.",
  description:
    "Exemple de CV de barista : boissons par service, temps de préparation et formation, plus les compétences d'espresso, de latte art et de service des offres.",
  intro:
    "Les responsables de café recrutent de la rapidité qui reste bonne en tasse. Un CV de barista qui compte les boissons, les temps et les pertes, et qui nomme la machine utilisée, répond aux deux moitiés. Cet exemple va d'un petit café-torréfacteur à un poste de barista principale dans un coffee shop très fréquenté.",
  person:
    "Hana est inventée : une barista principale avec 4 ans dans des cafés de spécialité à Spokane. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV de barista",
    basics: {
      headline: "Barista principale",
      links: [{ label: "Instagram" }],
    },
    summary:
      "Barista avec 4 ans dans le café de spécialité, qui encadre aujourd'hui le service du matin d'un café servant 600 boissons par jour. Rapide au comptoir, exigeante sur l'extraction et le lait, et patiente pour former les nouveaux baristas.",
    experience: [
      {
        title: "Barista principale",
        bullets: [
          "Encadre 4 baristas au service du matin, avec 350 à 400 boissons servies avant midi et des temps de préparation proches de 3 minutes.",
          "Règle l'espresso sur 2 moulins chaque matin, ce qui a réduit les shots jetés d'environ 40 par jour à 15.",
          "Formé 8 nouveaux baristas au moussage du lait et au latte art ; tous ont réussi le test boissons du café en moins de 3 semaines.",
          "Réduit les pertes de lait de 30 % avec un tableau des tailles de pichets et des niveaux de stock pour chaque service.",
        ],
      },
      {
        title: "Barista",
        bullets: [
          "Préparé 150 à 200 boissons par service sur une machine à espresso 2 groupes, en connaissant environ 60 habitués par leur prénom et leur commande.",
          "Vendu 25 livres de café en grains par semaine en proposant en caisse des dégustations du single origin de la semaine.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Arts libéraux" }],
    skills: [
      {
        label: "Café",
        items: ["Extraction d'espresso", "Latte art", "Moussage du lait", "Méthodes douces"],
      },
      { label: "Service", items: ["Service client", "Maniement des espèces", "Encaissement"] },
      { label: "Café-boutique", items: ["Hygiène alimentaire", "Ouverture et fermeture", "Stock"] },
    ],
    certifications: [
      { name: "Washington State Food Worker Card" },
      { name: "SCA Barista Skills Foundation" },
    ],
  },
  lines: [
    {
      weak: "Chargée de préparer les boissons à base d'espresso.",
      strong:
        "Préparé 150 à 200 boissons par service sur une machine à espresso 2 groupes, en connaissant environ 60 habitués par leur prénom et leur commande.",
    },
    {
      weak: "Aidé à former les nouveaux baristas.",
      strong:
        "Formé 8 nouveaux baristas au moussage du lait et au latte art ; tous ont réussi le test boissons du café en moins de 3 semaines.",
    },
    {
      weak: "Aidé aux commandes et au stock.",
      strong:
        "Réduit les pertes de lait de 30 % avec un tableau des tailles de pichets et des niveaux de stock pour chaque service.",
    },
  ],
  skills: [{ label: "Bar à café" }, { label: "Service" }, { label: "Caisse" }],
  tips: [
    {
      title: "Compte les boissons et le temps",
      text: "Boissons par service ou par heure, temps de préparation, temps au drive. Un responsable de café veut de la rapidité qui reste bonne en tasse : montre les deux.",
    },
    {
      title: "Nomme ta machine et tes méthodes",
      text: "Taille de la machine à espresso, moulins, méthodes douces ou café filtre en batch, latte art. Les cafés de spécialité lisent ces détails pour savoir combien de formation il te faudra.",
    },
    {
      title: "Indique ta carte d'hygiène alimentaire",
      text: "Aux États-Unis, de nombreux États et comtés exigent une carte de manipulation des aliments pour les baristas. Indique-la avec son année et vérifie la règle du service de santé local.",
    },
  ],
  mistakes: [
    {
      title: "« Passionnée de café »",
      text: "Presque tous les candidats le sont. Dis plutôt ce que tu en fais : réglages, dégustations, formation des nouveaux baristas.",
    },
    {
      title: "Oublier la caisse et le nettoyage",
      text: "Ouvrir, fermer, la caisse et les relevés de nettoyage, c'est la moitié du métier. Une ligne là-dessus montre au responsable qu'il peut te confier un service.",
    },
    {
      title: "La liste de toutes les boissons",
      text: "Les responsables partent du principe que tu sais faire un latte. Garde la place pour le volume, les contrôles qualité et les personnes que tu as formées.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV de barista ?",
      answer:
        "Les cafés et leur style, les boissons par service, ta machine et tes compétences en café, la caisse, l'ouverture et la fermeture, et ta carte d'hygiène alimentaire.",
    },
    {
      question: "Peut-on devenir barista sans expérience ?",
      answer:
        "Beaucoup de cafés forment leurs nouvelles recrues. Montre tes expériences au contact du public, tout travail avec des aliments ou des espèces et tes disponibilités, et cite toute formation café que tu as suivie.",
    },
    {
      question: "Un certificat de barista vaut-il la peine sur un CV ?",
      answer:
        "Une formation comme les modules barista de la Specialty Coffee Association montre de l'intérêt et des bases solides. Elle compte surtout dans les cafés de spécialité ; dans les grandes chaînes, l'expérience et les disponibilités comptent souvent davantage.",
    },
  ],
};

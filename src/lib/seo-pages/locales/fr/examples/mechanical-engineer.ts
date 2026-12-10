import type { ExampleWords } from "../../../examples";

export const mechanicalEngineer: ExampleWords<"mechanical-engineer"> = {
  role: "Ingénieur mécanique",
  card: "Pièces conçues, coûts réduits et défaillances résolues, du modèle CAO à la production.",
  description:
    "Exemple de CV d'ingénieur mécanique : conception, calcul et coûts chiffrés, plus les compétences CAO, FEA et GD&T demandées par les offres d'ingénierie.",
  intro:
    "Le CV d'un ingénieur mécanique ressemble souvent à une liste de logiciels : SolidWorks, Ansys, MATLAB. Les recruteurs veulent voir ce que tu as construit avec. Cet exemple suit les pièces du modèle à la production et mesure chacune en coût, en poids, en temps d'essai et en défaillances résolues.",
  person:
    "Erin est inventée : une ingénieure mécanique avec 7 ans d'expérience, d'abord sur des sièges de bureau puis sur des convoyeurs industriels à Grand Rapids. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV d'ingénieure mécanique",
    basics: {
      headline: "Ingénieure mécanique senior",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Ingénieure mécanique avec 7 ans à mener des pièces de mobilier et de convoyeurs du premier croquis à la production. Conçoit sous SolidWorks, valide par la simulation FEA et les essais, et travaille avec l'atelier pour que les pièces soient simples à fabriquer.",
    experience: [
      {
        title: "Ingénieure mécanique senior",
        bullets: [
          "Reconçu le support de motorisation d'un convoyeur sous SolidWorks, en passant de 14 à 8 pièces et en baissant le coût unitaire de 46 $ sur 2 400 unités par an.",
          "Mené une simulation FEA sous Ansys sur un nouveau châssis, en retirant 12 % du poids d'acier tout en gardant un coefficient de sécurité de 2,5 à pleine charge.",
          "Piloté l'analyse des causes racines de casses de roulements chez 3 clients ; une tolérance d'arbre revue a mis fin aux réclamations sous garantie en 2 trimestres.",
          "Défini le GD&T de 120 plans avec l'atelier d'usinage, en faisant passer les rebuts de première pièce de 9 % à 2 %.",
        ],
      },
      {
        title: "Ingénieure en conception mécanique",
        bullets: [
          "Conçu le mécanisme d'inclinaison d'une gamme de sièges de bureau vendue à 40 000 unités la première année, du croquis à la production en 11 mois.",
          "Construit un modèle MATLAB de fatigue des ressorts d'assise, qui a réduit les campagnes d'essais physiques de 6 à 3 et fait gagner 5 semaines par lancement.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Génie mécanique" }],
    skills: [
      {
        label: "Conception",
        items: [
          "SolidWorks",
          "AutoCAD",
          "GD&T",
          "Chaînes de cotes",
          "Conception pour la fabrication",
        ],
      },
      { label: "Calcul", items: ["FEA", "Ansys", "MATLAB", "Analyse des causes racines"] },
      { label: "Production", items: ["Prototypage", "Lean", "Six Sigma"] },
    ],
    certifications: [{ name: "Certified SOLIDWORKS Professional (CSWP)" }],
  },
  lines: [
    {
      weak: "Responsable de la conception de pièces de convoyeurs.",
      strong:
        "Reconçu le support de motorisation d'un convoyeur sous SolidWorks, en passant de 14 à 8 pièces et en baissant le coût unitaire de 46 $ sur 2 400 unités par an.",
    },
    {
      weak: "Effectué des calculs FEA sur de nouvelles conceptions.",
      strong:
        "Mené une simulation FEA sous Ansys sur un nouveau châssis, en retirant 12 % du poids d'acier tout en gardant un coefficient de sécurité de 2,5 à pleine charge.",
    },
    {
      weak: "Participé à l'analyse des causes de défaillances terrain.",
      strong:
        "Piloté l'analyse des causes racines de casses de roulements chez 3 clients ; une tolérance d'arbre revue a mis fin aux réclamations sous garantie en 2 trimestres.",
    },
  ],
  skills: [{ label: "CAO et plans" }, { label: "Calcul" }, { label: "Industrialisation" }],
  tips: [
    {
      title: "Montre la pièce, pas le logiciel",
      text: "Dis ce que tu as conçu, à quoi ça sert et où ça a fini. Une liste d'outils se copie facilement ; un support moins cher fabriqué par milliers, non.",
    },
    {
      title: "Donne un résultat à chaque conception",
      text: "Coût unitaire, poids, nombre de pièces, temps d'essai, réclamations sous garantie, taux de rebut. Choisis celui qui comptait le plus pour cette pièce et donne un avant et un après.",
    },
    {
      title: "Indique le FE ou le PE quand c'est utile",
      text: "Le conseil, le CVC et le bâtiment demandent souvent la licence PE, alors que beaucoup de postes en conception produit ne la demandent pas. Si tu as réussi l'examen FE ou si tu as le PE, indique-le avec l'État et l'année.",
    },
  ],
  mistakes: [
    {
      title: "Un mur d'outils",
      text: "Dix logiciels de CAO et de calcul à la suite en disent peu. Commence par ceux que cite l'offre et montre-les à l'œuvre dans tes puces.",
    },
    {
      title: "Les projets d'école avant les vrais",
      text: "Après quelques années de métier, le projet de fin d'études tient en une ligne, ou pas du tout. Mets d'abord les pièces arrivées en production et les défaillances résolues.",
    },
    {
      title: "Oublier l'atelier",
      text: "Une pièce difficile à fabriquer coûte cher. Si tu as travaillé avec des usineurs, des fournisseurs ou la ligne pour simplifier une pièce, dis ce qui a changé.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV d'ingénieur mécanique ?",
      answer:
        "Les pièces ou systèmes que tu as conçus, les outils de CAO et de calcul utilisés, des résultats en coût, en poids ou en défaillances, ton diplôme, et tout FE, PE ou certification CAO.",
    },
    {
      question: "Faut-il ajouter un portfolio à un CV d'ingénieur mécanique ?",
      answer:
        "Un lien vers un court portfolio avec des rendus, des plans ou des photos d'essais peut aider, à condition de ne montrer que ce que tu as le droit de partager. Demande à ton employeur avant d'utiliser ses conceptions.",
    },
    {
      question:
        "Comment montrer un travail de conception couvert par un accord de confidentialité ?",
      answer:
        "Décris la pièce par sa fonction, pas par son nom, par exemple « un support de motorisation de convoyeur », et garde les chiffres en pourcentages ou en fourchettes si les valeurs exactes sont confidentielles.",
    },
  ],
};

import type { ExampleWords } from "../../../examples";

export const civilEngineer: ExampleWords<"civil-engineer"> = {
  role: "Ingénieur génie civil",
  card: "Plans validés, budgets tenus et crues modélisées, du chantier à la licence PE.",
  description:
    "Exemple de CV d'ingénieur génie civil : VRD, assainissement et budgets chiffrés, plus les compétences Civil 3D, HEC-RAS et P6 demandées par les offres.",
  intro:
    "Les CV d'ingénieur en génie civil listent souvent des types de projets : terrassement, assainissement, voirie. Un recruteur en bureau d'études ou dans une collectivité veut aussi savoir quelle taille avaient les projets, comment ils ont passé l'instruction et s'ils ont tenu le budget. Cet exemple donne à chaque projet une taille, un résultat d'instruction et un coût.",
  person:
    "Rafael est inventé : un ingénieur génie civil titulaire d'une licence avec 8 ans d'expérience, d'abord ingénieur travaux chez une entreprise de routes, puis en conception VRD dans un bureau d'études à Stockton. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV d'ingénieur génie civil",
    basics: {
      headline: "Ingénieur génie civil, PE",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Ingénieur génie civil licencié avec 8 ans en aménagement et en voirie, du chantier à la conception. Produit des plans propres sous Civil 3D, modélise l'hydraulique sous HEC-RAS et tient les projets dans leurs honoraires et leur planning.",
    experience: [
      {
        title: "Ingénieur génie civil",
        bullets: [
          "Conçu les plans de terrassement, d'eaux pluviales et de voirie sous Civil 3D pour 14 sites résidentiels et scolaires, dont 12 validés dès la première instruction du comté.",
          "Modélisé le franchissement d'un ruisseau sous HEC-RAS et redimensionné le dalot, en mettant 2 rues hors de la crue centennale et en économisant 380 000 $ par rapport à l'avant-projet.",
          "Réduit les remarques d'instruction par dépôt de 35 à 12 en rédigeant une check-list qualité pour les plans et les notes de calcul, utilisée aujourd'hui par 9 ingénieurs.",
          "Géré des honoraires d'études jusqu'à 600 000 $ par projet et livré 10 projets sur 11 dans le budget.",
        ],
      },
      {
        title: "Ingénieur travaux",
        bullets: [
          "Suivi le planning de 25 M$ de travaux de voirie et de réseaux sous Primavera P6, en terminant l'élargissement d'une route sur 2 miles 3 semaines en avance.",
          "Résolu 300 demandes d'information (RFI) et visas avec les concepteurs, en tenant un délai moyen de réponse sous 5 jours.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Génie civil" }],
    skills: [
      {
        label: "Conception",
        items: [
          "Civil 3D",
          "AutoCAD",
          "HEC-RAS",
          "Terrassement et assainissement",
          "Gestion des eaux pluviales",
        ],
      },
      {
        label: "Conduite de projet",
        items: ["Primavera P6", "Microsoft Project", "RFI et visas", "Estimation des coûts"],
      },
      { label: "Cartographie", items: ["SIG (GIS)", "Bluebeam"] },
    ],
    certifications: [{ name: "Professional Engineer (PE), génie civil" }],
  },
  lines: [
    {
      weak: "Responsable des plans de terrassement et d'assainissement.",
      strong:
        "Conçu les plans de terrassement, d'eaux pluviales et de voirie sous Civil 3D pour 14 sites résidentiels et scolaires, dont 12 validés dès la première instruction du comté.",
    },
    {
      weak: "Participé à la conception d'un dalot.",
      strong:
        "Modélisé le franchissement d'un ruisseau sous HEC-RAS et redimensionné le dalot, en mettant 2 rues hors de la crue centennale et en économisant 380 000 $ par rapport à l'avant-projet.",
    },
    {
      weak: "Géré les RFI et les visas.",
      strong:
        "Résolu 300 demandes d'information (RFI) et visas avec les concepteurs, en tenant un délai moyen de réponse sous 5 jours.",
    },
  ],
  skills: [{ label: "Conception" }, { label: "Outils de projet" }, { label: "Maquette numérique" }],
  tips: [
    {
      title: "Donne une taille à chaque projet",
      text: "Acres, miles, surface bâtie ou coût des travaux. Le lecteur distingue alors un parking d'un échangeur autoroutier d'un coup d'œil.",
    },
    {
      title: "Montre comment tes plans ont passé l'instruction",
      text: "Les collectivités comme les bureaux d'études regardent combien de tours d'instruction un dossier a demandé. Des validations au premier tour et peu de remarques montrent que tes plans sont propres.",
    },
    {
      title: "Écris la licence comme l'ordre l'écrit",
      text: "Mets PE après ton nom et indique la licence avec l'État et l'année. Si tu as réussi l'examen FE sans être encore licencié, indique EIT ou EI, selon le terme de ton État.",
    },
  ],
  mistakes: [
    {
      title: "Des listes de projets sans ton rôle",
      text: "Une liste de noms de projets ne dit pas ce que tu y as fait. Pour chacun, précise si tu l'as conçu, vérifié, piloté ou construit.",
    },
    {
      title: "Oublier honoraires et délais",
      text: "Les bureaux d'études vivent d'honoraires et d'heures. Si tu as tenu des projets dans le budget ou en avance, donne les chiffres.",
    },
    {
      title: "Cacher l'expérience chantier",
      text: "Le temps passé sur chantier comme ingénieur travaux est un atout en conception. Garde-le sur la page avec les RFI, les contrôles ou les plannings que tu as suivis.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV d'ingénieur génie civil ?",
      answer:
        "Ton statut PE ou EIT, les types et tailles de projets sur lesquels tu as travaillé, ton rôle sur chacun, les outils de conception et de planification utilisés, et des résultats comme les tours d'instruction, le budget et les délais.",
    },
    {
      question: "Faut-il la licence PE pour postuler en génie civil aux États-Unis ?",
      answer:
        "Pas pour les postes débutants, qui demandent souvent l'EIT ou l'intention de passer l'examen FE. Les postes seniors qui signent et tamponnent des plans exigent la licence PE dans l'État où se font les travaux.",
    },
    {
      question: "Faut-il séparer l'expérience en conception et en travaux ?",
      answer:
        "Garde chaque poste dans l'ordre, mais adapte les puces au poste visé. Pour la conception, commence par les plans et les modèles ; pour les travaux, par les plannings, les RFI et le terrain.",
    },
  ],
};

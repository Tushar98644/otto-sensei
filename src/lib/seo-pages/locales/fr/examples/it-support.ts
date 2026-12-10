import type { ExampleWords } from "../../../examples";

export const itSupport: ExampleWords<"it-support"> = {
  role: "Technicien support informatique",
  card: "Tickets résolus, postes installés et problèmes récurrents supprimés, du helpdesk au support de proximité.",
  description:
    "Exemple de CV de technicien support : tickets, installation de postes et résolution au premier appel chiffrés, et les compétences Microsoft 365 demandées.",
  intro:
    "Les CV de support informatique s'arrêtent souvent à « résolution de tickets et installation de PC ». Tous les helpdesks font ça. Un recruteur veut voir combien, à quelle vitesse et quels problèmes ont cessé de revenir. Cet exemple compte les tickets, le temps d'installation et les correctifs qui ont réduit les appels récurrents.",
  person:
    "Brian est inventé : un technicien support informatique avec 7 ans d'expérience, du helpdesk d'un imprimeur au support de proximité chez un assureur à Des Moines. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV de technicien support informatique",
    basics: {
      headline: "Technicien support informatique",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Technicien support informatique avec 7 ans en helpdesk et support de proximité pour des sites de 200 à 600 personnes. Règle les problèmes dès le premier appel quand c'est possible, gère des parcs Windows et Mac, et rédige les guides qui empêchent les mêmes tickets de revenir.",
    experience: [
      {
        title: "Technicien support informatique",
        bullets: [
          "Résolu environ 25 tickets par jour dans ServiceNow pour 600 salariés, avec 78 % de résolution au premier contact et une note utilisateur de 4,7 sur 5.",
          "Migré 450 PC portables Windows vers Intune et 80 Mac vers Jamf, en faisant passer l'installation d'un nouveau poste de 3 heures à 40 minutes.",
          "Rédigé 60 articles de base de connaissances sur les mots de passe, le VPN et les imprimantes, qui ont réduit ces tickets de 30 % en 6 mois.",
          "Supprimé 1 200 comptes inactifs dans Active Directory avec un script PowerShell, en comblant une faille relevée par l'audit annuel.",
        ],
      },
      {
        title: "Technicien helpdesk",
        bullets: [
          "Répondu à 40 appels et chats par jour pour 3 sites, en escaladant moins de 10 % des tickets à l'équipe réseau.",
          "Préparé les PC portables, téléphones et comptes Microsoft 365 de 150 nouveaux arrivants, chacun prêt dès le premier matin.",
        ],
      },
    ],
    education: [{ degree: "A.A.S.", field: "Technologies de l'information" }],
    skills: [
      {
        label: "Support",
        items: [
          "Helpdesk",
          "Support de proximité",
          "ServiceNow",
          "ITIL",
          "Prise en main à distance",
        ],
      },
      {
        label: "Systèmes",
        items: [
          "Windows 11",
          "macOS",
          "Active Directory",
          "Microsoft 365",
          "Intune",
          "Jamf",
          "PowerShell",
        ],
      },
    ],
    certifications: [{ name: "CompTIA A+" }, { name: "ITIL 4 Foundation" }],
  },
  lines: [
    {
      weak: "Responsable des tickets du helpdesk.",
      strong:
        "Résolu environ 25 tickets par jour dans ServiceNow pour 600 salariés, avec 78 % de résolution au premier contact et une note utilisateur de 4,7 sur 5.",
    },
    {
      weak: "Installé des PC portables pour les salariés.",
      strong:
        "Migré 450 PC portables Windows vers Intune et 80 Mac vers Jamf, en faisant passer l'installation d'un nouveau poste de 3 heures à 40 minutes.",
    },
    {
      weak: "Aidé au nettoyage d'Active Directory.",
      strong:
        "Supprimé 1 200 comptes inactifs dans Active Directory avec un script PowerShell, en comblant une faille relevée par l'audit annuel.",
    },
  ],
  skills: [{ label: "Support" }, { label: "Systèmes" }, { label: "Scripts" }],
  tips: [
    {
      title: "Utilise les chiffres que suit ton helpdesk",
      text: "Tickets par jour, résolution au premier contact, délai de résolution, note utilisateur, taux d'escalade. Si tu n'as pas un chiffre exact, donne une fourchette que tu sais expliquer en entretien.",
    },
    {
      title: "Nomme les systèmes que tu gères",
      text: "Écris les noms exacts : Microsoft 365, Active Directory, Intune, Jamf, ServiceNow. Les offres les citent, et un recruteur cherchera les mêmes mots.",
    },
    {
      title: "Montre les correctifs qui ont tenu",
      text: "Un script, un guide ou un changement de configuration qui a fait disparaître tout un type de ticket, c'est ce qui te fait passer du helpdesk aux systèmes. Donne-lui sa propre ligne.",
    },
  ],
  mistakes: [
    {
      title: "« Support technique aux utilisateurs finaux »",
      text: "C'est l'intitulé du poste en une phrase. Dis combien d'utilisateurs, quels problèmes et avec quel résultat.",
    },
    {
      title: "La liste de tous les systèmes croisés",
      text: "Les vieux systèmes d'exploitation et les outils que plus personne n'utilise repoussent les actuels vers le bas. Garde ce que demande l'offre et ce que tu as utilisé ces dernières années.",
    },
    {
      title: "Oublier les certifications",
      text: "Beaucoup d'offres de helpdesk demandent CompTIA A+ ou équivalent. Si tu l'as, mets-la bien en vue, avec l'année ; si tu la prépares, dis-le.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV de technicien support informatique ?",
      answer:
        "Le nombre d'utilisateurs que tu as accompagnés, les systèmes et outils avec lesquels tu travailles, tes chiffres de tickets, les correctifs qui ont réduit les problèmes récurrents et des certifications comme CompTIA A+.",
    },
    {
      question: "Faut-il une certification pour un poste de support informatique ?",
      answer:
        "Pas toujours, mais beaucoup d'offres de premier niveau demandent CompTIA A+ ou la valorisent. L'expérience pratique, même tirée d'un lab maison ou de bénévolat, aide aussi si tu la présentes clairement.",
    },
    {
      question: "Comment passer du helpdesk à un poste systèmes ou réseau ?",
      answer:
        "Montre le travail plus poussé que tu fais déjà : scripts, gestion des postes, nettoyage de comptes, correctifs réseau. Ajoute ensuite la certification ou le lab qui correspond au poste visé.",
    },
  ],
};

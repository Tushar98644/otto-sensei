import type { ExampleWords } from "../../../examples";

export const securityGuard: ExampleWords<"security-guard"> = {
  role: "Agent de sécurité",
  card: "Rondes, caméras, sang-froid et rapports clairs, d'un centre commercial à un site hospitalier.",
  description:
    "Exemple de CV d'agent de sécurité : rondes, vidéosurveillance, incidents et désescalade chiffrés, plus la licence et les premiers secours demandés.",
  intro:
    "Les CV d'agent de sécurité disent souvent la même chose : rondes, surveillance des caméras, rédaction de rapports. Un responsable sécurité veut savoir quelle taille avait le site, ce que tu as repéré et comment tu as géré les gens quand la tension montait. Cet exemple compte les rondes, les caméras, les incidents et les rapports qui vont avec.",
  person:
    "Darnell est inventé : un agent de sécurité non armé et licencié avec 7 ans d'expérience, d'abord dans un centre commercial puis de nuit sur un site hospitalier à Orlando. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV d'agent de sécurité",
    basics: {
      headline: "Agent de sécurité, licence Class D",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Agent de sécurité licencié avec 7 ans dans la sécurité de commerces et d'hôpitaux, aujourd'hui chef des rondes de nuit sur un site de 6 bâtiments. Tient les rondes à l'heure, calme les situations tendues avant qu'elles ne dégénèrent et rédige des rapports qui tiennent face à la police et aux clients.",
    experience: [
      {
        title: "Chef d'équipe sécurité",
        bullets: [
          "Assuré les rondes de nuit sur un site hospitalier de 6 bâtiments, avec 14 rondes par service enregistrées dans une application de pointage et aucun point de contrôle manqué en 2025.",
          "Désamorcé environ 20 situations par mois avec des visiteurs agités aux urgences, avec seulement 3 interventions de police en 2 ans.",
          "Surveillé 120 caméras et le contrôle d'accès par badge, en repérant des portes bloquées ouvertes, ce qui a conduit à poser de nouvelles alarmes sur 4 entrées.",
          "Rédigé 300 rapports d'incident avec heures, noms et extraits vidéo, sans aucun retour du client ou de la police pour information manquante.",
        ],
      },
      {
        title: "Agent de sécurité",
        bullets: [
          "Réduit de 25 % la démarque due au vol dans 3 grandes enseignes en un an en planifiant avec les responsables de magasin les horaires de ronde et la couverture caméra.",
          "Répondu à 15 à 25 demandes d'aide par jour de clients et de commerçants, des enfants perdus aux clés enfermées dans une voiture.",
        ],
      },
    ],
    education: [{ degree: "Diplôme", field: "Fin d'études secondaires (high school)" }],
    skills: [
      {
        label: "Sécurité",
        items: [
          "Rondes",
          "Vidéosurveillance",
          "Contrôle d'accès",
          "Désescalade",
          "Rapports d'incident",
          "Prévention des pertes",
        ],
      },
      {
        label: "Secours",
        items: ["Premiers secours", "RCP et DAE", "Intervention d'urgence"],
      },
    ],
    certifications: [
      { name: "Licence d'agent de sécurité Class D (Class D Security Officer License)" },
      { name: "Premiers secours, RCP et DAE adulte" },
    ],
  },
  lines: [
    {
      weak: "Chargé des rondes du bâtiment.",
      strong:
        "Assuré les rondes de nuit sur un site hospitalier de 6 bâtiments, avec 14 rondes par service enregistrées dans une application de pointage et aucun point de contrôle manqué en 2025.",
    },
    {
      weak: "Surveillé les caméras de sécurité.",
      strong:
        "Surveillé 120 caméras et le contrôle d'accès par badge, en repérant des portes bloquées ouvertes, ce qui a conduit à poser de nouvelles alarmes sur 4 entrées.",
    },
    {
      weak: "Géré des visiteurs difficiles.",
      strong:
        "Désamorcé environ 20 situations par mois avec des visiteurs agités aux urgences, avec seulement 3 interventions de police en 2 ans.",
    },
  ],
  skills: [{ label: "Sécurité" }, { label: "Secourisme" }, { label: "Accueil et rapports" }],
  tips: [
    {
      title: "Mets ta licence en premier",
      text: "Beaucoup d'États américains exigent une licence ou un enregistrement d'agent de sécurité, et les heures de formation varient d'un État à l'autre. Écris la licence exacte, comme la Class D de Floride, avec l'année, et vérifie ce que demande ton État.",
    },
    {
      title: "Décris le site",
      text: "Un hôpital, un centre commercial, une tour de bureaux et un entrepôt demandent des compétences différentes. Indique le type et la taille de chaque site, tes horaires et si tu travaillais seul ou en chef d'équipe.",
    },
    {
      title: "Compte ce que tu as géré",
      text: "Rondes par service, caméras surveillées, incidents par mois, rapports rédigés, appels traités. Ces chiffres montrent à un responsable l'activité de ton poste et comment tu as suivi.",
    },
  ],
  mistakes: [
    {
      title: "« Assuré la sécurité des locaux »",
      text: "Tous les agents le font. Dis comment : les rondes, les caméras, les portes réparées, les incidents arrêtés à temps.",
    },
    {
      title: "Oublier le contact humain",
      text: "L'essentiel du travail se fait avec des gens : visiteurs, clients, personnel, parfois en colère. Une ligne chiffrée sur la désescalade vaut plus qu'une liste de tâches.",
    },
    {
      title: "Des certifications périmées ou absentes",
      text: "Une carte de premiers secours ou de RCP périmée fait mauvaise impression. Garde-les à jour, indique l'organisme et l'année, et ajoute toute formation d'État terminée.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV d'agent de sécurité ?",
      answer:
        "Ta licence d'État, les sites que tu as gardés et tes horaires, le travail de ronde et de vidéosurveillance, les incidents gérés, la rédaction de rapports et ta formation aux premiers secours ou à la RCP.",
    },
    {
      question: "Faut-il une licence pour être agent de sécurité aux États-Unis ?",
      answer:
        "Dans beaucoup d'États, oui : il faut une licence ou un enregistrement d'État, et les postes armés exigent une licence à part. Les règles et les heures de formation varient, alors renseigne-toi auprès de l'organisme de ton État.",
    },
    {
      question: "Comment passer chef d'équipe ou superviseur ?",
      answer:
        "Montre le travail d'encadrement que tu fais déjà : former les nouveaux agents, rédiger les consignes de poste, couvrir des services, faire le lien avec la police ou les clients. Donne des chiffres pour chacun et indique le poste visé dans ton résumé.",
    },
  ],
};

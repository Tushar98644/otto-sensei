import type { ExampleWords } from "../../../examples";

export const server: ExampleWords<"server"> = {
  role: "Serveur",
  card: "Couverts, ticket moyen et événements privés, d'un diner à un bistrot très fréquenté.",
  description:
    "Exemple de CV de serveur : couverts, ticket moyen et événements, plus les compétences de service, de caisse et d'hygiène demandées par les offres.",
  intro:
    "Les responsables de restaurant recrutent un serveur pour trois choses : combien de tables il peut tenir, comment il vend, et comment il veille à la sécurité et au plaisir des clients. Un CV de serveur qui chiffre chacune se lit comme un bon compte rendu de service. Cet exemple va d'un diner de petits-déjeuners à un bistrot en service complet.",
  person:
    "Tessa est inventée : une serveuse avec 6 ans dans un diner puis un bistrot de 140 couverts à Oakland. Les noms, les entreprises et les chiffres sont inventés.",
  resume: {
    title: "CV de serveuse",
    basics: {
      headline: "Serveuse en restaurant",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Serveuse avec 6 ans en restauration à fort volume, aujourd'hui dans un bistrot de 140 places avec bar complet. Tient un grand rang, vend la carte avec soin et prend au sérieux les allergies et le service d'alcool.",
    experience: [
      {
        title: "Serveuse",
        bullets: [
          "Sert 6 à 8 tables par service dans une salle de 140 places, avec 55 couverts en moyenne les vendredis et samedis soir.",
          "Porté le ticket moyen de 38 $ à 46 $ par client en suggérant des accords mets et vins et les suggestions du chef.",
          "Organisé 12 événements privés de 20 à 60 invités, de la mise au point du menu avec le chef jusqu'à l'addition finale.",
          "Formé 7 nouveaux serveurs à Toast, à la carte des vins et aux procédures allergènes, sans aucune erreur d'allergène pendant leur premier mois.",
        ],
      },
      {
        title: "Serveuse",
        bullets: [
          "Tenu un rang de 7 tables pendant le rush du petit-déjeuner le week-end, avec des tables qui tournaient en 40 minutes environ et une note de 4,8 aux enquêtes clients.",
          "Ouvert le diner 3 matins par semaine, en préparant 60 places et le poste café avant l'ouverture à 6 h.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Management de l'hôtellerie-restauration" }],
    skills: [
      {
        label: "Service",
        items: [
          "Service client",
          "Vente additionnelle",
          "Accords mets et vins",
          "Procédures allergènes",
        ],
      },
      { label: "Caisse", items: ["Toast", "Encaissement", "Maniement des espèces"] },
      { label: "Sécurité", items: ["Hygiène alimentaire", "Service responsable de l'alcool"] },
    ],
    certifications: [
      { name: "California Food Handler Card" },
      { name: "Responsible Beverage Service (RBS) Certification" },
    ],
  },
  lines: [
    {
      weak: "Chargée du service en salle dans un restaurant très fréquenté.",
      strong:
        "Sert 6 à 8 tables par service dans une salle de 140 places, avec 55 couverts en moyenne les vendredis et samedis soir.",
    },
    {
      weak: "Aidé à former les nouveaux serveurs.",
      strong:
        "Formé 7 nouveaux serveurs à Toast, à la carte des vins et aux procédures allergènes, sans aucune erreur d'allergène pendant leur premier mois.",
    },
    {
      weak: "Participé aux événements privés.",
      strong:
        "Organisé 12 événements privés de 20 à 60 invités, de la mise au point du menu avec le chef jusqu'à l'addition finale.",
    },
  ],
  skills: [{ label: "Service" }, { label: "Caisse" }, { label: "Certifications" }],
  tips: [
    {
      title: "Donne la taille de la salle et de ton rang",
      text: "Places, tables dans ton rang et couverts par soir disent à un responsable ce que tu peux tenir. Un café de 40 places et un steakhouse de 300 sont deux métiers différents.",
    },
    {
      title: "Montre que tu vends, avec tact",
      text: "Ticket moyen, ventes de vin ou de desserts, suggestions du chef. Les patrons cherchent des serveurs qui font monter l'addition sans forcer : donne un avant et un après.",
    },
    {
      title: "Indique tes attestations hygiène et alcool",
      text: "Aux États-Unis, de nombreux États et comtés exigent une carte de manipulation des aliments, et certains une formation au service de l'alcool, comme le RBS en Californie. Cite chaque attestation avec son année et vérifie ce que demande ton État.",
    },
  ],
  mistakes: [
    {
      title: "« Résistante au stress »",
      text: "N'importe quel serveur peut l'écrire. Tes couverts un samedi soir ou ton nombre de tables pendant le rush le prouvent.",
    },
    {
      title: "Cacher les postes plus simples",
      text: "Diner, café et banquets comptent. Le service rapide à fort volume est une compétence que les responsables de restaurants gastronomiques apprécient aussi.",
    },
    {
      title: "Ne rien dire des allergies ni de la sécurité",
      text: "Les responsables craignent les erreurs d'allergènes et l'excès d'alcool servi. Une ligne sur les procédures allergènes ou une attestation d'hygiène répond à cette inquiétude avant qu'elle ne soit formulée.",
    },
  ],
  faq: [
    {
      question: "Que doit contenir un CV de serveur ?",
      answer:
        "Les restaurants et leur style, la taille de ton rang et tes couverts, le ticket moyen ou les ventes, le logiciel de caisse utilisé et tes attestations d'hygiène et de service de l'alcool.",
    },
    {
      question: "Un serveur a-t-il besoin d'une certification ?",
      answer:
        "Aux États-Unis, cela dépend de l'État et parfois du comté. Beaucoup exigent une carte de manipulation des aliments, et certains une formation au service de l'alcool, comme le RBS en Californie. Vérifie les règles de ton État et de ta ville avant de postuler.",
    },
    {
      question: "Comment passer d'un diner à la gastronomie ?",
      answer:
        "Montre ta connaissance de la carte et des vins, un nombre de tables régulier et les événements ou menus dégustation sur lesquels tu as travaillé. Une courte formation en vins sur le CV montre que tu construis ces connaissances.",
    },
  ],
};

import type { Messages } from "..";
import type { Translation } from "../../types";

// The GitHub to portfolio page, in French.
export default {
  meta: {
    title: "Transforme ton GitHub en site portfolio",
    description:
      "Connecte GitHub et Otto rédige des projets de portfolio à partir de tes dépôts publics et pull requests fusionnées. Tu vérifies chaque ligne. Avec {pro}.",
  },
  breadcrumb: "Fil d'Ariane",
  home: "Accueil",
  crumb: "De GitHub au portfolio",
  eyebrow: "Pour les développeurs · {pro}",
  title: "Transforme ton GitHub",
  titleEm: "en site portfolio.",
  intro:
    "Connecte ton compte GitHub et Otto lit tes dépôts publics et tes pull requests fusionnées. Choisis le travail dont tu es fier, Otto rédige une ligne de projet pour chacun, et tu vérifies chaque ligne avant qu'elle n'arrive sur ta page.",
  action: "Commencer avec mon GitHub",
  seePlan: "Voir ce qu'inclut {pro}",
  plan: "Les portfolios et les brouillons de projets GitHub sont inclus dans {pro} ({price} par mois) et {max}.",
  trial: "{headline} pour {price}.",
  reads: {
    title: "Ce qu'Otto fait de ton GitHub",
    items: {
      own: {
        title: "Il ne lit que le compte que tu connectes",
        text: "Tu te connectes une fois à GitHub pour le relier. Otto ne cherche jamais un compte par son nom, donc personne ne peut mettre ton travail sur sa page.",
      },
      public: {
        title: "Ton travail public, rien d'autre",
        text: "Les dépôts publics qui t'appartiennent (pas les forks) et tes pull requests fusionnées. Otto ne publie jamais rien sur GitHub.",
      },
      drafts: {
        title: "Des brouillons que tu vérifies",
        text: "Choisis jusqu'à {repos} dépôts et {pulls} pull requests à la fois. Otto rédige des lignes de projet à partir du README, des sujets et des langages de chaque dépôt. Tu gardes les projets que tu veux, puis tu modifies leurs lignes une fois ajoutées.",
      },
      numbers: {
        title: "Tes chiffres GitHub, si tu veux",
        text: "Étoiles, dépôts publics, abonnés et principaux langages du compte connecté. Masque-les quand tu veux.",
      },
      hosted: {
        title: "Hébergé à ton propre lien",
        text: "Rien à configurer, aucun domaine à acheter. Rien n'est en ligne avant que tu publies.",
      },
    },
  },
  designs: {
    title: "{shown} des {count} modèles",
    intro:
      "Le haut de chaque modèle, avec un contenu d'exemple. Le tien se remplit à partir de ton CV et de ton GitHub, et tu peux changer de modèle quand tu veux.",
    alt: "Le haut du modèle de portfolio {name}, avec un contenu d'exemple",
    items: {
      paper:
        "Dessiné à la main, avec des cartes à l'encre et des soulignements ondulés. Avec GitHub connecté, tes dépôts publics ont leur propre section, avec leurs étoiles.",
      reel: "Un immense titre qui tourne au-dessus d'une sphère 3D, puis chaque projet dans le cadre d'un appareil.",
    },
  },
  steps: {
    title: "Comment ça marche",
    items: {
      resume: {
        title: "Connecte-toi et choisis un CV",
        text: "Ton portfolio part d'un CV, alors commence par le tien : importe-le ou crée-en un nouveau.",
      },
      design: {
        title: "Choisis un modèle",
        text: "Tous les modèles utilisent le même contenu, tu peux donc en changer quand tu veux.",
      },
      connect: {
        title: "Connecte GitHub",
        text: "Connecte-toi une fois à GitHub depuis ta page portfolio. Otto ne lit que des données publiques.",
      },
      add: {
        title: "Ajoute des projets depuis GitHub",
        text: "Choisis des dépôts et des pull requests, vérifie les lignes rédigées par Otto et garde celles qui te plaisent.",
      },
      publish: {
        title: "Publie",
        text: "Ta page passe en ligne à ton propre lien quand tu le décides.",
      },
    },
  },
  faq: {
    title: "Questions fréquentes",
    drafts: {
      one: "{count} brouillon de projet GitHub",
      other: "{count} brouillons de projets GitHub",
    },
    planTrial: "L'essai de {days} jours inclut {trialDrafts}.",
    items: {
      plan: {
        question: "Faut-il {pro} ?",
        answer:
          "Oui. Les portfolios sont inclus dans {pro} et {max}, hébergement compris. {pro} coûte {price} par mois et inclut {proDrafts} par mois, et {max} inclut {maxDrafts}.",
      },
      username: {
        question: "Puis-je l'essayer avec n'importe quel nom d'utilisateur GitHub ?",
        answer:
          "Non. Otto ne lit qu'un compte GitHub que tu as relié en t'y connectant : il n'y a donc pas de recherche par nom, et personne ne peut faire de tes dépôts sa propre page.",
      },
      private: {
        question: "Otto voit-il mes dépôts privés ?",
        answer:
          "Non. Il lit les dépôts publics qui t'appartiennent et tes pull requests fusionnées, et ne publie jamais rien sur GitHub.",
      },
      edit: {
        question: "Puis-je modifier ce qu'Otto rédige ?",
        answer:
          "Oui. Tu vérifies chaque ligne avant qu'elle soit ajoutée, et tu peux ensuite modifier, réordonner ou masquer tes projets.",
      },
      disconnect: {
        question: "Puis-je déconnecter GitHub ?",
        answer:
          "Oui, quand tu veux, depuis la carte GitHub de ta page portfolio. Tes chiffres GitHub disparaissent alors de ta page.",
      },
    },
  },
  closing: {
    title: "Ton code, sur une page à lui.",
    art: "Otto la loutre, qui fait coucou",
  },
} satisfies Translation<Messages["githubPortfolio"]>;

import type { Messages } from "..";
import type { Translation } from "../../types";

// La page /hiring-signals pour les fondateurs, en français.
export default {
  meta: {
    title: "Signaux de recrutement : quelles entreprises recrutent pour un poste",
    description:
      "Vois quelles entreprises ont publié des offres pour un poste ou une compétence ces {days} derniers jours, depuis leurs propres pages carrières. Gratuit dans Claude et ChatGPT avec {connector}.",
  },
  eyebrow: "Pour les fondateurs qui vendent aux entreprises",
  title: "Vois qui recrute",
  titleEm: "pour un poste ou une compétence",
  intro:
    "Recruter pour un poste peut indiquer qu'une entreprise a besoin d'outils pour cette équipe. Tape un poste ou une compétence et vois quelles entreprises ont publié des offres ces {days} derniers jours, combien, et où se trouve leur page carrières.",
  example: {
    title: "Un exemple en direct",
    intro:
      "Les {rows} entreprises avec le plus d'offres pour trois recherches, depuis les pages carrières que lit {brand}. Cette page est mise à jour une fois par jour.",
    query: "Recherche : « {query} »",
    company: "Entreprise",
    roles: "Offres, {days} derniers jours",
    titles: "Exemples de postes",
    careers: "Page carrières",
    careersLink: "Page carrières de {company}",
    via: "via {source}",
    more: {
      one: "et {count} autre entreprise",
      other: "et {count} autres entreprises",
    },
    none: "Aucune entreprise n'a publié d'offre correspondante ces {days} derniers jours.",
    unavailable: "L'exemple en direct n'est pas disponible pour le moment. Réessaie plus tard.",
    note: "Seules les offres des pages carrières propres aux employeurs que lit {brand} sont comptées, par exemple sur Greenhouse, Lever, Ashby et Workday. Une entreprise peut avoir d'autres offres ailleurs.",
  },
  how: {
    title: "Ce que ça montre",
    items: {
      count: {
        title: "Combien d'offres",
        text: "Les offres correspondantes que chaque entreprise a publiées pour la première fois ces {days} derniers jours. Une offre publiée dans plusieurs villes compte une fois.",
      },
      titles: {
        title: "Quelques exemples de postes",
        text: "Jusqu'à {titles} intitulés de poste par entreprise, les plus récents d'abord, pour voir de quel type de poste il s'agit.",
      },
      link: {
        title: "Où regarder",
        text: "Un lien vers la page carrières de l'entreprise, avec le logiciel de recrutement qu'elle utilise. Aucune description d'offre n'est copiée.",
      },
    },
  },
  use: {
    title: "Utilise-le dans Claude ou ChatGPT",
    intro:
      "Les signaux de recrutement sont l'outil {tool} de {connector}, le connecteur gratuit de {brand}. Pas besoin de compte ni de connexion.",
    url: "Adresse du connecteur",
    claude:
      "Dans Claude, ouvre Paramètres, puis Connecteurs, puis Ajouter un connecteur personnalisé. Colle l'adresse et laisse l'authentification vide.",
    chatgpt:
      "Dans ChatGPT, ouvre Plugins et ajoute un serveur MCP personnalisé. Colle l'adresse et choisis aucune authentification.",
    code: "Dans Claude Code, lance :",
    ask: "Puis demande, par exemple :",
    prompt: "Quelles entreprises recrutent des ingénieurs Rust en ce moment ? Utilise {tool}.",
    limit: "Il renvoie jusqu'à {companies} entreprises par question.",
  },
  waitlist: {
    title: "Envie de plus qu'une liste ?",
    intro:
      "Nous construirons peut-être une version plus complète. Elle n'existe pas encore. Dis-nous quelles parties tu utiliserais et nous t'écrirons si nous la construisons.",
    pick: "Quelles parties utiliserais-tu ?",
    features: {
      filters: "Filtres par lieu, niveau et télétravail",
      alerts: "Alertes quand une entreprise commence à recruter pour tes postes",
      csv: "Exporter la liste en fichier CSV",
    },
    email: "E-mail professionnel",
    emailHint: "Nous l'utilisons seulement pour te parler des signaux de recrutement.",
    note: "Que vends-tu, ou quels postes suis-tu ?",
    noteHint: "Facultatif.",
    submit: "Rejoindre la liste d'attente",
    done: "Tu es sur la liste. Nous t'écrirons si nous le construisons.",
    invalidEmail: "Saisis une adresse e-mail, comme nom@entreprise.fr.",
    failed: "Envoi impossible. Réessaie dans une minute.",
    privacy:
      "Nous gardons ton e-mail avec ta note. Lis la <link>politique de confidentialité</link>.",
  },
} satisfies Translation<Messages["hiringSignals"]>;

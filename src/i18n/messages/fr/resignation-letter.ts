import type { Messages } from "..";
import type { Translation } from "../../types";

// The resignation letter generator page in French.
export default {
  meta: {
    title: "Lettre de démission : générateur gratuit",
    description:
      "Rédige ta lettre de démission en une minute : poste, entreprise et dernier jour, un ton, puis copie-la. Gratuit, sans inscription et sans IA.",
  },
  toolName: "Générateur de lettre de démission {brand}",
  eyebrow: "Gratuit, sans inscription",
  title: "Rédige ta lettre de démission",
  titleEm: "et pars en bons termes.",
  intro:
    "Indique quelques détails, choisis un ton et copie une lettre courte et polie à envoyer ou à imprimer. Tout se passe dans ton navigateur, rien n'en sort.",
  tool: {
    name: "Ton nom",
    manager: "Nom de ton responsable (facultatif)",
    company: "Entreprise",
    role: "Ton poste",
    lastDay: "Ton dernier jour",
    lastDayHint: "Vérifie ton préavis dans ton contrat ou ta convention collective.",
    reason: "Motif",
    reasons: {
      none: "Ne pas le dire",
      newJob: "Nouveau poste",
      growth: "Évolution de carrière",
      relocation: "Déménagement",
      personal: "Raisons personnelles",
      study: "Reprise d'études",
    },
    tone: "Ton",
    tones: { formal: "Formel", warm: "Chaleureux" },
    help: "Proposer d'aider à la passation",
    immediate: "Je demande à partir tout de suite (dispense de préavis)",
    result: {
      title: "Ta lettre",
      subject: "Objet",
      copy: "Copier la lettre",
      copied: "Copiée",
      cantCopy: "Copie impossible. Sélectionne la lettre et copie-la toi-même.",
    },
    empty: "Indique ton nom, l'entreprise, ton poste et ton dernier jour pour voir ta lettre.",
  },
  letter: {
    subject: "Démission : {name}, {role}",
    notice:
      "Par la présente, je vous informe de ma démission de mon poste de {role} chez {company}. Mon dernier jour sera le {lastDay}.",
    noticeNow:
      "Par la présente, je vous informe de ma démission de mon poste de {role} chez {company}, et vous demande de bien vouloir me dispenser de préavis.",
    reasons: {
      newJob: "J'ai accepté un nouveau poste qui est pour moi la bonne prochaine étape.",
      growth: "J'ai décidé de franchir une nouvelle étape dans ma carrière.",
      relocation: "Je déménage et ne peux pas poursuivre dans ce poste.",
      personal: "Je pars pour des raisons personnelles.",
      study: "Je reprends des études.",
    },
    help: "Je reste disponible pour aider à la passation avant mon départ, en décrivant mes tâches ou en formant la personne qui les reprendra.",
    formal: {
      greeting: "À l'attention de {manager},",
      greetingNoName: "Madame, Monsieur,",
      thanks: "Je vous remercie pour les opportunités que j'ai eues chez {company}.",
      close: "Je vous souhaite, ainsi qu'à l'équipe, une bonne continuation.",
      signOff: "Veuillez agréer mes salutations distinguées.",
    },
    warm: {
      greeting: "Bonjour {manager},",
      greetingNoName: "Bonjour,",
      thanks:
        "Merci pour tout pendant mon temps chez {company}. J'ai beaucoup appris de toi et de l'équipe, merci pour ça.",
      close: "J'espère que nous resterons en contact.",
      signOff: "Bien à toi,",
    },
  },
  twoWeeks: {
    meta: {
      title: "Lettre de démission avec préavis, gratuite",
      description:
        "Rédige ta lettre de démission avec préavis en une minute : dernier jour réglé à deux semaines, un ton, puis copie-la. Gratuit, sans inscription et sans IA.",
    },
    title: "Ta démission avec préavis,",
    titleEm: "écrite en une minute.",
    intro:
      "Ton dernier jour commence à deux semaines d'aujourd'hui. Ajuste-le à ton préavis, indique ton poste et ton entreprise, choisis un ton et copie une lettre courte et polie.",
    faq: {
      what: {
        question: "Deux semaines de préavis, ça suffit ?",
        answer:
          "Souvent non en France : le préavis va en général d'un à trois mois selon ta convention collective, et il est plus court en période d'essai. Vérifie et mets ta vraie date.",
      },
      immediate: {
        question: "Puis-je partir tout de suite ?",
        answer:
          'Tu peux demander une dispense de préavis, mais l\'employeur peut refuser. Coche "dispense de préavis" et la lettre en fait la demande au lieu de donner une date.',
      },
    },
  },
  faqTitle: "Écrire une lettre de démission",
  faq: {
    include: {
      question: "Que doit dire une lettre de démission ?",
      answer:
        "Que tu démissionnes, de quel poste, et ton dernier jour. Un mot de remerciement et une offre d'aide pour la passation sont appréciés mais facultatifs. Fais court.",
    },
    reason: {
      question: "Dois-je donner un motif ?",
      answer:
        "Non. Une lettre sans motif est courante et tout à fait correcte. Si tu en donnes un, tiens-le en une phrase simple, sans reproches.",
    },
    notice: {
      question: "Quel préavis dois-je respecter ?",
      answer:
        "Celui de ton contrat ou de ta convention collective. En France, il va souvent d'un à trois mois selon le poste. Vérifie avant de choisir une date.",
    },
    send: {
      question: "Comment remettre ma démission ?",
      answer:
        "Préviens d'abord ton responsable, de vive voix si possible. Puis remets la lettre en main propre contre décharge ou envoie-la en recommandé, pour avoir une date certaine.",
    },
    stored: {
      question: "Ma lettre est-elle enregistrée ?",
      answer:
        "Non. La lettre est créée dans ton navigateur, et rien de ce que tu saisis n'en sort. Tu n'as pas besoin de compte.",
    },
  },
  closing: {
    otto: "Otto la loutre, en train de lire un CV",
    title: "Pas encore de nouveau poste ? Vois les offres qui correspondent à ton CV.",
    cta: "Voir les offres qui correspondent à ton CV",
    note: "Otto trouve chaque jour des offres qui correspondent à ton CV.",
  },
} satisfies Translation<Messages["resignationLetter"]>;

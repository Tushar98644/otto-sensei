import type { Messages } from "..";
import type { Translation } from "../../types";

// The "Does my resume sound like AI?" page in French.
export default {
  meta: {
    title: "Mon CV sonne-t-il comme une IA ? Test gratuit",
    description:
      "Colle ton CV pour repérer les mots et tics que les lecteurs associent à l'IA, comme sans faille, levier ou un résultat vague ajouté, et pourquoi.",
  },
  toolName: "Test « CV écrit par IA » de {brand}",
  eyebrow: "Gratuit, sans inscription",
  title: "Ton CV sonne-t-il",
  titleEm: "comme une IA ?",
  intro:
    "Colle ton CV et Otto marque les mots et tics qui font penser à un recruteur qu'un chatbot l'a écrit, avec une raison simple pour chacun. Tout se passe dans ton navigateur.",
  tool: {
    label: "Le texte de ton CV",
    placeholder:
      "Colle ton CV, ou seulement les lignes dont tu doutes :\nPilotage d'une migration robuste et innovante, garantissant une livraison fluide",
    hint: "Jusqu'à {max} caractères. Du texte brut suffit.",
    privacy: "Vérifié dans ton navigateur. Ton texte n'en sort jamais.",
    submit: "Vérifier mon CV",
    sample: { try: "Essayer un exemple", clear: "Effacer" },
    empty: "Colle du texte à vérifier.",
    result: {
      title: "Ce qu'Otto a trouvé",
      summary: {
        one: "{count} point à revoir.",
        other: "{count} points à revoir.",
      },
      clean:
        "Aucun des mots ou tics habituels de l'IA. Cela ne prouve pas qui l'a écrit, seulement que ces signes sont absents.",
      line: "Ligne {number}",
      lines: "Lignes {numbers}",
      words: {
        title: "Mots que l'IA utilise beaucoup",
        why: "Chacun passe une fois. Ensemble, ils sonnent comme un chatbot. Remplace-les par le verbe simple et par ce que tu as vraiment fait.",
        count: "{count}×",
      },
      tails: {
        title: "Résultats ajoutés après une virgule",
        why: "Les lignes qui finissent par « , garantissant… » ou « , permettant… » ajoutent un résultat vague au lieu d'un vrai. Dis ce qui a changé et de combien, ou coupe la fin.",
      },
      dashes: {
        title: "Beaucoup de tirets longs",
        why: "{count} tirets cadratins. Les chatbots les adorent, et peu de gens en tapent dans un CV. Mets plutôt une virgule, un point ou un retour à la ligne.",
      },
    },
    sampleText:
      "Pilotage d'une migration robuste et innovante vers le cloud, garantissant une livraison fluide\nStratégie holistique au cœur de la transformation — un véritable levier de croissance\nCoûts cloud mensuels réduits de 30 % en passant les traitements batch sur des instances spot",
  },
  faqTitle: "À propos du test",
  faq: {
    detector: {
      question: "Est-ce un détecteur d'IA ?",
      answer:
        "Non. Aucun outil ne peut dire avec certitude qui a écrit un CV, et les détecteurs qui donnent un pourcentage se trompent souvent. Otto montre les mots et tics qui font soupçonner l'IA, pour que tu décides quoi changer.",
    },
    words: {
      question: "Quels mots le test cherche-t-il ?",
      answer:
        "Des mots que les chatbots emploient bien plus que les gens, comme sans faille, fluide, holistique, levier et incontournable, et les lignes qui finissent par un résultat vague après une virgule. Il compte aussi les tirets longs.",
    },
    bad: {
      question: "Est-ce mal d'utiliser l'IA pour mon CV ?",
      answer:
        "Non. Beaucoup le font. Le problème, ce sont les tournures génériques qui cachent ce que tu as vraiment fait. Garde tes faits, tes chiffres et tes noms, et écris-les avec tes propres mots.",
    },
    fix: {
      question: "Comment le rendre plus personnel ?",
      answer:
        "Prends le verbe simple (dirigé, construit, réduit, écrit), nomme ce sur quoi tu as travaillé et donne un vrai chiffre ou résultat. Lis-le à voix haute : si tu ne le dirais pas, réécris-le.",
    },
    languages: {
      question: "Quelles langues le test lit-il ?",
      answer:
        "La langue de cette page. L'anglais, l'espagnol, le portugais, le français et l'allemand ont chacun leur propre liste de mots.",
    },
    stored: {
      question: "Mon CV est-il enregistré ?",
      answer:
        "Non. Le test tourne dans ton navigateur, et ton texte n'en sort jamais. Tu n'as pas besoin de compte.",
    },
  },
  closing: {
    otto: "Otto la loutre, en train de lire un CV",
    title: "Prêt à postuler ? Otto trouve des offres qui correspondent à ton CV.",
    cta: "Voir les offres qui correspondent à ton CV",
    note: "Otto trouve chaque jour des offres qui correspondent à ton CV.",
  },
} satisfies Translation<Messages["aiResumeCheck"]>;

import type { Messages } from "..";
import type { Translation } from "../../types";

// The bullet checker page in French; the flags' own words are in lint.ts.
export default {
  meta: {
    title: "Vérifie gratuitement les lignes de ton CV",
    description:
      "Colle jusqu'à {max} lignes de ton CV et vois lesquelles commencent mal, oublient un chiffre ou un résultat, ou abusent des formules toutes faites. Gratuit.",
  },
  toolName: "Vérificateur de lignes de CV {brand}",
  eyebrow: "Gratuit, sans connexion",
  title: "Vérifie les lignes de ton CV,",
  titleEm: "une par une.",
  intro:
    "Otto vérifie dans chaque ligne un début faible, un chiffre ou un résultat manquant, les formules toutes faites, les mots vagues et plus encore, et te dit pourquoi chaque signalement compte.",
  tool: {
    label: "Les lignes de ton CV",
    placeholder:
      "Colle les lignes d'un poste, une par ligne :\nResponsable du blog de l'entreprise\nAidé à la refonte du site web",
    hint: "Jusqu'à {max} lignes. Les puces comme • et - ne posent pas de problème.",
    privacy: "Vérifié dans ton navigateur. Tes lignes n'en sortent jamais.",
    ended: "Ces lignes viennent d'un poste que j'ai quitté",
    submit: "Vérifier mes lignes",
    sample: { try: "Essayer avec des exemples", clear: "Effacer" },
    empty: "Colle au moins une ligne à vérifier.",
    failed: {
      title: "La vérification ne s'est pas chargée",
      body: "Vérifie ta connexion, puis réessaie.",
    },
    result: {
      title: "Ce qu'Otto a trouvé",
      summary: "Lignes à améliorer : {flagged} sur {total}.",
      clean: "Otto n'a rien trouvé à signaler dans ces lignes.",
      more: "Otto a vérifié les {max} premières lignes. Colle le reste pour le vérifier ensuite.",
      line: "Ligne {number}",
      lineClean: "Rien à signaler.",
      example: {
        meta: "Exemple de CV : {role}",
        before: "Avant",
        after: "Après",
        link: "Voir l'exemple complet",
      },
    },
    cta: {
      body: {
        one: "Demande à Otto de corriger une ligne : il te demande d'abord l'info qui manque, puis écrit la ligne à partir de ta réponse. Un compte gratuit inclut {count} correction de ligne par mois.",
        other:
          "Demande à Otto de corriger une ligne : il te demande d'abord l'info qui manque, puis écrit la ligne à partir de ta réponse. Un compte gratuit inclut {count} corrections de ligne par mois.",
      },
      button: "Laisse Otto les corriger",
      note: "Connecte-toi avec Google ou un code reçu par e-mail, puis corrige tes lignes dans le studio.",
      failed: "Le studio ne s'est pas ouvert. Vérifie ta connexion, puis réessaie.",
    },
  },
  faqTitle: "Ce que fait le vérificateur",
  faq: {
    looksFor: {
      question: "Que vérifie l'outil ?",
      answer:
        "La façon dont chaque ligne commence, si elle dit ce qui a changé et de combien, et si elle dit comment tu t'y es pris. Il signale aussi « je » et « mon », les formules toutes faites, les mots vagues, les lignes qui ressemblent à une fiche de poste, les lignes trop longues ou trop courtes, les lignes répétées et les points finaux qui ne concordent pas.",
    },
    languages: {
      question: "Quelles langues lit-il ?",
      answer:
        "La langue de cette page. L'anglais, l'espagnol, le portugais, le français et l'allemand ont chacun leurs propres listes de mots. La voix passive et le temps passé ne sont vérifiés qu'en anglais.",
    },
    noScore: {
      question: "Pourquoi n'y a-t-il pas de score ?",
      answer:
        "Un score prétendrait en savoir plus qu'une vérification de lignes. Otto te montre ce qu'il a trouvé dans chaque ligne et pourquoi c'est important, et te laisse juger.",
    },
    noNumber: {
      question: "Et si je n'ai pas de chiffre ?",
      answer:
        "Dis en mots ce qui a changé : ce qui est devenu plus rapide, plus simple ou plus facile, et pour qui. Un chiffre manquant mérite un coup d'œil, sans être obligatoire. Une ligne sans aucun résultat est celle à corriger en premier.",
    },
    limits: {
      question: "Qu'est-ce qu'il ne vérifie pas ?",
      answer:
        "Si une ligne est vraie, ou la qualité du travail. Il lit des mots, donc il peut rater une ligne forte écrite de façon inhabituelle, ou laisser passer une ligne faible. Lis chaque signalement comme une question, pas comme un verdict.",
    },
    stored: {
      question: "Mes lignes sont-elles enregistrées ?",
      answer:
        "Non. La vérification se fait dans ton navigateur, et tes lignes n'en sortent jamais. Tu n'as pas besoin de compte.",
    },
    fix: {
      question: "Otto peut-il corriger les lignes pour moi ?",
      answer:
        "Oui, dans le studio. Il te demande d'abord l'info qui manque, puis écrit la ligne à partir de ta réponse, et tu gardes, modifies ou ignores chaque suggestion. Un compte gratuit inclut {fixes} corrections de ligne par mois, et {pro} en inclut {proFixes}. Vois <link>ce qu'inclut Pro</link>.",
    },
  },
  closing: {
    otto: "Otto la loutre, en train de lire un CV",
    title: "Les lignes de ton CV sont prêtes ? Otto trouve des offres qui lui correspondent.",
    cta: "Voir les offres qui correspondent à ton CV",
    note: "Otto trouve chaque jour des offres qui correspondent à ton CV.",
  },
} satisfies Translation<Messages["bulletChecker"]>;

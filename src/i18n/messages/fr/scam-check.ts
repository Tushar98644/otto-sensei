import type { Messages } from "..";
import type { Translation } from "../../types";

// The "Is this job a scam?" page in French.
export default {
  meta: {
    title: "Cette offre d'emploi est-elle une arnaque ?",
    description:
      "Colle une offre ou un message de recruteur pour voir les signaux des fausses offres, comme des frais ou un entretien par chat, et quoi vérifier.",
  },
  toolName: "Test d'arnaque à l'emploi {brand}",
  eyebrow: "Gratuit, sans inscription",
  title: "Cette offre est-elle",
  titleEm: "une arnaque ?",
  intro:
    "Colle une offre, une proposition ou le message d'un recruteur. Otto marque les signes communs aux fausses offres et dit quoi vérifier avant de répondre. Tout se passe dans ton navigateur.",
  tool: {
    label: "L'offre ou le message",
    placeholder:
      "Colle toute l'offre ou le message, avec les adresses e-mail et les liens :\nFélicitations, tu es embauché ! Écris à notre RH sur Telegram pour recevoir ton kit de démarrage.",
    hint: "Jusqu'à {max} caractères.",
    privacy: "Vérifié dans ton navigateur. Le texte n'en sort jamais.",
    submit: "Chercher les signaux d'alerte",
    sample: { try: "Essayer un exemple", clear: "Effacer" },
    empty: "Colle une offre ou un message à vérifier.",
    result: {
      title: "Ce qu'Otto a trouvé",
      summary: {
        one: "{count} signal d'alerte.",
        other: "{count} signaux d'alerte.",
      },
      clean:
        "Aucun des signaux habituels. Cela ne prouve pas que l'offre est réelle, alors fais quand même les vérifications ci-dessous.",
      found: "Trouvé : {found}",
    },
    flags: {
      money: {
        title: "Te demande de payer ou de faire circuler de l'argent",
        why: "Un vrai employeur ne fait pas payer l'embauche et n'envoie pas de chèque pour acheter du matériel. C'est le signe d'arnaque le plus sûr.",
      },
      personal: {
        title: "Demande une pièce d'identité ou tes coordonnées bancaires",
        why: "Un vrai employeur les demande après la signature du contrat, via son propre système RH, jamais dans un chat ni avant un entretien.",
      },
      chat: {
        title: "Te fait passer sur une appli de chat",
        why: "Les arnaqueurs font passer les entretiens sur Telegram, WhatsApp ou par SMS pour éviter les outils de l'entreprise. Un vrai entretien se fait par appel avec une personne nommée.",
      },
      freeEmail: {
        title: "Utilise une adresse e-mail gratuite",
        why: "Les entreprises recrutent depuis leur propre domaine. Si un recruteur écrit depuis Gmail, Outlook ou Yahoo, vérifie directement auprès de l'entreprise.",
      },
      pay: {
        title: "Promet un argent facile ou garanti",
        why: "« Sans expérience » est normal pour un premier emploi. Associé à une paie élevée ou garantie, c'est un appât courant.",
      },
      urgency: {
        title: "Te presse",
        why: "La pression pour commencer aujourd'hui ou répondre en quelques heures sert à t'empêcher de vérifier. Une vraie offre peut attendre un jour.",
      },
      noInterview: {
        title: "Embauche sans entretien",
        why: "Un vrai employeur te parle avant de t'embaucher. Une offre sans entretien, ou sans CV, est un signal d'alerte.",
      },
      riskyRole: {
        title: "Un poste souvent utilisé par les arnaqueurs",
        why: "La réexpédition de colis, les clients mystères et les postes d'« agent de paiement » servent souvent à faire circuler des biens ou de l'argent volés, et tu peux en être tenu responsable.",
      },
    },
    next: {
      title: "À vérifier avant de répondre",
      steps: {
        site: "Cherche le poste sur la page carrières de l'entreprise, en tapant l'adresse toi-même, pas via un lien de l'offre.",
        call: "Appelle ou écris à l'entreprise avec les coordonnées de son propre site, et demande si le poste et le recruteur existent.",
        search: "Cherche le nom de l'entreprise avec « arnaque » ou « avis ».",
        never:
          "Ne paie jamais, n'achète pas de matériel, n'encaisse pas de chèque pour eux et ne partage ni pièce d'identité ni coordonnées bancaires avant un contrat signé.",
        report:
          "Si c'est une arnaque, signale-la au site d'emploi et aux autorités, en France sur internet-signalement.gouv.fr.",
      },
    },
    sampleText:
      "Félicitations ! Après étude de ton profil, tu es embauché comme agent de saisie en télétravail, sans entretien. Gagnez jusqu'à 45 € de l'heure. Contacte notre responsable RH sur Telegram ou à rh.recrutement.team@gmail.com pour commencer aujourd'hui. Nous vous enverrons un chèque pour acheter le matériel.",
  },
  faqTitle: "À propos du test",
  faq: {
    sure: {
      question: "Le test peut-il dire à coup sûr qu'une offre est fausse ?",
      answer:
        "Non. Il trouve les signes que les fausses offres partagent souvent, pour que tu saches quoi vérifier. Une vraie offre peut en déclencher un, une arnaque soignée aucun. Ce sont les vérifications sous le résultat qui tranchent.",
    },
    looksFor: {
      question: "Que cherche le test ?",
      answer:
        "Des frais, des achats de matériel, des cartes cadeaux, des cryptomonnaies ou des chèques à encaisser ; des demandes de pièce d'identité ou de coordonnées bancaires ; des entretiens par chat ; des adresses e-mail gratuites ; une paie garantie ou facile ; l'urgence ; l'embauche sans entretien ; et des postes comme la réexpédition de colis.",
    },
    common: {
      question: "Quelle est l'arnaque à l'emploi la plus courante ?",
      answer:
        "Une fausse offre de télétravail après un « entretien » par chat, suivie d'un chèque pour acheter du matériel. Le chèque est rejeté une fois que tu as envoyé de l'argent au « fournisseur ».",
    },
    paid: {
      question: "J'ai déjà payé ou partagé mes données. Que faire ?",
      answer:
        "Contacte ta banque tout de suite pour bloquer ou contester les paiements, change les mots de passe partagés et porte plainte auprès de la police ou de la gendarmerie.",
    },
    stored: {
      question: "Le texte collé est-il enregistré ?",
      answer:
        "Non. Le test tourne dans ton navigateur, et le texte n'en sort jamais. Tu n'as pas besoin de compte.",
    },
  },
  closing: {
    otto: "Otto la loutre, en train de lire un CV",
    title: "Un doute sur une offre ? Vois ta compatibilité en la lisant.",
    cta: "Ajouter Otto à Chrome",
    note: "L'extension montre ton niveau de compatibilité sur n'importe quelle offre et remplit la candidature.",
  },
} satisfies Translation<Messages["scamCheck"]>;

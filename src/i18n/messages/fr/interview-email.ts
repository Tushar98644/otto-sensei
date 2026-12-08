import type { Messages } from "..";
import type { Translation } from "../../types";

// The interview email generator page in French.
export default {
  meta: {
    title: "E-mail de remerciement après un entretien",
    description:
      "Rédige un e-mail de remerciement après un entretien, une relance sans réponse ou un point avec un recruteur. Quelques détails, copie. Gratuit, sans IA.",
  },
  toolName: "Générateur d'e-mails après entretien {brand}",
  eyebrow: "Gratuit, sans inscription",
  title: "L'e-mail après l'entretien,",
  titleEm: "écrit en une minute.",
  intro:
    "Choisis l'e-mail, ajoute quelques détails et copie un message court et poli : un remerciement, une relance quand tout est silencieux, ou un point sur ta candidature.",
  tool: {
    kind: "E-mail",
    kinds: {
      thankYou: "Remerciement après un entretien",
      followUp: "Relance, sans réponse",
      checkIn: "Point sur ma candidature",
    },
    name: "Ton nom",
    contact: "Son nom (facultatif)",
    company: "Entreprise",
    role: "Poste",
    day: "Date de l'entretien ou de la candidature (facultatif)",
    detail: "Un sujet abordé (facultatif)",
    detailHint:
      "Un sujet de l'entretien rend le remerciement personnel, par ex. le nouvel outil de reporting.",
    result: {
      title: "Ton e-mail",
      subject: "Objet",
      copy: "Copier l'e-mail",
      copied: "Copié",
      cantCopy: "Copie impossible. Sélectionne l'e-mail et copie-le toi-même.",
    },
    empty: "Indique ton nom, l'entreprise et le poste pour voir ton e-mail.",
    timing: {
      thankYou:
        "Envoie-le dans la journée qui suit l'entretien, un e-mail par personne rencontrée.",
      followUp:
        "Attends la date annoncée, ou environ une semaine, avant de relancer. Une seule relance suffit.",
      checkIn:
        "Laisse passer une à deux semaines après ta candidature, et écris à un recruteur nommé si possible.",
    },
  },
  email: {
    greeting: "Bonjour {contact},",
    greetingNoName: "Bonjour,",
    thanks: "Merci encore pour votre temps.",
    signOff: "Bien cordialement,",
    thankYou: {
      subject: "Merci : entretien pour le poste de {role}",
      withDay: "Merci pour notre échange du {day} au sujet du poste de {role} chez {company}.",
      noDay: "Merci pour notre échange au sujet du poste de {role} chez {company}.",
      detail: "J'ai particulièrement apprécié d'en apprendre plus sur {detail}.",
      middle:
        "Notre conversation m'a donné encore plus envie de rejoindre l'équipe. Si vous avez besoin d'autre chose de ma part, n'hésitez pas à me le dire.",
    },
    followUp: {
      subject: "Relance : entretien pour le poste de {role}",
      withDay:
        "Je me permets de revenir vers vous après notre entretien du {day} pour le poste de {role} chez {company}.",
      noDay:
        "Je me permets de revenir vers vous après notre entretien pour le poste de {role} chez {company}.",
      middle:
        "Le poste m'intéresse toujours beaucoup, et je souhaitais savoir s'il y a du nouveau sur les prochaines étapes ou le calendrier.",
    },
    checkIn: {
      subject: "Point sur ma candidature : {role}",
      withDay:
        "J'ai postulé le {day} au poste de {role} chez {company}, et je souhaitais faire le point sur ma candidature.",
      noDay:
        "J'ai postulé au poste de {role} chez {company}, et je souhaitais faire le point sur ma candidature.",
      middle: "Le poste m'intéresse beaucoup, et je peux vous transmettre tout élément utile.",
    },
  },
  faqTitle: "Les e-mails après un entretien",
  faq: {
    when: {
      question: "Quand envoyer un e-mail de remerciement après un entretien ?",
      answer:
        "Dans la journée. Envoie un e-mail court et séparé à chaque personne rencontrée, et cite un sujet abordé pour qu'il ne ressemble pas à un modèle.",
    },
    long: {
      question: "Quelle longueur ?",
      answer:
        "Trois petits paragraphes au plus. Remercie, ajoute une phrase précise et dis que tu es intéressé. C'est tout.",
    },
    followUp: {
      question: "Combien de temps attendre avant de relancer ?",
      answer:
        "Jusqu'à la date annoncée. Sans date, environ une semaine. Une relance polie suffit ; ensuite, continue à postuler ailleurs.",
    },
    subject: {
      question: "Quel objet mettre ?",
      answer:
        "Un objet simple qui cite le poste, comme « Merci : entretien pour le poste de Data Analyst ». Le générateur en écrit un pour chaque e-mail.",
    },
    stored: {
      question: "Ce que je saisis est-il enregistré ?",
      answer:
        "Non. L'e-mail est créé dans ton navigateur, et rien de ce que tu saisis n'en sort. Tu n'as pas besoin de compte.",
    },
  },
  closing: {
    otto: "Otto la loutre, en train de lire un CV",
    title:
      "Tu cherches ton prochain entretien ? Otto trouve des offres qui correspondent à ton CV.",
    cta: "Voir les offres qui correspondent à ton CV",
    note: "Otto trouve chaque jour des offres qui correspondent à ton CV.",
  },
} satisfies Translation<Messages["interviewEmail"]>;

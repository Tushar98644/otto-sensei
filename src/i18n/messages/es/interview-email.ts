import type { Messages } from "..";
import type { Translation } from "../../types";

// The interview email generator page in Spanish.
export default {
  meta: {
    title: "Correo de agradecimiento tras una entrevista",
    description:
      "Escribe un correo de agradecimiento tras una entrevista, un seguimiento si no responden o una consulta a un reclutador. Cópialo. Gratis, sin IA.",
  },
  toolName: "Generador de correos tras la entrevista de {brand}",
  eyebrow: "Gratis, sin registro",
  title: "El correo tras la entrevista,",
  titleEm: "escrito en un minuto.",
  intro:
    "Elige el correo, añade unos datos y copia un mensaje breve y cordial: un agradecimiento, un seguimiento cuando no hay noticias o una consulta sobre tu candidatura.",
  tool: {
    kind: "Correo",
    kinds: {
      thankYou: "Agradecimiento tras la entrevista",
      followUp: "Seguimiento, sin respuesta",
      checkIn: "Consulta sobre mi candidatura",
    },
    name: "Tu nombre",
    contact: "Su nombre (opcional)",
    company: "Empresa",
    role: "Puesto",
    day: "Fecha de la entrevista o la candidatura (opcional)",
    detail: "Algo de lo que hablasteis (opcional)",
    detailHint:
      "Un tema de la entrevista hace el agradecimiento personal, p. ej. la nueva herramienta de informes.",
    result: {
      title: "Tu correo",
      subject: "Asunto",
      copy: "Copiar correo",
      copied: "Copiado",
      cantCopy: "No se pudo copiar. Selecciona el correo y cópialo tú.",
    },
    empty: "Escribe tu nombre, la empresa y el puesto para ver tu correo.",
    timing: {
      thankYou:
        "Envíalo en el día siguiente a la entrevista, un correo a cada persona con la que hablaste.",
      followUp:
        "Espera a la fecha que te dieron, o una semana, antes de hacer seguimiento. Con uno basta.",
      checkIn:
        "Deja pasar una o dos semanas desde la candidatura y escribe a un reclutador con nombre si puedes.",
    },
  },
  email: {
    greeting: "Hola, {contact}:",
    greetingNoName: "Hola:",
    thanks: "Gracias de nuevo por su tiempo.",
    signOff: "Un saludo,",
    thankYou: {
      subject: "Gracias: entrevista para {role}",
      withDay: "Gracias por la conversación del {day} sobre el puesto de {role} en {company}.",
      noDay: "Gracias por la conversación sobre el puesto de {role} en {company}.",
      detail: "Me gustó especialmente conocer más sobre {detail}.",
      middle:
        "La conversación me ha dado aún más ganas de sumarme al equipo. Si necesita algo más de mi parte, no dude en decírmelo.",
    },
    followUp: {
      subject: "Seguimiento: entrevista para {role}",
      withDay:
        "Le escribo para hacer seguimiento de mi entrevista del {day} para el puesto de {role} en {company}.",
      noDay:
        "Le escribo para hacer seguimiento de mi entrevista para el puesto de {role} en {company}.",
      middle:
        "Sigo con mucho interés en el puesto y quería saber si hay novedades sobre los próximos pasos o los plazos.",
    },
    checkIn: {
      subject: "Consulta sobre mi candidatura: {role}",
      withDay:
        "El {day} envié mi candidatura al puesto de {role} en {company} y quería saber en qué punto está el proceso.",
      noDay:
        "Envié mi candidatura al puesto de {role} en {company} y quería saber en qué punto está el proceso.",
      middle: "El puesto me interesa mucho y puedo enviar cualquier información que ayude.",
    },
  },
  faqTitle: "Correos tras una entrevista",
  faq: {
    when: {
      question: "¿Cuándo envío un correo de agradecimiento tras una entrevista?",
      answer:
        "En el día siguiente. Envía un correo breve y aparte a cada persona que te entrevistó, y menciona algo de lo que hablasteis para que no parezca una plantilla.",
    },
    long: {
      question: "¿Qué extensión debe tener?",
      answer:
        "Tres párrafos cortos como mucho. Da las gracias, añade una frase concreta y di que te interesa. Nada más.",
    },
    followUp: {
      question: "¿Cuánto espero antes de hacer seguimiento?",
      answer:
        "Hasta la fecha que te dieron. Si no te dieron ninguna, una semana. Con un seguimiento amable basta; después, sigue postulando a otros sitios.",
    },
    subject: {
      question: "¿Qué asunto pongo?",
      answer:
        'Algo sencillo que nombre el puesto, como "Gracias: entrevista para Analista de datos". El generador escribe uno para cada correo.',
    },
    stored: {
      question: "¿Se guarda lo que escribo?",
      answer:
        "No. El correo se crea en tu navegador y nada de lo que escribes sale de él. No necesitas una cuenta.",
    },
  },
  closing: {
    otto: "Otto, la nutria, leyendo un currículum",
    title: "¿Buscas tu próxima entrevista? Otto encuentra empleos que encajan con tu currículum.",
    cta: "Ver empleos que encajan con tu currículum",
    note: "Otto encuentra cada día empleos que encajan con tu currículum.",
  },
} satisfies Translation<Messages["interviewEmail"]>;

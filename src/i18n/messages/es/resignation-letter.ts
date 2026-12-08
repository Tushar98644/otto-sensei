import type { Messages } from "..";
import type { Translation } from "../../types";

// The resignation letter generator page in Spanish.
export default {
  meta: {
    title: "Generador de carta de renuncia, gratis",
    description:
      "Escribe tu carta de renuncia en un minuto: añade tu puesto, tu empresa y tu último día, elige un tono y cópiala. Gratis, sin registro y sin IA.",
  },
  toolName: "Generador de cartas de renuncia de {brand}",
  eyebrow: "Gratis, sin registro",
  title: "Escribe tu carta de renuncia",
  titleEm: "y vete en buenos términos.",
  intro:
    "Rellena unos datos, elige un tono y copia una carta breve y cordial para enviar por correo o imprimir. Se escribe en tu navegador y nada de lo que escribes sale de él.",
  tool: {
    name: "Tu nombre",
    manager: "Nombre de tu responsable (opcional)",
    company: "Empresa",
    role: "Tu puesto",
    lastDay: "Tu último día",
    lastDayHint: "Revisa el preaviso de tu contrato o convenio. En España suelen ser 15 días.",
    reason: "Motivo",
    reasons: {
      none: "No decirlo",
      newJob: "Nuevo trabajo",
      growth: "Crecimiento profesional",
      relocation: "Mudanza",
      personal: "Motivos personales",
      study: "Volver a estudiar",
    },
    tone: "Tono",
    tones: { formal: "Formal", warm: "Cercano" },
    help: "Ofrecer ayuda con el traspaso",
    immediate: "Me voy de inmediato (con efecto inmediato)",
    result: {
      title: "Tu carta",
      subject: "Asunto",
      copy: "Copiar carta",
      copied: "Copiada",
      cantCopy: "No se pudo copiar. Selecciona la carta y cópiala tú.",
    },
    empty: "Escribe tu nombre, la empresa, tu puesto y tu último día para ver tu carta.",
  },
  letter: {
    subject: "Renuncia: {name}, {role}",
    notice:
      "Por medio de la presente le comunico mi renuncia a mi puesto de {role} en {company}. Mi último día será el {lastDay}.",
    noticeNow:
      "Por medio de la presente le comunico mi renuncia a mi puesto de {role} en {company}, con efecto inmediato.",
    reasons: {
      newJob: "He aceptado un nuevo puesto que es el siguiente paso adecuado para mí.",
      growth: "He decidido dar el siguiente paso en mi carrera.",
      relocation: "Me mudo y no puedo continuar en el puesto.",
      personal: "Me voy por motivos personales.",
      study: "Voy a volver a estudiar.",
    },
    help: "Con gusto ayudaré con el traspaso antes de irme, ya sea dejando por escrito lo que hago o explicándoselo a quien lo asuma.",
    formal: {
      greeting: "Estimado/a {manager}:",
      greetingNoName: "A quien corresponda:",
      thanks: "Le agradezco las oportunidades que he tenido durante mi tiempo en {company}.",
      close: "Le deseo a usted y al equipo mucho éxito.",
      signOff: "Atentamente,",
    },
    warm: {
      greeting: "Hola, {manager}:",
      greetingNoName: "Hola:",
      thanks:
        "Gracias por todo durante mi tiempo en {company}. He aprendido mucho de ti y del equipo, y lo agradezco de verdad.",
      close: "Espero que sigamos en contacto.",
      signOff: "Un abrazo,",
    },
  },
  twoWeeks: {
    meta: {
      title: "Carta de renuncia con dos semanas de aviso",
      description:
        "Escribe tu carta de renuncia con dos semanas de aviso en un minuto: el último día ya está puesto, elige un tono y cópiala. Gratis, sin registro y sin IA.",
    },
    title: "Tu renuncia con dos semanas de aviso,",
    titleEm: "escrita en un minuto.",
    intro:
      "Tu último día empieza a dos semanas de hoy. Ajústalo a tu preaviso, añade tu puesto y tu empresa, elige un tono y copia una carta breve y cordial.",
    faq: {
      what: {
        question: "¿Basta con dos semanas de aviso?",
        answer:
          "Depende del país y del contrato. En España el preaviso habitual es de 15 días, y en otros países varía. Revisa tu contrato o convenio y pon tu fecha real.",
      },
      immediate: {
        question: "¿Puedo renunciar con efecto inmediato?",
        answer:
          'Sí, pero sin preaviso la empresa puede descontarte los días que faltan del finiquito. Marca "con efecto inmediato" y la carta quita el último día.',
      },
    },
  },
  faqTitle: "Cómo escribir una carta de renuncia",
  faq: {
    include: {
      question: "¿Qué debe decir una carta de renuncia?",
      answer:
        "Que renuncias, a qué puesto y cuál será tu último día. Un agradecimiento y la oferta de ayudar con el traspaso son un buen detalle, pero opcionales. Que sea breve.",
    },
    reason: {
      question: "¿Tengo que dar un motivo?",
      answer:
        "No. Una carta sin motivo es habitual y correcta. Si das uno, que sea en una frase sencilla y sin quejas.",
    },
    notice: {
      question: "¿Con cuánto preaviso tengo que avisar?",
      answer:
        "El que diga tu contrato o tu convenio. En España suelen ser 15 días, y en otros países varía. Compruébalo antes de elegir la fecha.",
    },
    send: {
      question: "¿Cómo entrego la carta?",
      answer:
        "Díselo primero a tu responsable, en persona o por llamada si puedes. Luego entrega la carta firmada y pide una copia con fecha y firma de recibido.",
    },
    stored: {
      question: "¿Se guarda mi carta?",
      answer:
        "No. La carta se crea en tu navegador y nada de lo que escribes sale de él. No necesitas una cuenta.",
    },
  },
  closing: {
    otto: "Otto, la nutria, leyendo un currículum",
    title: "¿Aún no tienes otro trabajo? Mira empleos que encajan con tu currículum.",
    cta: "Ver empleos que encajan con tu currículum",
    note: "Otto encuentra cada día empleos que encajan con tu currículum.",
  },
} satisfies Translation<Messages["resignationLetter"]>;

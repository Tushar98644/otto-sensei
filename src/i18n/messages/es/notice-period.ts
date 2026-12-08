import type { Messages } from "..";
import type { Translation } from "../../types";

// The notice period calculator page in Spanish.
export default {
  meta: {
    title: "Calculadora de preaviso: tu último día",
    description:
      "Indica el día en que renuncias y tu preaviso en días, semanas o meses para ver tu último día de trabajo, el día de la semana y los días laborables.",
  },
  toolName: "Calculadora de preaviso de {brand}",
  eyebrow: "Gratis, sin registro",
  title: "¿Cuándo es tu",
  titleEm: "último día de trabajo?",
  intro:
    "Indica el día en que presentas tu renuncia y cuánto dura tu preaviso. Otto calcula tu último día, qué día de la semana cae y los días laborables que quedan.",
  tool: {
    given: "Día en que renuncias",
    amount: "Preaviso",
    unit: "En",
    units: { days: "Días", weeks: "Semanas", months: "Meses" },
    countFirstDay: "Contar el día de la renuncia como día 1",
    countFirstDayHint:
      "Algunas empresas cuentan así el preaviso, y termina un día antes. Revisa tu contrato o convenio.",
    result: {
      title: "Tu último día de trabajo",
      calendar: {
        one: "{count} día natural de preaviso",
        other: "{count} días naturales de preaviso",
      },
      working: {
        one: "{count} día laborable, de lunes a viernes",
        other: "{count} días laborables, de lunes a viernes",
      },
      weekend:
        "Cae en fin de semana, así que tu último día en la oficina puede ser el viernes anterior. Pregunta a RR. HH.",
      note: "No se restan los festivos. Tu contrato decide cómo se cuenta el preaviso.",
    },
    empty: "Elige el día de la renuncia y un preaviso.",
    invalid: "Usa un preaviso de 1 a 365 días, 52 semanas o 12 meses.",
  },
  faqTitle: "Sobre el preaviso",
  faq: {
    count: {
      question: "¿El preaviso empieza el día de la renuncia?",
      answer:
        "Depende del contrato. Lo habitual es contar desde el día siguiente a entregar la carta. Algunas empresas cuentan el propio día; marca la casilla de arriba si es tu caso.",
    },
    months: {
      question: "¿Cómo se cuenta un preaviso en meses?",
      answer:
        "Hasta la misma fecha del mes siguiente: un mes desde el 15 de marzo termina el 15 de abril. Si ese mes es más corto, termina su último día, así que un mes desde el 31 de enero termina el 28 de febrero.",
    },
    common: {
      question: "¿Cuánto dura el preaviso?",
      answer:
        "En España suele ser de 15 días naturales, salvo que tu convenio diga otra cosa. En otros países varía, así que revisa tu contrato.",
    },
    holidays: {
      question: "¿Cuentan los fines de semana y festivos?",
      answer:
        "El preaviso corre en días naturales, fines de semana incluidos. Los días laborables te ayudan a planificar el traspaso. Los festivos cambian según la región, así que no se restan.",
    },
    stored: {
      question: "¿Se guarda lo que escribo?",
      answer: "No. Las cuentas se hacen en tu navegador. No necesitas una cuenta.",
    },
  },
  closing: {
    otto: "Otto, la nutria, leyendo un currículum",
    title: "¿Te vas a algo mejor? Mira empleos que encajan con tu currículum.",
    cta: "Ver empleos que encajan con tu currículum",
    note: "Otto encuentra cada día empleos que encajan con tu currículum.",
  },
} satisfies Translation<Messages["noticePeriod"]>;

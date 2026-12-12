import type { Messages } from "..";
import type { Translation } from "../../types";

// The salary to hourly calculator page in Spanish.
export default {
  meta: {
    title: "Calculadora de sueldo a pago por hora, gratis",
    description:
      "Convierte un sueldo anual en pago por hora, día, semana o mes, o un pago por hora en sueldo anual. Con tus propias horas y semanas. Gratis, sin registro.",
  },
  toolName: "Calculadora de sueldo de {brand}",
  eyebrow: "Gratis, sin registro",
  title: "Convierte tu sueldo",
  titleEm: "en pago por hora.",
  intro:
    "Escribe tu sueldo de cualquier periodo y míralo por hora, día, semana, dos semanas, mes y año. Con tus propias horas y semanas, todo en tu navegador.",
  tool: {
    amount: "Tu sueldo",
    amountPlaceholder: "30.000",
    period: "Pagado por",
    currency: "Moneda",
    hours: "Horas por semana",
    days: "Días por semana",
    weeks: "Semanas pagadas al año",
    weeksHint: "52 si tus vacaciones son pagadas. Resta las semanas que no te pagan.",
    periods: {
      hour: "Hora",
      day: "Día",
      week: "Semana",
      biweek: "Dos semanas",
      month: "Mes",
      year: "Año",
    },
    result: {
      title: "Tu sueldo, en bruto",
      rows: {
        hour: "Por hora",
        day: "Por día",
        week: "Por semana",
        biweek: "Cada dos semanas",
        month: "Al mes",
        year: "Al año",
      },
      note: "En bruto, antes de impuestos y retenciones, con {hours} horas por semana durante {weeks} semanas. No incluye horas extra ni bonos.",
    },
    empty: "Escribe tu sueldo para verlo en cada periodo.",
    invalid: "Usa de 1 a 100 horas por semana, de 1 a 7 días y de 1 a 52 semanas.",
  },
  faqTitle: "Cómo funciona la calculadora",
  faq: {
    formula: {
      question: "¿Cómo paso un sueldo anual a pago por hora?",
      answer:
        "Divide el sueldo anual entre las horas que trabajas en un año. Con 40 horas por semana durante 52 semanas son 2.080 horas, así que 52.000 € al año son 25 € por hora.",
    },
    quick: {
      question: "¿Hay una forma rápida de calcularlo de cabeza?",
      answer:
        "Divide el sueldo anual entre dos y quita tres ceros: 60.000 € al año son unos 30 € por hora. Al revés, duplica el pago por hora y añade tres ceros. Supone unas 2.000 horas al año.",
    },
    weeks: {
      question: "¿Qué pongo en semanas pagadas?",
      answer:
        "52 si tus vacaciones y festivos son pagados, como en la mayoría de los sueldos. Si cobras por hora y te tomas dos semanas sin sueldo, pon 50.",
    },
    monthly: {
      question: "¿Por qué el sueldo mensual no es cuatro veces el semanal?",
      answer:
        "Un mes dura algo más de cuatro semanas. Un año tiene 52 semanas y 12 meses, así que un mes equivale a unas 4,33 semanas de sueldo.",
    },
    tax: {
      question: "¿Descuenta impuestos?",
      answer:
        "No. Todas las cifras son en bruto, antes de impuestos, cotizaciones y otras retenciones, porque dependen de dónde vives y de cómo te pagan.",
    },
    stored: {
      question: "¿Se guarda mi sueldo?",
      answer:
        "No. Las cuentas se hacen en tu navegador, y nada de lo que escribes sale de él. No necesitas una cuenta.",
    },
  },
  common: {
    title: "Cantidades frecuentes",
    hourly: "De pago por hora a sueldo anual",
    yearly: "De sueldo anual a pago por hora",
  },
  amount: {
    titleHour: "{amount} la hora, ¿cuánto es al mes?",
    titleYear: "{amount} al año, ¿cuánto es al mes y por hora?",
    descriptionHour:
      "{amount} la hora son {month} al mes y {answer} al año con 40 horas por semana. Mira cuánto es por día y por semana, y a tiempo parcial, en bruto.",
    descriptionYear:
      "{amount} al año son {month} al mes y {answer} por hora con 40 horas por semana. Mira cuánto es por día y por semana, y a tiempo parcial, en bruto.",
    labelHour: "{amount} la hora",
    labelYear: "{amount} al año",
    answerHour: "{amount} la hora son {month} al mes, o {answer} al año.",
    answerYear: "{amount} al año son {month} al mes, o {answer} por hora.",
    basis: "En bruto, con 40 horas por semana durante 52 semanas: 2.080 horas al año.",
    periodsTitle: "Cada periodo de pago",
    hoursTitle: "Con otras horas por semana",
    hoursHead: "Horas por semana",
    hoursHour: "Al año",
    hoursMonth: "Al mes",
    hoursYear: "Por hora",
    calcTitle: "Prueba con tus propias horas y semanas",
    nearbyTitle: "Cantidades cercanas",
    back: "Todas las cantidades de la calculadora de sueldo",
    faq: {
      tax: {
        question: "¿Es en bruto o en neto?",
        answer:
          "En bruto. Los impuestos, las cotizaciones y el ahorro para la jubilación salen de ahí, y cuánto depende de dónde vives y de cómo te pagan.",
      },
      partTime: {
        questionHour: "¿Cuánto son {amount} la hora a tiempo parcial?",
        questionYear: "¿Cuánto por hora son {amount} al año a tiempo parcial?",
        answer:
          "Con {hours} horas por semana durante 52 semanas, son {answer}. La tabla de arriba muestra otras horas.",
      },
      month: {
        question: "¿Cuánto es al mes?",
        answer:
          "{answer} al mes, en bruto. Un año tiene 12 meses y 52 semanas, así que un mes equivale a unas 4,33 semanas de sueldo.",
      },
    },
  },
  closing: {
    otto: "Otto, la nutria, leyendo un currículum",
    title: "¿Buscas cobrar más? Encuentra empleos que encajan con tu currículum.",
    cta: "Ver empleos que encajan con tu currículum",
    note: "Otto encuentra cada día empleos que encajan con tu currículum.",
  },
} satisfies Translation<Messages["salaryCalculator"]>;

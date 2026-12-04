import type { Messages } from "..";
import type { Translation } from "../../types";

// The salary to hourly calculator page in Brazilian Portuguese.
export default {
  meta: {
    title: "Calculadora de salário por hora, grátis",
    description:
      "Converta um salário anual em valor por hora, dia, semana ou mês, ou um valor por hora em salário. Com as suas horas e semanas. Grátis, sem cadastro.",
  },
  toolName: "Calculadora de salário do {brand}",
  eyebrow: "Grátis, sem cadastro",
  title: "Converta o seu salário",
  titleEm: "em valor por hora.",
  intro:
    "Digite o seu salário de qualquer período e veja quanto é por hora, dia, semana, duas semanas, mês e ano. Com as suas horas e semanas, tudo no seu navegador.",
  tool: {
    amount: "Seu salário",
    amountPlaceholder: "60.000",
    period: "Pago por",
    currency: "Moeda",
    hours: "Horas por semana",
    days: "Dias por semana",
    weeks: "Semanas pagas por ano",
    weeksHint: "52 se as suas férias são pagas. Tire as semanas em que você não recebe.",
    periods: {
      hour: "Hora",
      day: "Dia",
      week: "Semana",
      biweek: "Duas semanas",
      month: "Mês",
      year: "Ano",
    },
    result: {
      title: "Seu salário, bruto",
      rows: {
        hour: "Por hora",
        day: "Por dia",
        week: "Por semana",
        biweek: "A cada duas semanas",
        month: "Por mês",
        year: "Por ano",
      },
      note: "Bruto, antes de impostos e descontos, com {hours} horas por semana durante {weeks} semanas. Horas extras e bônus não entram na conta.",
    },
    empty: "Digite o seu salário para ver o valor em cada período.",
    invalid: "Use de 1 a 100 horas por semana, de 1 a 7 dias e de 1 a 52 semanas.",
  },
  faqTitle: "Como a calculadora funciona",
  faq: {
    formula: {
      question: "Como converto um salário em valor por hora?",
      answer:
        "Divida o salário anual pelas horas que você trabalha no ano. Com 40 horas por semana durante 52 semanas são 2.080 horas, então R$ 52.000 por ano dão R$ 25 por hora.",
    },
    quick: {
      question: "Existe um jeito rápido de fazer a conta de cabeça?",
      answer:
        "Divida o salário anual por dois e tire três zeros: R$ 60.000 por ano dão cerca de R$ 30 por hora. No sentido contrário, dobre o valor por hora e acrescente três zeros. A conta supõe cerca de 2.000 horas por ano.",
    },
    weeks: {
      question: "O que coloco em semanas pagas?",
      answer:
        "52 se as suas férias e feriados são pagos, como na maioria dos salários. Se você recebe por hora e tira duas semanas sem pagamento, use 50.",
    },
    monthly: {
      question: "Por que o salário mensal não é quatro vezes o semanal?",
      answer:
        "Um mês é um pouco mais longo que quatro semanas. Um ano tem 52 semanas e 12 meses, então um mês tem cerca de 4,33 semanas de pagamento.",
    },
    tax: {
      question: "A calculadora desconta impostos?",
      answer:
        "Não. Todos os valores são brutos, antes de impostos, INSS e outros descontos, porque eles dependem de onde você mora e de como você é pago.",
    },
    stored: {
      question: "O meu salário fica salvo?",
      answer:
        "Não. As contas são feitas no seu navegador, e nada do que você digita sai dele. Você não precisa de conta.",
    },
  },
  closing: {
    otto: "Otto, a lontra, lendo um currículo",
    title: "Quer ganhar mais? Comece pelo seu currículo.",
    cta: "Abrir o estúdio",
    note: "Criar, revisar e baixar em PDF é grátis.",
  },
} satisfies Translation<Messages["salaryCalculator"]>;

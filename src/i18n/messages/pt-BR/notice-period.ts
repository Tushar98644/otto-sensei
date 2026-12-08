import type { Messages } from "..";
import type { Translation } from "../../types";

// The notice period calculator page in Brazilian Portuguese.
export default {
  meta: {
    title: "Calculadora de aviso prévio: seu último dia",
    description:
      "Informe o dia do pedido de demissão e o aviso em dias, semanas ou meses para ver seu último dia de trabalho, o dia da semana e os dias úteis restantes.",
  },
  toolName: "Calculadora de aviso prévio do {brand}",
  eyebrow: "Grátis, sem cadastro",
  title: "Quando é o seu",
  titleEm: "último dia de trabalho?",
  intro:
    "Informe o dia em que você entrega o pedido de demissão e quanto dura o aviso prévio. O Otto calcula seu último dia, o dia da semana e os dias úteis que faltam.",
  tool: {
    given: "Dia do pedido de demissão",
    amount: "Aviso prévio",
    unit: "Em",
    units: { days: "Dias", weeks: "Semanas", months: "Meses" },
    countFirstDay: "Contar o dia do pedido como dia 1",
    countFirstDayHint:
      "No Brasil, o aviso começa a contar no dia seguinte à comunicação. Algumas empresas no exterior contam o próprio dia, e o aviso termina um dia antes.",
    result: {
      title: "Seu último dia de trabalho",
      calendar: {
        one: "{count} dia corrido de aviso",
        other: "{count} dias corridos de aviso",
      },
      working: {
        one: "{count} dia útil, de segunda a sexta",
        other: "{count} dias úteis, de segunda a sexta",
      },
      weekend:
        "Cai num fim de semana, então seu último dia no trabalho pode ser a sexta anterior. Pergunte ao RH.",
      note: "Feriados não são descontados. O contrato e a lei definem como o aviso é contado.",
    },
    empty: "Escolha o dia do pedido e um aviso prévio.",
    invalid: "Use um aviso de 1 a 365 dias, 52 semanas ou 12 meses.",
  },
  faqTitle: "Sobre o aviso prévio",
  faq: {
    count: {
      question: "O aviso prévio começa no dia do pedido?",
      answer:
        "No Brasil, a contagem começa no dia seguinte à comunicação, então deixe a caixa desmarcada. Algumas empresas de outros países contam o próprio dia.",
    },
    months: {
      question: "Como se conta um aviso em meses?",
      answer:
        "Até a mesma data no mês seguinte: um mês a partir de 15 de março termina em 15 de abril. Se o mês for mais curto, termina no último dia, então um mês a partir de 31 de janeiro termina em 28 de fevereiro.",
    },
    common: {
      question: "Quanto dura o aviso prévio?",
      answer:
        "Pela CLT, quem pede demissão cumpre 30 dias, salvo acordo com a empresa. O aviso proporcional, de até 90 dias, vale quando a empresa demite.",
    },
    holidays: {
      question: "Fins de semana e feriados contam?",
      answer:
        "O aviso corre em dias corridos, fins de semana incluídos. Os dias úteis ajudam a planejar a passagem do trabalho. Feriados mudam por cidade e estado, por isso não são descontados.",
    },
    stored: {
      question: "O que eu digito fica salvo?",
      answer: "Não. As contas são feitas no seu navegador. Você não precisa de conta.",
    },
  },
  closing: {
    otto: "Otto, a lontra, lendo um currículo",
    title: "Vai para algo melhor? Veja vagas que combinam com seu currículo.",
    cta: "Ver vagas que combinam com seu currículo",
    note: "O Otto encontra todo dia vagas que combinam com seu currículo.",
  },
} satisfies Translation<Messages["noticePeriod"]>;

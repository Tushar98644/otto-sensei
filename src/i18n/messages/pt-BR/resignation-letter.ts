import type { Messages } from "..";
import type { Translation } from "../../types";

// The resignation letter generator page in Brazilian Portuguese.
export default {
  meta: {
    title: "Carta de pedido de demissão: gerador grátis",
    description:
      "Escreva sua carta de pedido de demissão em um minuto: informe cargo, empresa e último dia, escolha um tom e copie. Grátis, sem cadastro e sem IA.",
  },
  toolName: "Gerador de carta de demissão do {brand}",
  eyebrow: "Grátis, sem cadastro",
  title: "Escreva seu pedido de demissão",
  titleEm: "e saia de bem.",
  intro:
    "Preencha alguns dados, escolha um tom e copie uma carta curta e educada para enviar ou imprimir. Tudo acontece no seu navegador, e nada do que você digita sai dele.",
  tool: {
    name: "Seu nome",
    manager: "Nome do seu gestor (opcional)",
    company: "Empresa",
    role: "Seu cargo",
    lastDay: "Seu último dia",
    lastDayHint: "Pela CLT, o aviso prévio costuma ser de 30 dias. Confira o seu contrato.",
    reason: "Motivo",
    reasons: {
      none: "Não dizer",
      newJob: "Novo emprego",
      growth: "Crescimento profissional",
      relocation: "Mudança de cidade",
      personal: "Motivos pessoais",
      study: "Voltar a estudar",
    },
    tone: "Tom",
    tones: { formal: "Formal", warm: "Próximo" },
    help: "Oferecer ajuda na passagem do trabalho",
    immediate: "Quero sair já (pedir dispensa do aviso prévio)",
    result: {
      title: "Sua carta",
      subject: "Assunto",
      copy: "Copiar carta",
      copied: "Copiada",
      cantCopy: "Não deu para copiar. Selecione a carta e copie você mesmo.",
    },
    empty: "Informe seu nome, a empresa, seu cargo e seu último dia para ver a carta.",
  },
  letter: {
    subject: "Pedido de demissão: {name}, {role}",
    notice:
      "Venho por meio desta comunicar meu pedido de demissão do cargo de {role} na {company}. Meu último dia será {lastDay}.",
    noticeNow:
      "Venho por meio desta comunicar meu pedido de demissão do cargo de {role} na {company} e solicitar a dispensa do cumprimento do aviso prévio.",
    reasons: {
      newJob: "Aceitei uma nova oportunidade que é o próximo passo certo para mim.",
      growth: "Decidi dar o próximo passo na minha carreira.",
      relocation: "Vou me mudar e não posso continuar no cargo.",
      personal: "Estou saindo por motivos pessoais.",
      study: "Vou voltar a estudar.",
    },
    help: "Fico à disposição para ajudar na passagem do trabalho antes de sair, seja documentando o que faço ou orientando quem assumir.",
    formal: {
      greeting: "Prezado(a) {manager},",
      greetingNoName: "Prezados,",
      thanks: "Agradeço pelas oportunidades que tive durante meu tempo na {company}.",
      close: "Desejo muito sucesso a você e à equipe.",
      signOff: "Atenciosamente,",
    },
    warm: {
      greeting: "Oi, {manager},",
      greetingNoName: "Olá,",
      thanks:
        "Agradeço por tudo durante meu tempo na {company}. Aprendi muito com você e com a equipe.",
      close: "Espero que a gente continue em contato.",
      signOff: "Um abraço,",
    },
  },
  twoWeeks: {
    meta: {
      title: "Carta de demissão com aviso prévio, grátis",
      description:
        "Escreva sua carta de demissão com aviso prévio em um minuto: último dia já preenchido, escolha um tom e copie. Grátis, sem cadastro e sem IA.",
    },
    title: "Seu pedido com aviso prévio,",
    titleEm: "escrito em um minuto.",
    intro:
      "O último dia começa duas semanas a partir de hoje. Ajuste ao seu aviso prévio, informe cargo e empresa, escolha um tom e copie uma carta curta e educada.",
    faq: {
      what: {
        question: "Duas semanas de aviso bastam?",
        answer:
          "No Brasil, não: pela CLT, quem pede demissão cumpre 30 dias de aviso prévio, salvo acordo. Ajuste a data para o seu último dia real.",
      },
      immediate: {
        question: "Posso sair sem cumprir o aviso?",
        answer:
          'Você pode pedir a dispensa, mas a empresa pode descontar os dias não cumpridos. Marque "dispensa do aviso prévio" e a carta faz o pedido no lugar da data.',
      },
    },
  },
  faqTitle: "Como escrever um pedido de demissão",
  faq: {
    include: {
      question: "O que uma carta de pedido de demissão deve dizer?",
      answer:
        "Que você está pedindo demissão, de qual cargo e qual será seu último dia. Um agradecimento e a oferta de ajudar na passagem do trabalho são gentis, mas opcionais. Seja breve.",
    },
    reason: {
      question: "Preciso dar um motivo?",
      answer:
        "Não. Uma carta sem motivo é comum e está tudo bem. Se der um, use uma frase simples e sem reclamações.",
    },
    notice: {
      question: "Quanto tempo de aviso prévio preciso dar?",
      answer:
        "Pela CLT, o aviso prévio de quem pede demissão é de 30 dias, salvo acordo com a empresa. Fora do Brasil, vale o que diz o contrato ou a lei local.",
    },
    send: {
      question: "Como entrego a carta?",
      answer:
        "Converse primeiro com seu gestor, pessoalmente ou por chamada se puder. Depois entregue a carta assinada em duas vias e peça que a empresa assine e date a sua cópia.",
    },
    stored: {
      question: "Minha carta fica salva?",
      answer:
        "Não. A carta é montada no seu navegador, e nada do que você digita sai dele. Você não precisa de conta.",
    },
  },
  closing: {
    otto: "Otto, a lontra, lendo um currículo",
    title: "Ainda sem outro emprego? Veja vagas que combinam com seu currículo.",
    cta: "Ver vagas que combinam com seu currículo",
    note: "O Otto encontra todo dia vagas que combinam com seu currículo.",
  },
} satisfies Translation<Messages["resignationLetter"]>;

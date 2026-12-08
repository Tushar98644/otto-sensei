import type { Messages } from "..";
import type { Translation } from "../../types";

// The interview email generator page in Brazilian Portuguese.
export default {
  meta: {
    title: "E-mail de agradecimento após entrevista",
    description:
      "Escreva um e-mail de agradecimento após a entrevista, um follow-up quando não respondem ou uma consulta ao recrutador. Copie. Grátis, sem IA.",
  },
  toolName: "Gerador de e-mails pós-entrevista do {brand}",
  eyebrow: "Grátis, sem cadastro",
  title: "O e-mail depois da entrevista,",
  titleEm: "escrito em um minuto.",
  intro:
    "Escolha o e-mail, adicione alguns dados e copie uma mensagem curta e educada: um agradecimento, um follow-up quando tudo fica em silêncio ou uma consulta sobre sua candidatura.",
  tool: {
    kind: "E-mail",
    kinds: {
      thankYou: "Agradecimento após a entrevista",
      followUp: "Follow-up, sem resposta",
      checkIn: "Consulta sobre minha candidatura",
    },
    name: "Seu nome",
    contact: "Nome da pessoa (opcional)",
    company: "Empresa",
    role: "Cargo",
    day: "Data da entrevista ou da candidatura (opcional)",
    detail: "Algo que vocês conversaram (opcional)",
    detailHint:
      "Um assunto da entrevista deixa o agradecimento pessoal, por ex. a nova ferramenta de relatórios.",
    result: {
      title: "Seu e-mail",
      subject: "Assunto",
      copy: "Copiar e-mail",
      copied: "Copiado",
      cantCopy: "Não deu para copiar. Selecione o e-mail e copie você mesmo.",
    },
    empty: "Informe seu nome, a empresa e o cargo para ver o e-mail.",
    timing: {
      thankYou:
        "Envie em até um dia depois da entrevista, um e-mail para cada pessoa com quem você falou.",
      followUp:
        "Espere até a data combinada, ou cerca de uma semana, antes do follow-up. Um só basta.",
      checkIn:
        "Espere uma a duas semanas depois de se candidatar e escreva para um recrutador identificado, se puder.",
    },
  },
  email: {
    greeting: "Olá, {contact},",
    greetingNoName: "Olá,",
    thanks: "Agradeço novamente pelo seu tempo.",
    signOff: "Atenciosamente,",
    thankYou: {
      subject: "Agradecimento: entrevista para {role}",
      withDay: "Agradeço pela conversa do dia {day} sobre a vaga de {role} na {company}.",
      noDay: "Agradeço pela conversa sobre a vaga de {role} na {company}.",
      detail: "Gostei especialmente de saber mais sobre {detail}.",
      middle:
        "A conversa aumentou ainda mais meu interesse em fazer parte da equipe. Se precisar de mais alguma coisa, é só me avisar.",
    },
    followUp: {
      subject: "Follow-up: entrevista para {role}",
      withDay:
        "Escrevo para dar seguimento à minha entrevista do dia {day} para a vaga de {role} na {company}.",
      noDay: "Escrevo para dar seguimento à minha entrevista para a vaga de {role} na {company}.",
      middle:
        "Continuo com muito interesse na vaga e gostaria de saber se há novidades sobre os próximos passos ou o prazo.",
    },
    checkIn: {
      subject: "Consulta sobre minha candidatura: {role}",
      withDay:
        "No dia {day} me candidatei à vaga de {role} na {company} e gostaria de saber em que pé está o processo.",
      noDay:
        "Me candidatei à vaga de {role} na {company} e gostaria de saber em que pé está o processo.",
      middle: "Tenho muito interesse na vaga e posso enviar qualquer informação que ajude.",
    },
  },
  faqTitle: "E-mails depois da entrevista",
  faq: {
    when: {
      question: "Quando enviar um e-mail de agradecimento após a entrevista?",
      answer:
        "Em até um dia. Mande um e-mail curto e separado para cada pessoa que te entrevistou e cite algo que vocês conversaram, para não parecer modelo.",
    },
    long: {
      question: "Qual deve ser o tamanho?",
      answer:
        "No máximo três parágrafos curtos. Agradeça, escreva uma frase específica e diga que tem interesse. Só isso.",
    },
    followUp: {
      question: "Quanto tempo esperar antes do follow-up?",
      answer:
        "Até a data combinada. Se não houve data, cerca de uma semana. Um follow-up educado basta; depois, continue se candidatando a outras vagas.",
    },
    subject: {
      question: "Que assunto usar?",
      answer:
        'Algo simples que cite a vaga, como "Agradecimento: entrevista para Analista de Dados". O gerador escreve um para cada e-mail.',
    },
    stored: {
      question: "O que eu digito fica salvo?",
      answer:
        "Não. O e-mail é montado no seu navegador, e nada do que você digita sai dele. Você não precisa de conta.",
    },
  },
  closing: {
    otto: "Otto, a lontra, lendo um currículo",
    title: "Procurando a próxima entrevista? O Otto encontra vagas que combinam com seu currículo.",
    cta: "Ver vagas que combinam com seu currículo",
    note: "O Otto encontra todo dia vagas que combinam com seu currículo.",
  },
} satisfies Translation<Messages["interviewEmail"]>;

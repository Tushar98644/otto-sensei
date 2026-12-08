import type { Messages } from "..";
import type { Translation } from "../../types";

// The "Is this job a scam?" page in Brazilian Portuguese.
export default {
  meta: {
    title: "Essa vaga é golpe? Verificação grátis",
    description:
      "Cole uma vaga, proposta ou mensagem de recrutador para ver os sinais de alerta das vagas falsas, como taxas e entrevistas por chat, e o que conferir antes.",
  },
  toolName: "Verificador de golpe em vagas do {brand}",
  eyebrow: "Grátis, sem cadastro",
  title: "Essa vaga",
  titleEm: "é golpe?",
  intro:
    "Cole uma vaga, uma proposta ou a mensagem de um recrutador. O Otto marca os sinais que as vagas falsas têm em comum e diz o que conferir antes de responder. Tudo acontece no seu navegador.",
  tool: {
    label: "A vaga ou a mensagem",
    placeholder:
      "Cole a vaga ou a mensagem inteira, com e-mails e links:\nParabéns, você foi contratado! Fale com o nosso RH no Telegram para receber seu kit inicial.",
    hint: "Até {max} caracteres.",
    privacy: "Verificado no seu navegador. O texto nunca sai dele.",
    submit: "Procurar sinais de alerta",
    sample: { try: "Testar um exemplo", clear: "Limpar" },
    empty: "Cole uma vaga ou mensagem para verificar.",
    result: {
      title: "O que o Otto encontrou",
      summary: {
        one: "{count} sinal de alerta.",
        other: "{count} sinais de alerta.",
      },
      clean:
        "Nenhum dos sinais de alerta comuns. Isso não prova que a vaga é real, então faça mesmo assim as verificações abaixo.",
      found: "Encontrado: {found}",
    },
    flags: {
      money: {
        title: "Pede que você pague ou movimente dinheiro",
        why: "Uma empresa de verdade não cobra para contratar e não manda cheque para você comprar equipamento. É o sinal de golpe mais certo.",
      },
      personal: {
        title: "Pede documentos ou dados bancários",
        why: "Uma empresa de verdade pede esses dados depois da contratação, pelo próprio sistema de RH, nunca por chat ou antes de uma entrevista.",
      },
      chat: {
        title: "Leva você para um app de mensagens",
        why: 'Golpistas fazem "entrevistas" pelo Telegram, WhatsApp ou SMS para fugir dos sistemas da empresa. Uma entrevista real é uma ligação com uma pessoa identificada.',
      },
      freeEmail: {
        title: "Usa um e-mail gratuito",
        why: "Empresas contratam pelo próprio domínio. Se um recrutador escreve do Gmail, Outlook ou Yahoo, confirme direto com a empresa.",
      },
      pay: {
        title: "Promete dinheiro fácil ou garantido",
        why: '"Sem experiência" é normal em vagas de entrada. Junto com salário alto ou garantido, é uma isca comum.',
      },
      urgency: {
        title: "Apressa você",
        why: "A pressão para começar hoje ou responder em poucas horas serve para você não conferir. Uma proposta real pode esperar um dia.",
      },
      noInterview: {
        title: "Contrata sem entrevista",
        why: "Uma empresa de verdade conversa com você antes de contratar. Uma proposta sem entrevista, ou sem currículo, é sinal de alerta.",
      },
      riskyRole: {
        title: "Uma vaga que golpistas usam muito",
        why: 'Reenvio de pacotes, cliente oculto e vagas de "agente de pagamentos" costumam servir para movimentar mercadoria ou dinheiro roubado, e você pode acabar responsabilizado.',
      },
    },
    next: {
      title: "Confira antes de responder",
      steps: {
        site: "Procure a vaga na página de carreiras da empresa, digitando o endereço você mesmo, não por um link da vaga.",
        call: "Ligue ou escreva para a empresa usando os contatos do próprio site dela e pergunte se a vaga e o recrutador existem.",
        search: 'Pesquise o nome da empresa com "golpe" ou "Reclame Aqui".',
        never:
          "Nunca pague, compre equipamento, deposite cheque para eles ou passe documentos e dados bancários antes de uma contratação assinada.",
        report:
          "Se for golpe, denuncie no site de vagas e registre um boletim de ocorrência online na polícia do seu estado.",
      },
    },
    sampleText:
      "Parabéns! Depois de analisar seu perfil, você foi contratado como digitador em home office, sem entrevista. Ganhe até R$ 45 por hora. Fale com a nossa gerente de RH no Telegram ou em rh.selecao.team@gmail.com e comece hoje. Vamos mandar um cheque para você comprar o equipamento.",
  },
  faqTitle: "Sobre a verificação",
  faq: {
    sure: {
      question: "Isso diz com certeza se uma vaga é falsa?",
      answer:
        "Não. Ele encontra os sinais que vagas falsas costumam ter, para você saber o que investigar. Uma vaga real pode acender um sinal e um golpe bem feito nenhum. Quem decide são as verificações abaixo do resultado.",
    },
    looksFor: {
      question: "O que ele procura?",
      answer:
        "Taxas, compra de equipamento, cartões-presente, criptomoedas ou cheques para depositar; pedidos de documentos ou dados bancários; entrevistas por app de mensagens; e-mails gratuitos; ganho fácil ou garantido; pressa; contratação sem entrevista; e vagas como reenvio de pacotes.",
    },
    common: {
      question: "Qual é o golpe de vaga mais comum?",
      answer:
        'Uma proposta falsa de home office depois de uma "entrevista" por chat, seguida de um pedido de taxa ou de compra de kit. O dinheiro some depois que você paga.',
    },
    paid: {
      question: "Já paguei ou passei meus dados. E agora?",
      answer:
        "Fale com o seu banco na hora para bloquear ou contestar pagamentos, troque as senhas que você passou e registre um boletim de ocorrência.",
    },
    stored: {
      question: "O texto que eu colo fica salvo?",
      answer:
        "Não. A verificação roda no seu navegador, e o texto nunca sai dele. Você não precisa de conta.",
    },
  },
  closing: {
    otto: "Otto, a lontra, lendo um currículo",
    title: "Em dúvida sobre uma vaga? Veja sua compatibilidade enquanto lê.",
    cta: "Adicionar o Otto ao Chrome",
    note: "A extensão mostra sua compatibilidade em qualquer vaga e preenche a candidatura.",
  },
} satisfies Translation<Messages["scamCheck"]>;

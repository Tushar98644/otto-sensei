import type { Messages } from "..";
import type { Translation } from "../../types";

// The "Does my resume sound like AI?" page in Brazilian Portuguese.
export default {
  meta: {
    title: "Meu currículo parece IA? Teste grátis",
    description:
      "Cole seu currículo para ver as palavras e hábitos que as pessoas ligam a textos de IA, como alavancar, sinergia ou um resultado vago no fim, e o porquê.",
  },
  toolName: "Teste de currículo com cara de IA do {brand}",
  eyebrow: "Grátis, sem cadastro",
  title: "Seu currículo",
  titleEm: "parece feito por IA?",
  intro:
    "Cole seu currículo e o Otto marca as palavras e os hábitos que fazem um recrutador pensar que um chatbot o escreveu, com um motivo claro para cada um. Tudo acontece no seu navegador.",
  tool: {
    label: "O texto do seu currículo",
    placeholder:
      "Cole seu currículo, ou só as linhas que te deixam em dúvida:\nImpulsionei uma migração robusta e de ponta, garantindo uma entrega fluida",
    hint: "Até {max} caracteres. Texto simples serve.",
    privacy: "Verificado no seu navegador. Seu texto nunca sai dele.",
    submit: "Verificar meu currículo",
    sample: { try: "Testar um exemplo", clear: "Limpar" },
    empty: "Cole um texto para verificar.",
    result: {
      title: "O que o Otto encontrou",
      summary: {
        one: "{count} ponto para olhar.",
        other: "{count} pontos para olhar.",
      },
      clean:
        "Nenhuma das palavras ou hábitos típicos de IA. Isso não prova quem escreveu, só que esses sinais não aparecem.",
      line: "Linha {number}",
      lines: "Linhas {numbers}",
      words: {
        title: "Palavras que a IA usa muito",
        why: "Uma vez, cada uma tudo bem. Juntas, soam como um chatbot. Troque pelo verbo simples e pelo que você realmente fez.",
        count: "{count}×",
      },
      tails: {
        title: "Resultados colados depois de uma vírgula",
        why: 'Linhas que terminam em ", garantindo…" ou ", impulsionando…" acrescentam um resultado vago em vez de um real. Diga o que mudou e quanto, ou corte o final.',
      },
      dashes: {
        title: "Muitos travessões",
        why: "{count} travessões. Chatbots adoram, e pouca gente digita isso num currículo. Use uma vírgula, um ponto ou uma nova linha.",
      },
    },
    sampleText:
      "Impulsionei uma migração robusta e de ponta para a nuvem, garantindo uma entrega fluida\nAlavanquei sinergias para fomentar uma cultura inovadora — com resultados\nReduzi em 30% o custo mensal de nuvem movendo jobs batch para instâncias spot",
  },
  faqTitle: "Sobre o teste",
  faq: {
    detector: {
      question: "Isso é um detector de IA?",
      answer:
        "Não. Nenhuma ferramenta consegue dizer com certeza quem escreveu um currículo, e detectores que dão uma porcentagem erram muito. O Otto mostra as palavras e os hábitos que levantam suspeita de IA, para você decidir o que mudar.",
    },
    words: {
      question: "Quais palavras ele procura?",
      answer:
        "Palavras que chatbots usam muito mais que pessoas, como alavancar, impulsionar, fomentar, sinergia e de ponta, e linhas que terminam com um resultado vago depois de uma vírgula. Ele também conta os travessões.",
    },
    bad: {
      question: "É errado usar IA no currículo?",
      answer:
        "Não. Muita gente usa. O problema é o texto genérico que esconde o que você realmente fez. Mantenha seus fatos, números e nomes, e escreva com as suas palavras.",
    },
    fix: {
      question: "Como deixo o texto com a minha cara?",
      answer:
        "Use o verbo simples (liderei, criei, reduzi, escrevi), diga no que você trabalhou e dê um número ou resultado real. Leia em voz alta: se você não falaria assim, reescreva.",
    },
    languages: {
      question: "Quais idiomas ele lê?",
      answer:
        "O idioma desta página. Inglês, espanhol, português, francês e alemão têm cada um a sua própria lista de palavras.",
    },
    stored: {
      question: "Meu currículo fica salvo?",
      answer:
        "Não. O teste roda no seu navegador, e seu texto nunca sai dele. Você não precisa de conta.",
    },
  },
  closing: {
    otto: "Otto, a lontra, lendo um currículo",
    title: "Pronto para se candidatar? O Otto encontra vagas que combinam com seu currículo.",
    cta: "Ver vagas que combinam com seu currículo",
    note: "O Otto encontra todo dia vagas que combinam com seu currículo.",
  },
} satisfies Translation<Messages["aiResumeCheck"]>;

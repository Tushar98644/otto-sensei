import type { Messages } from "..";
import type { Translation } from "../../types";

// The bullet checker page in Brazilian Portuguese; the flags' own words are in lint.ts.
export default {
  meta: {
    title: "Verificador grátis de tópicos do currículo",
    description:
      "Cole até {max} linhas do seu currículo e veja quais começam fracas, não têm número nem resultado ou se apoiam em frases feitas. Grátis, sem login.",
  },
  toolName: "Verificador de tópicos do {brand}",
  eyebrow: "Grátis, sem login",
  title: "Revise as linhas do seu currículo,",
  titleEm: "uma por uma.",
  intro:
    "O Otto verifica cada linha em busca de um começo fraco, um número ou resultado que falta, frases feitas, palavras vagas e mais, e diz por que cada aviso importa.",
  tool: {
    label: "As linhas do seu currículo",
    placeholder:
      "Cole as linhas de um emprego, uma por linha:\nResponsável pelo blog da empresa\nAjudei no redesign do site",
    hint: "Até {max} linhas. Marcadores como • e - não atrapalham.",
    privacy: "Verificado no seu navegador. Suas linhas nunca saem dele.",
    ended: "Estas linhas são de um emprego que já deixei",
    submit: "Verificar minhas linhas",
    sample: { try: "Testar com linhas de exemplo", clear: "Limpar" },
    empty: "Cole pelo menos uma linha para verificar.",
    failed: {
      title: "A verificação não carregou",
      body: "Confira sua conexão e tente de novo.",
    },
    result: {
      title: "O que o Otto encontrou",
      summary: "Linhas com algo a melhorar: {flagged} de {total}.",
      clean: "O Otto não encontrou nada para apontar nestas linhas.",
      more: "O Otto verificou as primeiras {max} linhas. Cole o resto para verificar depois.",
      line: "Linha {number}",
      lineClean: "Nada para apontar.",
      example: {
        meta: "Exemplo de currículo: {role}",
        before: "Antes",
        after: "Depois",
        link: "Ver o exemplo completo",
      },
    },
    cta: {
      body: {
        one: "Peça para o Otto ajustar uma linha, e ele primeiro pergunta o fato que falta e depois escreve a linha a partir da sua resposta. Uma conta grátis inclui {count} ajuste de linha por mês.",
        other:
          "Peça para o Otto ajustar uma linha, e ele primeiro pergunta o fato que falta e depois escreve a linha a partir da sua resposta. Uma conta grátis inclui {count} ajustes de linha por mês.",
      },
      button: "Deixe o Otto ajustar",
      note: "Entre com o Google ou com um código por e-mail e ajuste suas linhas no estúdio.",
      failed: "O estúdio não abriu. Confira sua conexão e tente de novo.",
    },
  },
  faqTitle: "O que o verificador faz",
  faq: {
    looksFor: {
      question: "O que o verificador procura?",
      answer:
        "Como cada linha começa, se ela diz o que mudou e quanto, e se diz como você fez. Ele também aponta “eu” e “meu”, frases feitas, palavras vagas, linhas que parecem descrição de cargo, linhas longas ou curtas demais, linhas repetidas e pontos finais que não combinam.",
    },
    languages: {
      question: "Quais idiomas ele lê?",
      answer:
        "O idioma desta página. Inglês, espanhol, português, francês e alemão têm cada um suas próprias listas de palavras. Voz passiva e tempo passado são verificados só em inglês.",
    },
    noScore: {
      question: "Por que não há uma nota?",
      answer:
        "Uma nota diria mais do que uma verificação de linhas sabe. O Otto mostra o que encontrou em cada linha e por que isso importa, e deixa o julgamento com você.",
    },
    noNumber: {
      question: "E se eu não tiver um número?",
      answer:
        "Diga em palavras o que mudou: o que ficou mais rápido, mais simples ou mais fácil, e para quem. Um número que falta merece uma olhada, mas não é obrigatório. Uma linha sem nenhum resultado é a primeira a ajustar.",
    },
    limits: {
      question: "O que ele não verifica?",
      answer:
        "Se uma linha é verdadeira ou quão bom foi o trabalho. Ele lê palavras, então pode deixar passar uma linha forte escrita de um jeito incomum, ou aprovar uma fraca. Leia cada aviso como uma pergunta, não como um veredito.",
    },
    stored: {
      question: "Minhas linhas ficam salvas?",
      answer:
        "Não. A verificação roda no seu navegador, e suas linhas nunca saem dele. Você não precisa de conta.",
    },
    fix: {
      question: "O Otto pode ajustar as linhas para mim?",
      answer:
        "Sim, no estúdio. Ele primeiro pergunta o fato que falta, depois escreve a linha a partir da sua resposta, e você mantém, edita ou descarta cada sugestão. Uma conta grátis inclui {fixes} ajustes de linha por mês, e o {pro} inclui {proFixes}. Veja <link>o que o Pro inclui</link>.",
    },
  },
  closing: {
    otto: "Otto, a lontra, lendo um currículo",
    title: "Linhas do currículo prontas? O Otto encontra vagas que combinam com ele.",
    cta: "Ver vagas que combinam com seu currículo",
    note: "O Otto encontra todo dia vagas que combinam com seu currículo.",
  },
} satisfies Translation<Messages["bulletChecker"]>;

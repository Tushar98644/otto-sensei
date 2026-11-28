import type { Messages } from "..";
import type { Translation } from "../../types";

// A página /hiring-signals para fundadores, em português do Brasil.
export default {
  meta: {
    title: "Sinais de contratação: quais empresas estão contratando para um cargo",
    description:
      "Veja quais empresas publicaram vagas para um cargo ou uma habilidade nos últimos {days} dias, direto das páginas de carreira das próprias empresas. Grátis no Claude e no ChatGPT com o {connector}.",
  },
  eyebrow: "Para fundadores que vendem para empresas",
  title: "Veja quem está contratando",
  titleEm: "para um cargo ou uma habilidade",
  intro:
    "Contratar para um cargo pode indicar que uma empresa precisa de ferramentas para esse time. Digite um cargo ou uma habilidade e veja quais empresas publicaram vagas nos últimos {days} dias, quantas e onde fica a página de carreira delas.",
  example: {
    title: "Um exemplo ao vivo",
    intro:
      "As {rows} empresas com mais vagas para três buscas, das páginas de carreira que o {brand} lê. Esta página é atualizada uma vez por dia.",
    query: "Busca: “{query}”",
    company: "Empresa",
    roles: "Vagas, últimos {days} dias",
    titles: "Cargos de exemplo",
    careers: "Página de carreira",
    careersLink: "Página de carreira da {company}",
    via: "via {source}",
    more: {
      one: "e mais {count} empresa",
      other: "e mais {count} empresas",
    },
    none: "Nenhuma empresa publicou uma vaga compatível nos últimos {days} dias.",
    unavailable: "O exemplo ao vivo não está disponível agora. Tente mais tarde.",
    note: "Só contam as vagas das páginas de carreira das próprias empresas que o {brand} lê, como Greenhouse, Lever, Ashby e Workday. Uma empresa pode ter mais vagas em outros lugares.",
  },
  how: {
    title: "O que aparece",
    items: {
      count: {
        title: "Quantas vagas",
        text: "As vagas compatíveis que cada empresa publicou pela primeira vez nos últimos {days} dias. Uma vaga anunciada em várias cidades conta uma vez.",
      },
      titles: {
        title: "Alguns cargos de exemplo",
        text: "Até {titles} títulos de vaga por empresa, os mais novos primeiro, para você ver que tipo de cargo é.",
      },
      link: {
        title: "Onde olhar",
        text: "Um link para a página de carreira da própria empresa, com o software de recrutamento que ela usa. Nenhuma descrição de vaga é copiada.",
      },
    },
  },
  use: {
    title: "Use no Claude ou no ChatGPT",
    intro:
      "Os sinais de contratação são a ferramenta {tool} do {connector}, o conector gratuito do {brand}. Não precisa de conta nem de login.",
    url: "Endereço do conector",
    claude:
      "No Claude, abra Configurações, depois Conectores, depois Adicionar conector personalizado. Cole o endereço e deixe a autenticação vazia.",
    chatgpt:
      "No ChatGPT, abra Plugins e adicione um servidor MCP personalizado. Cole o endereço e escolha sem autenticação.",
    code: "No Claude Code, rode:",
    ask: "Depois pergunte, por exemplo:",
    prompt: "Quais empresas estão contratando engenheiros de Rust agora? Use {tool}.",
    limit: "Ele devolve até {companies} empresas por pergunta.",
  },
  waitlist: {
    title: "Quer mais que uma lista?",
    intro:
      "Talvez a gente construa uma versão mais completa. Ela ainda não existe. Conte quais partes você usaria e vamos te escrever se a construirmos.",
    pick: "Quais partes você usaria?",
    features: {
      filters: "Filtros por lugar, nível e trabalho remoto",
      alerts: "Avisos quando uma empresa começar a contratar para os seus cargos",
      csv: "Exportar a lista como arquivo CSV",
    },
    email: "E-mail de trabalho",
    emailHint: "Só usamos para falar com você sobre os sinais de contratação.",
    note: "O que você vende, ou quais cargos você acompanha?",
    noteHint: "Opcional.",
    submit: "Entrar na lista de espera",
    done: "Você está na lista. Vamos te escrever se construirmos.",
    invalidEmail: "Digite um e-mail, como nome@empresa.com.br.",
    failed: "Não deu para enviar. Tente de novo em um minuto.",
    privacy: "Guardamos seu e-mail com a sua nota. Leia a <link>política de privacidade</link>.",
  },
} satisfies Translation<Messages["hiringSignals"]>;

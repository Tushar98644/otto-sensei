import type { Messages } from "..";
import type { Translation } from "../../types";

// The GitHub to portfolio page, in Brazilian Portuguese.
export default {
  meta: {
    title: "Transforme seu GitHub em um site de portfólio",
    description:
      "Conecte o GitHub e o Otto escreve projetos de portfólio a partir dos seus repositórios públicos e pull requests mesclados. Você revisa. Com {pro}.",
  },
  breadcrumb: "Trilha de navegação",
  home: "Início",
  crumb: "Do GitHub ao portfólio",
  eyebrow: "Para desenvolvedores · {pro}",
  title: "Transforme seu GitHub",
  titleEm: "em um site de portfólio.",
  intro:
    "Conecte sua conta do GitHub e o Otto lê seus repositórios públicos e pull requests mesclados. Escolha o trabalho de que você se orgulha, o Otto escreve uma linha de projeto para cada um, e você revisa cada linha antes de ela ir para a sua página.",
  action: "Começar com meu GitHub",
  seePlan: "Veja o que o {pro} inclui",
  plan: "Portfólios e rascunhos de projetos do GitHub vêm com o {pro} ({price} por mês) e o {max}.",
  trial: "{headline} pagando {price}.",
  reads: {
    title: "O que o Otto faz com seu GitHub",
    items: {
      own: {
        title: "Lê só a conta que você conecta",
        text: "Você entra no GitHub uma vez para conectá-lo. O Otto nunca procura uma conta pelo nome, então ninguém consegue colocar o seu trabalho na página dele.",
      },
      public: {
        title: "Só trabalho público",
        text: "Repositórios públicos que são seus (não forks) e seus pull requests mesclados. O Otto nunca publica nada no GitHub.",
      },
      drafts: {
        title: "Rascunhos que você revisa",
        text: "Escolha até {repos} repositórios e {pulls} pull requests por vez. O Otto escreve linhas de projeto a partir do README, dos tópicos e das linguagens de cada repositório. Você fica com os projetos que quiser e depois edita as linhas deles quando já estiverem adicionados.",
      },
      numbers: {
        title: "Seus números do GitHub, se você quiser",
        text: "Estrelas, repositórios públicos, seguidores e principais linguagens da conta conectada. Esconda quando quiser.",
      },
      hosted: {
        title: "Hospedado no seu próprio link",
        text: "Nada para configurar e nenhum domínio para comprar. Nada vai ao ar antes de você publicar.",
      },
    },
  },
  designs: {
    title: "{shown} dos {count} designs",
    intro:
      "O topo de cada design, com conteúdo de exemplo. O seu é preenchido com seu currículo e seu GitHub, e você pode trocar de design quando quiser.",
    alt: "O topo do design de portfólio {name}, com conteúdo de exemplo",
    items: {
      paper:
        "Desenhado à mão, com cartões a nanquim e sublinhados ondulados. Com o GitHub conectado, seus repositórios públicos ganham uma seção própria, com as estrelas.",
      reel: "Um título enorme girando sobre uma esfera 3D, e depois cada projeto na moldura de um aparelho.",
    },
  },
  steps: {
    title: "Como funciona",
    items: {
      resume: {
        title: "Entre e escolha um currículo",
        text: "Seu portfólio nasce de um currículo, então comece pelo seu: envie o arquivo ou comece um novo.",
      },
      design: {
        title: "Escolha um design",
        text: "Todos os designs usam o mesmo conteúdo, então você pode trocar quando quiser.",
      },
      connect: {
        title: "Conecte o GitHub",
        text: "Entre no GitHub uma vez pela sua página de portfólio. O Otto só lê dados públicos.",
      },
      add: {
        title: "Adicione projetos do GitHub",
        text: "Escolha repositórios e pull requests, revise as linhas que o Otto escreveu e fique com as que você gostar.",
      },
      publish: {
        title: "Publique",
        text: "Sua página vai ao ar no seu próprio link quando você decidir.",
      },
    },
  },
  faq: {
    title: "Perguntas",
    drafts: {
      one: "{count} rascunho de projeto do GitHub",
      other: "{count} rascunhos de projetos do GitHub",
    },
    planTrial: "O teste de {days} dias inclui {trialDrafts}.",
    items: {
      plan: {
        question: "Preciso do {pro}?",
        answer:
          "Sim. Portfólios vêm com o {pro} e o {max}, com hospedagem incluída. O {pro} custa {price} por mês e inclui {proDrafts} por mês, e o {max} inclui {maxDrafts}.",
      },
      username: {
        question: "Posso testar com qualquer usuário do GitHub?",
        answer:
          "Não. O Otto só lê uma conta do GitHub que você conectou entrando nela, então não há busca por nome e ninguém consegue transformar seus repositórios na página dele.",
      },
      private: {
        question: "O Otto vê meus repositórios privados?",
        answer:
          "Não. Ele lê os repositórios públicos que são seus e seus pull requests mesclados, e nunca publica nada no GitHub.",
      },
      edit: {
        question: "Posso mudar o que o Otto escreve?",
        answer:
          "Sim. Você revisa cada linha antes de ela ser adicionada e pode editar, reordenar ou esconder projetos depois.",
      },
      disconnect: {
        question: "Posso desconectar o GitHub?",
        answer:
          "Sim, quando quiser, pelo cartão do GitHub na sua página de portfólio. Seus números do GitHub saem da sua página.",
      },
    },
  },
  closing: {
    title: "Seu código, numa página só dele.",
    art: "Otto, a lontra, acenando",
  },
} satisfies Translation<Messages["githubPortfolio"]>;

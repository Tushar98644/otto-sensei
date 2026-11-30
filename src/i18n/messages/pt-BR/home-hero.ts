import type { Messages } from "..";
import type { Translation } from "../../types";

// The home page's hero, product window, floating cards, open-jobs strip and Works-with marquee, in Brazilian Portuguese.
export default {
  announce: {
    tag: "Novo",
    text: "<b>Hoje</b> · seus próximos passos numa só tela",
  },
  title: { line1: "Toda a sua busca de emprego,", line2: "em um só lugar." },
  sub: "O Otto revisa seu currículo, ranqueia vagas para você e prepara cada próximo passo. <b>Você confere e envia.</b>",
  cta: {
    check: "Revisar meu currículo",
    continueWith: "Continuar com {title}",
    sample: "Ver um dia de exemplo",
  },
  assure: {
    card: "Sem cartão",
    submit: "Quem clica em Enviar é sempre você",
    deleted: "Seu arquivo é lido e depois apagado",
  },
  tabs: {
    label: "Veja o Otto trabalhando",
    long: {
      home: "Início",
      check: "Revisão do currículo",
      jobs: "Vagas",
      chrome: "Otto para Chrome",
    },
    short: {
      home: "Início",
      check: "Currículo",
      jobs: "Vagas",
      chrome: "Chrome",
    },
  },
  sample: {
    data: "Dados de exemplo",
    tag: "Exemplo",
    site: "Site de exemplo",
    form: "Formulário de exemplo",
  },
  // The app's own sidebar words (dashboard nav), so the sample screens match the app.
  app: {
    newResume: "Novo currículo",
    nav: {
      home: "Início",
      resumes: "Currículos",
      jobs: "Vagas",
      applications: "Candidaturas",
      letters: "Cartas",
      interview: "Entrevistas",
      portfolio: "Portfólio",
      careerLog: "Diário de carreira",
    },
  },
  jobs: {
    northwind: {
      title: "Designer de produto sênior",
      place: "Londres · Híbrido",
      why: "Pede design systems, como seu último cargo.",
    },
    fabrikam: {
      title: "Designer de produto, Pagamentos",
      place: "Remoto (Reino Unido)",
      why: "O mesmo tipo de cargo que o seu.",
    },
    tailspin: {
      title: "Designer de UX, Crescimento",
      place: "Londres · Presencial",
      why: "Procura pesquisa com usuários, que seu currículo mostra.",
    },
  },
  match: {
    strong: "Muito compatível",
    good: "Boa compatibilidade",
  },
  home: {
    sr: "Exemplo da página inicial do Otto: uma mensagem de boas-vindas, o próximo passo (preparar a entrevista de hoje na Woodgrove) e três ferramentas: analisar um currículo, personalizá-lo para uma vaga e escolher um formato.",
    meta: "3 currículos",
    title: "Que bom te ver de novo",
    phrase: "Continue de onde parou, ou personalize um currículo para uma nova vaga.",
    upNext: "A seguir",
    when: "Hoje · 14h30",
    step: "Prepare-se para a entrevista na {company}",
    role: "Designer de produto",
    start: "Começar a preparação",
    month: "Dez",
    weekday: "Terça",
    tools: {
      check: {
        tab: "Visão do recrutador",
        title: "Analisar um currículo",
      },
      tailor: {
        tab: "Personalizar",
        title: "Personalizar para uma vaga",
      },
      formats: {
        tab: "Formatos",
        title: "Escolher um formato",
      },
    },
  },
  check: {
    sr: "Exemplo de revisão do currículo no Otto: o software de recrutamento lê o nome, a experiência e os cargos, mas não as habilidades em uma tabela, e as datas misturam dois formatos. Duas coisas para corrigir primeiro.",
    title: "Revisão do currículo",
    fix: "Corrigir",
    steps: {
      upload: "Enviar",
      review: "Visão do recrutador",
      fix: "Ajustar linhas",
      tailor: "Personalizar",
      download: "Baixar",
    },
    stepOf: "Etapa 2 de 5",
    read: "li 1 página, 212 palavras",
    says: "O software de recrutamento lê quase tudo. Um recrutador notaria primeiro 2 detalhes.",
    toFix: "2 detalhes para ajustar",
    passed: "11 verificações do arquivo aprovadas",
    first: {
      title: "Corrija isto primeiro",
      note: "O pouco que vale mudar antes de tudo.",
      skills: {
        title: "Suas habilidades estão em uma tabela",
        detail:
          "O software de recrutamento pula tabelas. Coloque suas habilidades em uma lista simples.",
      },
      dates: {
        title: "Suas datas misturam dois formatos",
        detail: "Escolha um formato, como mar. 2023, e use em todo o currículo.",
      },
      show: "Ver a linha",
    },
    notices: {
      title: "O que um recrutador nota",
      line: "1 linha não diz o que mudou",
    },
    reads: {
      title: "O que o software de recrutamento lê",
      meta: "PDF · 1 página · 212 palavras",
      contact: "{email} · Londres",
      work: "Experiência",
      role: "Designer de produto, Tailspin · 2021 – hoje",
      line: "Redesenhei a página de checkout com o time de pagamentos.",
    },
    fields: {
      work: {
        label: "Experiência",
        value: "4 cargos",
      },
      dates: {
        label: "Datas",
        value: "2 formatos misturados",
        short: "2 formatos",
      },
      skills: {
        label: "Habilidades",
        value: "Em uma tabela, não lidas",
        short: "Não lidas",
      },
    },
  },
  jobsView: {
    sr: "Exemplo da página de vagas do Otto: vagas ranqueadas para o currículo, cada uma com o motivo de combinar, em uma lista ao lado de um mapa.",
    eyebrow: "Suas vagas compatíveis",
    open: "{count} vagas abertas",
    updated: "atualizado em {date}",
    ranked: "Ranqueadas para o seu currículo",
    title: "Vagas",
    lede: "Vagas abertas das páginas de carreira das empresas, ordenadas pelo quanto cada uma combina com seu currículo.",
    list: "Lista",
    map: "Mapa",
    found: "<b>Encontrei 6 vagas que combinam com seu currículo.</b> 6 são novas hoje.",
    looking: "Você procura:",
    chips: {
      level: "Sênior",
      field: "Designer de produto",
      place: "Londres ou remoto",
    },
    tailor: "Personalizar meu currículo",
    save: "Salvar",
  },
  chrome: {
    sr: "Exemplo de formulário de vaga em {site}, preenchido pelo Otto para Chrome com um currículo ajustado e respostas salvas. A pergunta do visto espera por você, e o Otto nunca clica em Enviar.",
    nav: { careers: "Carreiras", teams: "Equipes", life: "A vida na {company}" },
    kicker: "Design · Londres · Híbrido",
    apply: "Candidate-se",
    fields: {
      name: "Nome completo",
      email: "E-mail",
      resume: "Currículo",
      visa: "Você precisa de visto para trabalhar no Reino Unido?",
      select: "Selecione…",
      why: "Por que você quer trabalhar aqui?",
    },
    needs: "Precisa de você",
    answer:
      "Meu trabalho no checkout da {before} foi sobre sistemas de design que escalam, e é exatamente para isso que a {company} está contratando",
    fromSaved: "Das suas respostas salvas",
    submit: "Enviar candidatura",
    onlyYou: "Só você clica aqui",
    filling: "<b>Preenchendo este formulário.</b> Confira cada resposta antes de enviar.",
    steps: {
      contact: "Dados de contato",
      resume: "Currículo ajustado",
      links: "Links",
      answers: "Respostas salvas",
      visa: "Pergunta do visto",
      review: "Sua revisão",
    },
    never: "<b>O Otto nunca clica em Enviar.</b> Ele para aqui e espera por você.",
  },
  phone: {
    home: {
      sr: "Exemplo da página inicial do Otto: uma mensagem de boas-vindas e o próximo passo, preparar a entrevista de hoje na Woodgrove.",
    },
    check: {
      sr: "Exemplo de revisão do currículo no Otto: habilidades em uma tabela não são lidas e as datas misturam dois formatos, então essas são as duas coisas para corrigir primeiro.",
    },
    jobs: {
      sr: "Exemplo da página de vagas do Otto: vagas ranqueadas para o currículo, cada uma com o motivo de combinar.",
    },
    chrome: {
      sr: "Exemplo de formulário de vaga em {site}, preenchido pelo Otto para Chrome. A pergunta do visto espera por você, e só você clica em Enviar.",
      lede: "<b>Preenchido pelo Otto.</b> Só você clica em Enviar.",
      why: "Por que a {company}",
      saved: "Resposta salva",
    },
  },
  cards: {
    toFix: "<b>2 coisas</b> para corrigir",
    moved: "{company} passou para Entrevista",
    fromEmail: "Exemplo · do seu e-mail",
  },
  proof: {
    region: "Vagas abertas e onde o Otto funciona",
    label: "Vagas abertas que o Otto pode ranquear para você",
    count: "{count} vagas abertas",
    source: "Da nossa lista de vagas",
    updated: "· atualizada em {date}",
    worksWith: "Funciona com",
    fillsOn: "Preenche formulários em",
    findFrom: "Encontra vagas pelo",
  },
  promises: {
    submit: {
      title: "Você clica em Enviar.",
      text: "O Otto preenche formulários e escreve mensagens. Nada sai até você enviar.",
    },
    deleted: {
      title: "Lido e depois apagado.",
      text: "A revisão grátis lê seu arquivo e depois o apaga.",
    },
    numbers: {
      title: "Nenhum número inventado.",
      text: "Quando uma linha precisa de um número, o Otto pede o número real.",
    },
  },
  marquee: {
    lead: {
      sites: "O Otto funciona nos <b>sites de vagas que você já usa</b>",
      apps: "e dentro dos <b>apps de IA com que você conversa</b>.",
    },
    label: "Sites e apps com que o Otto funciona",
    kinds: {
      fills: "Preenche formulários",
      inside: "Funciona dentro",
      matches: "Mostra vagas",
      source: "Fonte de vagas",
    },
  },
} satisfies Translation<Messages["homeHero"]>;

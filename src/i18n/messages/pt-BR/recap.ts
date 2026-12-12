import type { Messages } from "..";
import type { Translation } from "../../types";

// Your week with Otto, in Brazilian Portuguese.
export default {
  title: "Sua semana com o Otto",
  titleWeek: "Sua semana com o Otto · {week}",
  titleWeekSpoken: "Sua semana com o Otto, {week}",
  facts: {
    applications: { one: "{count} candidatura", other: "{count} candidaturas" },
    offers: { one: "{count} oferta", other: "{count} ofertas" },
    interviews: { one: "{count} entrevista", other: "{count} entrevistas" },
    tailored: { one: "{count} versão personalizada", other: "{count} versões personalizadas" },
    letters: { one: "{count} carta", other: "{count} cartas" },
    days: { one: "{count} dia com o Otto", other: "{count} dias com o Otto" },
  },
  list: { two: "{first} e {second}", three: "{first}, {second} e {third}" },
  summary: {
    facts: "{facts}.",
    quiet: "Uma semana tranquila, e uma pequena ideia para esta.",
    empty: "Algumas páginas sobre a sua semana.",
  },
  ready: { title: "Sua semana com o Otto está pronta", body: "{week}: {summary}" },
  compare: {
    more: "{count} a mais que na semana passada",
    same: "Igual à semana passada",
    last: "Semana passada: {fact}",
  },
  effort: {
    applications: { one: "candidatura enviada", other: "candidaturas enviadas" },
    tailored: { one: "versão personalizada", other: "versões personalizadas" },
    letters: { one: "carta de apresentação escrita", other: "cartas de apresentação escritas" },
    messages: { one: "resposta ou mensagem escrita", other: "respostas e mensagens escritas" },
    preps: { one: "entrevista preparada", other: "entrevistas preparadas" },
  },
  move: "{company}: {journey}",
  journey: "{from}, depois {to}",
  card: {
    quiet: "Tranquila",
    open: "Abrir sua semana",
    earlier: "Semanas anteriores",
    quietWeek: "Uma semana tranquila",
    cantOpen: "Não foi possível abrir essa semana",
    tryAgain: "Tente de novo.",
  },
  story: {
    previous: "Página anterior",
    next: "Próxima página",
    role: "página",
    slide: "{at} de {count}: {tab}",
    announce: "{at} de {count}. {text}",
    end: "Essa foi a sua semana.",
    touchHint: "Toque ou deslize para virar a página",
    keyHint: "Pressione → ou Espaço para a próxima página",
    save: "Salvar como imagem",
    done: "Pronto",
  },
  tabs: {
    opening: "Sua semana",
    effort: "O trabalho",
    momentum: "Respostas",
    attention: "Quem olhou",
    working: "O que funciona",
    jobs: "Vagas",
    days: "Seus dias",
    next: "Próxima semana",
    quiet: "Sua semana",
  },
  opening: {
    lead: "{summary} Veja como foi, página por página.",
    see: "Ver sua semana",
    later: "Ver depois",
  },
  momentum: {
    good: "{good} esta semana.",
    heard: {
      one: "Você teve resposta de {count} empresa.",
      other: "Você teve resposta de {count} empresas.",
    },
    heardWith: {
      one: "Você teve resposta de {count} empresa, com {good}.",
      other: "Você teve resposta de {count} empresas, com {good}.",
    },
  },
  views: {
    shareTotal: {
      one: "vez que o link do seu currículo foi aberto",
      other: "vezes que o link do seu currículo foi aberto",
    },
    share: { one: "vez que seu currículo foi aberto", other: "vezes que seu currículo foi aberto" },
    portfolioTotal: {
      one: "visita ao seu portfólio até agora",
      other: "visitas ao seu portfólio até agora",
    },
    portfolio: { one: "visita ao seu portfólio", other: "visitas ao seu portfólio" },
    sinceStart: "Desde que entrou no ar",
    since: "Desde {date}",
    note: "Sem contar você, prévias de links nem buscadores.",
  },
  working: {
    eyebrow: "Das suas próprias candidaturas",
    note: "O Otto só diz qual vai melhor quando há o suficiente para saber.",
  },
  jobs: {
    matches: {
      one: "nova vaga compatível publicada esta semana",
      other: "novas vagas compatíveis publicadas esta semana",
    },
    saved: { one: "vaga salva", other: "vagas salvas" },
    best: "Sua vaga mais compatível",
    savedToo: {
      one: "Você salvou {count} vaga para ver depois.",
      other: "Você salvou {count} vagas para ver depois.",
    },
  },
  days: {
    label: { one: "dia com o Otto. {line}", other: "dias com o Otto. {line}" },
    every: "Todos os dias.",
    most: "Quase a semana toda.",
    steady: "Uma semana constante.",
    few: "Cada visita faz você avançar.",
    on: "{day}: com o Otto",
    off: "{day}: dia de folga",
  },
  next: { title: { one: "Seu próximo passo.", other: "Seus {count} próximos passos." } },
  steps: {
    // No full stop: the short date already ends in one ("23 de nov.").
    prep: { title: "Sua entrevista na {company}", detail: "É em {day}", cta: "Abrir" },
    followUp: {
      title: "Retome o contato com a {company}",
      detail: "Uma mensagem curta e simpática mantém você na lista deles.",
      cta: "Abrir",
    },
    tailor: {
      title: "Personalize para a {company}",
      detail: "{title}, ainda esperando nas suas vagas salvas.",
      detailBlank: "Uma vaga que você salvou.",
      cta: "Personalizar",
    },
    jobs: {
      title: "Escolha uma vaga para se candidatar",
      detail: "Suas vagas mais compatíveis esperam na aba Vagas.",
      cta: "Abrir Vagas",
    },
    log: {
      title: "Melhore uma linha do seu currículo",
      detail: "O Otto marca as linhas que vale corrigir primeiro.",
      cta: "Abrir Currículos",
    },
    upload: {
      title: "Adicione seu currículo",
      detail: "O Otto lê e mostra o que corrigir primeiro.",
      cta: "Enviar",
    },
  },
  quiet: {
    title: "Uma semana tranquila.",
    body: "Semanas assim acontecem, e seus currículos e vagas estão onde você deixou.",
    step: "Quando quiser, aqui vai um pequeno passo.",
  },
  // The week sits before a colon or in brackets: its short month already ends in a full stop.
  spoken: {
    opening: "Sua semana com o Otto, {week}: {summary}",
    counted: "{count} {label}",
    shareTotal: {
      one: "O link do seu currículo foi aberto {count} vez até agora.",
      other: "O link do seu currículo foi aberto {count} vezes até agora.",
    },
    share: {
      one: "Seu currículo foi aberto {count} vez.",
      other: "Seu currículo foi aberto {count} vezes.",
    },
    portfolioTotal: {
      one: "Seu portfólio tem {count} visita até agora.",
      other: "Seu portfólio tem {count} visitas até agora.",
    },
    portfolio: {
      one: "Seu portfólio teve {count} visita.",
      other: "Seu portfólio teve {count} visitas.",
    },
    matches: {
      one: "{count} nova vaga compatível esta semana.",
      other: "{count} novas vagas compatíveis esta semana.",
    },
    best: "Vaga mais compatível: {title} na {company}.",
    saved: { one: "Você salvou {count} vaga.", other: "Você salvou {count} vagas." },
    days: {
      one: "{count} dia com o Otto esta semana.",
      other: "{count} dias com o Otto esta semana.",
    },
    next: "Para a próxima semana: {steps}.",
    quiet: "Uma semana tranquila ({week}). Semanas assim acontecem.",
    quietIdea: "Uma ideia para esta semana: {step}.",
  },
  image: {
    preview: "Prévia da imagem",
    title: "Salve sua semana como imagem",
    failed: "Este navegador não conseguiu criar a imagem.",
    about: "1080 × 1920, feita aqui no seu navegador. Só números, a menos que você inclua nomes.",
    names: "Incluir nomes",
    back: "Voltar",
    download: "Baixar imagem",
    madeWith: "Feito com {brand}",
    best: "Vaga mais compatível: {title}, {company}",
    stats: {
      letters: { one: "carta de apresentação", other: "cartas de apresentação" },
      interviews: { one: "entrevista", other: "entrevistas" },
      offers: { one: "oferta", other: "ofertas" },
      days: { one: "dia com o Otto", other: "dias com o Otto" },
      matches: { one: "nova vaga compatível", other: "novas vagas compatíveis" },
      opens: { one: "abertura do currículo", other: "aberturas do currículo" },
      views: { one: "visita ao portfólio", other: "visitas ao portfólio" },
    },
  },
} satisfies Translation<Messages["recap"]>;

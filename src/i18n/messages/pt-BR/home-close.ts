import type { Messages } from "..";
import type { Translation } from "../../types";

export default {
  cta: {
    check: "Revisar meu currículo",
    continueWith: "Continuar com {title}",
  },
  day: {
    eyebrow: "Um dia com o Otto",
    title: "Comece o dia com vagas que combinam com você.",
    dim: "Cada próximo passo, preparado para você conferir.",
    lead: "<b>Uma lista curta por dia.</b> O Otto encontra as vagas que combinam com você e rascunha os próximos passos. Você confere cada rascunho, muda o que quiser e envia.",
    sample: "Dia de exemplo",
    steps: {
      checked: { title: "Currículo revisado", text: "Duas linhas ajustadas" },
      jobs: { title: "6 vagas novas que combinam", text: "As 3 melhores personalizadas" },
      filled: { title: "Formulário da {company} preenchido", text: "Você clicou em Enviar" },
      interview: { title: "Entrevista na {company}", text: "Pacote de preparação pronto" },
    },
    done: "Feito",
    next: "Próximo",
    now: "Agora",
    progress: "Feito hoje <b>{done} de {total}</b>",
    caption:
      "Dados de exemplo. Personalização, preenchimento de formulários e pacotes de preparação fazem parte dos planos {plans}.",
  },
  pricing: {
    eyebrow: "Preços",
    title: "Comece grátis.",
    dim: "Pague quando a busca apertar.",
    lead: "<b>O {free} inclui a revisão do currículo e as suas {matches} vagas mais compatíveis.</b> O {pro} adiciona personalização, cartas e follow-ups.",
    trialLead: "Teste o {pro} por {days} dias por {price}.",
    compare: "Comparar todos os planos",
    audience: {
      free: "Para uma primeira olhada.",
      pro: "Para uma busca ativa.",
      max: "Para uma busca intensa.",
    },
    noCard: "Sem cartão",
    perMonth: "/ mês",
    perMonthSpoken: "por mês",
    perYear: "/ ano",
    perYearSpoken: "por ano",
    yearly: "ou {price} por ano",
    trialTag: "{price} por {days} dias",
    tryFor: "Testar o {plan} por {price}",
    choose: "Escolher o {plan}",
    eachMonth: "Todo mês",
    features: {
      check: "<b>Revisão do currículo</b>, como o software de recrutamento lê",
      fixes: { one: "<b>{count}</b> ajuste de linha", other: "<b>{count}</b> ajustes de linha" },
      matches: "Suas <b>{count} vagas</b> mais compatíveis",
      freeFiles: "{resumes}, {templates}, em PDF",
      tailored: {
        one: "<b>{count}</b> currículo personalizado",
        other: "<b>{count}</b> currículos personalizados",
      },
      letters: "<b>{count}</b> cartas, follow-ups e pacotes de preparação",
      everyMatch: "<b>Todas</b> as vagas compatíveis, com filtros",
      proFiles: "{resumes}, arquivos Word, site de portfólio",
      everything: "Tudo do {plan}, e mais:",
      resumes: { one: "{count} currículo", other: "{count} currículos" },
      templates: { one: "{count} modelo", other: "{count} modelos" },
      tracked: { one: "{count} vaga acompanhada", other: "{count} vagas acompanhadas" },
    },
    notes: {
      dollars: "Preços em dólares americanos",
      trial: {
        one: "O teste de {price} inclui {count} currículo personalizado",
        other: "O teste de {price} inclui {count} currículos personalizados",
      },
      cancel: "Cancele quando quiser",
    },
  },
  closing: {
    otterAlt: "Otto, a lontra",
    title: "Saiba o que fazer hoje.",
    lead: "Comece com uma revisão grátis do currículo. <b>Sem cartão.</b>",
    sample: "Ver um dia de exemplo",
  },
  footer: {
    tagline: "Toda a sua busca de emprego em um só lugar. O Otto rascunha. Você decide.",
    groups: {
      explore: "Explorar",
      company: "Empresa",
    },
    links: {
      resumeCheck: "Revisão do currículo",
      jobs: "Vagas e mapa",
      chrome: "Otto para Chrome",
      resumeChecker: "Verificador de currículo",
      connector: "Conector Otto Jobs",
      contact: "Contato",
    },
  },
} satisfies Translation<Messages["homeClose"]>;

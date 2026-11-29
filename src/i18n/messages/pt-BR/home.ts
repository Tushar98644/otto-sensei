import type { Messages } from "..";
import type { Translation } from "../../types";

// The home page, in Brazilian Portuguese.
export default {
  meta: {
    title: "Revisor e criador de currículo ATS grátis com IA",
    description:
      "Revisor e criador de currículo ATS grátis com a ajuda da IA do Otto, além de vagas ranqueadas para o seu currículo, controle de candidaturas, preparação para entrevistas e um site de portfólio.",
  },
  cta: {
    check: "Revisar meu currículo",
    continueWith: "Continuar com {title}",
  },
  hero: {
    title: "Toda a sua busca de emprego,",
    titleEm: "em <b>um só lugar</b>.",
    lead: "Corrija os problemas com a ajuda do Otto e depois veja {count} vagas abertas ranqueadas para você.",
    leadNoCount:
      "Corrija os problemas com a ajuda do Otto e depois veja vagas abertas ranqueadas para você.",
    screenAlt:
      "A verificação do Otto no currículo de Maya Chen: dois avisos para corrigir primeiro, um layout em duas colunas e uma imagem, cada um com o motivo.",
    noSignup: "Grátis, sem cadastro. Seu arquivo é lido e depois apagado.",
    another: "Ou <link>revise outro arquivo</link>. Ele é lido e depois apagado.",
    jobPost: "Tem uma vaga em vista? <link>Confira sua compatibilidade</link>",
  },
  upload: {
    opening: "Abrindo {name} no estúdio.",
    oneFile: "Escolha um arquivo por vez.",
    problems: {
      unsupported: "Esse tipo de arquivo não é aceito.",
      unsupportedKinds: "Esse tipo de arquivo não é aceito. Escolha um arquivo {kinds}.",
      kinds: "{first} ou {last}",
      empty: "Esse arquivo está vazio. Escolha outro.",
      tooBig: "Esse arquivo é grande demais. O limite é {limit}.",
    },
    drop: "Solte seu currículo aqui para revisá-lo",
    formats: "PDF ou Word (.docx), até {size}",
  },
  features: {
    proIncluded: "Incluído no {pro} e no {max}",
    chrome: "Otto para Chrome",
    chromeSoon: "Otto para Chrome, em breve",
    newTab: "(abre em uma nova aba)",
    check: {
      title: "Colunas podem embaralhar o que o software lê",
      text: "Envie um PDF ou Word e veja o texto puro que o software de recrutamento extrai, com o motivo de cada verificação.",
      see: "O que você vê",
      reads: "O que o software lê",
      seeAlt:
        "O currículo de Maya Chen em duas colunas, em PDF: habilidades, idiomas e formação à esquerda, seus empregos à direita.",
      readsAlt:
        "O mesmo currículo como o software de recrutamento o lê: as habilidades da coluna da esquerda se misturam às linhas dos empregos.",
      link: "Como o software de recrutamento lê um currículo",
    },
    lineFix: {
      title: "Melhore frases fracas com seus próprios fatos",
      text: "O Otto mostra o que está fraco numa frase e pede o fato que falta. Depois ele a reescreve com a sua resposta, e você mantém, edita ou ignora.",
      fact: "{fixes} correções por mês grátis com uma conta",
      answeredAlt:
        "O Otto pergunta quantos clientes a pessoa atendia; a resposta: 'About 150 a day'.",
      resultAlt:
        "A versão do Otto a partir dessa resposta: 'Served about 150 customers daily, making every smoothie to order and keeping service fast through weekend rush periods'.",
      link: "Teste com seu currículo",
    },
    jobs: {
      title: "{count} vagas abertas, ranqueadas para o seu currículo",
      titleNoCount: "Vagas abertas, ranqueadas para o seu currículo",
      text: "O Otto lê todo dia as páginas de carreira das empresas e feeds públicos de vagas, e ranqueia as vagas da sua área. Uma conta grátis mostra suas {free} melhores; o Pro mostra todas.",
      link: "Ver minhas vagas compatíveis",
    },
    match: {
      title: "Sua compatibilidade, direto na vaga",
      text: "No LinkedIn, Indeed e páginas de carreira, o Otto mostra quais habilidades da vaga seu currículo tem e quais faltam. É grátis com uma conta, e a vaga nunca sai do seu navegador.",
      alt: "Otto para Chrome ao lado de uma vaga de Senior Product Designer no LinkedIn, com as habilidades que o currículo tem e as que faltam.",
      link: "Adicionar ao Chrome",
    },
    fill: {
      title: "Formulários preenchidos, não enviados",
      text: "No Greenhouse, Lever, Ashby e Workday, o Otto preenche seus dados com seu currículo e respostas salvas, e anexa seu currículo. Você confere cada resposta e clica em Enviar.",
      alt: "Um formulário do Greenhouse com os dados e o currículo de Maya Chen. O painel do Otto diz que preencheu 13 campos, deixou as perguntas de autoidentificação para ela e pede que confira tudo antes de enviar.",
    },
    inbox: {
      title: "E-mails de vagas movem os cartões do seu quadro",
      text: "Crie um filtro no Gmail que encaminhe os e-mails de vagas para o Otto. Um agradecimento adiciona a vaga, um convite a move para entrevistas e uma recusa a encerra.",
      alt: "O quadro de candidaturas de Maya Chen depois dos e-mails de vagas: Quill foi para entrevistas com a data do convite, e Northwind para recusada.",
      link: "Como funciona o acompanhamento",
    },
    interview: {
      title: "Um pacote de preparação para cada entrevista",
      text: "O Otto lê a vaga e seu currículo e escreve as perguntas prováveis e histórias a partir das suas próprias linhas. Treine em voz alta, com o Otto como entrevistador.",
      link: "Mais sobre preparação para entrevistas",
    },
    portfolio: {
      title: "Um site de portfólio, não um currículo na web",
      text: "Escolha um de {count} designs e o Otto o preenche com seus projetos, experiência e links. Nós hospedamos em ottosensei.com/p/seu-nome.",
      paperAlt:
        "O portfólio de Maya Chen no design Paper: o nome dela em marcador sobre uma raposa à beira-mar.",
      gazetteAlt:
        "O mesmo portfólio no design Gazette, diagramado como um jornal antigo: The Daily Chen.",
      link: "Criar meu portfólio",
    },
  },
  wontDo: {
    title: "O que o Otto não vai fazer",
    pledges: {
      score: {
        claim: "Inventar uma nota.",
        reason:
          "Você recebe verificações claras, com motivos, e não um número misterioso de 0 a 100.",
      },
      numbers: {
        claim: "Inventar seus números.",
        reason: "O Otto pede seus números e resultados reais, e você aprova cada mudança.",
      },
      download: {
        claim: "Cobrar para você baixar.",
        reason: "Edite e baixe quantos PDFs quiser. Sem paywall no último passo.",
      },
      file: {
        claim: "Guardar seu arquivo.",
        reason:
          "Lemos o que você envia para extrair o texto e depois descartamos o arquivo. Seus currículos ficam no seu navegador, a menos que você entre na sua conta para fazer backup. <link>Como tratamos os dados</link>",
      },
    },
  },
  pricingTeaser: {
    title: "Grátis para o básico.",
    titleEm: "Mais quando a busca aperta.",
    free: "<b>{plan}:</b> revise, corrija e baixe {resumes} em PDF, com {fixes} ajustes de linha por mês do Otto.",
    pro: "<b>{plan}, {price} por mês:</b> personalização, cartas de apresentação, todas as vagas compatíveis, até {resumes} e {applications}. {close}",
    resumes: { one: "{count} currículo", other: "{count} currículos" },
    trackedApplications: {
      one: "{count} candidatura acompanhada",
      other: "{count} candidaturas acompanhadas",
    },
    trial: "Experimente {days} dias por {price}.",
    link: "Ver preços",
  },
  faq: {
    title: "Antes de começar",
    applications: { one: "{count} candidatura", other: "{count} candidaturas" },
    items: {
      free: {
        question: "Baixar é grátis mesmo?",
        answer:
          "Sim. Editar, as verificações do recrutador e os downloads em PDF são grátis, sem paywall no último passo, e o Free inclui {fixes} ajustes de linha por mês com o Otto. O Pro e o Max somam o resto da ajuda de IA do Otto, mais formatos, mais currículos e downloads em Word.",
      },
      ats: {
        question: "O que é um ATS?",
        answer:
          "Um sistema de rastreamento de candidatos (applicant tracking system): o software que a maioria dos empregadores usa para receber e organizar candidaturas. Ele lê o texto do seu arquivo, e layouts elaborados podem embaralhar esse texto. O Otto mostra exatamente o que ele lê.",
      },
      invent: {
        question: "O Otto vai inventar coisas no meu currículo?",
        answer:
          "Não. O Otto pede fatos, como números e resultados, e só usa o que você conta para ele. Você revisa cada mudança antes de ela entrar no seu currículo.",
      },
      talk: {
        question: "Posso falar em vez de digitar?",
        answer:
          "Sim. As caixas onde você escreve para o Otto têm um microfone, inclusive nas perguntas do Otto quando ele ajusta uma linha. Aperte e fale, depois aperte de novo quando terminar. Funciona em qualquer navegador moderno. Em alguns navegadores, como Brave e Firefox, você precisa estar logado. O Otto guarda só o texto.",
      },
      account: {
        question: "Preciso de uma conta?",
        answer:
          "Não para revisar, editar ou baixar. Os backups e os {fixes} ajustes de linha por mês do Otto precisam de uma conta grátis: entre com o Google ou com um código de 6 dígitos enviado por e-mail, sem senha. O resto da ajuda de IA do Otto, a lista completa de vagas compatíveis (o Free mostra as {matches} mais próximas) e acompanhar mais de {applications} vêm com o {pro}. {trialHeadline}: {trialSentence}",
      },
      data: {
        question: "Onde meus dados ficam guardados?",
        answer:
          "Seus currículos ficam salvos no seu navegador. Se você entrar na sua conta, também guardamos um backup para você abri-los em qualquer dispositivo. Lemos os arquivos enviados para extrair o texto e depois os descartamos. Os detalhes estão na nossa <link>política de privacidade</link>.",
      },
      cancel: {
        question: "Posso cancelar quando quiser?",
        answer:
          "Sim. Cancele seu plano na página da sua conta quando quiser. Você continua com ele até o fim do período que pagou, e não é cobrado de novo.",
      },
      anyJob: {
        question: "Funciona para qualquer vaga?",
        answer:
          "Sim, do primeiro emprego a cargos de nível sênior, em qualquer área. A personalização funciona com qualquer vaga que você colar. O Otto lê melhor currículos escritos em inglês. Os <link>exemplos de currículo</link> mostram {count} cargos, de recém-formados a vendas.",
      },
    },
  },
  finalCta: {
    otto: "Otto, a lontra, lendo um currículo",
    title: "Veja o que o software vê.",
  },
} satisfies Translation<Messages["home"]>;

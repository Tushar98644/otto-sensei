import type { ExampleWords } from "../../../examples";

export const socialWorker: ExampleWords<"social-worker"> = {
  role: "Assistente social",
  card: "Casos, altas seguras e atendimento em crise, do hospital à clínica.",
  description:
    "Exemplo de currículo de assistente social com números de casos, altas e atendimento em crise, e a licença LCSW e a gestão de casos que as vagas pedem.",
  intro:
    "Currículos de serviço social costumam parecer uma lista de tarefas: avaliações, encaminhamentos, registros de caso. Quem contrata quer o tamanho da sua carga de casos, as pessoas que você atendeu e o que mudou para elas. Este exemplo acompanha uma assistente social de hospital do mestrado até a licença LCSW.",
  person:
    "Lauren é inventada: uma assistente social clínica licenciada com 8 anos numa organização comunitária e num hospital em Richmond. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de assistente social",
    basics: {
      headline: "Assistente social hospitalar, LCSW",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Assistente social clínica licenciada com 8 anos em ambientes comunitários e hospitalares, hoje numa unidade de clínica médica e oncologia. Planeja altas seguras, ampara famílias em crise e sabe quais serviços locais de fato atendem o telefone.",
    experience: [
      {
        title: "Assistente social hospitalar, LCSW",
        bullets: [
          "Acompanhei de 18 a 22 pacientes ao mesmo tempo em 2 unidades de clínica médica e oncologia, concluindo cada avaliação psicossocial em até 24 horas do encaminhamento.",
          "Planejei a alta de cerca de 60 pacientes por mês com a enfermagem e a gestão de casos, reduzindo o atraso médio por vaga de destino de 3,1 dias para 1,8.",
          "Conduzi o atendimento em crise de pacientes e famílias após diagnósticos de câncer ou óbitos, com cerca de 15 atendimentos de crise por mês.",
          "Montei uma lista compartilhada de 120 programas locais de moradia, transporte e alimentação com contatos atualizados, hoje usada pelos 9 assistentes sociais do hospital.",
        ],
      },
      {
        title: "Gestora de casos, LMSW",
        bullets: [
          "Gerenciei uma carga de 35 adultos com transtorno mental grave, usando a entrevista motivacional para elevar o comparecimento às consultas de 58% para 79%.",
          "Coloquei 26 clientes em moradia estável em 2 anos, criando parcerias com 4 proprietários locais e um programa de auxílio-aluguel.",
        ],
      },
    ],
    education: [
      { degree: "MSW", field: "Serviço social" },
      { degree: "BSW", field: "Serviço social" },
    ],
    skills: [
      {
        label: "Prática",
        items: [
          "Avaliação psicossocial",
          "Planejamento de alta",
          "Intervenção em crise",
          "Entrevista motivacional",
          "Cuidado informado pelo trauma",
          "Planejamento antecipado de cuidados",
        ],
      },
      { label: "Sistemas", items: ["Epic", "Microsoft Office"] },
    ],
    certifications: [{ name: "Licensed Clinical Social Worker (LCSW)" }],
  },
  lines: [
    {
      weak: "Responsável pelo planejamento de alta.",
      strong:
        "Planejei a alta de cerca de 60 pacientes por mês com a enfermagem e a gestão de casos, reduzindo o atraso médio por vaga de destino de 3,1 dias para 1,8.",
    },
    {
      weak: "Fui responsável por uma carga de casos.",
      strong:
        "Gerenciei uma carga de 35 adultos com transtorno mental grave, usando a entrevista motivacional para elevar o comparecimento às consultas de 58% para 79%.",
    },
    {
      weak: "Ajudei clientes a encontrar moradia.",
      strong:
        "Coloquei 26 clientes em moradia estável em 2 anos, criando parcerias com 4 proprietários locais e um programa de auxílio-aluguel.",
    },
  ],
  skills: [{ label: "Prática" }, { label: "Licenças" }, { label: "Registros" }],
  tips: [
    {
      title: "Diga sua carga de casos e seu público",
      text: "Quantos clientes ou pacientes ao mesmo tempo, e quem eram: idosos, crianças e famílias, pessoas com transtorno mental grave, pacientes internados. Esses dois dados situam você rápido.",
    },
    {
      title: "Escreva a licença por extenso",
      text: "Liste a licença (LMSW, LCSW ou o título do seu estado) com o estado e o ano. Se estiver a caminho da licença clínica, diga isso e quantas horas supervisionadas já tem.",
    },
    {
      title: "Mostre resultados, não só atendimentos",
      text: "Altas sem atraso, pessoas colocadas em moradia, consultas cumpridas ou menos reinternações mostram o que o seu trabalho mudou. Escolha os que o seu serviço acompanha.",
    },
  ],
  mistakes: [
    {
      title: "Escrever como num registro de caso",
      text: "Jargão clínico e longas listas de processos são difíceis de ler. Use palavras simples e um resultado por linha.",
    },
    {
      title: "Dados de clientes no currículo",
      text: "Nunca inclua nomes ou histórias que permitam identificar um cliente. Use números e grupos, como 35 adultos com transtorno mental grave.",
    },
    {
      title: "Deixar de fora os estágios",
      text: "No início da carreira, os estágios do MSW e do BSW são serviço social de verdade. Liste a instituição, as horas e o público que você atendeu.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de assistente social deve incluir?",
      answer:
        "Sua formação (BSW ou MSW), sua licença e o estado, seus ambientes e públicos, o tamanho da carga de casos, os métodos que usa, como a entrevista motivacional, e resultados em números.",
    },
    {
      question: "Qual a diferença entre LMSW e LCSW?",
      answer:
        "Em muitos estados, a LMSW é a licença que se obtém depois do MSW e do exame de nível de mestrado da ASWB. A LCSW costuma exigir horas clínicas supervisionadas e o exame clínico da ASWB, e permite atuar na clínica de forma independente. Os títulos e as regras mudam, então confira o conselho do seu estado.",
    },
    {
      question: "Como listo os estágios?",
      answer:
        "Trate cada um como um emprego: a instituição, sua função, as datas e as horas. Inclua 2 linhas sobre os clientes que você atendeu e o que fez.",
    },
  ],
};

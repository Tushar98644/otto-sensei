import type { ExampleWords } from "../../../examples";

export const dentalAssistant: ExampleWords<"dental-assistant"> = {
  role: "Auxiliar de saúde bucal",
  card: "Trabalho na cadeira, radiografias e esterilização que mantêm a agenda do dentista em dia.",
  description:
    "Exemplo de currículo de auxiliar de saúde bucal com números de atendimentos, radiografias e esterilização, e o RDA e o Dentrix que as vagas pedem.",
  intro:
    "Dentistas contratam auxiliares que fazem o dia andar: consultórios prontos na hora, radiografias certas de primeira, instrumental preparado e pacientes tranquilos. Este exemplo mostra esse trabalho em pacientes por dia, repetições de radiografia e minutos ganhos entre consultas.",
  person:
    "Kayla é inventada: uma auxiliar de saúde bucal registrada com 5 anos numa clínica de odontologia geral e num consultório de odontopediatria em Fresno. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de auxiliar de saúde bucal",
    basics: {
      headline: "Auxiliar de saúde bucal registrada (RDA)",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Auxiliar de saúde bucal registrada com 5 anos em odontologia geral e pediátrica. Mantém a cadeira pronta, as radiografias nítidas e os pacientes nervosos calmos, para o dentista cumprir a agenda.",
    experience: [
      {
        title: "Auxiliar de saúde bucal registrada",
        bullets: [
          "Instrumentei na cadeira para 2 dentistas em 14 a 18 pacientes por dia, de restaurações e coroas a extrações e tratamentos de canal.",
          "Realizei radiografias interproximais, periapicais e panorâmicas em cerca de 20 pacientes por dia, mantendo as repetições abaixo de 3% nas revisões mensais.",
          "Montei com outras 3 auxiliares uma rotina de bandejas e troca de consultório que baixou o tempo entre pacientes de 15 minutos para 9.",
          "Comandei a área de esterilização e os testes biológicos semanais, sem nenhum teste reprovado e sem apontamentos em 2 auditorias externas de controle de infecção.",
        ],
      },
      {
        title: "Auxiliar de saúde bucal",
        bullets: [
          "Preparei consultórios e instrumentei em 20 a 25 crianças por dia com a técnica falar-mostrar-fazer, o que baixou as consultas interrompidas de cerca de 6 por semana para 2.",
          "Passei 1.800 fichas em papel para o Dentrix em 4 meses, para a recepção achar qualquer registro em menos de um minuto.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Auxiliar em saúde bucal" }],
    skills: [
      {
        label: "Clínica",
        items: [
          "Odontologia a quatro mãos",
          "Radiografias odontológicas",
          "Polimento coronário",
          "Selantes",
          "Moldagens",
          "Esterilização",
        ],
      },
      { label: "Software", items: ["Dentrix", "Dexis", "Microsoft Office"] },
      { label: "Idiomas", items: ["Inglês", "Espanhol"] },
    ],
    certifications: [{ name: "Registered Dental Assistant (RDA)" }, { name: "BLS Provider" }],
  },
  lines: [
    {
      weak: "Auxiliei o dentista nos procedimentos.",
      strong:
        "Instrumentei na cadeira para 2 dentistas em 14 a 18 pacientes por dia, de restaurações e coroas a extrações e tratamentos de canal.",
    },
    {
      weak: "Responsável por fazer radiografias.",
      strong:
        "Realizei radiografias interproximais, periapicais e panorâmicas em cerca de 20 pacientes por dia, mantendo as repetições abaixo de 3% nas revisões mensais.",
    },
    {
      weak: "Fiquei encarregada da esterilização do instrumental.",
      strong:
        "Comandei a área de esterilização e os testes biológicos semanais, sem nenhum teste reprovado e sem apontamentos em 2 auditorias externas de controle de infecção.",
    },
  ],
  skills: [{ label: "Na cadeira" }, { label: "Escritório" }, { label: "Segurança" }],
  tips: [
    {
      title: "Ponha primeiro a sua credencial estadual",
      text: "As regras para auxiliares de dentista mudam muito de estado para estado. Alguns estados registram ou licenciam auxiliares, e a maioria exige um curso ou exame antes de fazer radiografias. Liste o que você tem com o estado e o ano.",
    },
    {
      title: "Diga em que procedimentos você auxilia",
      text: "Clínica geral, odontopediatria, cirurgia oral, ortodontia ou endodontia. Um consultório especializado quer ver que você já conhece as bandejas e as etapas dele.",
    },
    {
      title: "Mostre que mantém o dia em dia",
      text: "Pacientes por dia, tempo de troca de consultório e repetições de radiografia são os números que um dentista sente. Use-os nas suas linhas.",
    },
  ],
  mistakes: [
    {
      title: "Listar tarefas que qualquer um adivinharia",
      text: "“Limpei consultórios e passei instrumentos” não diz nada novo. Diga quantos pacientes, que procedimentos e o que você deixou mais rápido ou mais seguro.",
    },
    {
      title: "Deixar de fora as funções ampliadas",
      text: "Polimento coronário, selantes e outras funções ampliadas só são permitidos com a autorização ou a formação estadual certa. Se você tem, liste com clareza, porque ampliam o que um consultório pode passar para você.",
    },
    {
      title: "Esquecer o software",
      text: "Dentrix, Eaglesoft, Open Dental ou Dexis são usados todo dia para fichas e imagens. Já conhecer o mesmo poupa treinamento ao consultório, então liste o seu.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de auxiliar de saúde bucal deve incluir?",
      answer:
        "Sua credencial estadual (como um RDA, uma autorização de radiografia ou a CDA da DANB), os tipos de consultório em que trabalhou, os procedimentos em que auxilia, o trabalho com radiografias e esterilização, e o software do consultório.",
    },
    {
      question: "Qual a diferença entre RDA e CDA?",
      answer:
        "O RDA (registered dental assistant) é uma credencial emitida por alguns estados. A CDA (Certified Dental Assistant) é uma certificação nacional da DANB. Alguns estados aceitam a CDA dentro das próprias regras, então confira o conselho de odontologia do seu estado.",
    },
    {
      question: "Como faço um currículo de auxiliar de saúde bucal sem experiência?",
      answer:
        "Comece pelo curso, as horas de estágio e o consultório onde você estagiou, mais qualquer curso de radiografia e o seu cartão de RCP. Inclua trabalho de atendimento ao cliente, porque acalmar pacientes faz parte do trabalho.",
    },
  ],
};

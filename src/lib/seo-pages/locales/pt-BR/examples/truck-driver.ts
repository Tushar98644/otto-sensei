import type { ExampleWords } from "../../../examples";

export const truckDriver: ExampleWords<"truck-driver"> = {
  role: "Motorista de caminhão",
  card: "Milhas, entregas no prazo e histórico limpo, da entrega local à carreta Classe A regional.",
  description:
    "Exemplo de currículo de motorista de caminhão: milhas, entregas no prazo e segurança, e a CDL, os endossos e as normas DOT que as vagas pedem.",
  intro:
    "As transportadoras contratam motoristas por poucos fatos: classe da habilitação e endossos, anos e milhas, tipo de carga e rotas, e um histórico limpo. Um currículo de motorista que traz esses fatos logo de cara poupa uma ligação do recrutador. Este exemplo vai da entrega local com Classe B à carga regional com Classe A.",
  person:
    "Curtis é inventado: um motorista com CDL Classe A e 8 anos em entregas locais e carga regional, baseado em Toledo. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de motorista de caminhão",
    basics: {
      headline: "Motorista com CDL Classe A, endossos para cargas perigosas e tanque",
    },
    summary:
      "Motorista com CDL Classe A, 8 anos e 650.000 milhas em entregas locais e carga seca regional. Planeja cada viagem pelos limites de horas de serviço, inspeciona cada carga e mantém um histórico limpo.",
    experience: [
      {
        title: "Motorista com CDL Classe A, regional",
        bullets: [
          "Dirijo de 2.300 a 2.600 milhas por semana em rotas regionais de baú seco por 5 estados do Meio-Oeste, em casa todo fim de semana.",
          "Entreguei 98,6% das cargas no prazo em 2 anos planejando antes de cada viagem as paradas de combustível e descanso pelos limites de horas de serviço.",
          "Rodei 560.000 milhas sem acidentes nem infrações de trânsito, fazendo inspeção completa antes e depois de toda jornada.",
          "Melhorei o consumo de 6,9 para 7,6 milhas por galão reduzindo o tempo em marcha lenta e usando o piloto automático em estrada aberta.",
        ],
      },
      {
        title: "Motorista de entregas locais, Classe B",
        bullets: [
          "Cumpri de 12 a 18 paradas por dia com um caminhão toco Classe B, entregando eletrodomésticos e móveis com avarias em menos de 0,5% dos pedidos.",
          "Treinei 4 novos motoristas em segurança com plataforma elevatória e documentos de entrega, e nenhum teve avaria registrada no primeiro mês.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Formação para CDL Classe A" }],
    skills: [
      {
        label: "Direção",
        items: [
          "Direção defensiva",
          "Inspeção pré-viagem",
          "Planejamento de viagem",
          "Manobras de ré e docagem",
        ],
      },
      {
        label: "Conformidade",
        items: ["Normas DOT", "Horas de serviço", "Registro eletrônico (ELD)", "Cargas perigosas"],
      },
      { label: "Carga", items: ["Baú seco", "Tanque", "Entregas com plataforma elevatória"] },
    ],
    certifications: [
      { name: "Carteira de motorista comercial (CDL) Classe A, com endossos H e N" },
      { name: "Certificado médico DOT" },
    ],
  },
  lines: [
    {
      weak: "Responsável por entregar as cargas no prazo.",
      strong:
        "Entreguei 98,6% das cargas no prazo em 2 anos planejando antes de cada viagem as paradas de combustível e descanso pelos limites de horas de serviço.",
    },
    {
      weak: "Fui responsável pelo combustível e pelo planejamento de rotas.",
      strong:
        "Melhorei o consumo de 6,9 para 7,6 milhas por galão reduzindo o tempo em marcha lenta e usando o piloto automático em estrada aberta.",
    },
    {
      weak: "Atuei em entregas locais.",
      strong:
        "Cumpri de 12 a 18 paradas por dia com um caminhão toco Classe B, entregando eletrodomésticos e móveis com avarias em menos de 0,5% dos pedidos.",
    },
  ],
  skills: [{ label: "Habilitação" }, { label: "Direção e segurança" }, { label: "Carga" }],
  tips: [
    {
      title: "Coloque a habilitação e os endossos no topo",
      text: "Classe, endossos como H, N, T ou X, e qualquer restrição. Os recrutadores filtram por isso primeiro, então coloque no seu título além da seção de habilitações.",
    },
    {
      title: "Dê suas milhas e seu histórico de segurança",
      text: "Milhas rodadas, anos sem acidente, percentual de entregas no prazo, fiscalizações na estrada sem problemas. As transportadoras checam seu histórico de direção de qualquer forma, então deixe o currículo contar primeiro.",
    },
    {
      title: "Diga o tipo de carga e as rotas",
      text: "Baú seco, refrigerado, prancha ou tanque; local, regional ou de longa distância. Ajuste à vaga: uma vaga regional de refrigerado quer ver experiência regional com refrigerado.",
    },
  ],
  mistakes: [
    {
      title: "“Motorista seguro e confiável”",
      text: "Todo motorista escreve isso. Milhas sem acidente e o percentual de entregas no prazo provam.",
    },
    {
      title: "Lacunas sem explicação",
      text: "As transportadoras olham com atenção as lacunas entre empregos de motorista. Uma linha curta, como formação, licença por motivo familiar ou um trabalho local fora da direção, responde a pergunta.",
    },
    {
      title: "Listar um certificado médico vencido",
      text: "O certificado médico DOT vale por até 2 anos, e alguns motoristas recebem um de prazo menor. Mantenha o seu em dia e informe a validade se a vaga pedir.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de motorista de caminhão deve ter?",
      answer:
        "A classe da sua CDL e os endossos, anos e milhas, tipos de carga e de rota, histórico de pontualidade e segurança, e a situação do seu certificado médico DOT.",
    },
    {
      question: "O que preciso para tirar uma CDL Classe A?",
      answer:
        "Nos EUA: uma licença de aprendiz comercial, o treinamento para motoristas iniciantes com um provedor do registro da FMCSA, um certificado médico DOT e a aprovação no exame prático. A maioria dos estados habilita a partir dos 18 anos para dirigir dentro do estado, mas para cruzar divisas estaduais é preciso ter 21.",
    },
    {
      question: "Devo listar todas as transportadoras em que já trabalhei?",
      answer:
        "As fichas de candidatura das transportadoras pedem até 10 anos de trabalho como motorista comercial, então seu currículo deve bater com essa lista. Se ficar longa, agrupe os trabalhos curtos numa linha só.",
    },
  ],
};

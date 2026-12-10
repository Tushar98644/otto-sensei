import type { ExampleWords } from "../../../examples";

export const civilEngineer: ExampleWords<"civil-engineer"> = {
  role: "Engenheiro civil",
  card: "Projetos aprovados, orçamentos cumpridos e cheias modeladas, da obra à licença PE.",
  description:
    "Exemplo de currículo de engenheiro civil: projeto de loteamentos, drenagem e orçamento em números, e as habilidades de Civil 3D, HEC-RAS e P6 das vagas.",
  intro:
    "Currículos de engenharia civil costumam listar tipos de projeto: terraplenagem, drenagem, vias. Quem contrata numa projetista ou num órgão público também quer saber o tamanho dos projetos, como passaram pela análise e se ficaram dentro do orçamento. Este exemplo dá a cada projeto um tamanho, um resultado de análise e um custo.",
  person:
    "Rafael é inventado: um engenheiro civil licenciado com 8 anos, primeiro como engenheiro de obra numa empreiteira de rodovias e depois em projetos de loteamentos numa consultoria em Stockton. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de engenheiro civil",
    basics: {
      headline: "Engenheiro civil, PE",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Engenheiro civil licenciado com 8 anos em loteamentos e obras viárias, da engenharia de campo ao projeto. Faz projetos limpos no Civil 3D, modela a drenagem no HEC-RAS e mantém os projetos dentro dos honorários e do cronograma.",
    experience: [
      {
        title: "Engenheiro civil",
        bullets: [
          "Projetei terraplenagem, drenagem pluvial e vias no Civil 3D para 14 áreas residenciais e escolares, com 12 aprovadas pelo condado na primeira análise.",
          "Modelei a travessia de um córrego no HEC-RAS e redimensionei o bueiro, tirando 2 ruas da cheia de 100 anos e economizando US$ 380.000 em relação ao primeiro estudo.",
          "Reduzi os comentários de análise por entrega de 35 para 12 criando um checklist de qualidade para desenhos e cálculos, hoje usado por 9 engenheiros.",
          "Geri honorários de projeto de até US$ 600.000 por contrato e entreguei 10 de 11 projetos dentro do orçamento.",
        ],
      },
      {
        title: "Engenheiro de obras",
        bullets: [
          "Controlei o cronograma de US$ 25 milhões em obras viárias e de redes no Primavera P6, concluindo a duplicação de 2 milhas de uma via 3 semanas antes.",
          "Resolvi 300 RFIs e submittals com os projetistas, mantendo o tempo médio de resposta abaixo de 5 dias.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Engenharia civil" }],
    skills: [
      {
        label: "Projeto",
        items: ["Civil 3D", "AutoCAD", "HEC-RAS", "Terraplenagem e drenagem", "Drenagem pluvial"],
      },
      {
        label: "Gestão de obras",
        items: ["Primavera P6", "Microsoft Project", "RFIs e submittals", "Orçamentação"],
      },
      { label: "Geoprocessamento", items: ["GIS", "Bluebeam"] },
    ],
    certifications: [{ name: "Professional Engineer (PE), civil" }],
  },
  lines: [
    {
      weak: "Responsável pelos projetos de terraplenagem e drenagem.",
      strong:
        "Projetei terraplenagem, drenagem pluvial e vias no Civil 3D para 14 áreas residenciais e escolares, com 12 aprovadas pelo condado na primeira análise.",
    },
    {
      weak: "Participei do projeto de um bueiro.",
      strong:
        "Modelei a travessia de um córrego no HEC-RAS e redimensionei o bueiro, tirando 2 ruas da cheia de 100 anos e economizando US$ 380.000 em relação ao primeiro estudo.",
    },
    {
      weak: "Lidei com RFIs e submittals.",
      strong:
        "Resolvi 300 RFIs e submittals com os projetistas, mantendo o tempo médio de resposta abaixo de 5 dias.",
    },
  ],
  skills: [
    { label: "Projeto" },
    { label: "Ferramentas de gestão" },
    { label: "Modelagem de edificações" },
  ],
  tips: [
    {
      title: "Dê tamanho a cada projeto",
      text: "Acres, milhas, área construída ou custo da obra. Assim quem lê diferencia um estacionamento de um trevo rodoviário num relance.",
    },
    {
      title: "Mostre como os projetos passaram pela análise",
      text: "Órgãos públicos e projetistas se importam com quantas rodadas de análise um projeto precisou. Aprovações na primeira análise e poucos comentários mostram que seus projetos estão limpos.",
    },
    {
      title: "Escreva a licença como o conselho escreve",
      text: "Coloque PE depois do seu nome e informe a licença com o estado e o ano. Se passou no exame FE mas ainda não tem licença, use EIT ou EI, o termo que o seu estado usa.",
    },
  ],
  mistakes: [
    {
      title: "Lista de projetos sem o seu papel",
      text: "Uma lista de nomes de projetos não diz o que você fez neles. Para cada um, diga se você projetou, verificou, gerenciou ou executou.",
    },
    {
      title: "Esquecer honorários e prazo",
      text: "Consultorias vivem de honorários e horas. Se você manteve projetos no orçamento ou adiantados, mostre os números.",
    },
    {
      title: "Esconder a experiência de obra",
      text: "O tempo em obra como engenheiro de campo é um ponto forte em projeto. Mantenha isso na página com os RFIs, as inspeções ou os cronogramas que você conduziu.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de engenheiro civil deve incluir?",
      answer:
        "Seu status de PE ou EIT, os tipos e tamanhos de projeto em que trabalhou, o seu papel em cada um, as ferramentas de projeto e planejamento que usou, e resultados como rodadas de análise, orçamento e prazo.",
    },
    {
      question: "Preciso da licença PE para me candidatar a vagas de engenharia civil?",
      answer:
        "Não para vagas de início de carreira, que costumam pedir o EIT ou a intenção de fazer o exame FE. Cargos seniores que assinam e carimbam projetos exigem a licença PE no estado onde a obra é feita.",
    },
    {
      question: "Devo separar a experiência em projeto e em obra?",
      answer:
        "Mantenha os empregos em ordem, mas ajuste os tópicos à vaga que você quer. Para projeto, comece por desenhos e modelos; para obra, por cronogramas, RFIs e trabalho de campo.",
    },
  ],
};

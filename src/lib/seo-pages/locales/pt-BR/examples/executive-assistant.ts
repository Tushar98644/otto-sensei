import type { ExampleWords } from "../../../examples";

export const executiveAssistant: ExampleWords<"executive-assistant"> = {
  role: "Assistente executivo",
  card: "A agenda de um CEO, reuniões de conselho, viagens e o trabalho confidencial no meio.",
  description:
    "Exemplo de currículo de assistente executivo: agenda do CEO, reuniões de conselho e viagens em números, e as habilidades de escritório que as vagas pedem.",
  intro:
    "Um assistente executivo é avaliado pela fluidez da semana de um executivo e pela segurança do trabalho sigiloso dele. Isso é difícil de ver numa página se você não contar. Este exemplo mede a agenda, as reuniões de conselho, as viagens e os projetos confidenciais.",
  person:
    "Vanessa é inventada: uma assistente executiva com 8 anos que hoje apoia o CEO de uma empresa de logística em Stamford. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de assistente executiva",
    basics: {
      headline: "Assistente executiva do CEO",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Assistente executiva com 8 anos apoiando a alta liderança, hoje braço direito de um CEO e de um conselho de 9 membros. Cuida da agenda, do ciclo do conselho e das viagens, e mantém trancados os arquivos sigilosos de negócios e de pessoas.",
    experience: [
      {
        title: "Assistente executiva do CEO",
        bullets: [
          "Organizei a agenda do CEO e de seus 4 diretos, reduzindo as remarcações de 20 para 6 por mês com regras fixas de duração e preparação de reuniões.",
          "Preparei 8 reuniões de conselho por ano, enviando o material sempre com 7 dias de antecedência e redigindo atas aprovadas pelo conselho sem alterações.",
          "Planejei 70 viagens nacionais e internacionais por ano, remarcando em menos de uma hora quando um voo caía e mantendo o gasto com viagens 9% abaixo do orçamento.",
          "Gerenciei os arquivos sigilosos de 2 aquisições num site fechado do SharePoint com acesso para só 7 pessoas, sem vazamentos antes dos anúncios.",
        ],
      },
      {
        title: "Assistente administrativa executiva",
        bullets: [
          "Organizei agendas, relatórios de despesas e viagens de 3 vice-presidentes, fechando cada relatório em até 5 dias após a viagem.",
          "Organizei um encontro de liderança de 2 dias para 45 pessoas, do local à pauta, gastando US$ 8.000 a menos que o orçamento.",
        ],
      },
    ],
    education: [{ degree: "B.A.", field: "Comunicação" }],
    skills: [
      {
        label: "Apoio à diretoria",
        items: [
          "Gestão de agenda",
          "Preparação de reuniões de conselho",
          "Redação de atas",
          "Organização de viagens",
          "Organização de eventos",
          "Arquivos sigilosos",
        ],
      },
      {
        label: "Ferramentas",
        items: ["Microsoft Office", "Outlook", "PowerPoint", "Excel", "SharePoint", "Concur"],
      },
    ],
    certifications: [{ name: "Certified Administrative Professional (CAP)" }],
  },
  lines: [
    {
      weak: "Cuidava da agenda do CEO.",
      strong:
        "Organizei a agenda do CEO e de seus 4 diretos, reduzindo as remarcações de 20 para 6 por mês com regras fixas de duração e preparação de reuniões.",
    },
    {
      weak: "Ajudei na preparação das reuniões de conselho.",
      strong:
        "Preparei 8 reuniões de conselho por ano, enviando o material sempre com 7 dias de antecedência e redigindo atas aprovadas pelo conselho sem alterações.",
    },
    {
      weak: "Responsável pela organização de viagens.",
      strong:
        "Planejei 70 viagens nacionais e internacionais por ano, remarcando em menos de uma hora quando um voo caía e mantendo o gasto com viagens 9% abaixo do orçamento.",
    },
  ],
  skills: [
    { label: "Apoio à diretoria" },
    { label: "Ferramentas de escritório" },
    { label: "Orçamento" },
  ],
  tips: [
    {
      title: "Diga quem você apoiou",
      text: "Informe o cargo de cada executivo e o tamanho da empresa ou da equipe. Apoiar um CEO e um conselho é outro trabalho, diferente de apoiar um departamento, e quem lê precisa ver isso logo.",
    },
    {
      title: "Conte os ciclos que você toca",
      text: "Reuniões de conselho por ano, viagens, eventos, reuniões marcadas por semana. Depois acrescente o que melhorou: menos remarcações, material enviado antes, gastos abaixo do orçamento.",
    },
    {
      title: "Mostre confiança sem contar segredos",
      text: "Diga que lidou com trabalho sigiloso, como negócios, questões jurídicas ou arquivos de pessoas, e como o protegeu. Deixe de fora nomes, valores e tudo o que o empregador não tornou público.",
    },
  ],
  mistakes: [
    {
      title: "Parecer uma vaga administrativa",
      text: "Arquivo, telefone e material de escritório fazem parte do trabalho, mas escondem o lado executivo. Comece pela agenda, pelo conselho, pelas viagens e pelos projetos que você tocou para a liderança.",
    },
    {
      title: "Expressões como “guardiã da agenda” e “braço direito”",
      text: "Soam bem e não provam nada. Uma linha sobre como você reduziu remarcações ou enviou o material do conselho uma semana antes diz o mesmo com evidência.",
    },
    {
      title: "Deixar as ferramentas de fora",
      text: "Escritórios de diretoria rodam em agendas do Outlook ou do Google, sistemas de despesas e portais de documentos ou do conselho. Cite os que você usa todo dia, principalmente os que a vaga menciona.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de assistente executivo deve incluir?",
      answer:
        "Os executivos que você apoiou e os cargos deles, o trabalho de agenda, viagens, conselho e eventos que você conduziu, o trabalho sigiloso que tratou, suas ferramentas de escritório e números para cada um.",
    },
    {
      question: "Qual a diferença para o currículo de assistente administrativo?",
      answer:
        "Ele gira em torno de um ou poucos executivos, não de um escritório inteiro. Mostre o ciclo do conselho, viagens importantes, projetos sigilosos e as decisões que você toma em nome de um executivo.",
    },
    {
      question: "Vale a pena incluir uma certificação?",
      answer:
        "Pode ajudar, mas raramente é exigida. Uma credencial como a CAP da IAAP mostra que você leva o ofício a sério; a experiência apoiando a alta liderança continua pesando mais.",
    },
  ],
};

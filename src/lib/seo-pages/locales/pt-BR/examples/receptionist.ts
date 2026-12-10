import type { ExampleWords } from "../../../examples";

export const receptionist: ExampleWords<"receptionist"> = {
  role: "Recepcionista",
  card: "Ligações, visitantes e agendas bem cuidados: a primeira impressão de um escritório.",
  description:
    "Exemplo de currículo de recepcionista com números de ligações, visitantes e agenda, e o atendimento ao cliente e o Microsoft Office que as vagas pedem.",
  intro:
    "A recepcionista é a primeira pessoa que o cliente vê e a voz da linha principal. Um bom currículo mostra o movimento daquela recepção e como você a conduz: ligações por dia, visitantes, salas reservadas e os pequenos sistemas que mantêm o escritório tranquilo.",
  person:
    "Jenna é inventada: uma recepcionista com 6 anos numa concessionária de carros e num escritório de advocacia em Tampa. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de recepcionista",
    basics: {
      headline: "Recepcionista de escritório",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Recepcionista com 6 anos em recepções movimentadas, bilíngue em inglês e espanhol. Mantém os telefones atendidos, os visitantes bem recebidos, e as salas de reunião e as agendas em ordem para um escritório de 70 pessoas.",
    experience: [
      {
        title: "Recepcionista de escritório",
        bullets: [
          "Atendo de 80 a 100 ligações por dia num PABX de 12 linhas para 25 advogados, transferindo cada ligação em menos de um minuto e anotando recados claros.",
          "Recebi e registrei cerca de 40 clientes e visitantes por dia, reduzindo a espera no saguão de 12 minutos para 5 com um aviso de chegada por SMS.",
          "Reservei 6 salas de reunião no Outlook para 70 pessoas, acabando com as reservas duplicadas que aconteciam umas 3 vezes por semana.",
          "Escrevi um guia da recepção com 30 pedidos frequentes, para que temporários cobrissem a recepção sozinhos depois de 1 dia de passagem.",
        ],
      },
      {
        title: "Recepcionista",
        bullets: [
          "Atendi 120 ligações por dia em inglês e espanhol para vendas e oficina, e agendei 35 revisões por dia no sistema da concessionária.",
          "Liguei para os clientes 1 dia antes da revisão, o que reduziu as faltas de 14% para 6% em 4 meses.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Administração de empresas" }],
    skills: [
      {
        label: "Recepção",
        items: [
          "PABX multilinhas",
          "Registro de visitantes",
          "Gestão de agendas",
          "Digitação de dados",
          "Correspondência e malotes",
          "Atendimento ao cliente",
        ],
      },
      {
        label: "Software",
        items: ["Microsoft Outlook", "Microsoft Word", "Excel", "Microsoft Teams"],
      },
      { label: "Idiomas", items: ["Inglês", "Espanhol"] },
    ],
  },
  lines: [
    {
      weak: "Atendi telefones e recebi visitantes.",
      strong:
        "Recebi e registrei cerca de 40 clientes e visitantes por dia, reduzindo a espera no saguão de 12 minutos para 5 com um aviso de chegada por SMS.",
    },
    {
      weak: "Responsável por reservar as salas de reunião.",
      strong:
        "Reservei 6 salas de reunião no Outlook para 70 pessoas, acabando com as reservas duplicadas que aconteciam umas 3 vezes por semana.",
    },
    {
      weak: "Simpática e profissional, com excelente comunicação.",
      strong:
        "Liguei para os clientes 1 dia antes da revisão, o que reduziu as faltas de 14% para 6% em 4 meses.",
    },
  ],
  skills: [{ label: "Recepção" }, { label: "Software de escritório" }],
  tips: [
    {
      title: "Mostre o movimento da sua recepção",
      text: "Ligações por dia, linhas do PABX, visitantes, o tamanho do escritório. Esses números mostram a um gerente administrativo que você dá conta da recepção dele numa manhã cheia.",
    },
    {
      title: "Cite os sistemas que você opera",
      text: "Telefonia, registro de visitantes, reserva de salas, agenda ou software da clínica. Uma recepcionista que já conhece as ferramentas precisa de menos treinamento.",
    },
    {
      title: "Liste seus idiomas",
      text: "Muitas recepções atendem em mais de um idioma. Cite cada idioma em que você atende, no resumo e nas habilidades.",
    },
  ],
  mistakes: [
    {
      title: "Só “atendi telefones”",
      text: "Toda recepcionista atende telefones. Diga quantas ligações, para quantas pessoas e o que você organizou para facilitar.",
    },
    {
      title: "Frases prontas para as habilidades comportamentais",
      text: "“Simpática e profissional” está em quase todo currículo de recepção. Menos faltas ou esperas mais curtas no saguão provam isso.",
    },
    {
      title: "Deixar de fora o que você fazia longe do telefone",
      text: "Correspondência, entregas, pedidos de material, preparo de reuniões e crachás de novos funcionários são trabalho de verdade. Uma linha com números mostra que você cuida do escritório, não só do balcão.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de recepcionista deve incluir?",
      answer:
        "O tipo de escritório, o volume de ligações e visitantes, os sistemas de telefonia e agenda que você usou, seu software de escritório, seus idiomas e as tarefas que você tirou das mãos de outras pessoas.",
    },
    {
      question: "Como faço um currículo de recepcionista sem experiência?",
      answer:
        "Comece por trabalhos de atendimento ao cliente no varejo, em restaurantes ou num call center. Mostre o volume e como você lidou com os horários de pico, e inclua digitação e suas habilidades em Microsoft Office ou Google Workspace.",
    },
    {
      question: "Como passo de recepcionista para assistente administrativa?",
      answer:
        "Mostre o trabalho administrativo que você já faz: agendas, viagens, pedidos de material, digitação de dados e relatórios. Dê um número a cada um, e diga no resumo o cargo que você quer.",
    },
  ],
};

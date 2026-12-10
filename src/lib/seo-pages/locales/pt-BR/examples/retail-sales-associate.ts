import type { ExampleWords } from "../../../examples";

export const retailSalesAssociate: ExampleWords<"retail-sales-associate"> = {
  role: "Vendedor de loja",
  card: "Vendas por turno, peças por atendimento e montagem de vitrine, em calçados e casa.",
  description:
    "Exemplo de currículo de vendedor de loja: vendas por turno, peças por atendimento e trocas de layout, e as habilidades de varejo que as vagas pedem.",
  intro:
    "As lojas medem seus vendedores todo dia: vendas por hora, peças por atendimento, cartões abertos, devoluções. Um currículo de vendedor que cita esses números parece o próprio relatório da loja. Este exemplo vai de uma loja de calçados a um cargo sênior numa loja de artigos para casa.",
  person:
    "Alyssa é inventada: uma vendedora sênior com 5 anos em lojas de calçados e de artigos para casa em El Paso. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de vendedora de loja",
    basics: {
      headline: "Vendedora sênior",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Vendedora de loja com 5 anos no salão de vendas, em calçados e artigos para casa. Vende ouvindo primeiro, deixa a loja pronta para o próximo pico e conhece o estoque tão bem quanto o caixa.",
    experience: [
      {
        title: "Vendedora sênior",
        bullets: [
          "Vendo em média US$ 1.900 por turno, 18% acima da média da loja, apresentando ambientes completos aos clientes em vez de peças soltas.",
          "Aumentei as peças por atendimento de 2,1 para 2,8 em 6 meses combinando itens de cama e iluminação no caixa.",
          "Abri 140 contas do cartão de crédito da loja em 2025 explicando o desconto da primeira compra no caixa, o maior número entre 22 vendedores.",
          "Montei 4 trocas de layout sazonais a partir dos planogramas da matriz e terminei cada uma um dia antes do lançamento.",
        ],
      },
      {
        title: "Vendedora",
        bullets: [
          "Atendi de 25 a 40 clientes por turno medindo os dois pés e observando a pisada, com devoluções de 6% das vendas contra 10% na média do distrito.",
          "Reduzi a diferença de estoque no depósito de 3% para menos de 1% com uma conferência de grade após cada entrega.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Administração" }],
    skills: [
      {
        label: "Vendas",
        items: [
          "Atendimento ao cliente",
          "Venda adicional",
          "Venda do cartão da loja",
          "Visual merchandising",
        ],
      },
      {
        label: "Loja",
        items: ["PDV", "Manuseio de dinheiro", "Controle de estoque", "Prevenção de perdas"],
      },
      { label: "Idiomas", items: ["Espanhol", "Inglês"] },
    ],
  },
  lines: [
    {
      weak: "Ajudei os clientes no salão de vendas.",
      strong:
        "Vendo em média US$ 1.900 por turno, 18% acima da média da loja, apresentando ambientes completos aos clientes em vez de peças soltas.",
    },
    {
      weak: "Responsável pela exposição e pelas trocas de layout.",
      strong:
        "Montei 4 trocas de layout sazonais a partir dos planogramas da matriz e terminei cada uma um dia antes do lançamento.",
    },
    {
      weak: "Ajudei no estoque do depósito.",
      strong:
        "Reduzi a diferença de estoque no depósito de 3% para menos de 1% com uma conferência de grade após cada entrega.",
    },
  ],
  skills: [{ label: "Vendas" }, { label: "Loja" }, { label: "Ferramentas" }],
  tips: [
    {
      title: "Use os números do seu relatório de vendas",
      text: "Vendas por hora ou por turno, peças por atendimento, conversão, cartões ou cadastros no programa de fidelidade. Os gerentes de loja olham isso todo dia, então sabem o que é um bom número.",
    },
    {
      title: "Mostre também o trabalho de loja",
      text: "Trocas de layout, planogramas, contagens de estoque, recebimento de mercadoria. Um vendedor que toca uma troca de layout ou uma entrega é alguém que o gerente pode deixar cuidando de um setor.",
    },
    {
      title: "Ajuste à loja da vaga",
      text: "Lojas de luxo, grandes redes e lojas especializadas vendem de jeitos diferentes. Comece pela experiência mais parecida com a delas e use as palavras da vaga, como “cliente” ou “convidado”.",
    },
  ],
  mistakes: [
    {
      title: "“Ótimo relacionamento interpessoal”",
      text: "Todo currículo de vendedor diz isso. Peças por atendimento ou sua posição no ranking de vendas da equipe dizem o mesmo com prova.",
    },
    {
      title: "Listar só o trabalho de caixa",
      text: "Quase todo vendedor passa pelo caixa; poucos vendem de verdade. Se seus números de venda são bons, coloque-os primeiro e deixe o caixa numa linha só.",
    },
    {
      title: "Esquecer o fim de ano",
      text: "A alta temporada mostra que você aguenta as semanas mais puxadas do ano. Cite o volume ou os turnos extras se eles se destacam.",
    },
  ],
  faq: [
    {
      question: "Que habilidades um currículo de vendedor de loja deve mostrar?",
      answer:
        "Vendas e atendimento, os sistemas de PDV e estoque que você usou, visual merchandising e manuseio de dinheiro. Apoie cada uma com um número dos relatórios da sua loja.",
    },
    {
      question: "Como descrevo o trabalho em loja se eu não tinha metas de venda?",
      answer:
        "Use o que era contado: clientes atendidos por turno, trocas feitas, cadastros, entregas recebidas ou trocas de layout concluídas. Qualquer contagem honesta vale mais que uma lista de tarefas.",
    },
    {
      question: "Devo listar trabalhos temporários e de meio período no varejo?",
      answer:
        "Sim, com as datas. Vários trabalhos curtos em loja mostram experiência contínua na mesma área. Se a lista crescer, agrupe os mais antigos numa linha só.",
    },
  ],
};

import type { ExampleWords } from "../../../examples";

export const salesRepresentative: ExampleWords<"sales-representative"> = {
  role: "Representante comercial",
  card: "Crescimento de território, meta e contas novas para uma representante externa que vende suprimentos.",
  description:
    "Exemplo de currículo de representante comercial: crescimento de território, meta e contas novas em números, e as habilidades de CRM e vendas externas.",
  intro:
    "Um currículo de vendas externas vive dos números: tamanho do território, crescimento das vendas, meta, contas novas. Gerentes comerciais leem isso primeiro e o resto só se os números convencerem. Este exemplo acompanha uma representante das vendas internas até um território externo vendendo suprimentos médicos.",
  person:
    "Monique é inventada: uma representante comercial externa com 8 anos, primeiro em vendas internas para um distribuidor industrial e depois vendendo suprimentos médicos para clínicas na região de Cincinnati. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de representante comercial",
    basics: {
      headline: "Representante comercial externa, suprimentos médicos",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Representante comercial externa com 8 anos em distribuição B2B, hoje responsável por um território de 9 condados para um atacadista de suprimentos médicos. Abre contas novas pessoalmente, mantém as atuais abastecidas e fiéis e bate a meta ano após ano.",
    experience: [
      {
        title: "Representante comercial externa",
        bullets: [
          "Expandi um território de 9 condados de US$ 2,1 milhões para US$ 3,4 milhões em vendas anuais em 3 anos abrindo 38 novas clínicas e centros cirúrgicos.",
          "Atingi 118% da meta em 2025 com revisões trimestrais de negócio com as 20 maiores contas, ficando em 2º lugar entre 14 representantes da região.",
          "Conquistei um contrato de fornecimento de 3 anos de US$ 780.000 por ano com um grupo ortopédico de 6 unidades ao criar revisões mensais de estoque que acabaram com as faltas.",
          "Visitei cerca de 25 contas por semana e registrei cada visita no Salesforce, mantendo um pipeline de 3 vezes a meta.",
        ],
      },
      {
        title: "Representante de vendas internas",
        bullets: [
          "Prospectei 60 compradores de fábricas por dia por telefone, agendando 15 reuniões por mês para a equipe de vendas externas.",
          "Vendi suprimentos de segurança e manutenção adicionais para 120 contas existentes, elevando o pedido médio de US$ 640 para US$ 910.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Administração de empresas" }],
    skills: [
      {
        label: "Vendas",
        items: [
          "Gestão de território",
          "Prospecção",
          "Ligações frias",
          "Negociação",
          "Gestão de contas",
          "Upselling",
        ],
      },
      { label: "Ferramentas", items: ["Salesforce", "HubSpot", "Excel"] },
    ],
  },
  lines: [
    {
      weak: "Ajudei a aumentar as vendas do meu território.",
      strong:
        "Expandi um território de 9 condados de US$ 2,1 milhões para US$ 3,4 milhões em vendas anuais em 3 anos abrindo 38 novas clínicas e centros cirúrgicos.",
    },
    {
      weak: "Sempre atingi ou superei as metas de vendas.",
      strong:
        "Atingi 118% da meta em 2025 com revisões trimestrais de negócio com as 20 maiores contas, ficando em 2º lugar entre 14 representantes da região.",
    },
    {
      weak: "Fiz ligações frias para novos clientes.",
      strong:
        "Prospectei 60 compradores de fábricas por dia por telefone, agendando 15 reuniões por mês para a equipe de vendas externas.",
    },
  ],
  skills: [{ label: "Vendas" }, { label: "CRM" }, { label: "Planejamento" }],
  tips: [
    {
      title: "Descreva o território",
      text: "Diga o que você vendeu, para quem e onde: a linha de produtos, o tipo de comprador, os condados ou estados. Assim um gerente consegue comparar o seu território com o dele.",
    },
    {
      title: "Comece pela meta e pelo crescimento",
      text: "Percentual da meta por ano, crescimento das vendas em dólares, posição no time. Coloque o número mais forte no resumo para que seja lido primeiro.",
    },
    {
      title: "Conte contas novas e grandes conquistas",
      text: "Quantas contas novas você abriu e um ou dois contratos que fizeram diferença, com o tamanho e como você os ganhou. Isso mostra como você vende, não só quanto.",
    },
  ],
  mistakes: [
    {
      title: "“Sempre atingi ou superei as metas”",
      text: "Sem os números, parece qualquer currículo de vendas. Dê o percentual da meta de cada ano que puder, até dos anos em que você só chegou perto.",
    },
    {
      title: "Esconder o produto",
      text: "Compradores e gerentes querem saber o que você vendeu. Suprimentos médicos, peças industriais e produtos para food service são vendas diferentes, então cite a linha de produtos.",
    },
    {
      title: "Esquecer o cuidado com as contas",
      text: "Representantes externos mantêm contas tanto quanto conquistam. Inclua taxas de recompra, revisões de conta ou programas de estoque que mantiveram os clientes comprando.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de representante comercial deve incluir?",
      answer:
        "Seu território e sua linha de produtos, o atingimento da meta por ano, o crescimento das vendas, as contas novas, os contratos importantes, seu CRM e o tipo de comprador para quem você vende.",
    },
    {
      question: "Como mostro resultados se a empresa não divulga os números?",
      answer:
        "Use percentuais, posições e faixas em vez de valores exatos, como “118% da meta” ou “2º lugar entre 14 representantes”. Eles mostram o resultado sem expor números sigilosos.",
    },
    {
      question: "Como passo de vendas internas para vendas externas?",
      answer:
        "Mostre as partes do trabalho que você já faz: agendar reuniões, manter contas, vender mais para clientes atuais, fechar negócios pequenos por telefone. Dê números para cada uma e diga no resumo que você quer um território externo.",
    },
  ],
};

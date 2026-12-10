import type { ExampleWords } from "../../../examples";

export const bartender: ExampleWords<"bartender"> = {
  role: "Bartender",
  card: "Drinks por hora, custo de dose e cartas de coquetéis, de um bar movimentado a head bartender.",
  description:
    "Exemplo de currículo de bartender: drinks por hora, custo de dose e cartas de coquetéis, e as habilidades de coquetelaria, estoque e atendimento das vagas.",
  intro:
    "Um gerente de bar lê o currículo de um bartender procurando velocidade, cuidado com o estoque e bom senso com os clientes. Drinks por hora, custo de dose e um histórico limpo na conferência de documentos mostram as três coisas. Este exemplo vai de um bar de ostras movimentado a comandar o balcão de um bar de coquetéis.",
  person:
    "Devon é inventado: um head bartender com 6 anos atrás de balcões movimentados em Savannah. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de bartender",
    basics: {
      headline: "Head bartender",
      links: [{ label: "Instagram" }],
    },
    summary:
      "Bartender com 6 anos em bares de grande movimento, hoje head bartender num bar de coquetéis de 90 lugares. Rápido numa estação cheia, cuidadoso com cada dose e firme com clientes que já beberam o suficiente.",
    experience: [
      {
        title: "Head bartender",
        bullets: [
          "Lidero uma equipe de 3 bartenders num bar de 90 lugares que fatura US$ 1,1 milhão por ano em bebidas.",
          "Reduzi o custo de dose de 24% para 19% em 8 meses usando dosador em toda dose e contando as garrafas toda semana.",
          "Criei 4 cartas sazonais de coquetéis com o chef; a de primavera aumentou as vendas de coquetéis em 14% sobre o ano anterior.",
          "Treinei 6 bartenders em fichas técnicas, conferência de documentos e limites de serviço, sem nenhuma reprovação em fiscalizações.",
        ],
      },
      {
        title: "Bartender",
        bullets: [
          "Preparei de 120 a 150 drinks por hora nas noites de fim de semana, atendendo um balcão de 14 lugares e a estação de serviço ao mesmo tempo.",
          "Vendi mais harmonizações do bar de ostras que os outros 8 bartenders por 2 anos sugerindo um vinho ou uma cerveja para cada ostra.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Gestão em hotelaria e restaurantes" }],
    skills: [
      {
        label: "Bar",
        items: [
          "Coquetelaria",
          "Cartas de coquetéis",
          "Gestão de estoque",
          "Controle do custo de dose",
        ],
      },
      {
        label: "Atendimento",
        items: ["Atendimento ao cliente", "Venda sugestiva", "Manuseio de dinheiro"],
      },
      { label: "Ferramentas", items: ["Toast", "PDV", "Excel"] },
    ],
    certifications: [{ name: "TIPS On-Premise" }],
  },
  lines: [
    {
      weak: "Responsável por preparar drinks e atender clientes.",
      strong:
        "Preparei de 120 a 150 drinks por hora nas noites de fim de semana, atendendo um balcão de 14 lugares e a estação de serviço ao mesmo tempo.",
    },
    {
      weak: "Ajudei com o estoque e os pedidos.",
      strong:
        "Reduzi o custo de dose de 24% para 19% em 8 meses usando dosador em toda dose e contando as garrafas toda semana.",
    },
    {
      weak: "Trabalhei em novas cartas de coquetéis.",
      strong:
        "Criei 4 cartas sazonais de coquetéis com o chef; a de primavera aumentou as vendas de coquetéis em 14% sobre o ano anterior.",
    },
  ],
  skills: [{ label: "Bar" }, { label: "Atendimento" }, { label: "Segurança" }],
  tips: [
    {
      title: "Meça o bar",
      text: "Lugares, drinks por hora, vendas do bar e custo de dose. Um gerente de bar olha isso primeiro porque mostra velocidade e cuidado com o estoque ao mesmo tempo.",
    },
    {
      title: "Mostre sua coquetelaria, em poucas linhas",
      text: "Diga o estilo do bar e uma carta que você criou ou tocou. Uma linha sobre uma carta que vendeu vale mais que a lista de todos os clássicos que você sabe fazer.",
    },
    {
      title: "Inclua o treinamento de serviço de álcool",
      text: "Treinamento em serviço responsável de álcool, como TIPS, ServSafe Alcohol ou um curso estadual, pesa para os empregadores, e nos EUA alguns estados e cidades o exigem. Confira a regra local e cite o certificado com o ano.",
    },
  ],
  mistakes: [
    {
      title: "“Apaixonado por coquetelaria autoral”",
      text: "Quase todo bartender é. Uma carta que você escreveu e o que ela fez pelas vendas diz o mesmo com prova.",
    },
    {
      title: "Deixar de fora a conferência de documentos e a segurança",
      text: "Bares levam a sério pedir documento e parar de servir um cliente. Uma linha sobre como você lida com as duas coisas mostra o bom senso que o gerente quer contratar.",
    },
    {
      title: "Só a parte divertida",
      text: "Ser bartender também é abastecer, contar e fechar. Mostre o trabalho de estoque e de fechamento, principalmente para vagas de head bartender.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de bartender deve ter?",
      answer:
        "Os bares e o estilo de cada um, seu volume (drinks por hora, vendas do bar), trabalho com coquetelaria ou cartas, resultados de custo de dose ou estoque e seu treinamento em serviço de álcool.",
    },
    {
      question: "Qual a idade mínima para trabalhar como bartender?",
      answer:
        "Nos EUA, depende do estado. Em muitos o mínimo para trabalhar no balcão é 21 anos, e alguns permitem que pessoas mais novas sirvam ou preparem bebidas. Confira o órgão de controle de bebidas do seu estado antes de se candidatar.",
    },
    {
      question: "Como passo de barback a bartender?",
      answer:
        "Liste o cargo de barback com o trabalho de bar que você já faz: abastecer as estações, preparar guarnições, cobrir a estação de serviço. Some qualquer curso de bar e diga no resumo que você quer turnos de bartender.",
    },
  ],
};

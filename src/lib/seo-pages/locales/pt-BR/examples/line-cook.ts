import type { ExampleWords } from "../../../examples";

export const lineCook: ExampleWords<"line-cook"> = {
  role: "Cozinheiro de linha",
  card: "Couverts, tempo de comanda e custo de alimentos, do pré-preparo à chapa e grelha.",
  description:
    "Exemplo de currículo de cozinheiro de linha: couverts, tempo de comanda e desperdício, e as habilidades de praça, faca e segurança dos alimentos das vagas.",
  intro:
    "Um chef que lê o currículo de um cozinheiro de linha quer saber três coisas: que praças você toca, quanto volume aguenta e se respeita o custo e a segurança dos alimentos. Este exemplo responde cada uma com um número, do pré-preparo e da fritadeira a tocar a grelha numa noite de 180 couverts.",
  person:
    "Victor é inventado: um cozinheiro de linha com 6 anos em dois restaurantes de Tulsa, hoje na grelha e no salteado. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de cozinheiro de linha",
    basics: {
      headline: "Cozinheiro de linha, grelha e salteado",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Cozinheiro de linha com 6 anos em cozinhas de grande volume, hoje na grelha e no salteado num jantar de 180 couverts. Mantém as comandas andando em noites cheias, monta os pratos conforme a ficha técnica e acompanha de perto desperdício e temperaturas.",
    experience: [
      {
        title: "Cozinheiro de linha, grelha e salteado",
        bullets: [
          "Toco a praça da grelha num jantar de 180 couverts, com tempo de comanda abaixo de 14 minutos às sextas e sábados à noite.",
          "Reduzi o desperdício de proteínas em 18% com uma planilha de par baseada em 6 semanas de vendas para cada dia da semana.",
          "Treinei 5 novos cozinheiros em temperaturas da grelha, fichas de montagem e comandas com alergia, e todos tocaram a praça sozinhos em menos de 4 semanas.",
          "Registrei as temperaturas das câmaras e do passe quente a cada 2 horas, sem nenhuma infração em 3 inspeções sanitárias do condado.",
        ],
      },
      {
        title: "Cozinheiro de pré-preparo e fritadeira",
        bullets: [
          "Preparei de 40 a 60 itens toda manhã a partir da lista do dia, de molhos a 30 libras de batatas cortadas à mão.",
          "Cobri fritadeira, saladas e expedição em noites com equipe reduzida, tocando 3 praças num só turno quando preciso.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Gastronomia" }],
    skills: [
      {
        label: "Cozinha",
        items: [
          "Grelha",
          "Salteado",
          "Preparo de alimentos",
          "Técnicas de faca",
          "Montagem de pratos",
        ],
      },
      {
        label: "Segurança dos alimentos",
        items: ["Boas práticas de manipulação", "APPCC (HACCP)", "Controle de alergênicos"],
      },
      { label: "Gestão de cozinha", items: ["Planilhas de par", "Gestão de estoque"] },
      { label: "Idiomas", items: ["Espanhol", "Inglês"] },
    ],
    certifications: [{ name: "ServSafe Food Protection Manager" }],
  },
  lines: [
    {
      weak: "Responsável pela praça da grelha.",
      strong:
        "Toco a praça da grelha num jantar de 180 couverts, com tempo de comanda abaixo de 14 minutos às sextas e sábados à noite.",
    },
    {
      weak: "Ajudei no pré-preparo pela manhã.",
      strong:
        "Preparei de 40 a 60 itens toda manhã a partir da lista do dia, de molhos a 30 libras de batatas cortadas à mão.",
    },
    {
      weak: "Atuei na redução do desperdício de alimentos.",
      strong:
        "Reduzi o desperdício de proteínas em 18% com uma planilha de par baseada em 6 semanas de vendas para cada dia da semana.",
    },
  ],
  skills: [
    { label: "Cozinha" },
    { label: "Segurança dos alimentos" },
    { label: "Gestão de cozinha" },
  ],
  tips: [
    {
      title: "Cite suas praças",
      text: "Grelha, salteado, fritadeira, garde manger, pré-preparo. Um chef que contrata para uma praça quer vê-la logo no começo do seu currículo.",
    },
    {
      title: "Dê o volume e o tempo de comanda",
      text: "Couverts por noite e a velocidade com que sua praça acompanhou dizem mais a um chef do que a descrição do cardápio.",
    },
    {
      title: "Mostre que você cuida do custo e da segurança",
      text: "Desperdício que você cortou, planilhas de par, registros de temperatura, inspeções sem problemas. É esse trabalho que aproxima um cozinheiro do cargo de sous chef.",
    },
  ],
  mistakes: [
    {
      title: "“Esforçado numa cozinha de ritmo intenso”",
      text: "Toda cozinha tem ritmo intenso, e todo cozinheiro diz isso. Seus couverts por noite e seu tempo de comanda mostram.",
    },
    {
      title: "Copiar o cardápio",
      text: "Uma lista de pratos não mostra a sua parte. Diga que praça você tocava e quantos pratos saíam.",
    },
    {
      title: "Deixar de fora o treinamento em segurança dos alimentos",
      text: "Nos EUA, muitos estados e condados exigem treinamento de manipulador de alimentos, e muitas cozinhas pedem certificado de gerente para os líderes. Liste o certificado que você tem, com o ano.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de cozinheiro de linha deve ter?",
      answer:
        "As cozinhas e o estilo de cada uma, as praças em que você trabalhou, couverts por serviço, tempo de comanda, pré-preparo e seu treinamento em segurança dos alimentos.",
    },
    {
      question: "Cozinheiro de linha precisa de certificado de manipulador de alimentos?",
      answer:
        "Nos EUA, em muitos estados e condados, sim, em geral dentro de um prazo após a contratação. As regras variam, então confira com o departamento de saúde local. Os certificados ServSafe são amplamente reconhecidos.",
    },
    {
      question: "Como passo de cozinheiro de linha a sous chef?",
      answer:
        "Mostre o trabalho de liderança que você já faz: treinar cozinheiros, fazer pedidos, listas de pré-preparo, resultados de desperdício e custo, tocar a linha quando o chef não está. Dê um número para cada um.",
    },
  ],
};

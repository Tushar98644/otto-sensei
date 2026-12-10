import type { ExampleWords } from "../../../examples";

export const server: ExampleWords<"server"> = {
  role: "Garçom",
  card: "Couverts, tíquete médio e eventos privados, de uma lanchonete a um bistrô movimentado.",
  description:
    "Exemplo de currículo de garçom: couverts, tíquete médio e eventos, e as habilidades de atendimento, PDV e segurança dos alimentos que as vagas pedem.",
  intro:
    "Gerentes de restaurante contratam garçons por três coisas: quantas mesas aguentam, como vendem e como cuidam da segurança e da satisfação dos clientes. Um currículo de garçom que põe números em cada uma parece um bom relatório de turno. Este exemplo vai de uma lanchonete de café da manhã a um bistrô de serviço completo.",
  person:
    "Tessa é inventada: uma garçonete com 6 anos numa lanchonete e num bistrô de 140 lugares em Oakland. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de garçonete",
    basics: {
      headline: "Garçonete de restaurante",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Garçonete com 6 anos em restaurantes de grande movimento, hoje num bistrô de 140 lugares com bar completo. Mantém uma praça grande girando, vende o cardápio com cuidado e leva a sério alergias e o serviço de bebidas alcoólicas.",
    experience: [
      {
        title: "Garçonete",
        bullets: [
          "Atendo de 6 a 8 mesas por turno num salão de 140 lugares, com média de 55 couverts às sextas e sábados à noite.",
          "Aumentei o tíquete médio de US$ 38 para US$ 46 por cliente sugerindo harmonizações de vinho e os pratos do dia do chef.",
          "Conduzi 12 eventos privados de 20 a 60 convidados, da montagem do cardápio com o chef até a conta final.",
          "Treinei 7 novos garçons em Toast, carta de vinhos e protocolos de alergia, sem nenhum erro de alergia no primeiro mês deles.",
        ],
      },
      {
        title: "Garçonete",
        bullets: [
          "Cobri uma praça de 7 mesas no pico do café da manhã de fim de semana, girando as mesas em cerca de 40 minutos com nota 4,8 em pesquisas de clientes.",
          "Abri a lanchonete 3 manhãs por semana, deixando 60 lugares e a estação de café prontos antes da abertura às 6h.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Gestão em hotelaria e restaurantes" }],
    skills: [
      {
        label: "Atendimento",
        items: [
          "Atendimento ao cliente",
          "Venda sugestiva",
          "Harmonização de vinhos",
          "Protocolos de alergia",
        ],
      },
      { label: "Caixa", items: ["Toast", "PDV", "Manuseio de dinheiro"] },
      {
        label: "Segurança",
        items: ["Segurança dos alimentos", "Serviço responsável de bebidas alcoólicas"],
      },
    ],
    certifications: [
      { name: "California Food Handler Card" },
      { name: "Responsible Beverage Service (RBS) Certification" },
    ],
  },
  lines: [
    {
      weak: "Responsável por atender mesas num restaurante movimentado.",
      strong:
        "Atendo de 6 a 8 mesas por turno num salão de 140 lugares, com média de 55 couverts às sextas e sábados à noite.",
    },
    {
      weak: "Ajudei a treinar novos garçons.",
      strong:
        "Treinei 7 novos garçons em Toast, carta de vinhos e protocolos de alergia, sem nenhum erro de alergia no primeiro mês deles.",
    },
    {
      weak: "Ajudei nos eventos privados.",
      strong:
        "Conduzi 12 eventos privados de 20 a 60 convidados, da montagem do cardápio com o chef até a conta final.",
    },
  ],
  skills: [{ label: "Atendimento" }, { label: "Caixa" }, { label: "Certificações" }],
  tips: [
    {
      title: "Dê o tamanho do salão e da sua praça",
      text: "Lugares, mesas na sua praça e couverts por noite dizem a um gerente quanto você aguenta. Um café de 40 lugares e uma churrascaria de 300 são trabalhos diferentes.",
    },
    {
      title: "Mostre que você vende com gentileza",
      text: "Tíquete médio, vendas de vinho ou sobremesa, pratos do dia. Donos de restaurante procuram garçons que aumentam a conta sem empurrar, então dê um antes e um depois.",
    },
    {
      title: "Liste seus certificados de alimentos e bebidas",
      text: "Nos EUA, muitos estados e condados exigem um certificado de manipulador de alimentos, e alguns exigem treinamento para servir álcool, como o RBS da Califórnia. Cite cada certificado com o ano e confira o que seu estado pede.",
    },
  ],
  mistakes: [
    {
      title: "“Trabalho bem sob pressão”",
      text: "Qualquer garçom pode dizer isso. Seus couverts num sábado à noite ou suas mesas no pico mostram.",
    },
    {
      title: "Esconder os trabalhos mais simples",
      text: "Lanchonete, café e eventos contam. Atendimento rápido e de grande volume é uma habilidade que gerentes de alta gastronomia também valorizam.",
    },
    {
      title: "Não dizer nada sobre alergias ou segurança",
      text: "Gerentes se preocupam com erros de alergia e com servir álcool demais. Uma linha sobre protocolos de alergia ou um certificado de segurança dos alimentos responde essa dúvida antes que ela apareça.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de garçom deve ter?",
      answer:
        "Os restaurantes e o estilo de cada um, o tamanho da sua praça e seus couverts, tíquete médio ou vendas, o PDV que você usou e seus certificados de manipulação de alimentos e serviço de álcool.",
    },
    {
      question: "Garçom precisa de certificação?",
      answer:
        "Nos EUA, depende do estado e às vezes do condado. Muitos exigem certificado de manipulador de alimentos, e alguns exigem treinamento para servir álcool, como o RBS da Califórnia. Confira as regras do seu estado e da sua cidade antes de se candidatar.",
    },
    {
      question: "Como passo de lanchonete para alta gastronomia?",
      answer:
        "Mostre conhecimento do cardápio e de vinhos, um número de mesas constante e os eventos ou menus degustação em que você trabalhou. Um curso curto de vinhos no currículo mostra que você está construindo esse conhecimento.",
    },
  ],
};

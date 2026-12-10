import type { ExampleWords } from "../../../examples";

export const barista: ExampleWords<"barista"> = {
  role: "Barista",
  card: "Bebidas por turno, tempo de entrega e treinamento, de barista a barista líder.",
  description:
    "Exemplo de currículo de barista: bebidas por turno, tempo de entrega e treinamento, e as habilidades de espresso, latte art e atendimento das vagas.",
  intro:
    "Gerentes de cafeteria contratam velocidade que continue gostosa. Um currículo de barista que conta bebidas, tempos e desperdício, e cita a máquina em que você trabalhou, responde às duas metades. Este exemplo vai de uma pequena cafeteria com torrefação própria a um cargo de líder numa cafeteria movimentada.",
  person:
    "Hana é inventada: uma barista líder com 4 anos em cafeterias especiais de Spokane. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de barista",
    basics: {
      headline: "Barista líder",
      links: [{ label: "Instagram" }],
    },
    summary:
      "Barista com 4 anos em café especial, hoje líder do turno da manhã numa cafeteria que serve 600 bebidas por dia. Rápida no balcão, exigente com extração e leite, e paciente ao ensinar novos baristas.",
    experience: [
      {
        title: "Barista líder",
        bullets: [
          "Lidero 4 baristas no turno da manhã, servindo de 350 a 400 bebidas antes do meio-dia com tempo de entrega perto de 3 minutos.",
          "Regulo o espresso em 2 moedores toda manhã, o que reduziu as doses descartadas de cerca de 40 por dia para 15.",
          "Treinei 8 novos baristas em vaporização de leite e latte art, e todos passaram no teste de bebidas da casa em menos de 3 semanas.",
          "Reduzi o desperdício de leite em 30% com uma tabela de tamanhos de jarra e estoques mínimos por turno.",
        ],
      },
      {
        title: "Barista",
        bullets: [
          "Preparei de 150 a 200 bebidas por turno numa máquina de espresso de 2 grupos, e conhecia cerca de 60 clientes fiéis pelo nome e pelo pedido.",
          "Vendi 25 libras de café em grão por semana oferecendo degustações do café de origem única da semana no caixa.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Artes liberais" }],
    skills: [
      {
        label: "Café",
        items: ["Extração de espresso", "Latte art", "Vaporização de leite", "Métodos filtrados"],
      },
      { label: "Atendimento", items: ["Atendimento ao cliente", "Manuseio de dinheiro", "PDV"] },
      {
        label: "Cafeteria",
        items: ["Segurança dos alimentos", "Abertura e fechamento", "Estoque"],
      },
    ],
    certifications: [
      { name: "Washington State Food Worker Card" },
      { name: "SCA Barista Skills Foundation" },
    ],
  },
  lines: [
    {
      weak: "Responsável por preparar bebidas à base de espresso.",
      strong:
        "Preparei de 150 a 200 bebidas por turno numa máquina de espresso de 2 grupos, e conhecia cerca de 60 clientes fiéis pelo nome e pelo pedido.",
    },
    {
      weak: "Ajudei a treinar novos baristas.",
      strong:
        "Treinei 8 novos baristas em vaporização de leite e latte art, e todos passaram no teste de bebidas da casa em menos de 3 semanas.",
    },
    {
      weak: "Ajudei com pedidos e estoque.",
      strong:
        "Reduzi o desperdício de leite em 30% com uma tabela de tamanhos de jarra e estoques mínimos por turno.",
    },
  ],
  skills: [{ label: "Balcão de café" }, { label: "Atendimento" }, { label: "Caixa" }],
  tips: [
    {
      title: "Conte bebidas e tempo",
      text: "Bebidas por turno ou por hora, tempo de entrega, tempo do drive-thru. Um gerente de cafeteria quer velocidade que continue gostosa, então mostre as duas coisas.",
    },
    {
      title: "Cite sua máquina e seus métodos",
      text: "Tamanho da máquina de espresso, moedores, métodos filtrados ou café coado em lote, latte art. Cafeterias especiais leem isso para saber quanto treinamento você vai precisar.",
    },
    {
      title: "Liste seu certificado de manipulador de alimentos",
      text: "Nos EUA, muitos estados e condados exigem certificado de manipulador de alimentos para baristas. Cite com o ano e confira a regra do departamento de saúde local.",
    },
  ],
  mistakes: [
    {
      title: "“Apaixonada por café”",
      text: "Quase todo candidato é. Diga o que você faz com isso: regulagem, degustações, treinamento de novos baristas.",
    },
    {
      title: "Deixar de fora o caixa e a limpeza",
      text: "Abrir, fechar, dinheiro e registros de limpeza são metade do trabalho. Uma linha sobre isso mostra ao gerente que ele pode confiar um turno a você.",
    },
    {
      title: "Uma lista com todas as bebidas",
      text: "Gerentes já supõem que você sabe fazer um latte. Use o espaço para volume, controles de qualidade e as pessoas que você treinou.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de barista deve ter?",
      answer:
        "As cafeterias e o estilo de cada uma, bebidas por turno, sua máquina e suas habilidades com café, trabalho de caixa, abertura e fechamento, e seu certificado de manipulador de alimentos.",
    },
    {
      question: "Dá para conseguir vaga de barista sem experiência?",
      answer:
        "Muitas cafeterias treinam quem está começando. Mostre trabalhos com atendimento ao público, qualquer experiência com alimentos ou dinheiro e os turnos que você pode cumprir, e cite qualquer curso de café que tenha feito.",
    },
    {
      question: "Vale a pena colocar um certificado de barista no currículo?",
      answer:
        "Um curso como os módulos de barista da Specialty Coffee Association mostra interesse e habilidades básicas. Pesa mais em cafeterias especiais; nas grandes redes, experiência e disponibilidade costumam pesar mais.",
    },
  ],
};

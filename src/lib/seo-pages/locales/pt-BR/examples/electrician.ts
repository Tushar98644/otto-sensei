import type { ExampleWords } from "../../../examples";

export const electrician: ExampleWords<"electrician"> = {
  role: "Eletricista",
  card: "Obras instaladas, vistorias aprovadas e paradas reduzidas, de aprendiz a eletricista licenciado.",
  description:
    "Exemplo de currículo de eletricista: obras, vistorias e paradas de fábrica em números, e as habilidades de NEC, CLP e segurança que as vagas pedem.",
  intro:
    "A maioria dos currículos de eletricista diz a mesma coisa: instalei fiação, li plantas, segui a norma. Um encarregado contratando para a próxima obra quer saber que tipo de serviço você tocou, de que tamanho era e se passou na vistoria. Este exemplo conta as obras, as vistorias e as paradas.",
  person:
    "Tyler é inventado: um eletricista licenciado (journeyman) com 10 anos, de aprendiz em obras comerciais a manutenção industrial em Fort Worth. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de eletricista",
    basics: {
      headline: "Eletricista licenciado (journeyman), comercial e industrial",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Eletricista licenciado com 10 anos em obras comerciais e manutenção industrial. Lê os projetos, instala conforme o NEC exigido pela cidade e mantém as linhas de produção rodando com menos paradas inesperadas.",
    experience: [
      {
        title: "Eletricista de manutenção",
        bullets: [
          "Reduzi as paradas elétricas não planejadas em 14 linhas de injeção de 31 para 12 horas por trimestre incluindo termografia e inspeção de motores no plano de manutenção preventiva.",
          "Refiz os comandos de motores e troquei 22 partidas desgastadas por inversores de frequência, reduzindo em 18% o consumo de energia das bombas de refrigeração.",
          "Rastreei uma falha recorrente do CLP até um aterramento solto num painel de campo, acabando com 40 desarmes indevidos por mês na linha de embalagem.",
          "Treinei 6 operadores em bloqueio e etiquetagem para serviços elétricos, com zero acidentes registráveis em 3 anos.",
        ],
      },
      {
        title: "Eletricista licenciado",
        bullets: [
          "Liderei uma equipe de 4 na instalação elétrica de um prédio médico de 3 andares e 60.000 pés quadrados, aprovado em todas as vistorias da prefeitura na primeira visita.",
          "Curvei e instalei 9.000 pés de eletroduto EMT e rígido na adequação de um galpão, terminando 6 dias antes do cronograma.",
        ],
      },
      {
        title: "Aprendiz de eletricista",
        bullets: [
          "Acumulei 8.000 horas supervisionadas em 25 obras de lojas e escritórios, da infraestrutura às ligações de quadros.",
          "Passei e identifiquei 300 circuitos na reforma de uma escola, o que permitiu à equipe concluir o acabamento 2 dias antes.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Tecnologia em eletricidade" }],
    skills: [
      {
        label: "Elétrica",
        items: [
          "NEC",
          "Leitura de projetos",
          "Curvatura de eletrodutos",
          "Comandos elétricos",
          "Inversores de frequência",
          "CLP",
        ],
      },
      {
        label: "Manutenção e segurança",
        items: ["Manutenção preventiva", "Termografia", "Bloqueio e etiquetagem (LOTO)", "OSHA 30"],
      },
    ],
    certifications: [
      { name: "Licença de eletricista (Journeyman Electrician License)" },
      { name: "OSHA 30 horas, construção civil" },
    ],
  },
  lines: [
    {
      weak: "Responsável pela manutenção elétrica da fábrica.",
      strong:
        "Reduzi as paradas elétricas não planejadas em 14 linhas de injeção de 31 para 12 horas por trimestre incluindo termografia e inspeção de motores no plano de manutenção preventiva.",
    },
    {
      weak: "Instalei fiação e eletrodutos em obras comerciais.",
      strong:
        "Liderei uma equipe de 4 na instalação elétrica de um prédio médico de 3 andares e 60.000 pés quadrados, aprovado em todas as vistorias da prefeitura na primeira visita.",
    },
    {
      weak: "Ajudei a resolver problemas de CLP.",
      strong:
        "Rastreei uma falha recorrente do CLP até um aterramento solto num painel de campo, acabando com 40 desarmes indevidos por mês na linha de embalagem.",
    },
  ],
  skills: [
    { label: "Normas e projetos" },
    { label: "Comandos" },
    { label: "Segurança e manutenção" },
  ],
  tips: [
    {
      title: "Diga que tipo de serviço você fez",
      text: "Residencial, comercial e industrial pedem habilidades diferentes. Cite os tipos de prédio, as tensões e os sistemas, como alarme de incêndio, comandos de motores ou troca de entrada de energia.",
    },
    {
      title: "Coloque a licença no alto",
      text: "Informe sua licença com o estado e o ano. A maioria dos estados americanos licencia eletricistas, mas alguns deixam isso para as cidades, então escreva a licença exata e quem a emitiu. Se ainda for aprendiz, informe suas horas até agora.",
    },
    {
      title: "Conte obras, vistorias e paradas",
      text: "Pés quadrados instalados, tamanho da equipe, vistorias aprovadas na primeira visita e paradas antes e depois. São esses os números que um encarregado ou um gerente de fábrica confere.",
    },
  ],
  mistakes: [
    {
      title: "Uma lista de tarefas do ofício",
      text: "“Instalei tomadas, passei fios, li plantas” descreve qualquer eletricista. Escolha as obras de que você se orgulha e diga o tamanho delas e como terminaram.",
    },
    {
      title: "Deixar a segurança de fora",
      text: "Empreiteiras e fábricas se importam com o histórico de segurança. Inclua seu cartão OSHA, o treinamento em bloqueio e etiquetagem e qualquer período de trabalho sem acidentes.",
    },
    {
      title: "Esconder a aprendizagem",
      text: "Seus anos como aprendiz são experiência de verdade. Liste-os como um emprego, com as horas acumuladas e o serviço que você fez, e não só como uma linha em formação.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de eletricista deve incluir?",
      answer:
        "Sua licença e o estado, o tipo de serviço que você já fez, as obras ou sistemas que mais domina, seu treinamento de segurança e números de tamanho de obra, tamanho de equipe e vistorias.",
    },
    {
      question: "Devo citar a edição do NEC com que trabalho?",
      answer:
        "Pode ajudar. Estados e cidades adotam edições diferentes do NEC, muitas vezes com mudanças locais, então dizer que você trabalha com a edição da sua região mostra que acompanha as mudanças da norma.",
    },
    {
      question: "Como passo de obras para uma vaga de eletricista de manutenção?",
      answer:
        "Comece pela busca de defeitos: motores, comandos, CLPs e as falhas que você resolveu. Fábricas querem alguém que ache um problema rápido e mantenha a linha rodando, então coloque essas linhas primeiro.",
    },
  ],
};

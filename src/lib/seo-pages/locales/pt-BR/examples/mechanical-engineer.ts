import type { ExampleWords } from "../../../examples";

export const mechanicalEngineer: ExampleWords<"mechanical-engineer"> = {
  role: "Engenheiro mecânico",
  card: "Peças projetadas, custos reduzidos e falhas resolvidas, do modelo CAD à produção.",
  description:
    "Exemplo de currículo de engenheiro mecânico: projeto, análise e custo em números, e as habilidades de CAD, FEA e GD&T que as vagas de engenharia pedem.",
  intro:
    "O currículo de um engenheiro mecânico muitas vezes parece uma lista de softwares: SolidWorks, Ansys, MATLAB. Quem contrata quer ver o que você construiu com eles. Este exemplo acompanha as peças do modelo à produção e mede cada uma em custo, peso, tempo de teste e falhas resolvidas.",
  person:
    "Erin é inventada: uma engenheira mecânica com 7 anos projetando cadeiras de escritório e depois transportadores industriais em Grand Rapids. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de engenheira mecânica",
    basics: {
      headline: "Engenheira mecânica sênior",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Engenheira mecânica com 7 anos levando peças de móveis e de transportadores do primeiro esboço até a produção. Projeta no SolidWorks, valida o trabalho com FEA e dados de teste e trabalha junto com a fábrica para que as peças sejam fáceis de produzir.",
    experience: [
      {
        title: "Engenheira mecânica sênior",
        bullets: [
          "Reprojetei o suporte do motor de um transportador no SolidWorks, reduzindo as peças de 14 para 8 e o custo unitário em US$ 46 em 2.400 unidades por ano.",
          "Rodei FEA no Ansys num chassi novo, tirando 12% do peso de aço e mantendo um fator de segurança de 2,5 com carga total.",
          "Liderei a análise de causa raiz de falhas de rolamentos em 3 clientes, e uma mudança de tolerância no eixo acabou com os pedidos de garantia em 2 trimestres.",
          "Defini GD&T em 120 desenhos junto com a usinagem, baixando a rejeição de primeira peça de 9% para 2%.",
        ],
      },
      {
        title: "Engenheira de projetos mecânicos",
        bullets: [
          "Projetei o mecanismo de inclinação de uma linha de cadeiras de escritório que vendeu 40.000 unidades no primeiro ano, do esboço à produção em 11 meses.",
          "Criei um modelo no MATLAB de fadiga das molas do assento, que reduziu as rodadas de testes físicos de 6 para 3 e poupou 5 semanas por lançamento.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Engenharia mecânica" }],
    skills: [
      {
        label: "Projeto",
        items: [
          "SolidWorks",
          "AutoCAD",
          "GD&T",
          "Empilhamento de tolerâncias",
          "Projeto para manufatura",
        ],
      },
      { label: "Análise", items: ["FEA", "Ansys", "MATLAB", "Análise de causa raiz"] },
      { label: "Produção", items: ["Prototipagem", "Lean", "Six Sigma"] },
    ],
    certifications: [{ name: "Certified SOLIDWORKS Professional (CSWP)" }],
  },
  lines: [
    {
      weak: "Responsável pelo projeto de peças de transportadores.",
      strong:
        "Reprojetei o suporte do motor de um transportador no SolidWorks, reduzindo as peças de 14 para 8 e o custo unitário em US$ 46 em 2.400 unidades por ano.",
    },
    {
      weak: "Realizei análises FEA de novos projetos.",
      strong:
        "Rodei FEA no Ansys num chassi novo, tirando 12% do peso de aço e mantendo um fator de segurança de 2,5 com carga total.",
    },
    {
      weak: "Participei da análise de causa raiz de falhas em campo.",
      strong:
        "Liderei a análise de causa raiz de falhas de rolamentos em 3 clientes, e uma mudança de tolerância no eixo acabou com os pedidos de garantia em 2 trimestres.",
    },
  ],
  skills: [{ label: "CAD e desenhos" }, { label: "Análise" }, { label: "Manufatura" }],
  tips: [
    {
      title: "Mostre a peça, não o software",
      text: "Diga o que você projetou, para que serve e onde foi parar. Uma lista de ferramentas é fácil de copiar; um suporte que ficou mais barato e foi fabricado aos milhares, não.",
    },
    {
      title: "Dê um resultado a cada projeto",
      text: "Custo por unidade, peso, número de peças, tempo de teste, pedidos de garantia, taxa de rejeição. Escolha o que mais importou para aquela peça e mostre o antes e o depois.",
    },
    {
      title: "Cite o FE ou o PE quando fizer sentido",
      text: "Consultoria, HVAC e projetos de edificações costumam pedir a licença PE, enquanto muitas vagas de projeto de produto não pedem. Se você passou no exame FE ou tem o PE, informe com o estado e o ano.",
    },
  ],
  mistakes: [
    {
      title: "Um paredão de ferramentas",
      text: "Dez programas de CAD e análise em sequência dizem pouco a quem lê. Comece pelos que a vaga cita e mostre-os em ação nos seus tópicos.",
    },
    {
      title: "Projetos da faculdade antes dos reais",
      text: "Depois de alguns anos de trabalho, o TCC cabe em uma linha ou em nenhuma. Coloque primeiro as peças que chegaram à produção e as falhas que você resolveu.",
    },
    {
      title: "Deixar a fábrica de fora",
      text: "Um projeto difícil de fabricar custa dinheiro. Se você trabalhou com operadores, fornecedores ou a linha para facilitar a produção de uma peça, diga o que mudou.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de engenheiro mecânico deve incluir?",
      answer:
        "As peças ou sistemas que você projetou, as ferramentas de CAD e análise que usou neles, resultados em custo, peso ou falhas, sua formação e qualquer FE, PE ou certificação de CAD.",
    },
    {
      question: "Devo incluir um portfólio no currículo de engenharia mecânica?",
      answer:
        "Um link para um portfólio curto com renderizações, desenhos ou fotos de testes pode ajudar, desde que mostre só trabalhos que você pode divulgar. Confirme com o empregador antes de usar os projetos dele.",
    },
    {
      question: "Como mostro projetos protegidos por acordo de confidencialidade?",
      answer:
        "Descreva a peça pela função, não pelo nome, como “um suporte de motor para transportador”, e use porcentagens ou faixas se os números exatos forem sigilosos.",
    },
  ],
};

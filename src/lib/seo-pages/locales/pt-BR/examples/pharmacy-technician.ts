import type { ExampleWords } from "../../../examples";

export const pharmacyTechnician: ExampleWords<"pharmacy-technician"> = {
  role: "Técnico em farmácia",
  card: "Dispensação precisa, sala de manipulação limpa e menos espera, da drogaria ao hospital.",
  description:
    "Exemplo de currículo de técnico em farmácia com números de receitas, precisão e manipulação estéril, e as habilidades e a CPhT que as vagas pedem.",
  intro:
    "O trabalho em farmácia é julgado por duas coisas: rapidez e precisão. Um currículo de técnico que mostra as duas, em receitas por dia e erros detectados, se lê como o de alguém em quem o farmacêutico pode confiar. Este exemplo vai do balcão de uma drogaria à sala de manipulação de endovenosos de um hospital.",
  person:
    "Jordan é inventado: um técnico em farmácia certificado com 6 anos, primeiro numa drogaria e depois na farmácia de um hospital em Kansas City. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de técnico em farmácia",
    basics: {
      headline: "Técnico em farmácia certificado, CPhT, CSPT",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Técnico em farmácia certificado com 6 anos em drogaria e farmácia hospitalar, hoje manipulando medicamentos endovenosos num hospital de 400 leitos. Trabalha rápido sem pular etapas, e mantém estoque e registros prontos para qualquer inspeção.",
    experience: [
      {
        title: "Técnico em farmácia II, sala de manipulação estéril",
        bullets: [
          "Manipulei de 90 a 120 doses endovenosas estéreis por plantão seguindo a USP 797, sem nenhuma falha em testes de media fill ou de ponta de luva em 3 anos.",
          "Levantei o histórico de medicamentos de 25 novas internações por dia no pronto-socorro, encontrando em média 2 erros de lista por paciente para o farmacêutico.",
          "Reduzi o estoque vencido em 14 dispensários automatizados de US$ 38.000 por ano para US$ 11.000, definindo estoques mínimos com 6 meses de dados de uso do Pyxis.",
          "Escrevi 8 guias passo a passo para a sala de manipulação e treinei 5 técnicos novos para trabalhar sozinhos nela em até 6 semanas.",
        ],
      },
      {
        title: "Técnico em farmácia",
        bullets: [
          "Cadastrei e separei de 250 a 300 receitas por dia com 2 farmacêuticos, detectando doses erradas e pedidos duplicados antes da conferência final.",
          "Tratei com seguradoras e médicos 40 pedidos de autorização prévia por semana, reduzindo a espera dos pacientes de 5 dias para 2.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Técnico em farmácia" }],
    skills: [
      {
        label: "Farmácia",
        items: [
          "Manipulação estéril (USP 797)",
          "Cadastro de receitas",
          "Histórico de medicamentos",
          "Controle de estoque",
          "Autorizações prévias",
        ],
      },
      { label: "Sistemas", items: ["Epic Willow", "Pyxis", "PioneerRx"] },
    ],
    certifications: [
      { name: "Certified Pharmacy Technician (CPhT)" },
      { name: "Compounded Sterile Preparation Technician (CSPT)" },
      { name: "Registro de técnico em farmácia" },
    ],
  },
  lines: [
    {
      weak: "Separei receitas numa farmácia movimentada.",
      strong:
        "Cadastrei e separei de 250 a 300 receitas por dia com 2 farmacêuticos, detectando doses erradas e pedidos duplicados antes da conferência final.",
    },
    {
      weak: "Responsável pela manipulação de endovenosos.",
      strong:
        "Manipulei de 90 a 120 doses endovenosas estéreis por plantão seguindo a USP 797, sem nenhuma falha em testes de media fill ou de ponta de luva em 3 anos.",
    },
    {
      weak: "Ajudei a controlar o estoque da farmácia.",
      strong:
        "Reduzi o estoque vencido em 14 dispensários automatizados de US$ 38.000 por ano para US$ 11.000, definindo estoques mínimos com 6 meses de dados de uso do Pyxis.",
    },
  ],
  skills: [
    { label: "Trabalho em farmácia" },
    { label: "Registros e privacidade" },
    { label: "Certificações" },
  ],
  tips: [
    {
      title: "Mostre volume e precisão juntos",
      text: "Receitas por dia ou doses endovenosas por plantão mostram rapidez. Erros detectados, auditorias limpas ou testes estéreis aprovados mostram cuidado. Um gerente de farmácia quer ver os dois.",
    },
    {
      title: "Escreva a certificação e o registro por extenso",
      text: "Liste a CPhT da PTCB ou a ExCPT da NHA, mais a sua licença ou registro estadual com o estado e o ano. As regras mudam de estado para estado, então confira o conselho de farmácia do seu.",
    },
    {
      title: "Diga o ambiente e os sistemas",
      text: "Drogaria, hospital, instituição de longa permanência ou farmácia por correio, e os softwares e dispensários que você usou. Passar da drogaria para o hospital fica mais fácil quando quem lê vê o que se repete.",
    },
  ],
  mistakes: [
    {
      title: "Só “contei e separei receitas”",
      text: "Isso é o nome do cargo numa frase. Acrescente quantas, com quantos farmacêuticos e o que você pegou antes da conferência final.",
    },
    {
      title: "Deixar de fora o trabalho estéril ou com medicamentos perigosos",
      text: "Sala de manipulação, quimioterapia ou outra manipulação estéril é uma habilidade à parte que os hospitais contratam. Se você já fez, cite a norma (USP 797 ou 800) e por quanto tempo.",
    },
    {
      title: "Esconder o trabalho com seguradoras",
      text: "Autorizações prévias, cobranças recusadas e ligações para seguradoras tomam boa parte do dia de um técnico de drogaria. Dê a isso uma linha com um número.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de técnico em farmácia deve incluir?",
      answer:
        "Sua certificação (CPhT ou ExCPT), sua licença ou registro estadual, o tipo de farmácia, o volume de receitas ou doses, a precisão e os sistemas de farmácia que usou.",
    },
    {
      question: "Preciso ser certificado para trabalhar como técnico em farmácia?",
      answer:
        "Depende do estado. Muitos estados exigem registro ou licença, e alguns também pedem certificação nacional. Muitos hospitais pedem a CPhT mesmo quando o estado não exige, então confira o conselho de farmácia do seu estado.",
    },
    {
      question: "Como passo de uma drogaria para uma farmácia hospitalar?",
      answer:
        "Mostre o que se repete: volume, precisão, estoque e trabalho com seguradoras. Inclua qualquer formação em manipulação estéril, uma CSPT ou um curso de endovenosos, porque as farmácias hospitalares contratam por isso.",
    },
  ],
};

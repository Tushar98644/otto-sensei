import type { ExampleWords } from "../../../examples";

export const itSupport: ExampleWords<"it-support"> = {
  role: "Analista de suporte de TI",
  card: "Chamados resolvidos, equipamentos configurados e problemas repetidos eliminados, do help desk ao suporte presencial.",
  description:
    "Exemplo de currículo de suporte de TI: chamados, configuração de máquinas e resolução no primeiro contato em números, e as habilidades em Microsoft 365.",
  intro:
    "Currículos de suporte de TI costumam parar em “resolvi chamados e configurei notebooks”. Todo help desk faz isso. Quem contrata quer ver quantos, com que rapidez e quais problemas pararam de voltar. Este exemplo conta chamados, tempo de configuração e as correções que reduziram as ligações repetidas.",
  person:
    "Brian é inventado: um analista de suporte de TI com 7 anos, do help desk de uma gráfica ao suporte de campo numa seguradora em Des Moines. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de suporte de TI",
    basics: {
      headline: "Analista de suporte de TI",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Analista de suporte de TI com 7 anos em help desk e suporte de campo para escritórios de 200 a 600 pessoas. Resolve no primeiro atendimento sempre que possível, administra parques de Windows e Mac e escreve os guias que impedem os mesmos chamados de voltar.",
    experience: [
      {
        title: "Analista de suporte de TI",
        bullets: [
          "Resolvi cerca de 25 chamados por dia no ServiceNow para 600 funcionários, mantendo a resolução no primeiro contato em 78% e a avaliação dos usuários em 4,7 de 5.",
          "Migrei 450 notebooks Windows para o Intune e 80 Macs para o Jamf, reduzindo a configuração de um equipamento novo de 3 horas para 40 minutos.",
          "Escrevi 60 artigos da base de conhecimento sobre senhas, VPN e impressoras, que reduziram esses chamados em 30% em 6 meses.",
          "Removi 1.200 contas inativas do Active Directory com um script em PowerShell, fechando uma falha apontada pela auditoria anual.",
        ],
      },
      {
        title: "Técnico de help desk",
        bullets: [
          "Atendi 40 ligações e chats por dia para 3 escritórios, escalando menos de 10% dos chamados para a equipe de redes.",
          "Configurei notebooks, telefones e contas do Microsoft 365 para 150 pessoas recém-contratadas, com tudo pronto já na primeira manhã.",
        ],
      },
    ],
    education: [{ degree: "A.A.S.", field: "Tecnologia da informação" }],
    skills: [
      {
        label: "Suporte",
        items: ["Help desk", "Suporte de campo", "ServiceNow", "ITIL", "Suporte remoto"],
      },
      {
        label: "Sistemas",
        items: [
          "Windows 11",
          "macOS",
          "Active Directory",
          "Microsoft 365",
          "Intune",
          "Jamf",
          "PowerShell",
        ],
      },
    ],
    certifications: [{ name: "CompTIA A+" }, { name: "ITIL 4 Foundation" }],
  },
  lines: [
    {
      weak: "Responsável pelos chamados do help desk.",
      strong:
        "Resolvi cerca de 25 chamados por dia no ServiceNow para 600 funcionários, mantendo a resolução no primeiro contato em 78% e a avaliação dos usuários em 4,7 de 5.",
    },
    {
      weak: "Configurei notebooks novos para os funcionários.",
      strong:
        "Migrei 450 notebooks Windows para o Intune e 80 Macs para o Jamf, reduzindo a configuração de um equipamento novo de 3 horas para 40 minutos.",
    },
    {
      weak: "Ajudei na limpeza do Active Directory.",
      strong:
        "Removi 1.200 contas inativas do Active Directory com um script em PowerShell, fechando uma falha apontada pela auditoria anual.",
    },
  ],
  skills: [{ label: "Suporte" }, { label: "Sistemas" }, { label: "Scripts" }],
  tips: [
    {
      title: "Use os números que seu help desk mede",
      text: "Chamados por dia, resolução no primeiro contato, tempo de resolução, avaliação dos usuários, taxa de escalonamento. Se não souber um número exato, use uma faixa que consiga explicar numa entrevista.",
    },
    {
      title: "Cite os sistemas que você administra",
      text: "Escreva os nomes exatos: Microsoft 365, Active Directory, Intune, Jamf, ServiceNow. As vagas citam esses nomes, e um recrutador vai procurar as mesmas palavras.",
    },
    {
      title: "Mostre as correções que ficaram",
      text: "Um script, um guia ou uma mudança de configuração que acabou com um tipo inteiro de chamado é o que leva você do help desk para a área de sistemas. Dê a isso uma linha própria.",
    },
  ],
  mistakes: [
    {
      title: "“Prestei suporte técnico aos usuários finais”",
      text: "Isso é o nome do cargo numa frase. Diga quantos usuários, quais problemas e qual foi o resultado.",
    },
    {
      title: "Uma lista de todos os sistemas que você já tocou",
      text: "Sistemas operacionais antigos e ferramentas que ninguém usa mais empurram as atuais para baixo. Mantenha o que a vaga pede e o que você usou nos últimos anos.",
    },
    {
      title: "Deixar as certificações de fora",
      text: "Muitas vagas de help desk pedem CompTIA A+ ou algo parecido. Se você tem, coloque onde fique visível, com o ano; se está estudando para uma, diga.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de suporte de TI deve incluir?",
      answer:
        "O tamanho da base de usuários que você atendeu, os sistemas e ferramentas com que trabalha, seus números de chamados, as correções que reduziram problemas repetidos e certificações como CompTIA A+.",
    },
    {
      question: "Preciso de certificação para uma vaga de suporte de TI?",
      answer:
        "Nem sempre, mas muitas vagas de entrada pedem CompTIA A+ ou contam a favor. Experiência prática, mesmo de um laboratório em casa ou de trabalho voluntário, também ajuda quando aparece com clareza.",
    },
    {
      question: "Como passo do help desk para uma vaga de sistemas ou redes?",
      answer:
        "Mostre o trabalho mais profundo que você já faz: scripts, gestão de dispositivos, limpeza de contas, correções de rede. Depois inclua a certificação ou o laboratório que combina com a vaga que você quer.",
    },
  ],
};

import type { Messages } from "..";
import type { Translation } from "../../types";

// The job post checker page for people hiring, and the tool on it, in Brazilian Portuguese.
export default {
  meta: {
    title: "Verificador grátis de vagas: compare com vagas abertas parecidas",
    description:
      "Cole uma vaga para ver como os anos de experiência e as habilidades que ela pede se comparam com vagas abertas parecidas do mesmo nível. Contagens de vagas reais. Grátis, sem login.",
  },
  toolName: "Verificador de vagas do {brand}",
  eyebrow: "Grátis, para quem contrata",
  title: "Como a sua vaga",
  titleEm: "se compara?",
  intro:
    "Veja quantos anos as vagas abertas parecidas pedem e quais habilidades elas citam que a sua não cita. Contagens de vagas reais, não conselhos.",
  faqTitle: "Como o verificador funciona",
  faq: {
    compared: {
      question: "O que o verificador compara?",
      answer:
        "Os anos mínimos de experiência que sua vaga pede e as habilidades que ela cita, comparados com vagas abertas para o mesmo tipo de cargo no mesmo nível. O Otto lê no seu título a área e o nível do cargo, do mesmo jeito que lê cada vaga que coleta, e você pode mudar os dois.",
    },
    similar: {
      question: "Quais vagas contam como parecidas?",
      answer:
        "Vagas abertas dos últimos {days} dias com a mesma área e o mesmo nível. Uma vaga publicada em várias cidades conta uma vez, e candidaturas gerais como “entre para o nosso banco de talentos” não contam.",
    },
    sample: {
      question: "Por que diz que não há vagas parecidas suficientes?",
      answer:
        "Com menos de {min} vagas parecidas, uma porcentagem ou uma mediana dizem mais sobre acaso do que sobre o mercado, então o Otto não mostra nenhum número. Tente um nível próximo ou outra área.",
    },
    years: {
      question: "Como os anos de experiência são lidos?",
      answer:
        "De frases como “pelo menos 3 anos de experiência” ou “5+ years of experience”, ficando com o menor número que a vaga pede. Muitas vagas não citam nenhum, então “Nenhum ou 1 ano” reúne os dois casos.",
    },
    skills: {
      question: "Quais habilidades ele mostra?",
      answer:
        "Até {top} habilidades, ferramentas e certificações mais citadas em vagas parecidas, cada uma com a porcentagem de vagas que a citam, separadas entre as que sua vaga cita e as que não cita.",
    },
    stored: {
      question: "Minha vaga fica guardada ou é compartilhada?",
      answer:
        "Não. Sua vaga é lida no nosso servidor para encontrar os anos e as habilidades, e depois é descartada. Os resultados são contagens sobre muitas vagas: o texto, a empresa ou o link de outra vaga nunca aparecem.",
    },
    advice: {
      question: "Minha vaga deveria pedir o mesmo que as outras?",
      answer:
        "Não só por isso. Esses números mostram o que vagas parecidas pedem, não o que o seu cargo precisa nem quem vai se candidatar. Use-os para notar um requisito incomum e depois decida pelo seu cargo.",
    },
  },
  families: {
    engineering: "Engenharia",
    data: "Dados e IA",
    design: "Design",
    product: "Produto",
    marketing: "Marketing",
    sales: "Vendas",
    support: "Atendimento ao cliente",
    operations: "Operações",
    people: "Pessoas e recrutamento",
    finance: "Finanças",
    legal: "Jurídico",
  },
  levels: {
    entry: "Nível inicial",
    mid: "Pleno",
    senior: "Sênior",
    lead: "Liderança ou acima",
  },
  tool: {
    privacy: "Sua vaga é lida no nosso servidor e depois descartada.",
    jobTitle: {
      label: "Título da vaga",
      placeholder: "Engenheira de back-end sênior",
      missing: "Adicione o título da vaga, como “Designer de produto”.",
    },
    post: {
      label: "Vaga ou requisitos",
      hint: "Opcional. Cole a vaga inteira ou só o que ela pede.",
    },
    family: { label: "Área do cargo", read: "Ler do título" },
    level: { label: "Nível", read: "Ler do título" },
    submit: "Comparar com vagas abertas",
    errors: {
      busy: "São muitas verificações de uma vez. Tente de novo daqui a pouco.",
      invalid: "Confira o título e a vaga e tente de novo.",
      failed: "Não deu para comparar sua vaga agora. Tente de novo em um minuto.",
    },
    noFamily: {
      title: "O Otto não conseguiu saber o tipo de cargo",
      body: "Escolha uma área acima e compare de novo.",
    },
    notEnough: {
      title: "Não há vagas parecidas suficientes",
      body: "Menos de {min} vagas abertas combinam com esta área e este nível, poucas demais para números justos. Tente um nível próximo ou outra área.",
    },
    result: {
      family: "Área",
      level: "Nível",
      similar: {
        one: "{count} vaga aberta parecida",
        other: "{count} vagas abertas parecidas",
      },
      years: {
        title: "Anos de experiência",
        asked: {
          one: "Sua vaga pede pelo menos {count} ano de experiência.",
          other: "Sua vaga pede pelo menos {count} anos de experiência.",
        },
        none: "Sua vaga não cita um número mínimo de anos.",
        atLeast: "{share} das vagas parecidas pedem os mesmos anos ou mais.",
        naming: "{share} das vagas parecidas citam um mínimo.",
        median: {
          one: "Entre elas, a mediana é de {count} ano.",
          other: "Entre elas, a mediana é de {count} anos.",
        },
        noMedian: "Poucas delas citam um mínimo para dar uma mediana.",
        buckets: {
          upToOne: "Nenhum ou 1 ano",
          two: "2 anos",
          threeToFour: "De 3 a 4 anos",
          fivePlus: "5 anos ou mais",
        },
      },
      skills: {
        title: "Habilidades comuns",
        intro: "As mais citadas em vagas parecidas, com a porcentagem de vagas que cita cada uma.",
        missing: "Não estão na sua vaga",
        named: "Também na sua vaga",
        allNamed: "Sua vaga cita todas as habilidades comuns daqui.",
        none: "Nenhuma habilidade aparece o bastante nessas vagas para ser chamada de comum.",
        share: "{name}, em {share} das vagas",
      },
      source:
        "De vagas abertas que o Otto leu nos últimos {days} dias. Só contagens: nenhum texto, empresa ou link de uma vaga.",
    },
  },
} satisfies Translation<Messages["jobPostChecker"]>;

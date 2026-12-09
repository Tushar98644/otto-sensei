import type { Messages } from "..";
import type { Translation } from "../../types";

// As páginas públicas de vagas em startups (/startup-jobs) e de empresas (/companies), em português.
export default {
  crumb: "Vagas em startups",
  companiesCrumb: "Empresas",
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
  meta: {
    hubTitle: "Vagas em startups: vagas abertas, verificadas todo dia",
    hubDescription: {
      one: "{count} vaga aberta em uma startup, da própria página de vagas da startup e verificada todo dia. Navegue por área, cidade, remoto e Y Combinator e candidate-se no anúncio original.",
      other:
        "{count} vagas abertas em startups, da página de vagas de cada startup e verificadas todo dia. Navegue por área, cidade, remoto e Y Combinator e candidate-se no anúncio original.",
    },
    hubDescriptionNone:
      "Vagas abertas em startups, da página de vagas de cada startup e verificadas todo dia. Navegue por área, cidade, remoto e Y Combinator e candidate-se no anúncio original.",
    facetDescription: {
      one: "{title}: {count} vaga aberta agora, das páginas de vagas das startups e verificada todo dia. Veja quais startups estão contratando e candidate-se no anúncio original.",
      other:
        "{title}: {count} vagas abertas agora, das páginas de vagas das startups e verificadas todo dia. Veja quais startups estão contratando e candidate-se no anúncio original.",
    },
    companiesTitle: "Empresas contratando agora e como contratam",
    companiesDescription: {
      one: "{count} empresa com vagas abertas na própria página de carreiras, startups primeiro. Veja qual sistema de recrutamento cada uma usa, onde estão as vagas e como se candidatar.",
      other:
        "{count} empresas com vagas abertas nas próprias páginas de carreiras, startups primeiro. Veja qual sistema de recrutamento cada uma usa, onde estão as vagas e como se candidatar.",
    },
    companyTitle: "Vagas na {company} e como se candidatar",
    companyDescription: {
      one: "{count} vaga aberta na {company}, da própria página de carreiras e verificada todo dia. Onde estão as vagas, qual sistema de recrutamento usa e como se candidatar.",
      other:
        "{count} vagas abertas na {company}, da própria página de carreiras e verificadas todo dia. Onde estão as vagas, qual sistema de recrutamento usa e como se candidatar.",
    },
  },
  titles: {
    family: "Vagas de {family} em startups",
    city: "Vagas em startups em {city}",
    remote: "Vagas remotas em startups",
    yc: "Vagas em startups da Y Combinator",
  },
  hub: {
    eyebrow: "Vagas em startups",
    title: "Vagas em startups,",
    titleEm: "direto das próprias páginas de vagas",
    intro: {
      one: "{count} vaga aberta em uma startup, lida todo dia na própria página de vagas da startup.",
      other:
        "{count} vagas abertas em startups, lidas todo dia na página de vagas de cada startup.",
    },
    introNone: "Vagas abertas em startups, lidas todo dia na página de vagas de cada startup.",
    introTail: "Cada vaga leva ao anúncio original, onde você se candidata.",
    newest: "Vagas mais novas em startups",
    byRole: "Vagas em startups por área",
    byCity: "Vagas em startups por cidade",
    more: "Remoto e Y Combinator",
    topCompanies: "Startups que mais contratam",
    allCompanies: "Ver todas as empresas contratando",
  },
  facet: {
    intros: {
      family:
        "Vagas abertas de {family} em startups, lidas todo dia na página de vagas de cada startup.",
      city: "Vagas abertas em startups em {city}, lidas todo dia na página de vagas de cada startup.",
      remote: "Vagas remotas em startups, lidas todo dia na página de vagas de cada startup.",
      yc: "Vagas abertas em startups da Y Combinator, lidas todo dia na página de vagas de cada startup.",
    },
    newest: "Vagas mais novas",
    roles: "Por área",
    cities: "Onde estão estas vagas",
    companies: "Startups que mais contratam",
    others: "Mais vagas em startups",
    few: "Poucas vagas combinam agora. Chegam novas todo dia.",
    seeAll: "Ver todas as vagas em startups",
  },
  familyWords: {
    engineering: "engenharia",
    data: "dados e IA",
    design: "design",
    product: "produto",
    marketing: "marketing",
    sales: "vendas",
    support: "atendimento ao cliente",
    operations: "operações",
    people: "pessoas e recrutamento",
    finance: "finanças",
    legal: "jurídico",
  },
  stats: {
    label: "Em resumo",
    jobs: "Vagas abertas",
    companies: "Empresas contratando",
    remote: "Remoto",
    yc: "Em startups da YC",
    hybrid: "Híbrido",
    city: "Cidade principal",
    none: "Nenhuma",
    share: "{percent}%",
  },
  card: {
    remote: "Remoto",
    yc: "YC {batch}",
    posted: "Publicada em {date}",
    via: "via {source}",
    newTab: "(abre o anúncio original em uma nova aba)",
    count: {
      one: "{count} vaga aberta",
      other: "{count} vagas abertas",
    },
  },
  companies: {
    eyebrow: "Empresas contratando",
    title: "Empresas contratando agora,",
    titleEm: "e como contratam",
    intro: {
      one: "{count} empresa tem vagas abertas na própria página de carreiras, lidas todo dia.",
      other:
        "{count} empresas têm vagas abertas nas próprias páginas de carreiras, lidas todo dia.",
    },
    introNone: "Empresas com vagas abertas nas próprias páginas de carreiras, lidas todo dia.",
    introTail:
      "Cada página mostra qual sistema de recrutamento a empresa usa, onde estão as vagas e como se candidatar.",
    startups: "Startups contratando agora",
    most: "Mais vagas abertas",
    systems: "Por sistema de recrutamento",
    systemCount: {
      one: "{count} empresa",
      other: "{count} empresas",
    },
    columns: {
      company: "Empresa",
      jobs: "Vagas abertas",
      city: "Cidade principal",
      system: "Sistema de recrutamento",
    },
  },
  company: {
    eyebrow: "Empresa",
    eyebrowStartup: "Startup",
    eyebrowYc: "Y Combinator {batch}",
    title: "Vagas na {company}",
    intro: {
      one: "{count} vaga aberta na {company}, lida todo dia na própria página de carreiras.",
      other: "{count} vagas abertas na {company}, lidas todo dia na própria página de carreiras.",
    },
    applyTitle: "Como se candidatar às vagas da {company}",
    applySystem: "A {company} recebe candidaturas pelo {system}, seu sistema de recrutamento.",
    applyFeed: "As vagas da {company} aqui vêm do {system}, um site de vagas remotas.",
    applyRemote:
      "{remote}% das vagas abertas são remotas e {hybrid}% são híbridas; as demais são presenciais.",
    applyOnSite: "As vagas abertas são presenciais; nenhuma diz remoto ou híbrido.",
    applyCity: "A maioria fica em {city}.",
    applySteps:
      "Abra uma vaga abaixo para ler o anúncio completo e se candidatar na própria página da {company}. Antes de enviar seu currículo, <link>compare-o com o anúncio</link> para que as habilidades pedidas fiquem fáceis de achar.",
    systemGuide: "Como o {system} lê seu currículo",
    careers: "Todas as vagas na página de carreiras da {company}",
    jobs: "Vagas abertas na {company}",
    roles: "Por área",
    cities: "Onde estão as vagas",
    moreJobs: {
      one: "As {shown} mais novas de {count} vaga aberta. Veja todas na página de carreiras.",
      other: "As {shown} mais novas de {count} vagas abertas. Veja todas na página de carreiras.",
    },
    none: "Nenhuma vaga aberta agora. Chegam novas todo dia.",
  },
  related: {
    title: "Continue procurando",
    startupJobs: {
      title: "Vagas em startups",
      text: "As vagas mais novas em startups, por área, cidade, remoto e Y Combinator.",
    },
    companies: {
      title: "Empresas contratando agora",
      text: "Todas as empresas com vagas abertas, o sistema de recrutamento que usam e onde estão as vagas.",
    },
    ats: {
      title: "Guias de ATS",
      text: "Como Greenhouse, Lever, Ashby, Workday e outros sistemas de recrutamento leem seu currículo.",
    },
    jobMatch: {
      title: "Checagem de compatibilidade",
      text: "Compare seu currículo com uma vaga antes de se candidatar. Grátis, sem cartão.",
    },
  },
  about: {
    title: "De onde vêm estas vagas",
    text: "O Otto lê todo dia a página de vagas de cada empresa, em sistemas como Greenhouse, Lever e Ashby, e lista as vagas que encontra lá. Vagas publicadas há mais de 90 dias e candidaturas gerais ficam de fora, e uma vaga publicada em várias cidades aparece uma vez só.",
  },
  unavailable: "A lista de vagas não está disponível agora. Tente de novo em alguns minutos.",
} satisfies Translation<Messages["jobPages"]>;

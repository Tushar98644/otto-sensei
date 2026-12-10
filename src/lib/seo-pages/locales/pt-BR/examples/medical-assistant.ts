import type { ExampleWords } from "../../../examples";

export const medicalAssistant: ExampleWords<"medical-assistant"> = {
  role: "Assistente médico",
  card: "Pacientes preparados, coletas feitas e agendas em dia, na recepção e no consultório.",
  description:
    "Exemplo de currículo de assistente médico com números de pacientes, coletas e agendamentos, e as habilidades de EHR, ECG e CMA que as clínicas pedem.",
  intro:
    "Assistentes médicos trabalham dos dois lados de uma clínica: preparam pacientes, coletam sangue e aplicam injeções no consultório, e agendam consultas e verificam convênios na recepção. Um currículo forte diz que lado você conhece, quantos pacientes por dia atende e o que passou a funcionar melhor por sua causa.",
  person:
    "Alicia é inventada: uma assistente médica certificada com 5 anos em clínicas de medicina de família e de pronto atendimento em Tucson. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de assistente médica",
    basics: {
      headline: "Assistente médica certificada (CMA)",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Assistente médica certificada com 5 anos em medicina de família e pronto atendimento, bilíngue em inglês e espanhol. Mantém os consultórios girando, os prontuários completos e os pacientes sabendo o próximo passo.",
    experience: [
      {
        title: "Assistente médica líder",
        bullets: [
          "Preparo de 28 a 32 pacientes por dia para 2 médicos, com sinais vitais, histórico e lista de medicamentos no eClinicalWorks antes de o médico entrar.",
          "Coletei sangue e fiz testes rápidos em cerca de 25 pacientes por dia, com só 2 recoletas em 6 meses depois de revisar a ordem dos tubos e as etiquetas.",
          "Criei uma lista de checagem antes dos check-ups anuais que elevou a parcela de prontuários com exames preventivos em dia de 61% para 84%.",
          "Treinei 6 assistentes médicos novos em preparo de pacientes, injeções e ECG com um plano de acompanhamento de 3 semanas.",
        ],
      },
      {
        title: "Assistente médica",
        bullets: [
          "Realizei ECG de 12 derivações, testes de estreptococo e gripe e curativos em até 60 pacientes sem agendamento por plantão.",
          "Verifiquei o convênio de cada paciente na recepção aos fins de semana, reduzindo as glosas por elegibilidade de 9% para 3%.",
        ],
      },
    ],
    education: [{ degree: "Diploma", field: "Assistência médica" }],
    skills: [
      {
        label: "Clínica",
        items: [
          "Sinais vitais",
          "Coleta de sangue",
          "Injeções",
          "ECG de 12 derivações",
          "Testes rápidos",
        ],
      },
      {
        label: "Recepção",
        items: [
          "Agendamento",
          "Verificação de convênios",
          "Codificação CID-10 (ICD-10)",
          "eClinicalWorks",
          "Epic",
        ],
      },
      { label: "Idiomas", items: ["Inglês", "Espanhol"] },
    ],
    certifications: [{ name: "Certified Medical Assistant (CMA)" }, { name: "BLS Provider" }],
  },
  lines: [
    {
      weak: "Aferi sinais vitais e preparei os pacientes para o médico.",
      strong:
        "Preparo de 28 a 32 pacientes por dia para 2 médicos, com sinais vitais, histórico e lista de medicamentos no eClinicalWorks antes de o médico entrar.",
    },
    {
      weak: "Responsável pela verificação de convênios.",
      strong:
        "Verifiquei o convênio de cada paciente na recepção aos fins de semana, reduzindo as glosas por elegibilidade de 9% para 3%.",
    },
    {
      weak: "Ajudei no treinamento de novos funcionários.",
      strong:
        "Treinei 6 assistentes médicos novos em preparo de pacientes, injeções e ECG com um plano de acompanhamento de 3 semanas.",
    },
  ],
  skills: [{ label: "Clínica" }, { label: "Recepção" }, { label: "Segurança e privacidade" }],
  tips: [
    {
      title: "Diga que lado da clínica você conhece",
      text: "Consultório, recepção ou os dois. As clínicas costumam contratar para um lado, e uma função mista vale ser dita com clareza no título ou no resumo.",
    },
    {
      title: "Conte o seu dia",
      text: "Pacientes preparados, coletas, ECGs, injeções ou ligações por dia. O volume mostra a um gerente de clínica que você acompanha o ritmo da agenda.",
    },
    {
      title: "Diga o nome do EHR",
      text: "Epic, eClinicalWorks, athenahealth ou outro sistema. Aprender um EHR novo leva tempo, então quem contrata procura quem já usa o mesmo.",
    },
  ],
  mistakes: [
    {
      title: "Pular os dados da certificação",
      text: "Escreva o nome completo e a entidade que a emitiu, como CMA (AAMA), RMA (AMT) ou CCMA (NHA), com o ano. Muitos empregadores pedem uma mesmo onde o estado não exige.",
    },
    {
      title: "Tarefas clínicas sem contexto",
      text: "Coletar sangue num pronto atendimento lotado é diferente de fazer isso num consultório de especialidade tranquilo. Diga o tipo de clínica e quantos pacientes você atendia.",
    },
    {
      title: "Esconder um segundo idioma",
      text: "Um assistente médico que atende pacientes em espanhol, vietnamita ou outro idioma é muito procurado em várias clínicas. Ponha isso no resumo e nas habilidades.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de assistente médico deve incluir?",
      answer:
        "Sua certificação, seu curso, os tipos de clínica em que trabalhou, pacientes por dia, habilidades clínicas como coleta de sangue e ECG, habilidades de recepção e o seu EHR.",
    },
    {
      question: "Assistentes médicos precisam de certificação?",
      answer:
        "A maioria dos estados não exige licença para assistentes médicos, mas muitos empregadores preferem ou exigem uma certificação como CMA, RMA ou CCMA. Alguns estados limitam tarefas como injeções ou raio-X a quem tem formação específica, então confira as regras do seu estado.",
    },
    {
      question: "Como faço um currículo de assistente médico sem experiência?",
      answer:
        "Comece pelo curso e pelo estágio: a clínica, as horas e as habilidades que praticou com pacientes reais. Inclua qualquer trabalho de atendimento ao cliente ou recepção, porque as clínicas valorizam isso.",
    },
  ],
};

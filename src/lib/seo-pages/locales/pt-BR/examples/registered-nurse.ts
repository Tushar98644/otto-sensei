import type { ExampleWords } from "../../../examples";

export const registeredNurse: ExampleWords<"registered-nurse"> = {
  role: "Enfermeiro",
  card: "Cuidado seguro em números: pacientes por plantão, quedas, reinternações e a unidade por trás.",
  description:
    "Exemplo de currículo de enfermeiro com números de pacientes por plantão, quedas e orientação de alta, e a licença, o EHR e o BLS que as vagas pedem.",
  intro:
    "A maioria dos currículos de enfermagem lista as mesmas tarefas: avaliações, medicações, registros. Quem contrata já sabe o que faz uma enfermeira. O que procura é a sua unidade, o seu número de pacientes, a sua licença e o que ficou mais seguro ou melhor enquanto você estava lá. Este exemplo mostra cada uma dessas coisas.",
  person:
    "Grace é inventada: uma enfermeira com 7 anos numa unidade de clínica médico-cirúrgica e numa unidade semi-intensiva em Omaha, hoje líder de plantão. Nomes, empresas e números são inventados.",
  resume: {
    title: "Currículo de enfermeira",
    basics: {
      headline: "Enfermeira (RN), BSN, PCCN",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Enfermeira com 7 anos em clínica médico-cirúrgica e cuidados semi-intensivos num hospital de 300 leitos, hoje líder de plantão numa unidade de 32 leitos. Conhecida por plantões tranquilos, passagens de plantão claras e pacientes que vão para casa entendendo o plano de cuidados.",
    experience: [
      {
        title: "Enfermeira líder de plantão, unidade semi-intensiva",
        bullets: [
          "Coordenei plantões de 12 horas numa unidade semi-intensiva de 32 leitos, distribuindo pacientes entre 9 enfermeiras e 4 auxiliares e mantendo todos dentro de proporções seguras.",
          "Reduzi as quedas de pacientes na unidade de 11 por ano para 4 com rondas de hora em hora e checagem dos alarmes de leito em cada reunião de início de plantão.",
          "Orientei como preceptora 14 enfermeiras recém-formadas em integrações de 12 semanas, e 13 continuavam na unidade depois do primeiro ano.",
          "Liderei com outras 2 enfermeiras um projeto de passagem de plantão à beira do leito que baixou os itens esquecidos nas auditorias de 22% para 6%.",
        ],
      },
      {
        title: "Enfermeira assistencial, clínica médico-cirúrgica",
        bullets: [
          "Cuidei de 5 a 6 pacientes adultos por plantão no pós-operatório, administrando medicações endovenosas e manejando feridas, drenos e planos de dor.",
          "Escrevi com a educadora da unidade uma folha de alta de 1 página para pacientes com insuficiência cardíaca, que ajudou a baixar as reinternações em 30 dias de 19% para 13%.",
        ],
      },
      {
        title: "Estagiária de enfermagem",
        bullets: [
          "Aferi sinais vitais e acompanhei o cuidado diário de 20 residentes de longa permanência por plantão, alertando a enfermeira líder sobre 3 sinais precoces de sepse.",
          "Organizei os almoxarifados de 2 alas com uma lista de estoque mínimo, o que reduziu as idas de fim de semana ao almoxarifado central de cerca de 8 para 2.",
        ],
      },
    ],
    education: [{ degree: "BSN", field: "Enfermagem" }],
    skills: [
      {
        label: "Clínica",
        items: [
          "Avaliação do paciente",
          "Administração de medicamentos",
          "Terapia endovenosa",
          "Cuidados com feridas",
          "Telemetria",
          "Educação em saúde",
        ],
      },
      { label: "Sistemas", items: ["Epic", "Pyxis", "Microsoft Office"] },
      { label: "Liderança", items: ["Liderança de plantão", "Preceptoria", "Escala de pessoal"] },
    ],
    certifications: [
      { name: "Registered Nurse (RN), licença multiestadual" },
      { name: "Progressive Care Certified Nurse (PCCN)" },
      { name: "BLS e ACLS Provider" },
    ],
  },
  lines: [
    {
      weak: "Responsável pelo cuidado de pacientes numa unidade movimentada.",
      strong:
        "Cuidei de 5 a 6 pacientes adultos por plantão no pós-operatório, administrando medicações endovenosas e manejando feridas, drenos e planos de dor.",
    },
    {
      weak: "Ajudei a reduzir as quedas na unidade.",
      strong:
        "Reduzi as quedas de pacientes na unidade de 11 por ano para 4 com rondas de hora em hora e checagem dos alarmes de leito em cada reunião de início de plantão.",
    },
    {
      weak: "Treinei enfermeiras novas.",
      strong:
        "Orientei como preceptora 14 enfermeiras recém-formadas em integrações de 12 semanas, e 13 continuavam na unidade depois do primeiro ano.",
    },
  ],
  skills: [{ label: "Cuidado clínico" }, { label: "Registros e segurança" }, { label: "Licenças" }],
  tips: [
    {
      title: "Diga a unidade e a carga",
      text: "Clínica médico-cirúrgica, UTI, semi-intensiva, pronto-socorro ou obstetrícia, o número de leitos e quantos pacientes você assumia por plantão. Uma gerente de enfermagem lê isso primeiro para ver se você se encaixa no andar dela.",
    },
    {
      title: "Ponha a licença perto do topo",
      text: "Liste a licença de RN com o estado e diga se é uma licença multiestadual do compacto. Inclua BLS, ACLS ou PALS com o ano, e qualquer certificação de especialidade como PCCN ou CCRN.",
    },
    {
      title: "Mostre trabalho de qualidade, não só tarefas",
      text: "Quedas, lesões por pressão, reinternações, auditorias de passagem de plantão e pesquisas com pacientes são como uma unidade mede o cuidado. Se um projeto seu mexeu em algum deles, mostre o antes e o depois.",
    },
  ],
  mistakes: [
    {
      title: "Toda habilidade da faculdade de enfermagem",
      text: "Aferir sinais vitais e registrar são esperados de qualquer RN. Fique com as habilidades que combinam com a unidade que você quer, como telemetria, drenos de tórax ou curativos a vácuo.",
    },
    {
      title: "Deixar de fora a liderança de plantão e a preceptoria",
      text: "Liderar o plantão, ser preceptora de estudantes e participar de uma comissão da unidade é liderança. Conta quando você se candidata a líder de plantão ou a uma unidade especializada, então dê uma linha a cada um.",
    },
    {
      title: "Dados de pacientes no currículo",
      text: "Nunca cite o nome de um paciente nem detalhes que permitam identificá-lo. Fale de grupos e números, como pacientes por plantão ou taxas de reinternação.",
    },
  ],
  faq: [
    {
      question: "O que um currículo de enfermeiro deve incluir?",
      answer:
        "Sua licença de RN e o estado, sua formação (ADN ou BSN), as unidades e especialidades em que trabalhou, sua carga de pacientes, seu sistema de EHR e certificações como BLS e ACLS.",
    },
    {
      question: "Como uma enfermeira recém-formada deve montar o currículo?",
      answer:
        "Comece pela formação, pelo resultado do NCLEX-RN ou a data da prova e pelos estágios clínicos com a unidade e as horas. Inclua qualquer trabalho como auxiliar ou técnica, porque mostra que você já conhece o dia a dia de um hospital.",
    },
    {
      question: "Devo listar uma licença do compacto (multiestadual)?",
      answer:
        "Sim. Escreva o estado que a emitiu e indique que é multiestadual. Vagas de enfermagem itinerante e de telessaúde costumam pedir. Confira as regras do Nurse Licensure Compact se mudar de estado, porque o seu estado de residência define qual licença você tem.",
    },
  ],
};

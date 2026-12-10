import type { ExampleWords } from "../../../examples";

export const registeredNurse: ExampleWords<"registered-nurse"> = {
  role: "Enfermero registrado",
  card: "Cuidado seguro en cifras: pacientes por turno, caídas, reingresos y la unidad detrás.",
  description:
    "Ejemplo de currículum de enfermería con cifras de pacientes por turno, caídas y educación al alta, y la licencia, el EHR y el BLS que piden las ofertas.",
  intro:
    "La mayoría de los currículums de enfermería enumeran las mismas tareas: valoraciones, medicamentos, registros. Quien contrata ya sabe lo que hace una enfermera registrada. Lo que busca es tu unidad, tu carga de pacientes, tu licencia y qué mejoró o se volvió más seguro mientras estabas ahí. Este ejemplo muestra cada una de esas cosas.",
  person:
    "Grace es inventada: una enfermera registrada con 7 años en una unidad médico-quirúrgica y en una unidad de cuidados intermedios en Omaha, hoy enfermera a cargo de turno. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de enfermera registrada",
    basics: {
      headline: "Enfermera registrada, BSN, PCCN",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Enfermera registrada con 7 años en cuidados médico-quirúrgicos e intermedios en un hospital de 300 camas, hoy a cargo del turno en una unidad de 32 camas. Conocida por turnos tranquilos, entregas de turno claras y pacientes que se van a casa entendiendo su plan de cuidados.",
    experience: [
      {
        title: "Enfermera a cargo de turno, unidad de cuidados intermedios",
        bullets: [
          "Coordiné turnos de 12 horas en una unidad de cuidados intermedios de 32 camas, asignando pacientes a 9 enfermeras y 4 auxiliares y manteniendo a cada paciente dentro de ratios seguros.",
          "Reduje las caídas de pacientes en la unidad de 11 al año a 4 con rondas cada hora y revisión de alarmas de cama en cada reunión de inicio de turno.",
          "Guié como preceptora a 14 enfermeras recién graduadas durante orientaciones de 12 semanas, y 13 seguían en la unidad después de su primer año.",
          "Lideré con otras 2 enfermeras un proyecto de entrega de turno junto a la cama que bajó los puntos omitidos en las auditorías de 22% a 6%.",
        ],
      },
      {
        title: "Enfermera de planta, unidad médico-quirúrgica",
        bullets: [
          "Atendí a 5 o 6 pacientes adultos por turno después de cirugía, administrando medicamentos intravenosos y manejando heridas, drenajes y planes de dolor.",
          "Escribí con la educadora de la unidad una hoja de alta de 1 página para pacientes con insuficiencia cardíaca, que ayudó a bajar los reingresos a 30 días de 19% a 13%.",
        ],
      },
      {
        title: "Estudiante de enfermería en prácticas pagadas",
        bullets: [
          "Tomé signos vitales y apoyé el cuidado diario de 20 residentes de larga estancia por turno, y avisé a la enfermera a cargo de 3 señales tempranas de sepsis.",
          "Ordené los cuartos de insumos de 2 pasillos con una lista de niveles mínimos, lo que redujo los viajes de fin de semana al almacén central de unos 8 a 2.",
        ],
      },
    ],
    education: [{ degree: "BSN", field: "Enfermería" }],
    skills: [
      {
        label: "Clínica",
        items: [
          "Valoración del paciente",
          "Administración de medicamentos",
          "Terapia intravenosa",
          "Cuidado de heridas",
          "Telemetría",
          "Educación al paciente",
        ],
      },
      { label: "Sistemas", items: ["Epic", "Pyxis", "Microsoft Office"] },
      {
        label: "Liderazgo",
        items: ["Enfermera a cargo de turno", "Preceptoría", "Asignación de personal"],
      },
    ],
    certifications: [
      { name: "Registered Nurse (RN), licencia multiestatal" },
      { name: "Progressive Care Certified Nurse (PCCN)" },
      { name: "BLS y ACLS Provider" },
    ],
  },
  lines: [
    {
      weak: "Responsable del cuidado de pacientes en una unidad con mucha carga.",
      strong:
        "Atendí a 5 o 6 pacientes adultos por turno después de cirugía, administrando medicamentos intravenosos y manejando heridas, drenajes y planes de dolor.",
    },
    {
      weak: "Ayudé a reducir las caídas en la unidad.",
      strong:
        "Reduje las caídas de pacientes en la unidad de 11 al año a 4 con rondas cada hora y revisión de alarmas de cama en cada reunión de inicio de turno.",
    },
    {
      weak: "Capacité a enfermeras nuevas.",
      strong:
        "Guié como preceptora a 14 enfermeras recién graduadas durante orientaciones de 12 semanas, y 13 seguían en la unidad después de su primer año.",
    },
  ],
  skills: [
    { label: "Cuidado clínico" },
    { label: "Registros y seguridad" },
    { label: "Licencias" },
  ],
  tips: [
    {
      title: "Nombra la unidad y la carga",
      text: "Médico-quirúrgica, UCI, cuidados intermedios, urgencias u obstetricia, el número de camas y cuántos pacientes atendías por turno. Una jefa de enfermería lee eso primero para ver si encajas en su piso.",
    },
    {
      title: "Pon tu licencia cerca del inicio",
      text: "Anota la licencia de RN con su estado, y di si es una licencia multiestatal del compacto. Agrega BLS, ACLS o PALS con el año, y cualquier certificación de especialidad como PCCN o CCRN.",
    },
    {
      title: "Muestra trabajo de calidad, no solo tareas",
      text: "Caídas, lesiones por presión, reingresos, auditorías de entrega de turno y encuestas de pacientes son la forma en que una unidad mide el cuidado. Si un proyecto tuyo movió alguna, da el antes y el después.",
    },
  ],
  mistakes: [
    {
      title: "Cada habilidad de la escuela de enfermería",
      text: "Tomar signos vitales y registrar se da por hecho en cualquier RN. Deja las habilidades que encajan con la unidad que buscas, como telemetría, sondas torácicas o terapia de heridas con presión negativa.",
    },
    {
      title: "Omitir el trabajo a cargo de turno y de preceptoría",
      text: "Llevar el turno, guiar a estudiantes y participar en un comité de la unidad es liderazgo. Cuenta cuando postulas a enfermera a cargo o a una unidad especializada, así que dale una línea a cada cosa.",
    },
    {
      title: "Datos de pacientes en la hoja",
      text: "Nunca nombres a un paciente ni des detalles que permitan identificarlo. Habla de grupos y cifras, como pacientes por turno o tasas de reingreso.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de enfermería?",
      answer:
        "Tu licencia de RN y su estado, tu título (ADN o BSN), las unidades y especialidades donde trabajaste, tu carga de pacientes, tu sistema de EHR y certificaciones como BLS y ACLS.",
    },
    {
      question: "¿Cómo escribe su currículum una enfermera recién graduada?",
      answer:
        "Empieza con tu título, tu resultado del NCLEX-RN o la fecha del examen, y tus rotaciones clínicas con la unidad y las horas. Agrega cualquier trabajo como auxiliar, estudiante en prácticas o técnico, porque muestra que ya conoces un piso de hospital.",
    },
    {
      question: "¿Debo poner una licencia del compacto (multiestatal)?",
      answer:
        "Sí. Escribe el estado que la emitió e indica que es multiestatal. Los empleos de enfermería itinerante y de telesalud suelen pedirla. Revisa las reglas del Nurse Licensure Compact si te mudas, porque tu estado de residencia decide qué licencia tienes.",
    },
  ],
};

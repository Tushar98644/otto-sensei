import type { ExampleWords } from "../../../examples";

export const medicalAssistant: ExampleWords<"medical-assistant"> = {
  role: "Asistente médico",
  card: "Pacientes preparados, muestras tomadas y agendas al día, en recepción y en consulta.",
  description:
    "Ejemplo de currículum de asistente médico con cifras de pacientes, extracciones y citas, y las habilidades de EHR, EKG y CMA que piden las clínicas.",
  intro:
    "Los asistentes médicos trabajan en los dos lados de una clínica: preparan pacientes, toman muestras de sangre y aplican inyecciones en consulta, y agendan citas y verifican seguros en recepción. Un currículum sólido dice qué lado conoces, cuántos pacientes al día atiendes y qué funcionó mejor gracias a ti.",
  person:
    "Alicia es inventada: una asistente médica certificada con 5 años en clínicas de medicina familiar y de atención de urgencias en Tucson. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de asistente médica",
    basics: {
      headline: "Asistente médica certificada (CMA)",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Asistente médica certificada con 5 años en medicina familiar y atención de urgencias, bilingüe en inglés y español. Mantiene los consultorios en movimiento, los expedientes completos y a los pacientes claros sobre el siguiente paso.",
    experience: [
      {
        title: "Asistente médica líder",
        bullets: [
          "Preparo de 28 a 32 pacientes al día para 2 médicos, con signos vitales, antecedentes y lista de medicamentos en eClinicalWorks antes de que entre el médico.",
          "Tomé muestras de sangre e hice pruebas rápidas a unos 25 pacientes al día, con solo 2 repeticiones en 6 meses tras revisar el orden de tubos y las etiquetas.",
          "Creé una lista de verificación previa a los chequeos anuales que subió la proporción de expedientes con exámenes preventivos al día de 61% a 84%.",
          "Capacité a 6 asistentes médicos nuevos en preparación de pacientes, inyecciones y EKG con un plan de acompañamiento de 3 semanas.",
        ],
      },
      {
        title: "Asistente médica",
        bullets: [
          "Realicé EKG de 12 derivaciones, pruebas de estreptococo e influenza y curaciones para hasta 60 pacientes sin cita por turno.",
          "Verifiqué el seguro de cada paciente en recepción los fines de semana, reduciendo los rechazos de reclamaciones por elegibilidad de 9% a 3%.",
        ],
      },
    ],
    education: [{ degree: "Diploma", field: "Asistencia médica" }],
    skills: [
      {
        label: "Clínica",
        items: [
          "Signos vitales",
          "Flebotomía",
          "Inyecciones",
          "EKG de 12 derivaciones",
          "Pruebas en el punto de atención",
        ],
      },
      {
        label: "Recepción",
        items: [
          "Agenda de citas",
          "Verificación de seguros",
          "Codificación ICD-10",
          "eClinicalWorks",
          "Epic",
        ],
      },
      { label: "Idiomas", items: ["Inglés", "Español"] },
    ],
    certifications: [{ name: "Certified Medical Assistant (CMA)" }, { name: "BLS Provider" }],
  },
  lines: [
    {
      weak: "Tomé signos vitales y preparé a los pacientes para el médico.",
      strong:
        "Preparo de 28 a 32 pacientes al día para 2 médicos, con signos vitales, antecedentes y lista de medicamentos en eClinicalWorks antes de que entre el médico.",
    },
    {
      weak: "Responsable de la verificación de seguros.",
      strong:
        "Verifiqué el seguro de cada paciente en recepción los fines de semana, reduciendo los rechazos de reclamaciones por elegibilidad de 9% a 3%.",
    },
    {
      weak: "Ayudé con la capacitación del personal nuevo.",
      strong:
        "Capacité a 6 asistentes médicos nuevos en preparación de pacientes, inyecciones y EKG con un plan de acompañamiento de 3 semanas.",
    },
  ],
  skills: [{ label: "Clínica" }, { label: "Recepción" }, { label: "Seguridad y privacidad" }],
  tips: [
    {
      title: "Di qué lado de la clínica conoces",
      text: "Consulta, recepción o ambos. Las clínicas suelen contratar para un lado, y un puesto mixto vale la pena nombrarlo claramente en el titular o en el resumen.",
    },
    {
      title: "Cuenta tu día",
      text: "Pacientes preparados, extracciones, EKG, inyecciones o llamadas al día. El volumen le dice a un gerente de consultorio que puedes seguir el ritmo de su agenda.",
    },
    {
      title: "Nombra el EHR",
      text: "Epic, eClinicalWorks, athenahealth u otro sistema. Aprender un EHR nuevo lleva tiempo, así que quien contrata busca que coincida.",
    },
  ],
  mistakes: [
    {
      title: "Omitir los datos de la certificación",
      text: "Escribe el nombre completo y la entidad que la otorgó, como CMA (AAMA), RMA (AMT) o CCMA (NHA), con el año. Muchos empleadores piden una aunque el estado no la exija.",
    },
    {
      title: "Tareas clínicas sin contexto",
      text: "Tomar muestras en una clínica de urgencias llena no es lo mismo que en un consultorio de especialidad tranquilo. Nombra el tipo de clínica y cuántos pacientes atendías.",
    },
    {
      title: "Esconder un segundo idioma",
      text: "Un asistente médico que puede atender pacientes en español, vietnamita u otro idioma es muy buscado en muchas clínicas. Ponlo en tu resumen y en tus habilidades.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de asistente médico?",
      answer:
        "Tu certificación, tu programa de formación, los tipos de clínica donde trabajaste, pacientes por día, habilidades clínicas como extracciones y EKG, habilidades de recepción y tu EHR.",
    },
    {
      question: "¿Los asistentes médicos necesitan una certificación?",
      answer:
        "La mayoría de los estados no otorgan licencia a los asistentes médicos, pero muchos empleadores prefieren o exigen una certificación como CMA, RMA o CCMA. Algunos estados limitan tareas como inyecciones o radiografías a quien tenga cierta formación, así que revisa las reglas de tu estado.",
    },
    {
      question: "¿Cómo escribo un currículum de asistente médico sin experiencia?",
      answer:
        "Empieza con tu programa y sus prácticas: la clínica, las horas y las habilidades que practicaste con pacientes reales. Agrega cualquier trabajo de atención al cliente o de recepción, porque las clínicas lo valoran.",
    },
  ],
};

import type { ExampleWords } from "../../../examples";

export const socialWorker: ExampleWords<"social-worker"> = {
  role: "Trabajador social",
  card: "Casos, altas seguras y trabajo en crisis, del piso de hospital a la clínica.",
  description:
    "Ejemplo de currículum de trabajo social con cifras de casos, altas y trabajo en crisis, y la licencia LCSW y la gestión de casos que piden las ofertas.",
  intro:
    "Los currículums de trabajo social suelen leerse como una lista de tareas: evaluaciones, derivaciones, notas de caso. Quien contrata quiere el tamaño de tu carga de casos, las personas a las que atendiste y qué cambió para ellas. Este ejemplo sigue a una trabajadora social de hospital desde su maestría hasta la licencia LCSW.",
  person:
    "Lauren es inventada: una trabajadora social clínica con licencia, con 8 años en una agencia comunitaria y un hospital en Richmond. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de trabajadora social",
    basics: {
      headline: "Trabajadora social médica, LCSW",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Trabajadora social clínica con licencia y 8 años en entornos comunitarios y hospitalarios; hoy trabaja en un piso de medicina y oncología. Planifica altas seguras, acompaña a familias en crisis y sabe qué servicios locales sí contestan el teléfono.",
    experience: [
      {
        title: "Trabajadora social médica, LCSW",
        bullets: [
          "Llevé una carga de 18 a 22 pacientes en 2 unidades de medicina y oncología, y completé cada evaluación psicosocial en menos de 24 horas desde la derivación.",
          "Planifiqué el alta de unos 60 pacientes al mes con enfermería y gestión de casos, reduciendo el retraso promedio por ubicación de 3.1 días a 1.8.",
          "Dirigí la intervención en crisis con pacientes y familias tras diagnósticos de cáncer o fallecimientos, con unas 15 visitas de crisis al mes.",
          "Armé una lista compartida de 120 programas locales de vivienda, transporte y alimentos con contactos actualizados, que hoy usan los 9 trabajadores sociales del hospital.",
        ],
      },
      {
        title: "Gestora de casos, LMSW",
        bullets: [
          "Gestioné una carga de 35 adultos con enfermedad mental grave, usando la entrevista motivacional para subir la asistencia a citas de 58% a 79%.",
          "Ubiqué a 26 clientes en vivienda estable en 2 años creando vínculos con 4 propietarios locales y un programa de ayuda para el alquiler.",
        ],
      },
    ],
    education: [
      { degree: "MSW", field: "Trabajo social" },
      { degree: "BSW", field: "Trabajo social" },
    ],
    skills: [
      {
        label: "Práctica",
        items: [
          "Evaluación psicosocial",
          "Planificación del alta",
          "Intervención en crisis",
          "Entrevista motivacional",
          "Atención informada sobre el trauma",
          "Planificación anticipada de cuidados",
        ],
      },
      { label: "Sistemas", items: ["Epic", "Microsoft Office"] },
    ],
    certifications: [{ name: "Licensed Clinical Social Worker (LCSW)" }],
  },
  lines: [
    {
      weak: "Responsable de la planificación del alta.",
      strong:
        "Planifiqué el alta de unos 60 pacientes al mes con enfermería y gestión de casos, reduciendo el retraso promedio por ubicación de 3.1 días a 1.8.",
    },
    {
      weak: "Estuve a cargo de una carga de casos.",
      strong:
        "Gestioné una carga de 35 adultos con enfermedad mental grave, usando la entrevista motivacional para subir la asistencia a citas de 58% a 79%.",
    },
    {
      weak: "Ayudé a los clientes a encontrar vivienda.",
      strong:
        "Ubiqué a 26 clientes en vivienda estable en 2 años creando vínculos con 4 propietarios locales y un programa de ayuda para el alquiler.",
    },
  ],
  skills: [{ label: "Práctica" }, { label: "Licencias" }, { label: "Registros" }],
  tips: [
    {
      title: "Da tu carga de casos y tu población",
      text: "Cuántos clientes o pacientes a la vez, y quiénes eran: adultos mayores, niños y familias, personas con enfermedad mental grave, pacientes de hospital. Esos dos datos te ubican rápido.",
    },
    {
      title: "Escribe tu licencia completa",
      text: "Anota la licencia (LMSW, LCSW o el título de tu estado) con su estado y año. Si estás trabajando para la licencia clínica, dilo y cuántas horas supervisadas llevas.",
    },
    {
      title: "Muestra resultados, no solo contactos",
      text: "Altas sin retraso, ubicaciones en vivienda, citas cumplidas o menos reingresos muestran lo que cambió tu trabajo. Elige los que mide tu entorno.",
    },
  ],
  mistakes: [
    {
      title: "Escribir como en una nota de caso",
      text: "La jerga clínica y las listas largas de procesos cuestan de leer. Usa palabras simples y un resultado por línea.",
    },
    {
      title: "Datos de clientes en la hoja",
      text: "Nunca incluyas nombres ni historias que permitan identificar a un cliente. Usa cifras y grupos, como 35 adultos con enfermedad mental grave.",
    },
    {
      title: "Omitir las prácticas de campo",
      text: "Al inicio de tu carrera, las prácticas de campo del MSW y del BSW son trabajo social real. Anota la agencia, las horas y la población que atendiste.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de trabajo social?",
      answer:
        "Tu título (BSW o MSW), tu licencia y su estado, tus entornos y poblaciones, el tamaño de tu carga de casos, los métodos que usas, como la entrevista motivacional, y resultados en cifras.",
    },
    {
      question: "¿Cuál es la diferencia entre una LMSW y una LCSW?",
      answer:
        "En muchos estados la LMSW es la licencia que puedes obtener después de un MSW y el examen de maestría de ASWB. La LCSW suele exigir horas clínicas supervisadas y el examen clínico de ASWB, y permite ejercer trabajo clínico de forma independiente. Los títulos y las reglas cambian, así que revisa la junta de tu estado.",
    },
    {
      question: "¿Cómo pongo las prácticas de campo?",
      answer:
        "Trata cada una como un empleo: la agencia, tu rol, las fechas y las horas. Agrega 2 líneas sobre los clientes con quienes trabajaste y lo que hiciste.",
    },
  ],
};

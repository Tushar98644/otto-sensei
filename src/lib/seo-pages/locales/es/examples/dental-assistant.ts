import type { ExampleWords } from "../../../examples";

export const dentalAssistant: ExampleWords<"dental-assistant"> = {
  role: "Asistente dental",
  card: "Trabajo en el sillón, radiografías y esterilización que mantienen la agenda dental a tiempo.",
  description:
    "Ejemplo de currículum de asistente dental con cifras de trabajo en el sillón, radiografías y esterilización, y el RDA y Dentrix que piden las ofertas.",
  intro:
    "Los dentistas contratan asistentes que hacen que el día funcione: consultorios listos a tiempo, radiografías bien a la primera, instrumental preparado y pacientes tranquilos. Este ejemplo muestra ese trabajo en pacientes al día, repeticiones de radiografías y minutos ganados entre citas.",
  person:
    "Kayla es inventada: una asistente dental registrada con 5 años en una clínica de odontología general y un consultorio de odontopediatría en Fresno. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de asistente dental",
    basics: {
      headline: "Asistente dental registrada (RDA)",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Asistente dental registrada con 5 años en odontología general y pediátrica. Mantiene el sillón listo, las radiografías claras y a los pacientes nerviosos en calma, para que el dentista cumpla su agenda.",
    experience: [
      {
        title: "Asistente dental registrada",
        bullets: [
          "Instrumenté en el sillón para 2 dentistas con 14 a 18 pacientes al día, desde resinas y coronas hasta extracciones y endodoncias.",
          "Tomé radiografías de aleta de mordida, periapicales y panorámicas a unos 20 pacientes al día, con menos de 3% de repeticiones en las revisiones mensuales.",
          "Organicé con otras 3 asistentes una rutina de bandejas y cambio de consultorio que bajó el tiempo entre pacientes de 15 minutos a 9.",
          "Dirigí el área de esterilización y las pruebas de esporas semanales, sin pruebas fallidas ni observaciones en 2 auditorías externas de control de infecciones.",
        ],
      },
      {
        title: "Asistente dental",
        bullets: [
          "Preparé consultorios y asistí en 20 a 25 niños al día con la técnica decir-mostrar-hacer, lo que bajó las consultas interrumpidas de unas 6 a la semana a 2.",
          "Pasé 1,800 expedientes en papel a Dentrix en 4 meses, para que recepción encontrara cualquier registro en menos de un minuto.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Asistencia dental" }],
    skills: [
      {
        label: "Clínica",
        items: [
          "Odontología a cuatro manos",
          "Radiografías dentales",
          "Pulido coronal",
          "Selladores",
          "Impresiones",
          "Esterilización",
        ],
      },
      { label: "Software", items: ["Dentrix", "Dexis", "Microsoft Office"] },
      { label: "Idiomas", items: ["Inglés", "Español"] },
    ],
    certifications: [{ name: "Registered Dental Assistant (RDA)" }, { name: "BLS Provider" }],
  },
  lines: [
    {
      weak: "Ayudé al dentista con los procedimientos.",
      strong:
        "Instrumenté en el sillón para 2 dentistas con 14 a 18 pacientes al día, desde resinas y coronas hasta extracciones y endodoncias.",
    },
    {
      weak: "Responsable de tomar radiografías.",
      strong:
        "Tomé radiografías de aleta de mordida, periapicales y panorámicas a unos 20 pacientes al día, con menos de 3% de repeticiones en las revisiones mensuales.",
    },
    {
      weak: "Me encargué de la esterilización del instrumental.",
      strong:
        "Dirigí el área de esterilización y las pruebas de esporas semanales, sin pruebas fallidas ni observaciones en 2 auditorías externas de control de infecciones.",
    },
  ],
  skills: [{ label: "En el sillón" }, { label: "Oficina" }, { label: "Seguridad" }],
  tips: [
    {
      title: "Pon primero tu credencial estatal",
      text: "Las reglas para asistentes dentales cambian mucho según el estado. Algunos estados registran o dan licencia a los asistentes, y la mayoría pide un curso o examen antes de tomar radiografías. Anota lo que tienes con su estado y año.",
    },
    {
      title: "Nombra los procedimientos en los que asistes",
      text: "Odontología general, pediátrica, cirugía oral, ortodoncia o endodoncia. Un consultorio de especialidad quiere ver que ya conoces sus bandejas y sus pasos.",
    },
    {
      title: "Muestra que mantienes el día a tiempo",
      text: "Pacientes al día, tiempo de cambio de consultorio y repeticiones de radiografías son las cifras que un dentista nota. Úsalas en tus líneas.",
    },
  ],
  mistakes: [
    {
      title: "Enumerar tareas que cualquiera adivinaría",
      text: "“Limpié consultorios y pasé instrumental” no dice nada nuevo. Di cuántos pacientes, qué procedimientos y qué hiciste más rápido o más seguro.",
    },
    {
      title: "Omitir las funciones ampliadas",
      text: "El pulido coronal, los selladores y otras funciones ampliadas solo se permiten con el permiso o la formación estatal correspondiente. Si las tienes, anótalas con claridad, porque amplían lo que un consultorio puede encargarte.",
    },
    {
      title: "Olvidar el software",
      text: "Dentrix, Eaglesoft, Open Dental o Dexis se usan a diario para expedientes e imágenes. Que coincida le ahorra capacitación a un consultorio, así que anota el tuyo.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de asistente dental?",
      answer:
        "Tu credencial estatal (como un RDA, un permiso de radiografía o la CDA de DANB), los tipos de consultorio donde trabajaste, los procedimientos en los que asistes, el trabajo de radiografías y esterilización, y tu software de consultorio.",
    },
    {
      question: "¿Cuál es la diferencia entre un RDA y una CDA?",
      answer:
        "El RDA (registered dental assistant) es una credencial que emiten algunos estados. La CDA (Certified Dental Assistant) es una certificación nacional de DANB. Algunos estados aceptan la CDA para sus propias reglas, así que revisa la junta dental de tu estado.",
    },
    {
      question: "¿Cómo escribo un currículum de asistente dental sin experiencia?",
      answer:
        "Empieza con tu programa de formación, sus horas de prácticas y el consultorio donde las hiciste, más cualquier curso de radiografía y tu tarjeta de RCP. Agrega trabajo de atención al cliente, porque calmar a los pacientes es parte del trabajo.",
    },
  ],
};

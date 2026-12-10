import type { ExampleWords } from "../../../examples";

export const electrician: ExampleWords<"electrician"> = {
  role: "Electricista",
  card: "Obras cableadas, inspecciones aprobadas y paradas reducidas, de aprendiz a oficial.",
  description:
    "Ejemplo de currículum de electricista: obras comerciales, inspecciones y paradas de planta en cifras, y las habilidades de NEC, PLC y seguridad que piden.",
  intro:
    "La mayoría de los currículums de electricista dicen lo mismo: instalé cableado, leí planos, cumplí el código. Un capataz que contrata para la próxima obra quiere saber qué tipo de trabajo llevaste, de qué tamaño era y si pasó la inspección. Este ejemplo cuenta las obras, las inspecciones y las paradas.",
  person:
    "Tyler es inventado: un electricista oficial con licencia y 10 años, de aprendiz en obras comerciales a mantenimiento de planta en Fort Worth. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de electricista",
    basics: {
      headline: "Electricista oficial (journeyman), comercial e industrial",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Electricista oficial con licencia y 10 años en construcción comercial y mantenimiento de planta. Lee los planos, cablea según el NEC que exige la ciudad y mantiene las líneas de producción en marcha con menos paradas imprevistas.",
    experience: [
      {
        title: "Electricista de mantenimiento",
        bullets: [
          "Reduje las paradas eléctricas no planificadas en 14 líneas de moldeo de 31 horas por trimestre a 12 sumando termografías y revisiones de motores al plan de mantenimiento preventivo.",
          "Recableé controles de motores y cambié 22 arrancadores gastados por variadores de frecuencia, con lo que bajó un 18% el consumo de energía de las bombas de enfriamiento.",
          "Rastreé una falla recurrente del PLC hasta una tierra floja en un tablero de campo y eliminé 40 disparos falsos al mes en la línea de empaque.",
          "Capacité a 6 operadores en bloqueo y etiquetado para trabajos eléctricos, sin ninguna lesión registrable en 3 años.",
        ],
      },
      {
        title: "Electricista oficial",
        bullets: [
          "Dirigí una cuadrilla de 4 en el cableado de un edificio médico de 3 pisos y 60,000 pies cuadrados, y aprobamos cada inspección municipal en la primera visita.",
          "Doblé e instalé 9,000 pies de tubería EMT y rígida para el acondicionamiento de un almacén, y terminé 6 días antes del cronograma.",
        ],
      },
      {
        title: "Aprendiz de electricista",
        bullets: [
          "Sumé 8,000 horas supervisadas en 25 obras de comercios y oficinas, desde la instalación inicial hasta las conexiones de tableros.",
          "Tendí y etiqueté 300 circuitos para la renovación de una escuela, lo que permitió a la cuadrilla terminar los acabados 2 días antes.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Tecnología eléctrica" }],
    skills: [
      {
        label: "Electricidad",
        items: [
          "NEC",
          "Lectura de planos",
          "Doblado de tubería",
          "Control de motores",
          "Variadores de frecuencia",
          "PLC",
        ],
      },
      {
        label: "Mantenimiento y seguridad",
        items: [
          "Mantenimiento preventivo",
          "Termografía",
          "Bloqueo y etiquetado (LOTO)",
          "OSHA 30",
        ],
      },
    ],
    certifications: [
      { name: "Licencia de electricista oficial (Journeyman Electrician License)" },
      { name: "OSHA 30 horas, construcción" },
    ],
  },
  lines: [
    {
      weak: "Responsable del mantenimiento eléctrico de la planta.",
      strong:
        "Reduje las paradas eléctricas no planificadas en 14 líneas de moldeo de 31 horas por trimestre a 12 sumando termografías y revisiones de motores al plan de mantenimiento preventivo.",
    },
    {
      weak: "Instalé cableado y tubería en obras comerciales.",
      strong:
        "Dirigí una cuadrilla de 4 en el cableado de un edificio médico de 3 pisos y 60,000 pies cuadrados, y aprobamos cada inspección municipal en la primera visita.",
    },
    {
      weak: "Ayudé a resolver problemas de PLC.",
      strong:
        "Rastreé una falla recurrente del PLC hasta una tierra floja en un tablero de campo y eliminé 40 disparos falsos al mes en la línea de empaque.",
    },
  ],
  skills: [
    { label: "Código y planos" },
    { label: "Controles" },
    { label: "Seguridad y mantenimiento" },
  ],
  tips: [
    {
      title: "Di qué tipo de trabajo hiciste",
      text: "El trabajo residencial, el comercial y el industrial piden habilidades distintas. Nombra los tipos de edificio, los voltajes y los sistemas, como alarmas contra incendio, control de motores o cambios de acometida.",
    },
    {
      title: "Pon la licencia cerca del inicio",
      text: "Anota tu licencia con su estado y su año. La mayoría de los estados otorgan licencias a los electricistas, pero algunos lo dejan a las ciudades, así que escribe la licencia exacta y quién la emitió. Si todavía eres aprendiz, da tus horas hasta ahora.",
    },
    {
      title: "Cuenta obras, inspecciones y paradas",
      text: "Pies cuadrados cableados, tamaño de la cuadrilla, inspecciones aprobadas en la primera visita y paradas antes y después. Esas son las cifras que revisa un capataz o un gerente de planta.",
    },
  ],
  mistakes: [
    {
      title: "Una lista de tareas del oficio",
      text: "“Instalé tomacorrientes, tendí cable, leí planos” describe a cualquier electricista. Elige las obras de las que estás orgulloso y di qué tan grandes eran y cómo terminaron.",
    },
    {
      title: "Omitir la seguridad",
      text: "A los contratistas y a las plantas les importa el historial de seguridad. Agrega tu tarjeta OSHA, tu capacitación en bloqueo y etiquetado, y cualquier periodo de trabajo sin lesiones.",
    },
    {
      title: "Esconder el aprendizaje",
      text: "Tus años de aprendiz son experiencia real. Ponlos como un empleo, con las horas que sumaste y el trabajo que hiciste, no solo como una línea en educación.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de electricista?",
      answer:
        "Tu licencia y tu estado, el tipo de trabajo que has hecho, las obras o sistemas que mejor dominas, tu capacitación en seguridad y cifras de tamaño de obra, tamaño de cuadrilla e inspecciones.",
    },
    {
      question: "¿Debo mencionar la edición del NEC con la que trabajo?",
      answer:
        "Puede ayudar. Los estados y las ciudades adoptan distintas ediciones del NEC, a menudo con cambios locales, así que decir que trabajas con la edición de tu zona muestra que estás al día con los cambios del código.",
    },
    {
      question: "¿Cómo paso de la construcción a un puesto de electricista de mantenimiento?",
      answer:
        "Empieza por la búsqueda de fallas: motores, controles, PLC y las averías que has resuelto. Las plantas buscan a alguien que encuentre un problema rápido y mantenga una línea en marcha, así que pon esas líneas primero.",
    },
  ],
};

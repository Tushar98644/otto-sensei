import type { ExampleWords } from "../../../examples";

export const civilEngineer: ExampleWords<"civil-engineer"> = {
  role: "Ingeniero civil",
  card: "Planos aprobados, presupuestos cumplidos e inundaciones modeladas, de la obra a la licencia PE.",
  description:
    "Ejemplo de currículum de ingeniero civil: diseño de sitios, drenaje y presupuestos en cifras, y las habilidades de Civil 3D, HEC-RAS y P6 que piden.",
  intro:
    "Los currículums de ingeniería civil suelen enumerar tipos de proyecto: nivelación, drenaje, calles. Quien contrata en una firma o en una agencia también quiere saber qué tan grandes eran los proyectos, cómo pasaron la revisión y si se mantuvieron en presupuesto. Este ejemplo da a cada proyecto un tamaño, un resultado de revisión y un costo.",
  person:
    "Rafael es inventado: un ingeniero civil con licencia y 8 años, primero como ingeniero de proyecto para un contratista de carreteras y luego en diseño de sitios en una consultora de Stockton. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de ingeniero civil",
    basics: {
      headline: "Ingeniero civil, PE",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Ingeniero civil con licencia y 8 años en desarrollo de sitios y obras viales, de la ingeniería en obra al diseño. Hace planos limpios en Civil 3D, modela el drenaje en HEC-RAS y mantiene los proyectos dentro de sus honorarios y su cronograma.",
    experience: [
      {
        title: "Ingeniero civil",
        bullets: [
          "Diseñé planos de nivelación, drenaje pluvial y calles en Civil 3D para 14 sitios residenciales y escolares, y 12 obtuvieron la aprobación del condado en la primera revisión.",
          "Modelé el cruce de un arroyo en HEC-RAS y redimensioné la alcantarilla, lo que dejó 2 calles fuera de la crecida de 100 años y ahorró USD 380,000 frente al primer concepto.",
          "Bajé los comentarios de revisión por entrega de 35 a 12 con una lista de control de calidad para planos y cálculos que hoy usan 9 ingenieros.",
          "Administré honorarios de diseño de hasta USD 600,000 por proyecto y cerré 10 de 11 proyectos dentro del presupuesto.",
        ],
      },
      {
        title: "Ingeniero de proyecto",
        bullets: [
          "Controlé el cronograma de USD 25 M en obras viales y de servicios en Primavera P6, y terminamos la ampliación de 2 millas de una vía 3 semanas antes.",
          "Resolví 300 RFI y entregas técnicas con los diseñadores, con un tiempo promedio de respuesta menor a 5 días.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Ingeniería civil" }],
    skills: [
      {
        label: "Diseño",
        items: [
          "Civil 3D",
          "AutoCAD",
          "HEC-RAS",
          "Nivelación y drenaje",
          "Diseño de aguas pluviales",
        ],
      },
      {
        label: "Ejecución de proyectos",
        items: [
          "Primavera P6",
          "Microsoft Project",
          "RFI y entregas técnicas",
          "Estimación de costos",
        ],
      },
      { label: "Cartografía", items: ["GIS", "Bluebeam"] },
    ],
    certifications: [{ name: "Professional Engineer (PE), civil" }],
  },
  lines: [
    {
      weak: "Responsable de los planos de nivelación y drenaje.",
      strong:
        "Diseñé planos de nivelación, drenaje pluvial y calles en Civil 3D para 14 sitios residenciales y escolares, y 12 obtuvieron la aprobación del condado en la primera revisión.",
    },
    {
      weak: "Participé en el diseño de una alcantarilla.",
      strong:
        "Modelé el cruce de un arroyo en HEC-RAS y redimensioné la alcantarilla, lo que dejó 2 calles fuera de la crecida de 100 años y ahorró USD 380,000 frente al primer concepto.",
    },
    {
      weak: "Manejé RFI y entregas técnicas.",
      strong:
        "Resolví 300 RFI y entregas técnicas con los diseñadores, con un tiempo promedio de respuesta menor a 5 días.",
    },
  ],
  skills: [
    { label: "Diseño" },
    { label: "Herramientas de proyecto" },
    { label: "Modelos de edificación" },
  ],
  tips: [
    {
      title: "Dale tamaño a cada proyecto",
      text: "Acres, millas, área construida o costo de obra. Así quien lee distingue un estacionamiento de un intercambio vial de un vistazo.",
    },
    {
      title: "Muestra cómo pasaron la revisión tus planos",
      text: "A las agencias y a las firmas les importa cuántas rondas de revisión necesitó un juego de planos. Las aprobaciones en la primera revisión y los pocos comentarios muestran que tus planos están limpios.",
    },
    {
      title: "Escribe la licencia como la escribe la junta",
      text: "Pon PE después de tu nombre y anota la licencia con su estado y su año. Si aprobaste el examen FE pero aún no tienes licencia, pon EIT o EI, el término que use tu estado.",
    },
  ],
  mistakes: [
    {
      title: "Listas de proyectos sin tu papel",
      text: "Una lista de nombres de proyecto no dice qué hiciste en ellos. En cada uno, di si lo diseñaste, revisaste, administraste o construiste.",
    },
    {
      title: "Omitir honorarios y cronograma",
      text: "Las consultoras viven de honorarios y horas. Si mantuviste proyectos en presupuesto o antes de plazo, da las cifras.",
    },
    {
      title: "Esconder el trabajo en obra",
      text: "El tiempo en obra como ingeniero de proyecto o de campo es una ventaja en diseño. Déjalo en la página con los RFI, las inspecciones o los cronogramas que manejaste.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de ingeniero civil?",
      answer:
        "Tu estatus de PE o EIT, los tipos y tamaños de proyecto en los que trabajaste, tu papel en cada uno, las herramientas de diseño y planificación que usaste, y resultados como rondas de revisión, presupuesto y plazos.",
    },
    {
      question: "¿Necesito la licencia PE para postularme a empleos de ingeniería civil?",
      answer:
        "No para puestos de entrada, que suelen pedir el EIT o el plan de presentar el examen FE. Los puestos sénior que firman y sellan planos necesitan la licencia PE en el estado donde se hace la obra.",
    },
    {
      question: "¿Debo separar la experiencia en diseño y en construcción?",
      answer:
        "Mantén cada empleo en orden, pero haz que las viñetas encajen con el puesto que buscas. Para diseño, empieza con planos y modelos; para construcción, con cronogramas, RFI y trabajo en obra.",
    },
  ],
};

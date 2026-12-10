import type { ExampleWords } from "../../../examples";

export const truckDriver: ExampleWords<"truck-driver"> = {
  role: "Conductor de camión",
  card: "Millas, entregas a tiempo y un historial limpio, de reparto local a Clase A regional.",
  description:
    "Ejemplo de currículum de conductor de camión: millas, entregas a tiempo y seguridad, y la CDL, los endosos y las normas DOT que piden las ofertas.",
  intro:
    "Las transportistas contratan conductores por unos pocos datos: clase de licencia y endosos, años y millas, tipo de carga y rutas, y un historial limpio. Un currículum de conductor que da esos datos de entrada le ahorra una llamada al reclutador. Este ejemplo va del reparto local con Clase B a la carga regional con Clase A.",
  person:
    "Curtis es inventado: un conductor con CDL Clase A y 8 años en reparto local y carga regional, con base en Toledo. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de conductor de camión",
    basics: {
      headline: "Conductor con CDL Clase A, endosos de materiales peligrosos y tanque",
    },
    summary:
      "Conductor con CDL Clase A, 8 años y 650,000 millas en reparto local y carga seca regional. Planea cada viaje según los límites de horas de servicio, inspecciona cada carga y mantiene un historial limpio.",
    experience: [
      {
        title: "Conductor con CDL Clase A, regional",
        bullets: [
          "Manejo de 2,300 a 2,600 millas por semana en rutas regionales de caja seca por 5 estados del Medio Oeste, en casa cada fin de semana.",
          "Entregué a tiempo el 98.6% de las cargas en 2 años planeando antes de cada viaje las paradas de combustible y descanso según los límites de horas de servicio.",
          "Recorrí 560,000 millas sin accidentes ni infracciones de tránsito, con una inspección completa antes y después de cada jornada.",
          "Subí el rendimiento de combustible de 6.9 a 7.6 millas por galón reduciendo el tiempo en ralentí y usando el control de crucero en carretera abierta.",
        ],
      },
      {
        title: "Conductor de reparto local, Clase B",
        bullets: [
          "Cubrí de 12 a 18 paradas al día en un camión rígido Clase B, entregando electrodomésticos y muebles con reclamos por daños de menos del 0.5% de los pedidos.",
          "Capacité a 4 conductores nuevos en seguridad con la plataforma elevadora y en la papelería de entrega, y ninguno tuvo reclamos por daños en su primer mes.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Capacitación para CDL Clase A" }],
    skills: [
      {
        label: "Manejo",
        items: [
          "Manejo defensivo",
          "Inspecciones previas al viaje",
          "Planeación de viajes",
          "Maniobras de reversa y atraque",
        ],
      },
      {
        label: "Cumplimiento",
        items: [
          "Normas DOT",
          "Horas de servicio",
          "Registros electrónicos (ELD)",
          "Materiales peligrosos",
        ],
      },
      { label: "Carga", items: ["Caja seca", "Tanque", "Entregas con plataforma elevadora"] },
    ],
    certifications: [
      { name: "Licencia de conducir comercial (CDL) Clase A, con endosos H y N" },
      { name: "Certificado médico DOT" },
    ],
  },
  lines: [
    {
      weak: "Responsable de entregar la carga a tiempo.",
      strong:
        "Entregué a tiempo el 98.6% de las cargas en 2 años planeando antes de cada viaje las paradas de combustible y descanso según los límites de horas de servicio.",
    },
    {
      weak: "Estuve a cargo del combustible y la planeación de rutas.",
      strong:
        "Subí el rendimiento de combustible de 6.9 a 7.6 millas por galón reduciendo el tiempo en ralentí y usando el control de crucero en carretera abierta.",
    },
    {
      weak: "Me encargué de las entregas locales.",
      strong:
        "Cubrí de 12 a 18 paradas al día en un camión rígido Clase B, entregando electrodomésticos y muebles con reclamos por daños de menos del 0.5% de los pedidos.",
    },
  ],
  skills: [{ label: "Licencia" }, { label: "Manejo y seguridad" }, { label: "Carga" }],
  tips: [
    {
      title: "Pon la licencia y los endosos arriba",
      text: "Clase, endosos como H, N, T o X, y cualquier restricción. Los reclutadores filtran primero por esto, así que ponlo en tu titular además de en la sección de licencias.",
    },
    {
      title: "Da tus millas y tu historial de seguridad",
      text: "Millas recorridas, años sin accidentes, porcentaje de entregas a tiempo, inspecciones en carretera limpias. Las transportistas revisan tu historial de manejo de todos modos, así que deja que el currículum lo cuente primero.",
    },
    {
      title: "Di el tipo de carga y las rutas",
      text: "Caja seca, refrigerada, plataforma o tanque; local, regional o de larga distancia. Ajústate a la oferta: un puesto regional de refrigerado quiere ver experiencia regional en refrigerado.",
    },
  ],
  mistakes: [
    {
      title: "“Conductor seguro y confiable”",
      text: "Todos los conductores lo escriben. Las millas sin accidentes y el porcentaje de entregas a tiempo lo demuestran.",
    },
    {
      title: "Huecos sin explicación",
      text: "Las transportistas revisan con cuidado los huecos entre trabajos de manejo. Una línea corta, como capacitación, licencia familiar o un trabajo local sin manejo, responde la pregunta.",
    },
    {
      title: "Anotar un certificado médico vencido",
      text: "El certificado médico DOT dura hasta 2 años, y a algunos conductores se lo dan por menos tiempo. Mantenlo vigente y anota la fecha de vencimiento si la oferta la pide.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de conductor de camión?",
      answer:
        "La clase de tu CDL y tus endosos, años y millas, tipos de carga y de ruta, tu historial de puntualidad y seguridad, y el estado de tu certificado médico DOT.",
    },
    {
      question: "¿Qué necesito para sacar una CDL Clase A?",
      answer:
        "En Estados Unidos: un permiso de aprendiz comercial, la capacitación para conductores principiantes con un proveedor inscrito en el registro de la FMCSA, un certificado médico DOT y aprobar el examen práctico. La mayoría de los estados otorgan la licencia desde los 18 años para manejar dentro del estado, pero para cruzar a otros estados necesitas tener 21.",
    },
    {
      question: "¿Debo anotar todas las transportistas para las que he manejado?",
      answer:
        "Las solicitudes de las transportistas piden hasta 10 años de trabajo de manejo comercial, así que tu currículum debe coincidir con esa lista. Si se alarga, agrupa los trabajos cortos en una sola línea.",
    },
  ],
};

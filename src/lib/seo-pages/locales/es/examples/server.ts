import type { ExampleWords } from "../../../examples";

export const server: ExampleWords<"server"> = {
  role: "Mesero",
  card: "Cubiertos, ticket promedio y eventos privados, de una cafetería a un bistró concurrido.",
  description:
    "Ejemplo de currículum de mesero: cubiertos, ticket promedio y eventos, y las habilidades de servicio y seguridad alimentaria que piden las ofertas.",
  intro:
    "Los gerentes de restaurante contratan meseros por tres cosas: cuántas mesas pueden llevar, cómo venden y cómo cuidan la seguridad y la satisfacción de los comensales. Un currículum de mesero que pone cifras a cada una se lee como un buen reporte de turno. Este ejemplo va de una cafetería de desayunos a un bistró de servicio completo.",
  person:
    "Tessa es inventada: una mesera con 6 años en una cafetería y en un bistró de 140 lugares en Oakland. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de mesera",
    basics: {
      headline: "Mesera de restaurante",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Mesera con 6 años en restaurantes de alto volumen; hoy trabaja en un bistró de 140 lugares con barra completa. Mantiene en movimiento una sección grande, vende el menú con cuidado y se toma en serio las alergias y el servicio de alcohol.",
    experience: [
      {
        title: "Mesera",
        bullets: [
          "Atiendo de 6 a 8 mesas por turno en un comedor de 140 lugares, con un promedio de 55 cubiertos los viernes y sábados por la noche.",
          "Subí el ticket promedio de USD 38 a USD 46 por comensal sugiriendo maridajes de vino y los especiales del chef.",
          "Coordiné 12 eventos privados de 20 a 60 invitados, desde armar el menú con el chef hasta la cuenta final.",
          "Capacité a 7 meseros nuevos en Toast, la carta de vinos y los protocolos de alergias, sin ningún error de alergias en su primer mes.",
        ],
      },
      {
        title: "Mesera",
        bullets: [
          "Cubrí una sección de 7 mesas en la hora pico del desayuno de fin de semana, con mesas rotando en unos 40 minutos y una calificación de 4.8 en encuestas.",
          "Abrí la cafetería 3 mañanas por semana y dejé listos 60 lugares y la estación de café antes de la apertura de las 6 a. m.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Administración hotelera y de restaurantes" }],
    skills: [
      {
        label: "Servicio",
        items: [
          "Atención al cliente",
          "Ventas sugeridas",
          "Maridaje de vinos",
          "Protocolos de alergias",
        ],
      },
      { label: "Caja", items: ["Toast", "Punto de venta", "Manejo de efectivo"] },
      { label: "Seguridad", items: ["Seguridad alimentaria", "Servicio responsable de alcohol"] },
    ],
    certifications: [
      { name: "California Food Handler Card" },
      { name: "Responsible Beverage Service (RBS) Certification" },
    ],
  },
  lines: [
    {
      weak: "Responsable de atender mesas en un restaurante concurrido.",
      strong:
        "Atiendo de 6 a 8 mesas por turno en un comedor de 140 lugares, con un promedio de 55 cubiertos los viernes y sábados por la noche.",
    },
    {
      weak: "Ayudé a capacitar a los meseros nuevos.",
      strong:
        "Capacité a 7 meseros nuevos en Toast, la carta de vinos y los protocolos de alergias, sin ningún error de alergias en su primer mes.",
    },
    {
      weak: "Apoyé en los eventos privados.",
      strong:
        "Coordiné 12 eventos privados de 20 a 60 invitados, desde armar el menú con el chef hasta la cuenta final.",
    },
  ],
  skills: [{ label: "Servicio" }, { label: "Caja" }, { label: "Certificaciones" }],
  tips: [
    {
      title: "Da el tamaño del salón y de tu sección",
      text: "Lugares, mesas en tu sección y cubiertos por noche le dicen a un gerente cuánto puedes llevar. Una cafetería de 40 lugares y un restaurante de cortes de 300 son trabajos distintos.",
    },
    {
      title: "Muestra que vendes con amabilidad",
      text: "Ticket promedio, ventas de vino o postres, especiales. Los dueños buscan meseros que suban la cuenta sin presionar, así que da un antes y un después.",
    },
    {
      title: "Anota tus tarjetas de alimentos y alcohol",
      text: "En Estados Unidos, muchos estados y condados piden una tarjeta de manipulador de alimentos, y algunos exigen capacitación en servicio de alcohol, como el RBS de California. Nombra cada tarjeta con su año y revisa qué pide tu estado.",
    },
  ],
  mistakes: [
    {
      title: "“Trabajo bien bajo presión”",
      text: "Cualquier mesero puede decirlo. Tus cubiertos de un sábado por la noche o tus mesas durante la hora pico lo demuestran.",
    },
    {
      title: "Esconder los trabajos informales",
      text: "Cafeterías, fondas y banquetes cuentan. El servicio rápido y de alto volumen también lo valoran los gerentes de restaurantes finos.",
    },
    {
      title: "No decir nada de alergias ni de seguridad",
      text: "A los gerentes les preocupan los errores con alergias y servir alcohol de más. Una línea sobre protocolos de alergias o una tarjeta de seguridad alimentaria responde esa duda antes de que surja.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de mesero?",
      answer:
        "Los restaurantes y su estilo, el tamaño de tu sección y tus cubiertos, el ticket promedio o las ventas, el punto de venta que usaste y tus tarjetas de manipulación de alimentos y servicio de alcohol.",
    },
    {
      question: "¿Los meseros necesitan una certificación?",
      answer:
        "En Estados Unidos depende del estado y a veces del condado. Muchos piden una tarjeta de manipulador de alimentos, y algunos exigen capacitación para servir alcohol, como el RBS de California. Revisa las reglas de tu estado y tu localidad antes de postularte.",
    },
    {
      question: "¿Cómo paso de una cafetería a un restaurante fino?",
      answer:
        "Muestra conocimiento del menú y de vinos, un número de mesas constante y los eventos o menús de degustación en los que trabajaste. Un curso corto de vinos en el currículum muestra que estás construyendo ese conocimiento.",
    },
  ],
};

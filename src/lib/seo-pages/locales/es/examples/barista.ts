import type { ExampleWords } from "../../../examples";

export const barista: ExampleWords<"barista"> = {
  role: "Barista",
  card: "Bebidas por turno, tiempos de entrega y capacitación, de barista a barista líder.",
  description:
    "Ejemplo de currículum de barista: bebidas por turno, tiempos de entrega y capacitación, y las habilidades de espresso y servicio que piden las ofertas.",
  intro:
    "Los gerentes de cafetería contratan rapidez que siga sabiendo bien. Un currículum de barista que cuenta bebidas, tiempos y desperdicio, y que nombra la máquina con la que trabajaste, responde las dos mitades. Este ejemplo va de una pequeña cafetería tostadora a un puesto de líder en una cafetería con mucho movimiento.",
  person:
    "Hana es inventada: una barista líder con 4 años en cafeterías de especialidad de Spokane. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de barista",
    basics: {
      headline: "Barista líder",
      links: [{ label: "Instagram" }],
    },
    summary:
      "Barista con 4 años en café de especialidad; hoy lidera el turno de la mañana en una cafetería que sirve 600 bebidas al día. Rápida en la barra, exigente con la extracción y la leche, y paciente al enseñar a baristas nuevos.",
    experience: [
      {
        title: "Barista líder",
        bullets: [
          "Lidero a 4 baristas en el turno de la mañana y servimos de 350 a 400 bebidas antes del mediodía, con tiempos de entrega cercanos a 3 minutos.",
          "Calibro el espresso en 2 molinos cada mañana, lo que bajó los shots desperdiciados de unos 40 al día a 15.",
          "Capacité a 8 baristas nuevos en texturizado de leche y latte art, y todos aprobaron la prueba de bebidas de la cafetería en menos de 3 semanas.",
          "Reduje el desperdicio de leche un 30% con una tabla de tamaños de jarra y niveles de inventario para cada turno.",
        ],
      },
      {
        title: "Barista",
        bullets: [
          "Preparé de 150 a 200 bebidas por turno en una máquina de espresso de 2 grupos, y conocía a unos 60 clientes habituales por nombre y pedido.",
          "Vendí 25 libras de café en grano a la semana ofreciendo catas del origen único de la semana en la caja.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Artes liberales" }],
    skills: [
      {
        label: "Café",
        items: ["Extracción de espresso", "Latte art", "Texturizado de leche", "Pour-over"],
      },
      { label: "Servicio", items: ["Atención al cliente", "Manejo de efectivo", "Punto de venta"] },
      {
        label: "Cafetería",
        items: ["Seguridad alimentaria", "Apertura y cierre", "Inventario"],
      },
    ],
    certifications: [
      { name: "Washington State Food Worker Card" },
      { name: "SCA Barista Skills Foundation" },
    ],
  },
  lines: [
    {
      weak: "Responsable de preparar bebidas de espresso.",
      strong:
        "Preparé de 150 a 200 bebidas por turno en una máquina de espresso de 2 grupos, y conocía a unos 60 clientes habituales por nombre y pedido.",
    },
    {
      weak: "Ayudé a capacitar a los baristas nuevos.",
      strong:
        "Capacité a 8 baristas nuevos en texturizado de leche y latte art, y todos aprobaron la prueba de bebidas de la cafetería en menos de 3 semanas.",
    },
    {
      weak: "Apoyé con los pedidos y el inventario.",
      strong:
        "Reduje el desperdicio de leche un 30% con una tabla de tamaños de jarra y niveles de inventario para cada turno.",
    },
  ],
  skills: [{ label: "Barra de café" }, { label: "Servicio" }, { label: "Caja" }],
  tips: [
    {
      title: "Cuenta bebidas y tiempo",
      text: "Bebidas por turno o por hora, tiempos de entrega, tiempos del autoservicio. Un gerente de cafetería quiere rapidez que siga sabiendo bien, así que muestra las dos cosas.",
    },
    {
      title: "Nombra tu máquina y tus métodos",
      text: "Tamaño de la máquina de espresso, molinos, pour-over o café de filtro, latte art. Las cafeterías de especialidad leen esto para saber cuánta capacitación vas a necesitar.",
    },
    {
      title: "Anota tu tarjeta de manipulador de alimentos",
      text: "En Estados Unidos, muchos estados y condados exigen una tarjeta de manipulador de alimentos a los baristas. Anótala con su año y revisa la regla de tu departamento de salud local.",
    },
  ],
  mistakes: [
    {
      title: "“Amante del café”",
      text: "Casi todos los que se postulan lo son. Mejor di qué haces con eso: calibrar, organizar catas, capacitar a baristas nuevos.",
    },
    {
      title: "Omitir la caja y la limpieza",
      text: "Abrir, cerrar, el efectivo y las bitácoras de limpieza son la mitad del trabajo. Una línea sobre eso le muestra al gerente que puede confiarte un turno.",
    },
    {
      title: "La lista de todas las bebidas",
      text: "Los gerentes dan por hecho que sabes hacer un latte. Usa el espacio para el volumen, los controles de calidad y las personas que capacitaste.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de barista?",
      answer:
        "Las cafeterías y su estilo, las bebidas por turno, tu máquina y tus habilidades con el café, el trabajo de caja, apertura y cierre, y tu tarjeta de manipulador de alimentos.",
    },
    {
      question: "¿Puedo conseguir trabajo de barista sin experiencia?",
      answer:
        "Muchas cafeterías capacitan a quienes recién entran. Muestra trabajos de atención al público, cualquier experiencia con alimentos o efectivo y los turnos que puedes cubrir, y menciona cualquier curso de café que hayas tomado.",
    },
    {
      question: "¿Vale la pena poner un certificado de barista en el currículum?",
      answer:
        "Un curso como los módulos de barista de la Specialty Coffee Association muestra interés y habilidades básicas. Pesa más en cafeterías de especialidad; en las grandes cadenas, la experiencia y la disponibilidad suelen pesar más.",
    },
  ],
};

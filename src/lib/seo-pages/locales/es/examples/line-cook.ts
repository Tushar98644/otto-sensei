import type { ExampleWords } from "../../../examples";

export const lineCook: ExampleWords<"line-cook"> = {
  role: "Cocinero de línea",
  card: "Cubiertos, tiempos de comanda y costo de alimentos, de cocinero de preparación a la parrilla.",
  description:
    "Ejemplo de currículum de cocinero de línea: cubiertos, tiempos de comanda y merma, y las habilidades de cocina e inocuidad que piden las ofertas.",
  intro:
    "Un chef que lee el currículum de un cocinero de línea quiere saber tres cosas: qué estaciones puedes llevar, cuánto volumen aguantas y si respetas el costo y la inocuidad de los alimentos. Este ejemplo responde cada una con una cifra, de la preparación y la freidora a llevar la parrilla en una noche de 180 cubiertos.",
  person:
    "Victor es inventado: un cocinero de línea con 6 años en dos restaurantes de Tulsa, hoy en parrilla y salteado. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de cocinero de línea",
    basics: {
      headline: "Cocinero de línea, parrilla y salteado",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Cocinero de línea con 6 años en cocinas de alto volumen; hoy lleva la parrilla y el salteado en un servicio de cena de 180 cubiertos. Mantiene las comandas en movimiento en las noches fuertes, emplata según la ficha y vigila de cerca la merma y las temperaturas.",
    experience: [
      {
        title: "Cocinero de línea, parrilla y salteado",
        bullets: [
          "Llevo la estación de parrilla en un servicio de cena de 180 cubiertos, con tiempos de comanda de menos de 14 minutos los viernes y sábados por la noche.",
          "Reduje la merma de proteínas un 18% con una hoja de par basada en 6 semanas de ventas para cada día de la semana.",
          "Capacité a 5 cocineros nuevos en temperaturas de parrilla, fichas de emplatado y comandas con alergias, y todos llevaron la estación solos en menos de 4 semanas.",
          "Registré las temperaturas de cámaras y de mantenimiento en caliente cada 2 horas, sin infracciones en 3 inspecciones sanitarias del condado.",
        ],
      },
      {
        title: "Cocinero de preparación y freidora",
        bullets: [
          "Preparé de 40 a 60 elaboraciones cada mañana según la lista del día, desde salsas hasta 30 libras de papas cortadas a mano.",
          "Cubrí freidora, ensaladas y pase en noches con poco personal, y llevé 3 estaciones en un solo turno cuando hizo falta.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Artes culinarias" }],
    skills: [
      {
        label: "Cocina",
        items: [
          "Parrilla",
          "Salteado",
          "Preparación de alimentos",
          "Técnica de cuchillo",
          "Emplatado",
        ],
      },
      { label: "Inocuidad", items: ["Seguridad alimentaria", "HACCP", "Manejo de alérgenos"] },
      { label: "Gestión de cocina", items: ["Hojas de par", "Gestión de inventario"] },
      { label: "Idiomas", items: ["Español", "Inglés"] },
    ],
    certifications: [{ name: "ServSafe Food Protection Manager" }],
  },
  lines: [
    {
      weak: "Responsable de la estación de parrilla.",
      strong:
        "Llevo la estación de parrilla en un servicio de cena de 180 cubiertos, con tiempos de comanda de menos de 14 minutos los viernes y sábados por la noche.",
    },
    {
      weak: "Ayudé con la preparación por las mañanas.",
      strong:
        "Preparé de 40 a 60 elaboraciones cada mañana según la lista del día, desde salsas hasta 30 libras de papas cortadas a mano.",
    },
    {
      weak: "Trabajé en reducir el desperdicio de comida.",
      strong:
        "Reduje la merma de proteínas un 18% con una hoja de par basada en 6 semanas de ventas para cada día de la semana.",
    },
  ],
  skills: [{ label: "Cocina" }, { label: "Inocuidad" }, { label: "Gestión de cocina" }],
  tips: [
    {
      title: "Nombra tus estaciones",
      text: "Parrilla, salteado, freidora, cuarto frío, preparación. Un chef que contrata para una estación quiere verla cerca del inicio de tu currículum.",
    },
    {
      title: "Da el volumen y los tiempos de comanda",
      text: "Los cubiertos por noche y qué tan rápido respondió tu estación le dicen a un chef más que una descripción del menú.",
    },
    {
      title: "Muestra que te importan el costo y la inocuidad",
      text: "Merma que redujiste, hojas de par, registros de temperatura, inspecciones limpias. Ese es el trabajo que acerca a un cocinero al puesto de sous chef.",
    },
  ],
  mistakes: [
    {
      title: "“Trabajador en una cocina de ritmo rápido”",
      text: "Todas las cocinas van rápido, y todos los cocineros lo dicen. Tus cubiertos por noche y tus tiempos de comanda lo demuestran.",
    },
    {
      title: "Copiar el menú",
      text: "Una lista de platos no muestra tu parte. Di qué estación llevabas y cuántos platos salían.",
    },
    {
      title: "Omitir la capacitación en inocuidad",
      text: "En Estados Unidos, muchos estados y condados exigen capacitación para manipular alimentos, y muchas cocinas piden un certificado de gerente para los líderes. Anota la tarjeta o el certificado que tienes, con su año.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de cocinero de línea?",
      answer:
        "Las cocinas y su estilo, las estaciones en las que trabajaste, los cubiertos por servicio, los tiempos de comanda, el trabajo de preparación y tu capacitación en inocuidad alimentaria.",
    },
    {
      question: "¿Los cocineros de línea necesitan tarjeta de manipulador de alimentos?",
      answer:
        "En Estados Unidos, en muchos estados y condados sí, por lo general dentro de un plazo después de la contratación. Las reglas cambian, así que revisa con tu departamento de salud local. Los certificados ServSafe tienen amplio reconocimiento.",
    },
    {
      question: "¿Cómo paso de cocinero de línea a sous chef?",
      answer:
        "Muestra el trabajo de liderazgo que ya haces: capacitar cocineros, hacer pedidos, listas de preparación, resultados de merma y costo, llevar la línea cuando el chef no está. Da una cifra para cada uno.",
    },
  ],
};

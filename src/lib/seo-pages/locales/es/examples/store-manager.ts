import type { ExampleWords } from "../../../examples";

export const storeManager: ExampleWords<"store-manager"> = {
  role: "Gerente de tienda",
  card: "Ventas frente al plan, nómina, merma y rotación, de supervisor a gerente de tienda.",
  description:
    "Ejemplo de currículum de gerente de tienda: ventas frente al plan, nómina, merma y rotación, y las habilidades de P&L y equipo que piden las ofertas.",
  intro:
    "Los gerentes de distrito juzgan una tienda por unas pocas cifras: ventas frente al plan, nómina, merma y rotación. Un currículum de gerente de tienda armado alrededor de ellas se lee como una evaluación de tienda que salió bien. Este ejemplo sube de supervisor de departamento a dirigir una ferretería de USD 14 M.",
  person:
    "Gregory es inventado: un gerente de tienda con 11 años en retail, primero en ropa en Lexington y luego en una ferretería de Louisville. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de gerente de tienda",
    basics: {
      headline: "Gerente de tienda",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Gerente de tienda con 11 años en retail; hoy dirige una ferretería de USD 14 M con 48 empleados. Hace crecer las ventas mientras contiene la nómina y la merma, y forma a los encargados y subgerentes que dirigirán las próximas tiendas.",
    experience: [
      {
        title: "Gerente de tienda",
        bullets: [
          "Dirijo una tienda de USD 14 M con 48 empleados; en 2025 subí las ventas un 9% y mantuve la nómina en el 11% de las ventas.",
          "Bajé la merma del 2.4% al 1.3% de las ventas en 18 meses pasando los artículos más robados detrás del mostrador y sumando conteos cíclicos semanales.",
          "Reduje la rotación del personal por horas del 72% al 45% con un plan de inducción de 2 semanas y el ascenso de 6 vendedores a encargados.",
          "Subí la calificación de la encuesta de clientes de 71 a 84 reforzando el personal de los mostradores de pintura y de contratistas en las horas pico.",
        ],
      },
      {
        title: "Subgerente de tienda",
        bullets: [
          "Armé los horarios semanales de 30 vendedores y mantuve el costo de personal dentro del 0.5% del presupuesto durante 3 años.",
          "Lideré el paso a un nuevo punto de venta en 2020 y capacité a 30 empleados en 2 semanas, sin ninguna caja fuera de servicio el día del lanzamiento.",
        ],
      },
      {
        title: "Supervisor de departamento",
        bullets: [
          "Subí las ventas del departamento de dama un 12% en 2017 reorganizando el piso alrededor de los 40 modelos más vendidos.",
          "Capacité a 15 vendedores nuevos en venta y atención en probadores; 4 de ellos llegaron después a supervisores.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Administración de empresas" }],
    skills: [
      {
        label: "Operación",
        items: ["P&L", "Presupuestos", "Nómina", "Gestión de inventario", "Prevención de pérdidas"],
      },
      {
        label: "Personas",
        items: ["Liderazgo de equipos", "Contratación", "Programación de turnos", "Mentoría"],
      },
      { label: "Herramientas", items: ["Excel", "Workday", "Google Sheets"] },
    ],
  },
  lines: [
    {
      weak: "Responsable de la operación de la tienda y del personal.",
      strong:
        "Dirijo una tienda de USD 14 M con 48 empleados; en 2025 subí las ventas un 9% y mantuve la nómina en el 11% de las ventas.",
    },
    {
      weak: "Trabajé en reducir la merma.",
      strong:
        "Bajé la merma del 2.4% al 1.3% de las ventas en 18 meses pasando los artículos más robados detrás del mostrador y sumando conteos cíclicos semanales.",
    },
    {
      weak: "Ayudé a mejorar la retención del personal.",
      strong:
        "Reduje la rotación del personal por horas del 72% al 45% con un plan de inducción de 2 semanas y el ascenso de 6 vendedores a encargados.",
    },
  ],
  skills: [{ label: "Operación" }, { label: "Tienda" }, { label: "Personas y herramientas" }],
  tips: [
    {
      title: "Empieza por el tamaño de la tienda",
      text: "Ventas anuales, número de empleados y metros o pies cuadrados le dicen a un gerente de distrito qué puedes dirigir antes de leer una sola viñeta. Ponlos en tu resumen o en la primera línea de cada puesto.",
    },
    {
      title: "Muestra las cuatro cifras que mira el distrito",
      text: "Ventas frente al plan, nómina como porcentaje de ventas, merma y rotación. Una cifra clara para cada una cubre casi todo lo que preguntará quien contrata.",
    },
    {
      title: "Cuenta a las personas que formaste",
      text: "Los vendedores que ascendiste a encargado, supervisor o subgerente muestran que formas relevos, y eso suele ser lo que lleva a un gerente de tienda a un puesto de distrito.",
    },
  ],
  mistakes: [
    {
      title: "“Supervisé todas las operaciones de la tienda”",
      text: "Es cierto para cualquier gerente de tienda y no dice nada de cómo le fue a la tienda. Cámbialo por los resultados de la tienda mientras la dirigías.",
    },
    {
      title: "Solo los trimestres buenos",
      text: "Quien contrata sabe que las tiendas tienen años difíciles. Si las ventas cayeron en todo el mercado, di qué mantuviste: margen, nómina, merma o calificaciones de servicio.",
    },
    {
      title: "Borrar los años de subgerente",
      text: "Los puestos de subgerente y de departamento muestran cómo aprendiste el oficio. Déjalos, con una o dos cifras cada uno.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de gerente de tienda?",
      answer:
        "El tamaño de cada tienda (ventas, personal, superficie), los resultados frente al plan, las cifras de nómina y merma, la rotación y cuántas personas contrataste, capacitaste y ascendiste.",
    },
    {
      question: "¿Cómo paso de subgerente a gerente de tienda?",
      answer:
        "Muestra las partes del puesto que ya manejas: horarios, nómina, contratación, las ventas de un departamento o un cambio de piso. Da una cifra para cada una y di en tu resumen que estás listo para tu propia tienda.",
    },
    {
      question: "¿Debo poner P&L en mi currículum si no fijaba el presupuesto?",
      answer:
        "Sí, si te medían con él. Di qué rubros controlabas, como la nómina o los insumos, y cómo cerraron frente al presupuesto.",
    },
  ],
};

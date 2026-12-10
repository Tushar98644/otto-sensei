import type { ExampleWords } from "../../../examples";

export const mechanicalEngineer: ExampleWords<"mechanical-engineer"> = {
  role: "Ingeniero mecánico",
  card: "Piezas diseñadas, costos reducidos y fallas resueltas, del modelo CAD a producción.",
  description:
    "Ejemplo de currículum de ingeniero mecánico: diseño, análisis y costos en cifras, y las habilidades de CAD, FEA y GD&T que piden las ofertas de ingeniería.",
  intro:
    "El currículum de un ingeniero mecánico suele parecer una lista de software: SolidWorks, Ansys, MATLAB. Quien contrata quiere ver qué construiste con eso. Este ejemplo sigue las piezas del modelo a la producción y mide cada una en costo, peso, tiempo de pruebas y fallas resueltas.",
  person:
    "Erin es inventada: una ingeniera mecánica con 7 años diseñando sillas de oficina y luego transportadores industriales en Grand Rapids. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de ingeniera mecánica",
    basics: {
      headline: "Ingeniera mecánica sénior",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Ingeniera mecánica con 7 años llevando piezas de muebles y transportadores desde el primer boceto hasta la producción. Diseña en SolidWorks, valida el trabajo con FEA y datos de pruebas, y trabaja con la planta para que las piezas sean fáciles de fabricar.",
    experience: [
      {
        title: "Ingeniera mecánica sénior",
        bullets: [
          "Rediseñé el soporte de un motor de transportador en SolidWorks, bajando las piezas de 14 a 8 y el costo unitario en USD 46 sobre 2,400 unidades al año.",
          "Analicé un bastidor nuevo con FEA en Ansys y le quité un 12% del peso de acero manteniendo un factor de seguridad de 2.5 a plena carga.",
          "Lideré el análisis de causa raíz de fallas de rodamientos en 3 clientes, y un cambio de tolerancia en el eje eliminó los reclamos de garantía en 2 trimestres.",
          "Definí GD&T en 120 planos junto con el taller de maquinado, y los rechazos de primera pieza bajaron del 9% al 2%.",
        ],
      },
      {
        title: "Ingeniera de diseño mecánico",
        bullets: [
          "Diseñé el mecanismo de inclinación de una línea de sillas de oficina que vendió 40,000 unidades en su primer año, desde el boceto hasta la producción en 11 meses.",
          "Creé un modelo en MATLAB de fatiga de resortes de asiento, que redujo las rondas de pruebas físicas de 6 a 3 y ahorró 5 semanas por lanzamiento.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Ingeniería mecánica" }],
    skills: [
      {
        label: "Diseño",
        items: [
          "SolidWorks",
          "AutoCAD",
          "GD&T",
          "Apilamiento de tolerancias",
          "Diseño para manufactura",
        ],
      },
      { label: "Análisis", items: ["FEA", "Ansys", "MATLAB", "Análisis de causa raíz"] },
      { label: "Producción", items: ["Prototipado", "Lean", "Six Sigma"] },
    ],
    certifications: [{ name: "Certified SOLIDWORKS Professional (CSWP)" }],
  },
  lines: [
    {
      weak: "Responsable del diseño de piezas para transportadores.",
      strong:
        "Rediseñé el soporte de un motor de transportador en SolidWorks, bajando las piezas de 14 a 8 y el costo unitario en USD 46 sobre 2,400 unidades al año.",
    },
    {
      weak: "Realicé análisis FEA de diseños nuevos.",
      strong:
        "Analicé un bastidor nuevo con FEA en Ansys y le quité un 12% del peso de acero manteniendo un factor de seguridad de 2.5 a plena carga.",
    },
    {
      weak: "Participé en el análisis de causa raíz de fallas en campo.",
      strong:
        "Lideré el análisis de causa raíz de fallas de rodamientos en 3 clientes, y un cambio de tolerancia en el eje eliminó los reclamos de garantía en 2 trimestres.",
    },
  ],
  skills: [{ label: "CAD y planos" }, { label: "Análisis" }, { label: "Manufactura" }],
  tips: [
    {
      title: "Muestra la pieza, no el software",
      text: "Nombra lo que diseñaste, para qué sirve y dónde terminó. Una lista de herramientas es fácil de copiar; un soporte que costó menos y se fabricó por miles, no.",
    },
    {
      title: "Dale un resultado a cada diseño",
      text: "Costo por unidad, peso, número de piezas, tiempo de pruebas, reclamos de garantía, tasa de rechazo. Elige el que más importó para esa pieza y da un antes y un después.",
    },
    {
      title: "Anota el FE o el PE donde aplique",
      text: "La consultoría, el HVAC y la edificación suelen pedir licencia PE, mientras que muchos puestos de diseño de producto no. Si aprobaste el examen FE o tienes el PE, anótalo con el estado y el año.",
    },
  ],
  mistakes: [
    {
      title: "Un muro de herramientas",
      text: "Diez programas de CAD y análisis seguidos le dicen poco a quien lee. Empieza con los que nombra la oferta y muéstralos en acción dentro de tus viñetas.",
    },
    {
      title: "Proyectos escolares antes que los reales",
      text: "Cuando ya tienes unos años de trabajo, el proyecto final de la carrera cabe en una línea o en ninguna. Pon primero las piezas que llegaron a producción y las fallas que resolviste.",
    },
    {
      title: "Dejar fuera la planta",
      text: "Un diseño difícil de fabricar cuesta dinero. Si trabajaste con maquinistas, proveedores o la línea para que una pieza fuera más fácil de hacer, di qué cambió.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de ingeniero mecánico?",
      answer:
        "Las piezas o sistemas que diseñaste, las herramientas de CAD y análisis que usaste en ellos, resultados en costo, peso o fallas, tu título y cualquier FE, PE o certificación de CAD.",
    },
    {
      question: "¿Debo agregar un portafolio a mi currículum de ingeniería mecánica?",
      answer:
        "Un enlace a un portafolio breve con renders, planos o fotos de pruebas puede ayudar, siempre que solo muestres trabajo que puedes compartir. Consulta a tu empleador antes de usar sus diseños.",
    },
    {
      question: "¿Cómo muestro trabajo de diseño bajo un acuerdo de confidencialidad?",
      answer:
        "Describe la pieza por su función, no por su nombre, como “un soporte de motor para transportador”, y deja las cifras en porcentajes o rangos si los datos exactos son privados.",
    },
  ],
};

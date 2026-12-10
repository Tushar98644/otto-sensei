import type { ExampleWords } from "../../../examples";

export const bartender: ExampleWords<"bartender"> = {
  role: "Bartender",
  card: "Tragos por hora, costo de servido y cartas de cócteles, de una barra concurrida a bartender principal.",
  description:
    "Ejemplo de currículum de bartender: tragos por hora, costo de servido y cartas de cócteles, y las habilidades de coctelería que piden las ofertas.",
  intro:
    "Un gerente de bar lee el currículum de un bartender buscando rapidez, cuidado con el inventario y criterio con los clientes. Los tragos por hora, el costo de servido y un historial limpio al pedir identificaciones muestran las tres cosas. Este ejemplo va de una ostionería concurrida a dirigir la barra de un bar de cócteles.",
  person:
    "Devon es inventado: un bartender principal con 6 años detrás de barras concurridas en Savannah. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de bartender",
    basics: {
      headline: "Bartender principal",
      links: [{ label: "Instagram" }],
    },
    summary:
      "Bartender con 6 años en barras de alto volumen; hoy es bartender principal en un bar de cócteles de 90 lugares. Rápido en una estación llena, cuidadoso con cada medida y firme con los clientes que ya bebieron suficiente.",
    experience: [
      {
        title: "Bartender principal",
        bullets: [
          "Dirijo un equipo de 3 bartenders en un bar de 90 lugares que vende USD 1.1 M al año en bebidas.",
          "Bajé el costo de servido del 24% al 19% en 8 meses usando jigger en cada trago y contando las botellas cada semana.",
          "Escribí 4 cartas de cócteles de temporada con el chef; la de primavera subió las ventas de cócteles un 14% frente al año anterior.",
          "Capacité a 6 bartenders en las recetas de la casa, la revisión de identificaciones y los límites de servicio, sin ninguna inspección reprobada.",
        ],
      },
      {
        title: "Bartender",
        bullets: [
          "Preparé de 120 a 150 tragos por hora las noches de fin de semana, atendiendo una barra de 14 lugares y la estación de servicio a la vez.",
          "Vendí más maridajes para la barra de ostiones que los otros 8 bartenders durante 2 años sugiriendo un vino o una cerveza para cada ostión.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Administración hotelera y de restaurantes" }],
    skills: [
      {
        label: "Barra",
        items: [
          "Coctelería",
          "Cartas de cócteles",
          "Gestión de inventario",
          "Control del costo de servido",
        ],
      },
      {
        label: "Servicio",
        items: ["Atención al cliente", "Ventas sugeridas", "Manejo de efectivo"],
      },
      { label: "Herramientas", items: ["Toast", "Punto de venta", "Excel"] },
    ],
    certifications: [{ name: "TIPS On-Premise" }],
  },
  lines: [
    {
      weak: "Responsable de preparar bebidas y atender a los clientes.",
      strong:
        "Preparé de 120 a 150 tragos por hora las noches de fin de semana, atendiendo una barra de 14 lugares y la estación de servicio a la vez.",
    },
    {
      weak: "Ayudé con el inventario y los pedidos.",
      strong:
        "Bajé el costo de servido del 24% al 19% en 8 meses usando jigger en cada trago y contando las botellas cada semana.",
    },
    {
      weak: "Trabajé en nuevas cartas de cócteles.",
      strong:
        "Escribí 4 cartas de cócteles de temporada con el chef; la de primavera subió las ventas de cócteles un 14% frente al año anterior.",
    },
  ],
  skills: [{ label: "Barra" }, { label: "Servicio" }, { label: "Seguridad" }],
  tips: [
    {
      title: "Mide la barra",
      text: "Lugares, tragos por hora, ventas de la barra y costo de servido. Un gerente de bar mira eso primero porque muestra rapidez y cuidado con el inventario al mismo tiempo.",
    },
    {
      title: "Muestra tu rango en coctelería, en pocas líneas",
      text: "Di el estilo del bar y una carta que creaste o llevaste. Una línea sobre una carta que vendió vale más que la lista de todos los clásicos que sabes preparar.",
    },
    {
      title: "Incluye tu capacitación en servicio de alcohol",
      text: "La capacitación en servicio responsable de alcohol, como TIPS, ServSafe Alcohol o un curso estatal, les importa a los empleadores, y en Estados Unidos algunos estados y ciudades la exigen. Revisa la regla local y anota la tarjeta con su año.",
    },
  ],
  mistakes: [
    {
      title: "“Apasionado por la coctelería de autor”",
      text: "Casi todos los bartenders lo son. Una carta que escribiste y lo que hizo por las ventas dice lo mismo con pruebas.",
    },
    {
      title: "Omitir la revisión de identificaciones y la seguridad",
      text: "Los bares se toman en serio pedir identificaciones y dejar de servir a un cliente. Una línea sobre cómo manejas ambas cosas muestra el criterio que el gerente quiere contratar.",
    },
    {
      title: "Solo la parte divertida",
      text: "Ser bartender también es surtir, contar y cerrar. Muestra el trabajo de inventario y de cierre, sobre todo para puestos de bartender principal.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de bartender?",
      answer:
        "Los bares y su estilo, tu volumen (tragos por hora, ventas de la barra), tu trabajo en coctelería o cartas, resultados de costo de servido o inventario y tu capacitación en servicio de alcohol.",
    },
    {
      question: "¿Qué edad se necesita para trabajar de bartender?",
      answer:
        "En Estados Unidos depende del estado. En muchos el mínimo para atender la barra es 21 años, y algunos permiten que personas más jóvenes sirvan alcohol en mesa o en barra. Revisa la autoridad de bebidas alcohólicas de tu estado antes de postularte.",
    },
    {
      question: "¿Cómo paso de barback a bartender?",
      answer:
        "Anota el puesto de barback con el trabajo de barra que ya haces: surtir las estaciones, preparar guarniciones, cubrir la estación de servicio. Suma cualquier curso de bar y di en tu resumen que buscas turnos de bartender.",
    },
  ],
};

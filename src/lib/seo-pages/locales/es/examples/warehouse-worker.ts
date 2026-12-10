import type { ExampleWords } from "../../../examples";

export const warehouseWorker: ExampleWords<"warehouse-worker"> = {
  role: "Auxiliar de almacén",
  card: "Ritmo de surtido, precisión y un historial de seguridad limpio, del andén al montacargas.",
  description:
    "Ejemplo de currículum de auxiliar de almacén: surtido, precisión y seguridad, y las habilidades de montacargas y escáner que piden las ofertas.",
  intro:
    "Los almacenes miden casi todo lo que hace un trabajador: unidades por hora, precisión, tráileres descargados, días sin incidentes. Un currículum de almacén que cita esas cifras se lee como un buen reporte de turno. Este ejemplo va del andén de recepción al surtido de pedidos y el montacargas en un gran centro de distribución.",
  person:
    "Jamal es inventado: un auxiliar de almacén con 5 años en centros de distribución y de pedidos en línea de Memphis. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de auxiliar de almacén",
    basics: {
      headline: "Auxiliar de almacén, capacitado en montacargas",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Auxiliar de almacén con 5 años en recepción, surtido de pedidos y montacargas en centros de distribución. Mantiene un ritmo alto de surtido sin perder precisión y tiene un historial de seguridad limpio con cada equipo.",
    experience: [
      {
        title: "Auxiliar de almacén",
        bullets: [
          "Surto de 140 a 160 unidades por hora con escáner RF y un 99.8% de precisión en un centro de pedidos de 600,000 pies cuadrados.",
          "Muevo de 60 a 80 tarimas por turno en montacargas retráctil y montacargas de contrapeso, sin incidentes de seguridad en 3 años.",
          "Capacité a 12 personas recién contratadas en surtido con escáner y emplayado de tarimas, y subí su ritmo del primer mes de 85 a 110 unidades por hora.",
          "Organicé conteos cíclicos semanales en 2 pasillos y encontré USD 18,000 en mercancía mal ubicada antes del inventario de fin de año.",
        ],
      },
      {
        title: "Ayudante de almacén",
        bullets: [
          "Descargué de 8 a 10 tráileres por turno en el andén de recepción, revisando cada carga contra la lista de empaque.",
          "Bajé los errores de carga de 9 al mes a 2 rotulando las puertas del andén por ruta y revisando las tarimas antes de emplayarlas.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Cadena de suministro y logística" }],
    skills: [
      {
        label: "Almacén",
        items: [
          "Surtido de pedidos",
          "Embarque y recepción",
          "Conteos cíclicos",
          "Emplayado de tarimas",
        ],
      },
      {
        label: "Equipo",
        items: [
          "Montacargas de contrapeso",
          "Montacargas retráctil",
          "Patín hidráulico",
          "Escáner RF",
        ],
      },
      { label: "Sistemas y seguridad", items: ["Manhattan WMS", "Normas de seguridad OSHA"] },
    ],
    certifications: [
      { name: "Capacitación como operador de montacargas (contrapeso y retráctil)" },
      { name: "OSHA 10-Hour General Industry" },
    ],
  },
  lines: [
    {
      weak: "Responsable de surtir y empacar pedidos.",
      strong:
        "Surto de 140 a 160 unidades por hora con escáner RF y un 99.8% de precisión en un centro de pedidos de 600,000 pies cuadrados.",
    },
    {
      weak: "Ayudé a descargar camiones.",
      strong:
        "Descargué de 8 a 10 tráileres por turno en el andén de recepción, revisando cada carga contra la lista de empaque.",
    },
    {
      weak: "Me encargué de manejar el montacargas.",
      strong:
        "Muevo de 60 a 80 tarimas por turno en montacargas retráctil y montacargas de contrapeso, sin incidentes de seguridad en 3 años.",
    },
  ],
  skills: [{ label: "Almacén" }, { label: "Equipo" }, { label: "Seguridad" }],
  tips: [
    {
      title: "Usa tu ritmo y tu precisión",
      text: "Unidades o cajas por hora, precisión, tráileres por turno. Los almacenes miden esto todos los días, y un supervisor lo lee primero.",
    },
    {
      title: "Nombra el equipo",
      text: "Montacargas de contrapeso, retráctil, order picker, patín hidráulico, escáner RF, el WMS. Di en cuáles estás capacitado, porque cada sitio suele necesitar uno en particular.",
    },
    {
      title: "Pon tu historial de seguridad en cifras",
      text: "Meses o años sin incidentes, auditorías limpias, un lugar en el comité de seguridad. En Estados Unidos el trabajo de almacén está sujeto a las normas de OSHA, y los empleadores notan un historial limpio.",
    },
  ],
  mistakes: [
    {
      title: "“Capaz de cargar 50 libras”",
      text: "Es una línea de la oferta, no algo que hiciste. Si la oferta lo pide, dilo una vez en el resumen y usa las viñetas para resultados.",
    },
    {
      title: "Llamar licencia a la capacitación en montacargas",
      text: "En Estados Unidos no existe una licencia estatal de montacargas: según las normas de OSHA, tu empleador te capacita y te evalúa en cada tipo de equipo. Anota el equipo, quién te capacitó y el año.",
    },
    {
      title: "Omitir el trabajo por agencia",
      text: "Las asignaciones por agencia cuentan. Anota la agencia con los sitios donde trabajaste y los ritmos que lograste ahí.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de auxiliar de almacén?",
      answer:
        "El tipo de almacén, tu ritmo de surtido o de carga, la precisión, el equipo y los escáneres que usaste, los turnos y horas extra que puedes cubrir y tu historial de seguridad.",
    },
    {
      question: "¿Necesito certificación de montacargas para trabajar en un almacén?",
      answer:
        "No para todos los puestos, pero sí capacitación para manejar uno. En Estados Unidos, según las normas de OSHA, tu empleador debe capacitarte y evaluarte, y volver a evaluarte al menos cada 3 años. Muchos almacenes capacitan a su personal nuevo en el sitio.",
    },
    {
      question: "¿Cómo subo de puesto desde auxiliar de almacén?",
      answer:
        "Muestra trabajo de líder: capacitar a personal nuevo, conteos cíclicos, control de inventario, cubrir turnos como líder de andén o de embarques. Las cifras de ritmo, precisión y seguridad justifican un puesto de líder.",
    },
  ],
};

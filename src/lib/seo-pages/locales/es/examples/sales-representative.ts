import type { ExampleWords } from "../../../examples";

export const salesRepresentative: ExampleWords<"sales-representative"> = {
  role: "Representante de ventas",
  card: "Crecimiento del territorio, cuota y cuentas nuevas para una representante de campo que vende insumos.",
  description:
    "Ejemplo de currículum de representante de ventas: crecimiento del territorio, cuota y cuentas nuevas en cifras, y las habilidades de CRM y venta de campo.",
  intro:
    "Un currículum de ventas de campo se sostiene en sus cifras: tamaño del territorio, crecimiento de ventas, cuota, cuentas nuevas. Los gerentes de ventas leen eso primero y lo demás solo si las cifras convencen. Este ejemplo sigue a una representante desde ventas internas hasta un territorio de campo vendiendo insumos médicos.",
  person:
    "Monique es inventada: una representante de ventas de campo con 8 años, primero en ventas internas para un distribuidor industrial y luego vendiendo insumos médicos a clínicas de la zona de Cincinnati. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de representante de ventas",
    basics: {
      headline: "Representante de ventas de campo, insumos médicos",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Representante de ventas de campo con 8 años en distribución B2B; hoy lleva un territorio de 9 condados para un mayorista de insumos médicos. Abre cuentas nuevas en persona, mantiene abastecidas y fieles a las existentes y cumple la cuota año tras año.",
    experience: [
      {
        title: "Representante de ventas de campo",
        bullets: [
          "Amplié un territorio de 9 condados de USD 2.1 M a USD 3.4 M en ventas anuales en 3 años abriendo 38 clínicas y centros quirúrgicos nuevos.",
          "Alcancé el 118% de la cuota en 2025 con revisiones de negocio trimestrales con las 20 cuentas principales, y quedé 2.ª de 14 representantes de la región.",
          "Gané un contrato de suministro de 3 años por USD 780,000 al año con un grupo ortopédico de 6 sedes al montar revisiones mensuales de inventario que acabaron con sus faltantes.",
          "Visité unas 25 cuentas por semana y registré cada visita en Salesforce, con un pipeline equivalente a 3 veces la cuota.",
        ],
      },
      {
        title: "Representante de ventas internas",
        bullets: [
          "Prospecté por teléfono a 60 compradores de plantas al día y agendé 15 reuniones al mes para el equipo de ventas de campo.",
          "Vendí suministros de seguridad y mantenimiento adicionales a 120 cuentas existentes, y subí el pedido promedio de USD 640 a USD 910.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Administración de empresas" }],
    skills: [
      {
        label: "Ventas",
        items: [
          "Gestión de territorio",
          "Prospección",
          "Llamadas en frío",
          "Negociación",
          "Gestión de cuentas",
          "Ventas adicionales",
        ],
      },
      { label: "Herramientas", items: ["Salesforce", "HubSpot", "Excel"] },
    ],
  },
  lines: [
    {
      weak: "Ayudé a aumentar las ventas de mi territorio.",
      strong:
        "Amplié un territorio de 9 condados de USD 2.1 M a USD 3.4 M en ventas anuales en 3 años abriendo 38 clínicas y centros quirúrgicos nuevos.",
    },
    {
      weak: "Cumplí o superé siempre los objetivos de ventas.",
      strong:
        "Alcancé el 118% de la cuota en 2025 con revisiones de negocio trimestrales con las 20 cuentas principales, y quedé 2.ª de 14 representantes de la región.",
    },
    {
      weak: "Hice llamadas en frío a nuevos prospectos.",
      strong:
        "Prospecté por teléfono a 60 compradores de plantas al día y agendé 15 reuniones al mes para el equipo de ventas de campo.",
    },
  ],
  skills: [{ label: "Venta" }, { label: "CRM" }, { label: "Planificación" }],
  tips: [
    {
      title: "Describe el territorio",
      text: "Di qué vendiste, a quién y dónde: la línea de productos, el tipo de comprador, los condados o estados. Así un gerente puede comparar tu territorio con el suyo.",
    },
    {
      title: "Empieza por la cuota y el crecimiento",
      text: "Porcentaje de cuota por año, crecimiento de ventas en dólares, posición en el equipo. Pon la cifra más fuerte en tu resumen para que se lea primero.",
    },
    {
      title: "Cuenta las cuentas nuevas y las grandes victorias",
      text: "Cuántas cuentas nuevas abriste y uno o dos contratos que importaron, con su tamaño y cómo los ganaste. Eso muestra cómo vendes, no solo cuánto.",
    },
  ],
  mistakes: [
    {
      title: "“Cumplí o superé siempre los objetivos”",
      text: "Sin las cifras, se lee como cualquier currículum de ventas. Da el porcentaje de cuota de cada año que puedas, incluso de los años en que solo te acercaste.",
    },
    {
      title: "Esconder el producto",
      text: "A compradores y gerentes les importa qué vendiste. Insumos médicos, piezas industriales y productos para restaurantes son ventas distintas, así que nombra la línea de productos.",
    },
    {
      title: "Omitir el cuidado de las cuentas",
      text: "Un representante de campo conserva cuentas tanto como las gana. Agrega tasas de recompra, revisiones de cuenta o programas de inventario que hicieron que los clientes siguieran comprando.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de representante de ventas?",
      answer:
        "Tu territorio y tu línea de productos, el cumplimiento de cuota por año, el crecimiento de ventas, las cuentas nuevas, los contratos clave, tu CRM y el tipo de comprador al que le vendes.",
    },
    {
      question: "¿Cómo muestro resultados si mi empresa no comparte las cifras?",
      answer:
        "Usa porcentajes, posiciones y rangos en lugar de dólares exactos, como “118% de la cuota” o “2.ª de 14 representantes”. Muestran el resultado sin compartir cifras privadas.",
    },
    {
      question: "¿Cómo paso de ventas internas a ventas de campo?",
      answer:
        "Muestra las partes del trabajo que ya haces: agendar reuniones, mantener cuentas, ventas adicionales, cerrar tratos pequeños por teléfono. Da cifras para cada una y di en tu resumen que buscas un territorio de campo.",
    },
  ],
};

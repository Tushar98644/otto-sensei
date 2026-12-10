import type { ExampleWords } from "../../../examples";

export const retailSalesAssociate: ExampleWords<"retail-sales-associate"> = {
  role: "Vendedor de tienda",
  card: "Ventas por turno, artículos por ticket y montajes de piso, en zapatos y artículos para el hogar.",
  description:
    "Ejemplo de currículum de vendedor de tienda: ventas por turno, artículos por ticket y montajes de piso, y las habilidades que piden las ofertas.",
  intro:
    "Las tiendas miden a sus vendedores todos los días: ventas por hora, artículos por ticket, tarjetas abiertas, devoluciones. Un currículum de vendedor que cita esas cifras se lee como el propio reporte de la tienda. Este ejemplo va de una zapatería a un puesto sénior en una tienda de artículos para el hogar.",
  person:
    "Alyssa es inventada: una vendedora sénior con 5 años en una zapatería y una tienda de artículos para el hogar en El Paso. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de vendedora de tienda",
    basics: {
      headline: "Vendedora sénior",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Vendedora de tienda con 5 años en piso de venta, en zapatos y artículos para el hogar. Vende escuchando primero, deja el piso listo para la siguiente hora pico y conoce la bodega tan bien como la caja.",
    experience: [
      {
        title: "Vendedora sénior",
        bullets: [
          "Vendo un promedio de USD 1,900 por turno, un 18% por encima del promedio de la tienda, mostrando a los clientes ambientes completos en vez de artículos sueltos.",
          "Subí los artículos por ticket de 2.1 a 2.8 en 6 meses combinando complementos de ropa de cama e iluminación en la caja.",
          "Abrí 140 cuentas de la tarjeta de crédito de la tienda en 2025 explicando el descuento de la primera compra en la caja, la cifra más alta entre 22 vendedores.",
          "Monté 4 cambios de temporada en el piso según los planogramas corporativos y terminé cada uno un día antes del lanzamiento.",
        ],
      },
      {
        title: "Vendedora",
        bullets: [
          "Atendí de 25 a 40 clientes por turno midiendo ambos pies y revisando la pisada, con devoluciones del 6% de las ventas frente a un 10% de promedio del distrito.",
          "Reduje la diferencia de inventario en bodega del 3% a menos del 1% con una revisión de tallas después de cada entrega.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Administración de empresas" }],
    skills: [
      {
        label: "Ventas",
        items: [
          "Atención al cliente",
          "Ventas adicionales",
          "Venta de tarjetas de la tienda",
          "Visual merchandising",
        ],
      },
      {
        label: "Tienda",
        items: [
          "Punto de venta",
          "Manejo de efectivo",
          "Control de inventario",
          "Prevención de pérdidas",
        ],
      },
      { label: "Idiomas", items: ["Español", "Inglés"] },
    ],
  },
  lines: [
    {
      weak: "Ayudé a los clientes en el piso de venta.",
      strong:
        "Vendo un promedio de USD 1,900 por turno, un 18% por encima del promedio de la tienda, mostrando a los clientes ambientes completos en vez de artículos sueltos.",
    },
    {
      weak: "Responsable de la exhibición y los montajes de piso.",
      strong:
        "Monté 4 cambios de temporada en el piso según los planogramas corporativos y terminé cada uno un día antes del lanzamiento.",
    },
    {
      weak: "Apoyé con el inventario en la bodega.",
      strong:
        "Reduje la diferencia de inventario en bodega del 3% a menos del 1% con una revisión de tallas después de cada entrega.",
    },
  ],
  skills: [{ label: "Ventas" }, { label: "Tienda" }, { label: "Herramientas" }],
  tips: [
    {
      title: "Usa las cifras de tu reporte de ventas",
      text: "Ventas por hora o por turno, artículos por ticket, conversión, tarjetas o inscripciones al programa de lealtad. Los gerentes de tienda las revisan a diario, así que saben qué es un buen número.",
    },
    {
      title: "Muestra también el trabajo de piso",
      text: "Montajes, planogramas, conteos de inventario, recepción de mercancía. Un vendedor que puede encargarse de un cambio de temporada o de una entrega es alguien a quien el gerente puede dejar a cargo de una sección.",
    },
    {
      title: "Ajústate a la tienda a la que te postulas",
      text: "Las tiendas de lujo, las grandes cadenas y las especializadas venden de maneras distintas. Empieza por la experiencia más parecida a la suya y usa sus palabras, como “cliente” o “invitado”, donde la oferta las use.",
    },
  ],
  mistakes: [
    {
      title: "“Excelente trato con las personas”",
      text: "Todos los currículums de vendedor lo dicen. Los artículos por ticket o tu lugar en el ranking de ventas del equipo lo dicen con pruebas.",
    },
    {
      title: "Anotar solo el trabajo de caja",
      text: "Casi todos los vendedores atienden la caja; menos venden de verdad. Si tus cifras de venta son buenas, ponlas primero y deja la caja en una sola línea.",
    },
    {
      title: "Omitir la temporada de fiestas",
      text: "La temporada alta muestra que aguantas las semanas más intensas del año. Menciona el volumen o los turnos extra si destacan.",
    },
  ],
  faq: [
    {
      question: "¿Qué habilidades debe mostrar un currículum de vendedor de tienda?",
      answer:
        "Ventas y atención al cliente, los sistemas de punto de venta e inventario que usaste, visual merchandising y manejo de efectivo. Respalda cada una con una cifra de los reportes de tu tienda.",
    },
    {
      question: "¿Cómo describo el trabajo en tienda si no tenía metas de venta?",
      answer:
        "Usa lo que se contaba: clientes atendidos por turno, devoluciones, inscripciones, entregas recibidas o montajes terminados. Cualquier conteo honesto vale más que una lista de funciones.",
    },
    {
      question: "¿Debo anotar trabajos de tienda de medio tiempo o de temporada?",
      answer:
        "Sí, con sus fechas. Varios trabajos cortos en tiendas muestran experiencia constante en el mismo campo. Si la lista crece, agrupa los más antiguos en una sola línea.",
    },
  ],
};

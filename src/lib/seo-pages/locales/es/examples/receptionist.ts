import type { ExampleWords } from "../../../examples";

export const receptionist: ExampleWords<"receptionist"> = {
  role: "Recepcionista",
  card: "Llamadas, visitas y agendas bien llevadas: la primera impresión de una oficina.",
  description:
    "Ejemplo de currículum de recepcionista con cifras de llamadas, visitas y agenda, y la atención al cliente y el Microsoft Office que piden las ofertas.",
  intro:
    "La recepcionista es la primera persona que ve un cliente y la voz de la línea principal. Un buen currículum muestra cuánto movimiento tiene esa recepción y qué tan bien la llevas: llamadas al día, visitas, salas reservadas y los pequeños sistemas que mantienen la oficina en calma.",
  person:
    "Jenna es inventada: una recepcionista con 6 años en una concesionaria de autos y un despacho de abogados en Tampa. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de recepcionista",
    basics: {
      headline: "Recepcionista de oficina",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Recepcionista con 6 años en recepciones con mucho movimiento, bilingüe en inglés y español. Mantiene los teléfonos atendidos, a las visitas bien recibidas, y las salas de reuniones y las agendas en orden para una oficina de 70 personas.",
    experience: [
      {
        title: "Recepcionista de oficina",
        bullets: [
          "Atiendo de 80 a 100 llamadas al día en un conmutador de 12 líneas para 25 abogados, transfiriendo cada llamada en menos de un minuto y tomando mensajes claros.",
          "Recibí y registré a unos 40 clientes y visitantes al día, reduciendo la espera en el vestíbulo de 12 minutos a 5 con un aviso de llegada por mensaje de texto.",
          "Reservé 6 salas de reuniones en Outlook para 70 personas, acabando con las reservas dobles que ocurrían unas 3 veces por semana.",
          "Escribí una guía de recepción con 30 solicitudes frecuentes, para que el personal temporal cubriera la recepción solo tras 1 día de traspaso.",
        ],
      },
      {
        title: "Recepcionista",
        bullets: [
          "Atendí 120 llamadas al día en inglés y español para ventas y servicio, y agendé 35 citas de servicio al día en el sistema de la concesionaria.",
          "Llamé a los clientes 1 día antes de su cita de servicio, lo que redujo las ausencias de 14% a 6% en 4 meses.",
        ],
      },
    ],
    education: [{ degree: "A.A.", field: "Administración de empresas" }],
    skills: [
      {
        label: "Recepción",
        items: [
          "Conmutador multilínea",
          "Registro de visitas",
          "Gestión de agendas",
          "Captura de datos",
          "Correo y mensajería",
          "Atención al cliente",
        ],
      },
      {
        label: "Software",
        items: ["Microsoft Outlook", "Microsoft Word", "Excel", "Microsoft Teams"],
      },
      { label: "Idiomas", items: ["Inglés", "Español"] },
    ],
  },
  lines: [
    {
      weak: "Contesté teléfonos y recibí a las visitas.",
      strong:
        "Recibí y registré a unos 40 clientes y visitantes al día, reduciendo la espera en el vestíbulo de 12 minutos a 5 con un aviso de llegada por mensaje de texto.",
    },
    {
      weak: "Responsable de reservar las salas de reuniones.",
      strong:
        "Reservé 6 salas de reuniones en Outlook para 70 personas, acabando con las reservas dobles que ocurrían unas 3 veces por semana.",
    },
    {
      weak: "Amable y profesional, con excelentes habilidades de comunicación.",
      strong:
        "Llamé a los clientes 1 día antes de su cita de servicio, lo que redujo las ausencias de 14% a 6% en 4 meses.",
    },
  ],
  skills: [{ label: "Recepción" }, { label: "Software de oficina" }],
  tips: [
    {
      title: "Muestra cuánto movimiento tiene tu recepción",
      text: "Llamadas al día, líneas del conmutador, visitas, el tamaño de la oficina. Estas cifras le dicen a un gerente de oficina que puedes con su recepción en una mañana llena.",
    },
    {
      title: "Nombra los sistemas que manejas",
      text: "Conmutador, registro de visitas, reserva de salas, agenda o software del consultorio. Una recepcionista que ya conoce las herramientas necesita menos capacitación.",
    },
    {
      title: "Anota tus idiomas",
      text: "Muchas recepciones atienden llamadas en más de un idioma. Nombra cada idioma en el que puedes atender, en el resumen y en las habilidades.",
    },
  ],
  mistakes: [
    {
      title: "Solo “contesté teléfonos”",
      text: "Toda recepcionista contesta teléfonos. Agrega cuántas llamadas, para cuántas personas y qué organizaste para hacerlo más fácil.",
    },
    {
      title: "Frases hechas para las habilidades blandas",
      text: "“Amable y profesional” aparece en casi todos los currículums de recepción. Menos ausencias o esperas más cortas en el vestíbulo lo demuestran.",
    },
    {
      title: "Omitir lo que hiciste fuera del teléfono",
      text: "Correo, entregas, pedidos de insumos, preparación de reuniones y credenciales para personal nuevo son trabajo real. Una línea con cifras muestra que llevas la oficina, no solo el mostrador.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de recepcionista?",
      answer:
        "El tipo de oficina, el volumen de llamadas y visitas, los sistemas de teléfono y agenda que usaste, tu software de oficina, tus idiomas y las tareas que les quitaste de encima a otras personas.",
    },
    {
      question: "¿Cómo escribo un currículum de recepcionista sin experiencia?",
      answer:
        "Empieza con trabajo de atención al cliente en comercio, restaurantes o un centro de llamadas. Muestra el volumen y cómo manejaste los momentos de más trabajo, y agrega tu mecanografía y tus habilidades de Microsoft Office o Google Workspace.",
    },
    {
      question: "¿Cómo paso de recepcionista a asistente administrativa?",
      answer:
        "Muestra el trabajo administrativo que ya haces: agendas, viajes, pedidos de insumos, captura de datos e informes. Dale una cifra a cada cosa, y di en tu resumen el puesto que buscas.",
    },
  ],
};

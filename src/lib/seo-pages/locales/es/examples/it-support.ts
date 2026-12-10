import type { ExampleWords } from "../../../examples";

export const itSupport: ExampleWords<"it-support"> = {
  role: "Técnico de soporte de TI",
  card: "Tickets resueltos, equipos configurados y problemas repetidos eliminados, de mesa de ayuda a soporte en sitio.",
  description:
    "Ejemplo de currículum de soporte de TI: tickets, configuración de equipos y resolución al primer contacto en cifras, y las habilidades de Microsoft 365.",
  intro:
    "Los currículums de soporte de TI suelen quedarse en “resolví tickets y configuré laptops”. Eso lo hace cualquier mesa de ayuda. Quien contrata quiere ver cuántos, qué tan rápido y qué problemas dejaron de volver. Este ejemplo cuenta tickets, tiempo de configuración y las soluciones que redujeron las llamadas repetidas.",
  person:
    "Brian es inventado: un técnico de soporte de TI con 7 años, de la mesa de ayuda de una imprenta al soporte de escritorio en una aseguradora de Des Moines. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de soporte de TI",
    basics: {
      headline: "Especialista en soporte de TI",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Especialista en soporte de TI con 7 años en mesa de ayuda y soporte de escritorio para oficinas de 200 a 600 personas. Resuelve en la primera llamada cuando puede, administra flotas de Windows y Mac, y escribe las guías que evitan que los mismos tickets vuelvan.",
    experience: [
      {
        title: "Especialista en soporte de TI",
        bullets: [
          "Resolví unos 25 tickets al día en ServiceNow para 600 empleados, con una resolución al primer contacto del 78% y una calificación de 4.7 sobre 5.",
          "Pasé 450 laptops Windows a Intune y 80 Mac a Jamf, y bajé la configuración de un equipo nuevo de 3 horas a 40 minutos.",
          "Escribí 60 artículos de la base de conocimiento sobre contraseñas, VPN e impresoras, que redujeron esos tickets un 30% en 6 meses.",
          "Eliminé 1,200 cuentas inactivas de Active Directory con un script de PowerShell y cerré una brecha que había señalado la auditoría anual.",
        ],
      },
      {
        title: "Técnico de mesa de ayuda",
        bullets: [
          "Atendí 40 llamadas y chats al día para 3 oficinas y escalé menos del 10% de los tickets al equipo de redes.",
          "Configuré laptops, teléfonos y cuentas de Microsoft 365 para 150 personas recién contratadas, con cada equipo listo la primera mañana.",
        ],
      },
    ],
    education: [{ degree: "A.A.S.", field: "Tecnologías de la información" }],
    skills: [
      {
        label: "Soporte",
        items: ["Mesa de ayuda", "Soporte de escritorio", "ServiceNow", "ITIL", "Soporte remoto"],
      },
      {
        label: "Sistemas",
        items: [
          "Windows 11",
          "macOS",
          "Active Directory",
          "Microsoft 365",
          "Intune",
          "Jamf",
          "PowerShell",
        ],
      },
    ],
    certifications: [{ name: "CompTIA A+" }, { name: "ITIL 4 Foundation" }],
  },
  lines: [
    {
      weak: "Responsable de los tickets de la mesa de ayuda.",
      strong:
        "Resolví unos 25 tickets al día en ServiceNow para 600 empleados, con una resolución al primer contacto del 78% y una calificación de 4.7 sobre 5.",
    },
    {
      weak: "Configuré laptops nuevas para los empleados.",
      strong:
        "Pasé 450 laptops Windows a Intune y 80 Mac a Jamf, y bajé la configuración de un equipo nuevo de 3 horas a 40 minutos.",
    },
    {
      weak: "Ayudé con la limpieza de Active Directory.",
      strong:
        "Eliminé 1,200 cuentas inactivas de Active Directory con un script de PowerShell y cerré una brecha que había señalado la auditoría anual.",
    },
  ],
  skills: [{ label: "Soporte" }, { label: "Sistemas" }, { label: "Scripting" }],
  tips: [
    {
      title: "Usa las cifras que mide tu mesa",
      text: "Tickets al día, resolución al primer contacto, tiempo de resolución, calificación de usuarios, tasa de escalamiento. Si no conoces una cifra exacta, usa un rango que puedas explicar en una entrevista.",
    },
    {
      title: "Nombra los sistemas que manejas",
      text: "Escribe los nombres exactos: Microsoft 365, Active Directory, Intune, Jamf, ServiceNow. Las ofertas los mencionan, y un reclutador buscará las mismas palabras.",
    },
    {
      title: "Muestra las soluciones que duraron",
      text: "Un script, una guía o un cambio de configuración que hizo desaparecer todo un tipo de ticket es lo que te lleva de la mesa de ayuda a sistemas. Dale su propia línea.",
    },
  ],
  mistakes: [
    {
      title: "“Brindé soporte técnico a usuarios finales”",
      text: "Eso es el nombre del puesto en una frase. Di cuántos usuarios, qué problemas y qué resultó.",
    },
    {
      title: "Una lista de cada sistema que has tocado",
      text: "Sistemas operativos viejos y herramientas que ya nadie usa empujan hacia abajo las actuales. Deja lo que pide la oferta y lo que usaste en los últimos años.",
    },
    {
      title: "Omitir las certificaciones",
      text: "Muchas ofertas de mesa de ayuda piden CompTIA A+ o algo parecido. Si la tienes, ponla donde se vea, con el año; si la estás preparando, dilo.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de soporte de TI?",
      answer:
        "El tamaño de la base de usuarios que atendiste, los sistemas y herramientas con los que trabajas, tus cifras de tickets, las soluciones que redujeron problemas repetidos y certificaciones como CompTIA A+.",
    },
    {
      question: "¿Necesito una certificación para un empleo de soporte de TI?",
      answer:
        "No siempre, pero muchas ofertas de nivel inicial piden CompTIA A+ o la valoran. La experiencia práctica, aunque venga de un laboratorio en casa o de voluntariado, también ayuda si la presentas con claridad.",
    },
    {
      question: "¿Cómo paso de la mesa de ayuda a un puesto de sistemas o redes?",
      answer:
        "Muestra el trabajo más profundo que ya haces: scripts, administración de equipos, limpieza de cuentas, arreglos de red. Luego agrega la certificación o el laboratorio que encaje con el puesto que buscas.",
    },
  ],
};

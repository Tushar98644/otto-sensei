import type { Messages } from "..";
import type { Translation } from "../../types";

// La página /hiring-signals para fundadores, en español.
export default {
  meta: {
    title: "Señales de contratación: qué empresas contratan para un puesto",
    description:
      "Mira qué empresas publicaron ofertas para un puesto o una habilidad en los últimos {days} días, desde las páginas de empleo de las propias empresas. Gratis en Claude y ChatGPT con {connector}.",
  },
  eyebrow: "Para fundadores que venden a empresas",
  title: "Mira quién contrata",
  titleEm: "para un puesto o una habilidad",
  intro:
    "Contratar para un puesto puede indicar que una empresa necesita herramientas para ese equipo. Escribe un puesto o una habilidad y mira qué empresas publicaron ofertas en los últimos {days} días, cuántas y dónde está su página de empleo.",
  example: {
    title: "Un ejemplo en vivo",
    intro:
      "Las {rows} empresas con más ofertas para tres búsquedas, desde las páginas de empleo que lee {brand}. Esta página se actualiza una vez al día.",
    query: "Búsqueda: «{query}»",
    company: "Empresa",
    roles: "Ofertas, últimos {days} días",
    titles: "Puestos de ejemplo",
    careers: "Página de empleo",
    careersLink: "Página de empleo de {company}",
    via: "vía {source}",
    more: {
      one: "y {count} empresa más",
      other: "y {count} empresas más",
    },
    none: "Ninguna empresa publicó una oferta que encaje en los últimos {days} días.",
    unavailable: "El ejemplo en vivo no está disponible ahora. Inténtalo más tarde.",
    note: "Solo se cuentan las ofertas de las páginas de empleo propias de cada empresa que lee {brand}, como Greenhouse, Lever, Ashby y Workday. Una empresa puede tener más ofertas en otros sitios.",
  },
  how: {
    title: "Qué muestra",
    items: {
      count: {
        title: "Cuántas ofertas",
        text: "Las ofertas que encajan y que cada empresa publicó por primera vez en los últimos {days} días. Una oferta en varias ciudades cuenta una vez.",
      },
      titles: {
        title: "Algunos puestos de ejemplo",
        text: "Hasta {titles} títulos de puesto por empresa, primero los más nuevos, para que veas qué tipo de puesto es.",
      },
      link: {
        title: "Dónde mirar",
        text: "Un enlace a la página de empleo de la empresa, con el software de selección que usa. No se copia ninguna descripción de oferta.",
      },
    },
  },
  use: {
    title: "Úsalo en Claude o ChatGPT",
    intro:
      "Las señales de contratación son la herramienta {tool} de {connector}, el conector gratuito de {brand}. No necesitas cuenta ni iniciar sesión.",
    url: "Dirección del conector",
    claude:
      "En Claude, abre Configuración, luego Conectores, luego Añadir conector personalizado. Pega la dirección y deja vacía la autenticación.",
    chatgpt:
      "En ChatGPT, abre Plugins y añade un servidor MCP personalizado. Pega la dirección y elige sin autenticación.",
    code: "En Claude Code, ejecuta:",
    ask: "Luego pregunta, por ejemplo:",
    prompt: "¿Qué empresas están contratando ingenieros de Rust ahora mismo? Usa {tool}.",
    limit: "Devuelve hasta {companies} empresas por pregunta.",
  },
  waitlist: {
    title: "¿Quieres más que una lista?",
    intro:
      "Puede que construyamos una versión más completa. Todavía no existe. Dinos qué partes usarías y te escribiremos si la construimos.",
    pick: "¿Qué partes usarías?",
    features: {
      filters: "Filtros por lugar, nivel y trabajo remoto",
      alerts: "Avisos cuando una empresa empiece a contratar para tus puestos",
      csv: "Exportar la lista como archivo CSV",
    },
    email: "Correo del trabajo",
    emailHint: "Solo lo usamos para contarte sobre las señales de contratación.",
    note: "¿Qué vendes o qué puestos sigues?",
    noteHint: "Opcional.",
    submit: "Unirme a la lista de espera",
    done: "Ya estás en la lista. Te escribiremos si lo construimos.",
    invalidEmail: "Escribe un correo, como nombre@empresa.com.",
    failed: "No se pudo enviar. Inténtalo de nuevo en un minuto.",
    privacy: "Guardamos tu correo con tu nota. Lee la <link>política de privacidad</link>.",
  },
} satisfies Translation<Messages["hiringSignals"]>;

import type { Messages } from "..";
import type { Translation } from "../../types";

// The home page's hero, product window, floating cards, open-jobs strip and Works-with marquee, in Spanish.
export default {
  announce: {
    tag: "Nuevo",
    text: "<b>Hoy</b> · tus próximos pasos en una sola pantalla",
  },
  title: { line1: "Toda tu búsqueda de empleo,", line2: "en un solo lugar." },
  sub: "Otto revisa tu currículum, ordena las vacantes para ti y prepara cada siguiente paso. <b>Tú lo repasas y lo envías.</b>",
  cta: {
    check: "Revisar mi currículum",
    continueWith: "Seguir con {title}",
    sample: "Ver un día de ejemplo",
  },
  assure: {
    card: "Sin tarjeta",
    submit: "Tú siempre pulsas Enviar",
    deleted: "Tu archivo se lee y luego se borra",
  },
  tabs: {
    label: "Mira a Otto en acción",
    long: {
      home: "Inicio",
      check: "Revisión del currículum",
      jobs: "Empleos",
      chrome: "Otto para Chrome",
    },
    short: {
      home: "Inicio",
      check: "Currículum",
      jobs: "Empleos",
      chrome: "Chrome",
    },
  },
  sample: {
    data: "Datos de ejemplo",
    tag: "Ejemplo",
    site: "Sitio de ejemplo",
    form: "Formulario de ejemplo",
  },
  // The app's own sidebar words (dashboard nav), so the sample screens match the app.
  app: {
    newResume: "Nuevo currículum",
    nav: {
      home: "Inicio",
      resumes: "Currículums",
      jobs: "Empleos",
      applications: "Postulaciones",
      letters: "Cartas",
      interview: "Entrevistas",
      portfolio: "Portafolio",
      careerLog: "Diario de carrera",
    },
  },
  jobs: {
    northwind: {
      title: "Diseñador de producto sénior",
      place: "Londres · Híbrido",
      why: "Pide sistemas de diseño, como tu último puesto.",
    },
    fabrikam: {
      title: "Diseñador de producto, Pagos",
      place: "Remoto (Reino Unido)",
      why: "El mismo tipo de puesto que el tuyo.",
    },
    tailspin: {
      title: "Diseñador UX, Crecimiento",
      place: "Londres · Presencial",
      why: "Busca investigación de usuarios, que tu currículum muestra.",
    },
  },
  match: {
    strong: "Coincidencia fuerte",
    good: "Buena coincidencia",
  },
  home: {
    sr: "Ejemplo de la página de inicio de Otto: un saludo de bienvenida, el siguiente paso (preparar la entrevista de hoy en Woodgrove) y tres herramientas: revisar un currículum, adaptarlo a una oferta y elegir un formato.",
    meta: "3 currículums",
    title: "Hola de nuevo",
    phrase: "Sigue donde lo dejaste, o adapta un currículum a un nuevo empleo.",
    upNext: "Lo que sigue",
    when: "Hoy · 14:30",
    step: "Prepárate para tu entrevista en {company}",
    role: "Diseñador de producto",
    start: "Empezar a preparar",
    month: "Dic",
    weekday: "Martes",
    tools: {
      check: {
        tab: "Vista del reclutador",
        title: "Revisar un currículum",
      },
      tailor: {
        tab: "Adaptar",
        title: "Adaptar a una oferta",
      },
      formats: {
        tab: "Formatos",
        title: "Elegir un formato",
      },
    },
  },
  check: {
    sr: "Ejemplo de revisión del currículum en Otto: el software de selección lee el nombre, la experiencia y los puestos, pero no las habilidades en una tabla, y las fechas mezclan dos formatos. Dos cosas que corregir primero.",
    title: "Revisión del currículum",
    fix: "Corregirlas",
    steps: {
      upload: "Subir",
      review: "Vista del reclutador",
      fix: "Corregir líneas",
      tailor: "Adaptar",
      download: "Descargar",
    },
    stepOf: "Paso 2 de 5",
    read: "leí 1 página, 212 palabras",
    says: "El software de selección lee casi todo. Un reclutador notaría primero 2 detalles.",
    toFix: "2 detalles que corregir",
    passed: "11 revisiones del archivo superadas",
    first: {
      title: "Corrige esto primero",
      note: "Lo poco que conviene cambiar antes que nada.",
      skills: {
        title: "Tus habilidades están en una tabla",
        detail:
          "El software de selección se salta las tablas. Pon tus habilidades en una lista simple.",
      },
      dates: {
        title: "Tus fechas mezclan dos formatos",
        detail: "Elige un formato, como mar. 2023, y úsalo en todo el currículum.",
      },
      show: "Ver la línea",
    },
    notices: {
      title: "Lo que nota un reclutador",
      line: "1 línea no dice qué cambió",
    },
    reads: {
      title: "Lo que lee el software de selección",
      meta: "PDF · 1 página · 212 palabras",
      contact: "{email} · Londres",
      work: "Experiencia",
      role: "Diseñador de producto, Tailspin · 2021 – hoy",
      line: "Rediseñé la página de pago con el equipo de pagos.",
    },
    fields: {
      work: {
        label: "Experiencia",
        value: "4 puestos",
      },
      dates: {
        label: "Fechas",
        value: "2 formatos mezclados",
        short: "2 formatos",
      },
      skills: {
        label: "Habilidades",
        value: "En una tabla, no se leen",
        short: "No se leen",
      },
    },
  },
  jobsView: {
    sr: "Ejemplo de la página de empleos de Otto: ofertas ordenadas según el currículum, cada una con el motivo por el que encaja, en una lista junto a un mapa.",
    eyebrow: "Tus coincidencias",
    open: "{count} vacantes abiertas",
    updated: "actualizado el {date}",
    ranked: "Ordenadas según tu currículum",
    title: "Empleos",
    lede: "Ofertas abiertas de las páginas de empleo de las empresas, ordenadas según cuánto encaja cada una con tu currículum.",
    list: "Lista",
    map: "Mapa",
    found: "<b>Encontré 6 ofertas que encajan con tu currículum.</b> 6 son nuevas hoy.",
    looking: "Buscas:",
    chips: {
      level: "Sénior",
      field: "Diseñador de producto",
      place: "Londres o remoto",
    },
    tailor: "Adaptar mi currículum",
    save: "Guardar",
  },
  chrome: {
    sr: "Ejemplo de formulario de empleo en {site}, rellenado por Otto para Chrome con un currículum adaptado y respuestas guardadas. La pregunta del visado te espera a ti, y Otto nunca pulsa Enviar.",
    nav: { careers: "Empleo", teams: "Equipos", life: "La vida en {company}" },
    kicker: "Diseño · Londres · Híbrido",
    apply: "Postúlate ahora",
    fields: {
      name: "Nombre completo",
      email: "Correo electrónico",
      resume: "Currículum",
      visa: "¿Necesitas visado para trabajar en el Reino Unido?",
      select: "Selecciona…",
      why: "¿Por qué quieres trabajar aquí?",
    },
    needs: "Te necesita",
    answer:
      "Mi trabajo en el checkout de {before} trataba de sistemas de diseño que escalan, y ese es el trabajo para el que contrata {company}",
    fromSaved: "De tus respuestas guardadas",
    submit: "Enviar postulación",
    onlyYou: "Solo tú pulsas esto",
    filling: "<b>Rellenando este formulario.</b> Revisa cada respuesta antes de enviar.",
    steps: {
      contact: "Datos de contacto",
      resume: "Currículum adaptado",
      links: "Enlaces",
      answers: "Respuestas guardadas",
      visa: "Pregunta del visado",
      review: "Tu revisión",
    },
    never: "<b>Otto nunca pulsa Enviar.</b> Se detiene aquí y te espera.",
  },
  phone: {
    home: {
      sr: "Ejemplo de la página de inicio de Otto: un saludo de bienvenida y el siguiente paso, preparar la entrevista de hoy en Woodgrove.",
    },
    check: {
      sr: "Ejemplo de revisión del currículum en Otto: las habilidades en una tabla no se leen y las fechas mezclan dos formatos, así que esas son las dos cosas que corregir primero.",
    },
    jobs: {
      sr: "Ejemplo de la página de empleos de Otto: ofertas ordenadas según el currículum, cada una con el motivo por el que encaja.",
    },
    chrome: {
      sr: "Ejemplo de formulario de empleo en {site}, rellenado por Otto para Chrome. La pregunta del visado te espera a ti, y solo tú pulsas Enviar.",
      lede: "<b>Rellenado por Otto.</b> Solo tú pulsas Enviar.",
      why: "Por qué {company}",
      saved: "Respuesta guardada",
    },
  },
  cards: {
    toFix: "<b>2 cosas</b> por corregir",
    moved: "{company} pasó a Entrevista",
    fromEmail: "Ejemplo · de tu correo",
  },
  proof: {
    region: "Vacantes abiertas y dónde funciona Otto",
    label: "Vacantes abiertas que Otto puede ordenar para ti",
    count: "{count} vacantes abiertas",
    source: "De nuestra lista de empleos",
    updated: "· actualizado el {date}",
    worksWith: "Funciona con",
    fillsOn: "Rellena formularios en",
    findFrom: "Busca empleos desde",
  },
  promises: {
    submit: {
      title: "Tú pulsas Enviar.",
      text: "Otto rellena formularios y redacta notas. No sale nada hasta que tú lo envías.",
    },
    deleted: {
      title: "Se lee y se borra.",
      text: "La revisión gratis lee tu archivo y luego lo borra.",
    },
    numbers: {
      title: "Sin cifras inventadas.",
      text: "Cuando una línea necesita una cifra, Otto te pide la real.",
    },
  },
  marquee: {
    lead: {
      sites: "Otto funciona en <b>los portales de empleo que ya usas</b>",
      apps: "y dentro de <b>las apps de IA con las que chateas</b>.",
    },
    label: "Sitios y apps con los que funciona Otto",
    kinds: {
      fills: "Rellena formularios",
      inside: "Funciona dentro",
      matches: "Muestra vacantes",
      source: "Fuente de empleos",
    },
  },
} satisfies Translation<Messages["homeHero"]>;

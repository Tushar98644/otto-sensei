import type { Messages } from "..";
import type { Translation } from "../../types";

// The home page, in Spanish.
export default {
  meta: {
    title: "Revisor y creador de currículum ATS gratis, con IA",
    description:
      "Revisa y crea tu currículum ATS gratis con la IA de Otto, más vacantes según tu currículum, seguimiento de postulaciones, preparación para entrevistas y portafolio.",
  },
  cta: {
    check: "Revisar mi currículum",
    continueWith: "Seguir con {title}",
  },
  hero: {
    title: "Toda tu búsqueda de empleo,",
    titleEm: "en <b>un solo lugar</b>.",
    lead: "Corrige los problemas con la ayuda de Otto y luego ve {count} vacantes abiertas ordenadas para ti.",
    leadNoCount:
      "Corrige los problemas con la ayuda de Otto y luego ve vacantes abiertas ordenadas para ti.",
    screenAlt:
      "La revisión de Otto del currículum de Maya Chen: dos avisos para corregir primero, un diseño a dos columnas y una imagen, cada uno con su motivo.",
    noSignup: "Gratis, sin registro. Tu archivo se lee y luego se borra.",
    another: "O <link>revisa otro archivo</link>. Se lee y luego se borra.",
    jobPost: "¿Tienes una oferta de empleo? <link>Revisa tu compatibilidad</link>",
  },
  upload: {
    opening: "Abriendo {name} en el estudio.",
    oneFile: "Elige un solo archivo a la vez.",
    problems: {
      unsupported: "Ese tipo de archivo no es compatible.",
      unsupportedKinds: "Ese tipo de archivo no es compatible. Elige un archivo {kinds}.",
      kinds: "{first} o {last}",
      empty: "Ese archivo está vacío. Elige otro.",
      tooBig: "Ese archivo es demasiado grande. El límite es {limit}.",
    },
    drop: "Suelta tu currículum para revisarlo",
    formats: "PDF o Word (.docx), hasta {size}",
  },
  features: {
    proIncluded: "Incluido en {pro} y {max}",
    chrome: "Otto para Chrome",
    chromeSoon: "Otto para Chrome, muy pronto",
    newTab: "(se abre en una pestaña nueva)",
    check: {
      title: "Las columnas pueden desordenar lo que lee el software",
      text: "Sube un PDF o Word y mira el texto plano que extrae el software de selección, con el motivo de cada comprobación.",
      see: "Lo que ves",
      reads: "Lo que lee el software",
      seeAlt:
        "El currículum de Maya Chen a dos columnas en PDF: habilidades, idiomas y estudios a la izquierda, sus empleos a la derecha.",
      readsAlt:
        "El mismo currículum como lo lee el software de selección: las habilidades de la columna izquierda se mezclan con las líneas de sus empleos.",
      link: "Cómo lee un currículum el software de selección",
    },
    lineFix: {
      title: "Mejora frases débiles con tus propios datos",
      text: "Otto te muestra qué falla en una frase y te pide el dato que falta. Luego la reescribe con tu respuesta, y tú la conservas, la editas o la omites.",
      fact: "{fixes} mejoras al mes gratis con una cuenta",
      answeredAlt:
        "Otto pregunta a cuántos clientes atendía la persona; responde 'About 150 a day'.",
      resultAlt:
        "La versión de Otto con esa respuesta: 'Served about 150 customers daily, making every smoothie to order and keeping service fast through weekend rush periods'.",
      link: "Pruébalo con tu currículum",
    },
    jobs: {
      title: "{count} vacantes abiertas, ordenadas según tu currículum",
      titleNoCount: "Vacantes abiertas, ordenadas según tu currículum",
      text: "Otto lee cada día las páginas de empleo de las empresas y feeds públicos, y ordena las vacantes de tu campo. Una cuenta gratis muestra tus {free} mejores; Pro las muestra todas.",
      link: "Ver mis empleos compatibles",
    },
    match: {
      title: "Tu compatibilidad, en la misma oferta",
      text: "En LinkedIn, Indeed y páginas de empleo, Otto muestra qué habilidades de la oferta tiene tu currículum y cuáles faltan. Es gratis con una cuenta, y la oferta nunca sale de tu navegador.",
      alt: "Otto para Chrome junto a una oferta de Senior Product Designer en LinkedIn, con las habilidades que tiene el currículum y las que faltan.",
      link: "Agregar a Chrome",
    },
    fill: {
      title: "Formularios rellenados, no enviados",
      text: "En Greenhouse, Lever, Ashby y Workday, Otto rellena tus datos con tu currículum y tus respuestas guardadas, y adjunta tu currículum. Tú revisas cada respuesta y pulsas Enviar.",
      alt: "Un formulario de Greenhouse con los datos y el currículum de Maya Chen. El panel de Otto dice que rellenó 13 campos, dejó las preguntas de autoidentificación para ella y que revise cada respuesta antes de enviar.",
    },
    inbox: {
      title: "Los correos de empleo mueven las tarjetas de tu tablero",
      text: "Crea un filtro de Gmail que reenvíe a Otto los correos de empleo. Un agradecimiento añade el empleo, una invitación lo pasa a entrevistas y un rechazo lo cierra.",
      alt: "El tablero de candidaturas de Maya Chen tras sus correos de empleo: Quill pasó a entrevistas con la fecha de la invitación y Northwind a rechazada.",
      link: "Cómo funciona el seguimiento",
    },
    interview: {
      title: "Un paquete de preparación para cada entrevista",
      text: "Otto lee la oferta y tu currículum, y escribe las preguntas probables e historias a partir de tus propias líneas. Practica en voz alta, con Otto como entrevistador.",
      link: "Más sobre la preparación de entrevistas",
    },
    portfolio: {
      title: "Un portafolio web, no un currículum en una página",
      text: "Elige uno de {count} diseños y Otto lo llena con tus proyectos, experiencia y enlaces. Lo alojamos en ottosensei.com/p/tu-nombre.",
      paperAlt:
        "El portafolio de Maya Chen con el diseño Paper: su nombre a rotulador sobre un zorro junto al mar.",
      gazetteAlt:
        "El mismo portafolio con el diseño Gazette, compuesto como un periódico antiguo: The Daily Chen.",
      link: "Crear mi portafolio",
    },
  },
  wontDo: {
    title: "Lo que Otto no hará",
    pledges: {
      score: {
        claim: "Inventar una puntuación.",
        reason: "Recibes revisiones claras con sus motivos, no un número misterioso sobre 100.",
      },
      numbers: {
        claim: "Inventar tus cifras.",
        reason: "Otto te pide tus cifras y resultados reales, y tú apruebas cada cambio.",
      },
      download: {
        claim: "Cobrarte por descargar.",
        reason: "Edita y descarga todos los PDF que quieras. Sin muro de pago en el último paso.",
      },
      file: {
        claim: "Quedarse con tu archivo.",
        reason:
          "Leemos lo que subes para obtener el texto y luego lo descartamos. Tus currículums se quedan en tu navegador, a menos que inicies sesión para respaldarlos. <link>Cómo tratamos los datos</link>",
      },
    },
  },
  pricingTeaser: {
    title: "Gratis para lo básico.",
    titleEm: "Más cuando la búsqueda se intensifica.",
    free: "<b>{plan}:</b> revisa, corrige y descarga {resumes} en PDF, con {fixes} correcciones de línea de Otto al mes.",
    pro: "<b>{plan}, {price} al mes:</b> adaptación, cartas de presentación, todos los empleos compatibles, hasta {resumes} y {applications}. {close}",
    resumes: { one: "{count} currículum", other: "{count} currículums" },
    trackedApplications: {
      one: "{count} postulación en seguimiento",
      other: "{count} postulaciones en seguimiento",
    },
    trial: "Pruébalo {days} días por {price}.",
    link: "Ver precios",
  },
  faq: {
    title: "Antes de empezar",
    applications: { one: "{count} postulación", other: "{count} postulaciones" },
    items: {
      free: {
        question: "¿De verdad es gratis descargar?",
        answer:
          "Sí. La edición, las revisiones del reclutador y las descargas en PDF son gratis, sin muro de pago en el último paso, y Free incluye {fixes} correcciones de línea al mes con Otto. Pro y Max suman el resto de la ayuda con IA de Otto, más formatos, más currículums y descargas en Word.",
      },
      ats: {
        question: "¿Qué es un ATS?",
        answer:
          "Un sistema de seguimiento de candidatos (applicant tracking system): el software que usa la mayoría de los empleadores para recibir y ordenar postulaciones. Lee el texto de tu archivo, y los diseños llamativos pueden desordenarlo. Otto te muestra exactamente lo que lee.",
      },
      invent: {
        question: "¿Otto inventará cosas en mi currículum?",
        answer:
          "No. Otto te pide datos, como cifras y resultados, y solo usa lo que le dices. Revisas cada cambio antes de que entre en tu currículum.",
      },
      talk: {
        question: "¿Puedo hablar en vez de escribir?",
        answer:
          "Sí. Los cuadros donde le escribes a Otto tienen un micrófono, incluidas las preguntas de Otto cuando corrige una línea. Presiónalo y habla, y vuelve a presionarlo cuando termines. Funciona en cualquier navegador moderno. En algunos navegadores, como Brave y Firefox, tendrás que iniciar sesión. Otto guarda solo el texto.",
      },
      account: {
        question: "¿Necesito una cuenta?",
        answer:
          "No para revisar, editar o descargar. Los respaldos y las {fixes} correcciones de línea de Otto al mes necesitan una cuenta gratis: inicia sesión con Google o con un código de 6 dígitos que te llega por correo, sin contraseña. El resto de la ayuda con IA de Otto, la lista completa de empleos compatibles (Free muestra tus {matches} más cercanos) y el seguimiento de más de {applications} vienen con {pro}. {trialHeadline}: {trialSentence}",
      },
      data: {
        question: "¿Dónde se guardan mis datos?",
        answer:
          "Tus currículums se guardan en tu navegador. Si inicias sesión, también guardamos un respaldo para que puedas abrirlos en cualquier dispositivo. Leemos los archivos que subes para obtener el texto y luego los descartamos. Los detalles están en nuestra <link>política de privacidad</link>.",
      },
      cancel: {
        question: "¿Puedo cancelar cuando quiera?",
        answer:
          "Sí. Cancela tu plan desde la página de tu cuenta cuando quieras. Lo conservas hasta el final del período que pagaste, y no se te vuelve a cobrar.",
      },
      anyJob: {
        question: "¿Sirve para cualquier empleo?",
        answer:
          "Sí, desde tu primer empleo hasta puestos sénior, en cualquier área. La adaptación funciona con cualquier oferta de empleo que pegues. Otto lee mejor los currículums escritos en inglés. Los <link>ejemplos de currículum</link> muestran {count} empleos, desde recién egresados hasta ventas.",
      },
    },
  },
  finalCta: {
    otto: "Otto, la nutria, leyendo un currículum",
    title: "Mira lo que ve el software.",
  },
} satisfies Translation<Messages["home"]>;

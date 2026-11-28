import type { Messages } from "..";
import type { Translation } from "../../types";

// The GitHub to portfolio page, in Spanish.
export default {
  meta: {
    title: "Convierte tu GitHub en un sitio de portafolio",
    description:
      "Conecta GitHub y Otto redacta proyectos para tu portafolio con tus repos públicos y pull requests fusionados. Revisas cada línea. Con {pro}.",
  },
  breadcrumb: "Ruta de navegación",
  home: "Inicio",
  crumb: "De GitHub a portafolio",
  eyebrow: "Para desarrolladores · {pro}",
  title: "Convierte tu GitHub",
  titleEm: "en un sitio de portafolio.",
  intro:
    "Conecta tu cuenta de GitHub y Otto lee tus repos públicos y tus pull requests fusionados. Elige el trabajo del que estás orgulloso, Otto redacta una línea de proyecto para cada uno y tú revisas cada línea antes de que llegue a tu página.",
  action: "Empezar con mi GitHub",
  seePlan: "Mira lo que incluye {pro}",
  plan: "Los portafolios y los borradores de proyectos de GitHub vienen con {pro} ({price} al mes) y {max}.",
  trial: "{headline} por {price}.",
  reads: {
    title: "Qué hace Otto con tu GitHub",
    items: {
      own: {
        title: "Solo lee la cuenta que conectas",
        text: "Inicias sesión en GitHub una vez para conectarla. Otto nunca busca una cuenta por nombre, así que nadie puede poner tu trabajo en su página.",
      },
      public: {
        title: "Solo trabajo público",
        text: "Los repos públicos que son tuyos (no forks) y tus pull requests fusionados. Otto nunca publica nada en GitHub.",
      },
      drafts: {
        title: "Borradores que tú revisas",
        text: "Elige hasta {repos} repos y {pulls} pull requests a la vez. Otto redacta líneas de proyecto con el README, los temas y los lenguajes de cada repo. Te quedas con los proyectos que quieras y luego editas sus líneas una vez añadidas.",
      },
      numbers: {
        title: "Tus números de GitHub, si los quieres",
        text: "Estrellas, repos públicos, seguidores y lenguajes principales de la cuenta conectada. Ocúltalos cuando quieras.",
      },
      hosted: {
        title: "Alojado en tu propio enlace",
        text: "Nada que configurar ni dominio que comprar. Nada se publica hasta que tú lo publiques.",
      },
    },
  },
  designs: {
    title: "{shown} de los {count} diseños",
    intro:
      "La parte de arriba de cada diseño, con contenido de ejemplo. El tuyo se llena con tu currículum y tu GitHub, y puedes cambiar de diseño cuando quieras.",
    alt: "La parte de arriba del diseño de portafolio {name}, con contenido de ejemplo",
    items: {
      paper:
        "Dibujado a mano, con tarjetas entintadas y subrayados ondulados. Con GitHub conectado, tus repos públicos tienen su propia sección, con sus estrellas.",
      reel: "Un título enorme que gira sobre una esfera 3D, y luego cada proyecto en el marco de un dispositivo.",
    },
  },
  steps: {
    title: "Cómo funciona",
    items: {
      resume: {
        title: "Inicia sesión y elige un currículum",
        text: "Tu portafolio se crea a partir de un currículum, así que empieza por el tuyo: súbelo o empieza uno nuevo.",
      },
      design: {
        title: "Elige un diseño",
        text: "Todos los diseños usan el mismo contenido, así que puedes cambiar cuando quieras.",
      },
      connect: {
        title: "Conecta GitHub",
        text: "Inicia sesión en GitHub una vez desde tu página de portafolio. Otto solo lee datos públicos.",
      },
      add: {
        title: "Añade proyectos desde GitHub",
        text: "Elige repos y pull requests, revisa las líneas que redacta Otto y quédate con las que te gusten.",
      },
      publish: {
        title: "Publica",
        text: "Tu página se publica en tu propio enlace cuando tú lo digas.",
      },
    },
  },
  faq: {
    title: "Preguntas",
    drafts: {
      one: "{count} borrador de proyecto de GitHub",
      other: "{count} borradores de proyectos de GitHub",
    },
    planTrial: "La prueba de {days} días incluye {trialDrafts}.",
    items: {
      plan: {
        question: "¿Necesito {pro}?",
        answer:
          "Sí. Los portafolios vienen con {pro} y {max}, con alojamiento incluido. {pro} cuesta {price} al mes e incluye {proDrafts} al mes, y {max} incluye {maxDrafts}.",
      },
      username: {
        question: "¿Puedo probarlo con cualquier usuario de GitHub?",
        answer:
          "No. Otto solo lee una cuenta de GitHub que hayas conectado iniciando sesión en ella, así que no hay búsqueda por nombre y nadie puede convertir tus repos en su página.",
      },
      private: {
        question: "¿Otto ve mis repos privados?",
        answer:
          "No. Lee los repos públicos que son tuyos y tus pull requests fusionados, y nunca publica nada en GitHub.",
      },
      edit: {
        question: "¿Puedo cambiar lo que redacta Otto?",
        answer:
          "Sí. Revisas cada línea antes de añadirla y luego puedes editar, reordenar u ocultar proyectos.",
      },
      disconnect: {
        question: "¿Puedo desconectar GitHub?",
        answer:
          "Sí, cuando quieras, desde la tarjeta de GitHub en tu página de portafolio. Tus números de GitHub desaparecen entonces de tu página.",
      },
    },
  },
  closing: {
    title: "Tu código, en una página propia.",
    art: "Otto, la nutria, saludando",
  },
} satisfies Translation<Messages["githubPortfolio"]>;

import type { Messages } from "..";
import type { Translation } from "../../types";

// The job post checker page for people hiring, and the tool on it, in Spanish.
export default {
  meta: {
    title: "Revisa tu oferta de empleo gratis y compárala con ofertas abiertas",
    description:
      "Pega una oferta de empleo y mira cómo se comparan los años de experiencia y las habilidades que pide con ofertas abiertas similares del mismo nivel. Recuentos de ofertas reales. Gratis, sin iniciar sesión.",
  },
  toolName: "Revisor de ofertas de empleo de {brand}",
  eyebrow: "Gratis, para quien contrata",
  title: "¿Cómo se compara",
  titleEm: "tu oferta de empleo?",
  intro:
    "Mira cuántos años piden las ofertas abiertas similares y qué habilidades mencionan que la tuya no. Recuentos de ofertas reales, no consejos.",
  faqTitle: "Cómo funciona el revisor",
  faq: {
    compared: {
      question: "¿Qué compara el revisor?",
      answer:
        "Los años mínimos de experiencia que pide tu oferta y las habilidades que menciona, frente a ofertas abiertas para el mismo tipo de puesto y el mismo nivel. Otto lee en tu título el área y el nivel del puesto, igual que en cada oferta que recopila, y puedes cambiar ambos.",
    },
    similar: {
      question: "¿Qué ofertas cuentan como similares?",
      answer:
        "Ofertas abiertas de los últimos {days} días con la misma área y el mismo nivel. Un empleo publicado en varias ciudades cuenta una vez, y las candidaturas generales como «únete a nuestra bolsa de talento» no cuentan.",
    },
    sample: {
      question: "¿Por qué dice que no hay suficientes ofertas similares?",
      answer:
        "Con menos de {min} ofertas similares, un porcentaje o una mediana dicen más del azar que del mercado, así que Otto no muestra ningún número. Prueba un nivel cercano u otra área.",
    },
    years: {
      question: "¿Cómo se leen los años de experiencia?",
      answer:
        "De frases como «al menos 3 años de experiencia» o «5+ years of experience», tomando el número más bajo que pide la oferta. Muchas ofertas no indican ninguno, así que «Ninguno o 1 año» incluye ambos casos.",
    },
    skills: {
      question: "¿Qué habilidades muestra?",
      answer:
        "Hasta {top} habilidades, herramientas y certificaciones que más mencionan las ofertas similares, cada una con el porcentaje de ofertas que la menciona, separadas entre las que tu oferta menciona y las que no.",
    },
    stored: {
      question: "¿Se guarda o se comparte mi oferta?",
      answer:
        "No. Tu oferta se lee en nuestro servidor para encontrar sus años y habilidades, y luego se descarta. Los resultados son recuentos sobre muchas ofertas: nunca se muestra el texto, la empresa ni el enlace de otro empleo.",
    },
    advice: {
      question: "¿Mi oferta debería pedir lo mismo que las demás?",
      answer:
        "No por eso solamente. Estos números muestran lo que piden las ofertas similares, no lo que necesita tu puesto ni quién se postulará. Úsalos para detectar un requisito poco común y luego decide para tu puesto.",
    },
  },
  families: {
    engineering: "Ingeniería",
    data: "Datos e IA",
    design: "Diseño",
    product: "Producto",
    marketing: "Marketing",
    sales: "Ventas",
    support: "Atención al cliente",
    operations: "Operaciones",
    people: "Personas y reclutamiento",
    finance: "Finanzas",
    legal: "Legal",
  },
  levels: {
    entry: "Nivel inicial",
    mid: "Nivel intermedio",
    senior: "Sénior",
    lead: "Líder o superior",
  },
  tool: {
    privacy: "Tu oferta se lee en nuestro servidor y luego se descarta.",
    jobTitle: {
      label: "Título del puesto",
      placeholder: "Ingeniera backend sénior",
      missing: "Añade el título del puesto, como «Diseñador de producto».",
    },
    post: {
      label: "Oferta o requisitos",
      hint: "Opcional. Pega la oferta completa o solo lo que pide.",
    },
    family: { label: "Área del puesto", read: "Leerla del título" },
    level: { label: "Nivel", read: "Leerlo del título" },
    submit: "Comparar con ofertas abiertas",
    errors: {
      busy: "Son muchas revisiones a la vez. Vuelve a intentarlo en un rato.",
      invalid: "Revisa el título y la oferta, y vuelve a intentarlo.",
      failed: "No se pudo comparar tu oferta ahora. Vuelve a intentarlo en un minuto.",
    },
    noFamily: {
      title: "Otto no pudo saber qué tipo de puesto es",
      body: "Elige un área arriba y vuelve a comparar.",
    },
    notEnough: {
      title: "No hay suficientes ofertas similares",
      body: "Menos de {min} ofertas abiertas coinciden con esta área y este nivel, muy pocas para dar números justos. Prueba un nivel cercano u otra área.",
    },
    result: {
      family: "Área",
      level: "Nivel",
      similar: {
        one: "{count} oferta abierta similar",
        other: "{count} ofertas abiertas similares",
      },
      years: {
        title: "Años de experiencia",
        asked: {
          one: "Tu oferta pide al menos {count} año de experiencia.",
          other: "Tu oferta pide al menos {count} años de experiencia.",
        },
        none: "Tu oferta no indica un número mínimo de años.",
        atLeast: "El {share} de las ofertas similares pide los mismos años o más.",
        naming: "El {share} de las ofertas similares indica un mínimo.",
        median: {
          one: "Entre ellas, la mediana es de {count} año.",
          other: "Entre ellas, la mediana es de {count} años.",
        },
        noMedian: "Muy pocas indican un mínimo como para dar una mediana.",
        buckets: {
          upToOne: "Ninguno o 1 año",
          two: "2 años",
          threeToFour: "De 3 a 4 años",
          fivePlus: "5 años o más",
        },
      },
      skills: {
        title: "Habilidades comunes",
        intro:
          "Las más mencionadas en ofertas similares, con el porcentaje de ofertas que menciona cada una.",
        missing: "No están en tu oferta",
        named: "También en tu oferta",
        allNamed: "Tu oferta menciona todas las habilidades comunes de aquí.",
        none: "Ninguna habilidad aparece tanto en estas ofertas como para llamarla común.",
        share: "{name}, en el {share} de las ofertas",
      },
      source:
        "De ofertas abiertas que Otto leyó en los últimos {days} días. Solo recuentos: ningún texto, empresa ni enlace de un empleo.",
    },
  },
} satisfies Translation<Messages["jobPostChecker"]>;

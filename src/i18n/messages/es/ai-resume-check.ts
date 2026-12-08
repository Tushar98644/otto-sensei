import type { Messages } from "..";
import type { Translation } from "../../types";

// The "Does my resume sound like AI?" page in Spanish.
export default {
  meta: {
    title: "¿Mi currículum suena a IA? Prueba gratis",
    description:
      "Pega tu currículum para ver las palabras y hábitos que se asocian a textos de IA, como sinergia, impulsar o un resultado vago añadido, y por qué destacan.",
  },
  toolName: "Prueba de currículum con sonido a IA de {brand}",
  eyebrow: "Gratis, sin registro",
  title: "¿Tu currículum",
  titleEm: "suena a IA?",
  intro:
    "Pega tu currículum y Otto marca las palabras y hábitos que hacen pensar a un reclutador que lo escribió un chatbot, con un motivo claro para cada uno. Todo ocurre en tu navegador.",
  tool: {
    label: "El texto de tu currículum",
    placeholder:
      "Pega tu currículum, o solo las líneas que te generan dudas:\nImpulsé una migración robusta y de vanguardia, garantizando una entrega fluida",
    hint: "Hasta {max} caracteres. Texto plano sirve.",
    privacy: "Se revisa en tu navegador. Tu texto nunca sale de él.",
    submit: "Revisar mi currículum",
    sample: { try: "Probar un ejemplo", clear: "Borrar" },
    empty: "Pega algo de texto para revisar.",
    result: {
      title: "Lo que encontró Otto",
      summary: {
        one: "{count} cosa para revisar.",
        other: "{count} cosas para revisar.",
      },
      clean:
        "Ninguna de las palabras o hábitos típicos de la IA. Eso no prueba quién lo escribió, solo que estas señales no aparecen.",
      line: "Línea {number}",
      lines: "Líneas {numbers}",
      words: {
        title: "Palabras que la IA usa mucho",
        why: "Una vez, cada una está bien. Juntas suenan a chatbot. Cámbialas por el verbo sencillo y por lo que hiciste de verdad.",
        count: "{count}×",
      },
      tails: {
        title: "Resultados añadidos tras una coma",
        why: 'Las líneas que terminan en ", garantizando…" o ", impulsando…" añaden un resultado vago en lugar de uno real. Di qué cambió y cuánto, o quita el final.',
      },
      dashes: {
        title: "Muchas rayas largas",
        why: "{count} rayas. A los chatbots les encantan y poca gente las escribe en un currículum. Usa una coma, un punto o una línea nueva.",
      },
    },
    sampleText:
      "Impulsé una migración robusta y de vanguardia a la nube, garantizando una entrega fluida\nFomenté una cultura innovadora y holística — aprovechando sinergias clave\nRecorté un 30 % el coste mensual de la nube moviendo procesos batch a instancias spot",
  },
  faqTitle: "Sobre la prueba",
  faq: {
    detector: {
      question: "¿Es un detector de IA?",
      answer:
        "No. Ninguna herramienta puede saber con certeza quién escribió un currículum, y los detectores que dan un porcentaje fallan a menudo. Otto muestra las palabras y hábitos que hacen sospechar de la IA, para que decidas qué cambiar.",
    },
    words: {
      question: "¿Qué palabras busca?",
      answer:
        "Palabras que los chatbots usan mucho más que las personas, como aprovechar, impulsar, fomentar, sinergia y de vanguardia, y líneas que terminan en un resultado vago tras una coma. También cuenta las rayas largas.",
    },
    bad: {
      question: "¿Está mal usar IA para mi currículum?",
      answer:
        "No. Mucha gente lo hace. El problema son las frases genéricas que esconden lo que hiciste de verdad. Conserva tus datos, cifras y nombres, y escríbelos con tus propias palabras.",
    },
    fix: {
      question: "¿Cómo hago que suene a mí?",
      answer:
        "Usa el verbo sencillo (dirigí, construí, reduje, escribí), nombra aquello en lo que trabajaste y da una cifra o un resultado real. Léelo en voz alta: si no lo dirías así, reescríbelo.",
    },
    languages: {
      question: "¿Qué idiomas lee?",
      answer:
        "El idioma de esta página. El inglés, el español, el portugués, el francés y el alemán tienen cada uno su propia lista de palabras.",
    },
    stored: {
      question: "¿Se guarda mi currículum?",
      answer:
        "No. La prueba se hace en tu navegador y tu texto nunca sale de él. No necesitas una cuenta.",
    },
  },
  closing: {
    otto: "Otto, la nutria, leyendo un currículum",
    title: "¿Listo para postular? Otto encuentra empleos que encajan con tu currículum.",
    cta: "Ver empleos que encajan con tu currículum",
    note: "Otto encuentra cada día empleos que encajan con tu currículum.",
  },
} satisfies Translation<Messages["aiResumeCheck"]>;

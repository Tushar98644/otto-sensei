import type { Messages } from "..";
import type { Translation } from "../../types";

// The bullet checker page in Spanish; the flags' own words are in lint.ts.
export default {
  meta: {
    title: "Revisor gratis de viñetas para tu currículum",
    description:
      "Pega hasta {max} líneas de tu currículum y mira cuáles empiezan flojo, no tienen un número o un resultado, o usan frases hechas. Gratis, sin iniciar sesión.",
  },
  toolName: "Revisor de viñetas de {brand}",
  eyebrow: "Gratis, sin iniciar sesión",
  title: "Revisa las líneas de tu currículum,",
  titleEm: "una por una.",
  intro:
    "Otto revisa cada línea en busca de un inicio flojo, un número o resultado que falta, frases hechas, palabras vagas y más, y te dice por qué importa cada aviso.",
  tool: {
    label: "Las líneas de tu currículum",
    placeholder:
      "Pega las líneas de un empleo, una por línea:\nResponsable del blog de la empresa\nAyudé con el rediseño del sitio web",
    hint: "Hasta {max} líneas. Puedes dejar viñetas como • y -.",
    privacy: "Se revisa en tu navegador. Tus líneas nunca salen de él.",
    ended: "Estas líneas son de un empleo que ya dejé",
    submit: "Revisar mis líneas",
    sample: { try: "Probar con líneas de ejemplo", clear: "Borrar" },
    empty: "Pega al menos una línea para revisarla.",
    failed: {
      title: "La revisión no se cargó",
      body: "Revisa tu conexión y vuelve a intentarlo.",
    },
    result: {
      title: "Lo que encontró Otto",
      summary: "Líneas con algo que mejorar: {flagged} de {total}.",
      clean: "Otto no encontró nada que señalar en estas líneas.",
      more: "Otto revisó las primeras {max} líneas. Pega el resto para revisarlas después.",
      line: "Línea {number}",
      lineClean: "Nada que señalar.",
      example: {
        meta: "Ejemplo de currículum: {role}",
        before: "Antes",
        after: "Después",
        link: "Ver el ejemplo completo",
      },
    },
    cta: {
      body: {
        one: "Pídele a Otto que corrija una línea y primero te pedirá el dato que falta; luego escribirá la línea a partir de tu respuesta. Una cuenta gratis incluye {count} corrección de línea al mes.",
        other:
          "Pídele a Otto que corrija una línea y primero te pedirá el dato que falta; luego escribirá la línea a partir de tu respuesta. Una cuenta gratis incluye {count} correcciones de línea al mes.",
      },
      button: "Deja que Otto las corrija",
      note: "Inicia sesión con Google o con un código por correo y corrige tus líneas en el estudio.",
      failed: "El estudio no se abrió. Revisa tu conexión y vuelve a intentarlo.",
    },
  },
  faqTitle: "Qué hace el revisor",
  faq: {
    looksFor: {
      question: "¿Qué busca el revisor?",
      answer:
        "Cómo empieza cada línea, si dice qué cambió y cuánto, y si dice cómo lo hiciste. También señala “yo” y “mi”, frases hechas, palabras vagas, líneas que suenan a descripción del puesto, líneas demasiado largas o cortas, líneas repetidas y puntos finales que no coinciden.",
    },
    languages: {
      question: "¿Qué idiomas lee?",
      answer:
        "El idioma de esta página. El inglés, el español, el portugués, el francés y el alemán tienen cada uno sus propias listas de palabras. La voz pasiva y el tiempo pasado solo se revisan en inglés.",
    },
    noScore: {
      question: "¿Por qué no hay una puntuación?",
      answer:
        "Una puntuación afirmaría más de lo que sabe una revisión de líneas. Otto te muestra lo que encontró en cada línea y por qué importa, y deja el juicio en tus manos.",
    },
    noNumber: {
      question: "¿Y si no tengo un número?",
      answer:
        "Di con palabras qué cambió: qué se volvió más rápido, más simple o más fácil, y para quién. Un número que falta merece una mirada, pero no es obligatorio. Una línea sin ningún resultado es la primera que conviene corregir.",
    },
    limits: {
      question: "¿Qué no revisa?",
      answer:
        "Si una línea es verdad o qué tan bueno fue el trabajo. Lee palabras, así que puede pasar por alto una línea fuerte escrita de forma poco común o dejar pasar una floja. Toma cada aviso como una pregunta, no como un veredicto.",
    },
    stored: {
      question: "¿Se guardan mis líneas?",
      answer:
        "No. La revisión se hace en tu navegador y tus líneas nunca salen de él. No necesitas una cuenta.",
    },
    fix: {
      question: "¿Puede Otto corregir las líneas por mí?",
      answer:
        "Sí, en el estudio. Primero te pide el dato que falta, luego escribe la línea a partir de tu respuesta, y tú conservas, editas u omites cada sugerencia. Una cuenta gratis incluye {fixes} correcciones de línea al mes, y {pro} incluye {proFixes}. Mira <link>qué incluye Pro</link>.",
    },
  },
  closing: {
    otto: "Otto, la nutria, leyendo un currículum",
    title: "¿Líneas del currículum listas? Otto encuentra empleos que encajan con él.",
    cta: "Ver empleos que encajan con tu currículum",
    note: "Otto encuentra cada día empleos que encajan con tu currículum.",
  },
} satisfies Translation<Messages["bulletChecker"]>;

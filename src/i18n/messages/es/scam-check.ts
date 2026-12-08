import type { Messages } from "..";
import type { Translation } from "../../types";

// The "Is this job a scam?" page in Spanish.
export default {
  meta: {
    title: "¿Esta oferta de empleo es una estafa?",
    description:
      "Pega una oferta o un mensaje de un reclutador para ver las señales de los empleos falsos, como cuotas o entrevistas por chat, y qué comprobar.",
  },
  toolName: "Prueba de estafas de empleo de {brand}",
  eyebrow: "Gratis, sin registro",
  title: "¿Esta oferta",
  titleEm: "es una estafa?",
  intro:
    "Pega una oferta, una propuesta o el mensaje de un reclutador. Otto marca las señales que comparten los empleos falsos y te dice qué comprobar antes de responder. Todo ocurre en tu navegador.",
  tool: {
    label: "La oferta o el mensaje",
    placeholder:
      "Pega la oferta o el mensaje completo, con correos y enlaces:\n¡Felicidades, estás contratado! Escribe a nuestro equipo de RR. HH. por Telegram para recibir tu kit de inicio.",
    hint: "Hasta {max} caracteres.",
    privacy: "Se revisa en tu navegador. El texto nunca sale de él.",
    submit: "Buscar señales de alerta",
    sample: { try: "Probar un ejemplo", clear: "Borrar" },
    empty: "Pega una oferta o un mensaje para revisar.",
    result: {
      title: "Lo que encontró Otto",
      summary: {
        one: "{count} señal de alerta.",
        other: "{count} señales de alerta.",
      },
      clean:
        "Ninguna de las señales habituales. Eso no prueba que el empleo sea real, así que haz igualmente las comprobaciones de abajo.",
      found: "Encontrado: {found}",
    },
    flags: {
      money: {
        title: "Te pide pagar o mover dinero",
        why: "Un empleador real no cobra por contratarte ni te envía un cheque para comprar equipo. Es la señal de estafa más segura.",
      },
      personal: {
        title: "Pide tu documento o tus datos bancarios",
        why: "Un empleador real los pide después de firmar el contrato, en su propio sistema de RR. HH., nunca por chat ni antes de una entrevista.",
      },
      chat: {
        title: "Te lleva a una app de chat",
        why: "Los estafadores entrevistan por Telegram, WhatsApp o SMS para evitar los sistemas de la empresa. Una entrevista real es una llamada con una persona con nombre.",
      },
      freeEmail: {
        title: "Usa un correo gratuito",
        why: "Las empresas contratan desde su propio dominio. Si un reclutador escribe desde Gmail, Outlook o Yahoo, confírmalo directamente con la empresa.",
      },
      pay: {
        title: "Promete dinero fácil o garantizado",
        why: '"Sin experiencia" es normal en empleos de entrada. Junto a un sueldo alto o garantizado, es un cebo habitual.',
      },
      urgency: {
        title: "Te mete prisa",
        why: "La presión para empezar hoy o responder en pocas horas busca que no lo compruebes. Una oferta real puede esperar un día.",
      },
      noInterview: {
        title: "Contrata sin entrevista",
        why: "Un empleador real habla contigo antes de contratarte. Una oferta sin entrevista, o sin currículum, es una señal de alerta.",
      },
      riskyRole: {
        title: "Un puesto que usan mucho los estafadores",
        why: 'El reenvío de paquetes, el cliente misterioso y los puestos de "agente de pagos" suelen servir para mover mercancía o dinero robados, y puedes acabar siendo responsable.',
      },
    },
    next: {
      title: "Compruébalo antes de responder",
      steps: {
        site: "Busca el puesto en la página de empleo de la empresa, escribiendo tú la dirección, no desde un enlace de la oferta.",
        call: "Llama o escribe a la empresa con los datos de contacto de su propia web y pregunta si el puesto y el reclutador son reales.",
        search: 'Busca el nombre de la empresa junto a "estafa" u "opiniones".',
        never:
          "Nunca pagues, compres equipo, cobres un cheque por ellos ni compartas tu documento o datos bancarios antes de un contrato firmado.",
        report:
          "Si es falso, denúncialo en el portal de empleo y ante la policía o el servicio contra el fraude de tu país (en España, el 017 de INCIBE).",
      },
    },
    sampleText:
      "¡Enhorabuena! Tras revisar tu perfil, has sido seleccionado como administrativo de entrada de datos en remoto, sin entrevista. Gana hasta 45 € por hora. Contacta con nuestra responsable de RR. HH. por Telegram o en rrhh.seleccion.team@gmail.com y empieza hoy. Te enviaremos un cheque para comprar el equipo.",
  },
  faqTitle: "Sobre la prueba",
  faq: {
    sure: {
      question: "¿Puede decirme con seguridad si un empleo es falso?",
      answer:
        "No. Encuentra las señales que suelen compartir los empleos falsos, para que sepas qué investigar. Un empleo real puede activar una señal y una estafa cuidadosa ninguna. Lo que lo decide son las comprobaciones bajo el resultado.",
    },
    looksFor: {
      question: "¿Qué busca?",
      answer:
        "Cuotas, compras de equipo, tarjetas regalo, criptomonedas o cheques para cobrar; peticiones de documento o datos bancarios; entrevistas por chat; correos gratuitos; sueldo garantizado o fácil; prisas; contratar sin entrevista; y puestos como el reenvío de paquetes.",
    },
    common: {
      question: "¿Cuál es la estafa de empleo más común?",
      answer:
        'Una oferta falsa de teletrabajo tras una "entrevista" por chat, seguida de un cheque para comprar equipo. El cheque rebota cuando ya has enviado dinero al "proveedor".',
    },
    paid: {
      question: "Ya pagué o compartí mis datos. ¿Qué hago?",
      answer:
        "Contacta con tu banco enseguida para frenar o recuperar los pagos, cambia las contraseñas que compartiste y denúncialo ante la policía.",
    },
    stored: {
      question: "¿Se guarda el texto que pego?",
      answer:
        "No. La prueba se hace en tu navegador y el texto nunca sale de él. No necesitas una cuenta.",
    },
  },
  closing: {
    otto: "Otto, la nutria, leyendo un currículum",
    title: "¿Dudas de una oferta? Mira tu compatibilidad mientras la lees.",
    cta: "Añadir Otto a Chrome",
    note: "La extensión muestra tu compatibilidad en cualquier oferta y rellena la solicitud.",
  },
} satisfies Translation<Messages["scamCheck"]>;

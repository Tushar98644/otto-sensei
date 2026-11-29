import type { Messages } from "..";
import type { Translation } from "../../types";

export default {
  cta: {
    check: "Revisar mi CV",
    continueWith: "Seguir con {title}",
  },
  day: {
    eyebrow: "Un día con Otto",
    title: "Empieza el día con empleos que encajan.",
    dim: "Cada siguiente paso, preparado para que lo revises.",
    lead: "<b>Una lista corta cada día.</b> Otto encuentra los empleos que encajan contigo y redacta los próximos pasos. Revisas cada borrador, cambias lo que quieras y lo envías.",
    sample: "Día de ejemplo",
    steps: {
      checked: { title: "Currículum revisado", text: "Dos líneas corregidas" },
      jobs: { title: "6 empleos nuevos que encajan", text: "Los 3 mejores, adaptados" },
      filled: { title: "Formulario de {company} rellenado", text: "Tú pulsaste Enviar" },
      interview: { title: "Entrevista en {company}", text: "Paquete de preparación listo" },
    },
    done: "Hecho",
    next: "Siguiente",
    now: "Ahora",
    progress: "Hecho hoy <b>{done} de {total}</b>",
    caption:
      "Datos de ejemplo. Adaptar, rellenar formularios y los paquetes de preparación son parte de {plans}.",
  },
  pricing: {
    eyebrow: "Precios",
    title: "Empieza gratis.",
    dim: "Paga cuando la búsqueda se intensifique.",
    lead: "<b>{free} incluye la revisión del currículum y tus {matches} empleos más afines.</b> {pro} suma adaptaciones, cartas y mensajes de seguimiento.",
    trialLead: "Prueba {pro} {days} días por {price}.",
    compare: "Comparar todos los planes",
    audience: {
      free: "Para un primer vistazo.",
      pro: "Para una búsqueda activa.",
      max: "Para una búsqueda intensa.",
    },
    noCard: "Sin tarjeta",
    perMonth: "/ mes",
    perMonthSpoken: "al mes",
    perYear: "/ año",
    perYearSpoken: "al año",
    yearly: "o {price} al año",
    trialTag: "{price} por {days} días",
    tryFor: "Prueba {plan} por {price}",
    choose: "Elegir {plan}",
    eachMonth: "Cada mes",
    features: {
      check: "<b>Revisión del currículum</b>, como lo lee el software de selección",
      fixes: {
        one: "<b>{count}</b> corrección de línea",
        other: "<b>{count}</b> correcciones de línea",
      },
      matches: "Tus <b>{count} empleos</b> más afines",
      freeFiles: "{resumes}, {templates}, en PDF",
      tailored: {
        one: "<b>{count}</b> currículum adaptado",
        other: "<b>{count}</b> currículums adaptados",
      },
      letters: "<b>{count}</b> cartas, seguimientos y paquetes de preparación",
      everyMatch: "<b>Todos</b> los empleos afines, con filtros",
      proFiles: "{resumes}, archivos Word, sitio de portafolio",
      everything: "Todo lo de {plan}, y más:",
      resumes: { one: "{count} currículum", other: "{count} currículums" },
      templates: { one: "{count} plantilla", other: "{count} plantillas" },
      tracked: { one: "{count} empleo en seguimiento", other: "{count} empleos en seguimiento" },
    },
    notes: {
      dollars: "Precios en dólares estadounidenses",
      trial: {
        one: "La prueba de {price} incluye {count} currículum adaptado",
        other: "La prueba de {price} incluye {count} currículums adaptados",
      },
      cancel: "Cancela cuando quieras",
    },
  },
  closing: {
    otterAlt: "Otto, la nutria",
    title: "Sabrás qué hacer hoy.",
    lead: "Empieza con una revisión gratis de tu currículum. <b>Sin tarjeta.</b>",
    sample: "Ver un día de ejemplo",
  },
  footer: {
    tagline: "Toda tu búsqueda de empleo en un solo lugar. Otto redacta. Tú decides.",
    groups: {
      explore: "Explorar",
      company: "Empresa",
    },
    links: {
      resumeCheck: "Revisión del currículum",
      jobs: "Empleos y mapa",
      chrome: "Otto para Chrome",
      resumeChecker: "Revisor de currículum",
      connector: "Conector Otto Jobs",
      contact: "Contacto",
    },
  },
} satisfies Translation<Messages["homeClose"]>;

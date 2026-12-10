import type { ExampleWords } from "../../../examples";

export const pharmacyTechnician: ExampleWords<"pharmacy-technician"> = {
  role: "Técnico de farmacia",
  card: "Despachos precisos, salas de mezclas limpias y menos espera, de la farmacia comunitaria al hospital.",
  description:
    "Ejemplo de currículum de técnico de farmacia con cifras de recetas, precisión y preparación estéril, y las habilidades y la CPhT que piden las ofertas.",
  intro:
    "El trabajo en farmacia se juzga por dos cosas: rapidez y precisión. Un currículum de técnico que muestra las dos, en recetas al día y errores detectados, se lee como el de alguien en quien un farmacéutico puede confiar. Este ejemplo va del mostrador de una farmacia comunitaria a la sala de mezclas intravenosas de un hospital.",
  person:
    "Jordan es inventado: un técnico de farmacia certificado con 6 años, primero en una farmacia comunitaria y luego en la farmacia de un hospital en Kansas City. Los nombres, las empresas y las cifras son inventados.",
  resume: {
    title: "Currículum de técnico de farmacia",
    basics: {
      headline: "Técnico de farmacia certificado, CPhT, CSPT",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Técnico de farmacia certificado con 6 años en farmacia comunitaria y hospitalaria; hoy prepara medicamentos intravenosos en un hospital de 400 camas. Trabaja rápido sin saltarse pasos, y mantiene el inventario y los registros listos para cualquier inspección.",
    experience: [
      {
        title: "Técnico de farmacia II, sala de mezclas intravenosas",
        bullets: [
          "Preparé de 90 a 120 dosis intravenosas estériles por turno bajo USP 797, sin ninguna prueba de llenado de medios ni de punta de guante fallida en 3 años.",
          "Tomé el historial de medicamentos de 25 ingresos nuevos al día en urgencias, encontrando en promedio 2 errores de lista por paciente para el farmacéutico.",
          "Reduje el inventario vencido en 14 gabinetes automatizados de USD 38,000 al año a USD 11,000 fijando niveles mínimos con 6 meses de datos de uso de Pyxis.",
          "Escribí 8 guías paso a paso para la sala de mezclas y capacité a 5 técnicos nuevos para trabajar solos en ella en menos de 6 semanas.",
        ],
      },
      {
        title: "Técnico de farmacia",
        bullets: [
          "Ingresé y despaché de 250 a 300 recetas al día con 2 farmacéuticos, detectando dosis incorrectas y órdenes duplicadas antes de la revisión final.",
          "Gestioné con aseguradoras y médicos 40 solicitudes de autorización previa a la semana, reduciendo la espera de los pacientes de 5 días a 2.",
        ],
      },
    ],
    education: [{ degree: "Certificado", field: "Tecnología farmacéutica" }],
    skills: [
      {
        label: "Farmacia",
        items: [
          "Preparación estéril (USP 797)",
          "Ingreso de recetas",
          "Historial de medicamentos",
          "Control de inventario",
          "Autorizaciones previas",
        ],
      },
      { label: "Sistemas", items: ["Epic Willow", "Pyxis", "PioneerRx"] },
    ],
    certifications: [
      { name: "Certified Pharmacy Technician (CPhT)" },
      { name: "Compounded Sterile Preparation Technician (CSPT)" },
      { name: "Registro de técnico de farmacia" },
    ],
  },
  lines: [
    {
      weak: "Despaché recetas en una farmacia con mucho movimiento.",
      strong:
        "Ingresé y despaché de 250 a 300 recetas al día con 2 farmacéuticos, detectando dosis incorrectas y órdenes duplicadas antes de la revisión final.",
    },
    {
      weak: "Responsable de la preparación de mezclas intravenosas.",
      strong:
        "Preparé de 90 a 120 dosis intravenosas estériles por turno bajo USP 797, sin ninguna prueba de llenado de medios ni de punta de guante fallida en 3 años.",
    },
    {
      weak: "Ayudé a gestionar el inventario de la farmacia.",
      strong:
        "Reduje el inventario vencido en 14 gabinetes automatizados de USD 38,000 al año a USD 11,000 fijando niveles mínimos con 6 meses de datos de uso de Pyxis.",
    },
  ],
  skills: [
    { label: "Trabajo en farmacia" },
    { label: "Registros y privacidad" },
    { label: "Certificaciones" },
  ],
  tips: [
    {
      title: "Da volumen y precisión juntos",
      text: "Recetas al día o dosis intravenosas por turno muestran rapidez. Errores detectados, auditorías limpias o pruebas estériles aprobadas muestran cuidado. Un gerente de farmacia quiere ver las dos cosas.",
    },
    {
      title: "Escribe completa tu certificación y tu registro",
      text: "Anota la CPhT de PTCB o la ExCPT de NHA, más tu licencia o registro estatal con el estado y el año. Las reglas cambian según el estado, así que revisa tu junta de farmacia.",
    },
    {
      title: "Nombra el entorno y los sistemas",
      text: "Farmacia comunitaria, hospital, cuidado de larga estancia o farmacia por correo, y el software y los gabinetes que usaste. Pasar de una farmacia comunitaria a un hospital es más fácil cuando el lector ve lo que se comparte.",
    },
  ],
  mistakes: [
    {
      title: "Solo “conté y despaché recetas”",
      text: "Eso es el nombre del puesto en una frase. Agrega cuántas, con cuántos farmacéuticos y qué detectaste antes de la revisión final.",
    },
    {
      title: "Omitir el trabajo estéril o con medicamentos peligrosos",
      text: "La sala de mezclas, la quimioterapia u otra preparación estéril es una habilidad aparte por la que contratan los hospitales. Si la hiciste, nombra el estándar (USP 797 o 800) y por cuánto tiempo.",
    },
    {
      title: "Esconder el trabajo con seguros",
      text: "Autorizaciones previas, reclamaciones rechazadas y llamadas a aseguradoras ocupan buena parte del día de un técnico en farmacia comunitaria. Dales una línea con una cifra.",
    },
  ],
  faq: [
    {
      question: "¿Qué debe incluir un currículum de técnico de farmacia?",
      answer:
        "Tu certificación (CPhT o ExCPT), tu licencia o registro estatal, el tipo de farmacia, el volumen de recetas o dosis, la precisión y los sistemas de farmacia que usaste.",
    },
    {
      question: "¿Necesito estar certificado para trabajar como técnico de farmacia?",
      answer:
        "Depende del estado. Muchos estados exigen un registro o una licencia, y algunos también piden certificación nacional. Muchos hospitales piden la CPhT aunque el estado no la exija, así que revisa tu junta estatal de farmacia.",
    },
    {
      question: "¿Cómo paso de una farmacia comunitaria a una de hospital?",
      answer:
        "Muestra lo que se comparte: volumen, precisión, inventario y trabajo con seguros. Agrega cualquier formación en preparación estéril, una CSPT o un curso de mezclas intravenosas, porque las farmacias de hospital contratan por eso.",
    },
  ],
};

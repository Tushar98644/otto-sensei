import type { Messages } from "..";
import type { Translation } from "../../types";

export default {
  signIn: "Iniciar sesión",
  label: "Cuenta",
  trigger: "Menú de la cuenta de {email}",
  signedInAs: "Sesión iniciada como",
  freePlan: "Plan gratuito",
  plan: "Plan {plan}",
  trialPlan: "Prueba de {plan}",
  daysLeft: { one: "Queda {count} día", other: "Quedan {count} días" },
  endsToday: "La prueba termina hoy",
  settings: "Configuración",
  billing: "Plan y pagos",
  help: "Ayuda y comentarios",
  tryPlan: "Prueba {plan}",
  upgrade: "Mejorar plan",
  signOut: "Cerrar sesión",
  signingOut: "Cerrando sesión…",
  signedOut: "Cerraste sesión.",
  signOutFailed: "No se pudo cerrar tu sesión",
} satisfies Translation<Messages["accountMenu"]>;

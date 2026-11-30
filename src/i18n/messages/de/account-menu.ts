import type { Messages } from "..";
import type { Translation } from "../../types";

export default {
  signIn: "Anmelden",
  label: "Konto",
  trigger: "Kontomenü für {email}",
  signedInAs: "Angemeldet als",
  freePlan: "Kostenloser Tarif",
  plan: "Tarif {plan}",
  trialPlan: "{plan}-Testphase",
  daysLeft: { one: "Noch {count} Tag", other: "Noch {count} Tage" },
  endsToday: "Testphase endet heute",
  settings: "Einstellungen",
  billing: "Tarif & Zahlung",
  help: "Hilfe & Feedback",
  tryPlan: "{plan} testen",
  upgrade: "Upgraden",
  signOut: "Abmelden",
  signingOut: "Wird abgemeldet…",
  signedOut: "Du bist abgemeldet.",
  signOutFailed: "Abmelden hat nicht geklappt",
} satisfies Translation<Messages["accountMenu"]>;

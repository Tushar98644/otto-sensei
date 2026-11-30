import type { Messages } from "..";
import type { Translation } from "../../types";

export default {
  signIn: "Se connecter",
  label: "Compte",
  trigger: "Menu du compte {email}",
  signedInAs: "Connecté en tant que",
  freePlan: "Offre gratuite",
  plan: "Offre {plan}",
  trialPlan: "Essai {plan}",
  daysLeft: { one: "{count} jour restant", other: "{count} jours restants" },
  endsToday: "L'essai se termine aujourd'hui",
  settings: "Paramètres",
  billing: "Abonnement",
  help: "Aide et avis",
  tryPlan: "Essayer {plan}",
  upgrade: "Changer d'offre",
  signOut: "Se déconnecter",
  signingOut: "Déconnexion…",
  signedOut: "Tu es déconnecté.",
  signOutFailed: "Impossible de te déconnecter",
} satisfies Translation<Messages["accountMenu"]>;

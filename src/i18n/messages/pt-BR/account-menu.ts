import type { Messages } from "..";
import type { Translation } from "../../types";

export default {
  signIn: "Entrar",
  label: "Conta",
  trigger: "Menu da conta de {email}",
  signedInAs: "Conectado como",
  freePlan: "Plano gratuito",
  plan: "Plano {plan}",
  trialPlan: "Teste do {plan}",
  daysLeft: { one: "Falta {count} dia", other: "Faltam {count} dias" },
  endsToday: "O teste termina hoje",
  settings: "Configurações",
  billing: "Plano e cobrança",
  help: "Ajuda e feedback",
  tryPlan: "Teste o {plan}",
  upgrade: "Fazer upgrade",
  signOut: "Sair",
  signingOut: "Saindo…",
  signedOut: "Você saiu da sua conta.",
  signOutFailed: "Não foi possível sair",
} satisfies Translation<Messages["accountMenu"]>;

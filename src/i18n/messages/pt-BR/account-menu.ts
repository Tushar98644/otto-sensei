import type { Messages } from "..";
import type { Translation } from "../../types";

export default {
  signIn: "Entrar",
  label: "Conta",
  trigger: "Menu da conta de {email}",
  signedInAs: "Conectado como",
  plan: "Plano {plan}",
  trialPlan: "Teste do {plan}",
  daysLeft: { one: "Falta {count} dia", other: "Faltam {count} dias" },
  endsToday: "O teste termina hoje",
  search: "Buscar",
  dashboard: "Painel",
  account: "Conta",
  work: "Permissão de trabalho e preferências",
  help: "Ajuda: {email}",
  helpLabel: "Ajuda",
  feedback: "Enviar feedback",
  signOut: "Sair",
  signingOut: "Saindo…",
  signedOut: "Você saiu",
  signOutFailed: "Não foi possível sair",
  signOutFailedNote: "Verifique sua conexão e tente de novo.",
} satisfies Translation<Messages["accountMenu"]>;

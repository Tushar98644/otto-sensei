import type { Messages } from "..";
import type { Translation } from "../../types";

// The launch-code line on the pricing page, in Spanish.
export default {
  line: "Código {code}: {deal} {cycles}.",
  deal: {
    percent: "{percent} de descuento en {plans}",
    amount: "{amount} de descuento en {plans}",
  },
  cycles: {
    month: { one: "durante tu primer mes", other: "durante tus primeros {count} meses" },
    year: { one: "durante tu primer año", other: "durante tus primeros {count} años" },
    period: {
      one: "durante tu primer periodo de facturación",
      other: "durante tus primeros {count} periodos de facturación",
    },
    always: "en cada pago",
  },
  planInterval: { month: "{plan} mensual", year: "{plan} anual" },
  cap: "Como máximo {cap} de descuento por pago.",
  newCustomers: "Para clientes nuevos.",
  existingCustomers: "Para clientes actuales.",
  noTrial: "No vale con la prueba de {price}.",
  trialOnly: "{plan} solo con la prueba de {price}.",
  ends: "Termina el {date}.",
} satisfies Translation<Messages["promo"]>;

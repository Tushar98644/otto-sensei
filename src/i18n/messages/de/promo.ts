import type { Messages } from "..";
import type { Translation } from "../../types";

// The launch-code line on the pricing page, in German.
export default {
  line: "Rabattcode {code}: {deal} {cycles}.",
  deal: {
    percent: "{percent} Rabatt auf {plans}",
    amount: "{amount} Rabatt auf {plans}",
  },
  cycles: {
    month: { one: "für deinen ersten Monat", other: "für deine ersten {count} Monate" },
    year: { one: "für dein erstes Jahr", other: "für deine ersten {count} Jahre" },
    period: {
      one: "für deinen ersten Abrechnungszeitraum",
      other: "für deine ersten {count} Abrechnungszeiträume",
    },
    always: "auf jede Zahlung",
  },
  planInterval: { month: "{plan} (monatlich)", year: "{plan} (jährlich)" },
  cap: "Höchstens {cap} Rabatt pro Zahlung.",
  newCustomers: "Für Neukunden.",
  existingCustomers: "Für Bestandskunden.",
  noTrial: "Nicht mit der Testphase für {price}.",
  trialOnly: "{plan} nur mit der Testphase für {price}.",
  ends: "Endet am {date}.",
} satisfies Translation<Messages["promo"]>;

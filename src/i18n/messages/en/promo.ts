// The launch-code line on the pricing page, built only from what Dodo says about the code.
export default {
  line: "Code {code}: {deal} {cycles}.",
  deal: {
    percent: "{percent} off {plans}",
    amount: "{amount} off {plans}",
  },
  cycles: {
    month: { one: "for your first month", other: "for your first {count} months" },
    year: { one: "for your first year", other: "for your first {count} years" },
    period: {
      one: "for your first billing period",
      other: "for your first {count} billing periods",
    },
    always: "on every payment",
  },
  cap: "At most {cap} off each payment.",
  newCustomers: "For new customers.",
  existingCustomers: "For existing customers.",
  noTrial: "Not with the {price} trial.",
  ends: "Ends {date}.",
} as const;

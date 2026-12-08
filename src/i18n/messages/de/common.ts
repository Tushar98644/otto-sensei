import type { Messages } from "..";
import type { Translation } from "../../types";

// Words shared by every page, in German.
export default {
  skipToContent: "Zum Inhalt springen",
  otto: "Otto, der Otter",
  video: { play: "Abspielen", pause: "Pause" },
  brand: {
    tagline: "Deine ganze Jobsuche, an einem Ort.",
    description:
      "Otto findet jeden Tag Jobs, die zu deinem Lebenslauf passen. Seine Chrome-Erweiterung zeigt deinen Abgleich auf jeder Stellenanzeige und füllt die Bewerbung aus, damit du sie prüfst und abschickst.",
  },
  referral: {
    rewardedTitle: "Ihr habt beide Extras bekommen",
    rewarded:
      "Ihr bekommt beide {fix} Zeilenkorrekturen mehr, dazu {tailor} angepasste Versionen mit Pro oder Max.",
    pendingTitle: "Du bist über eine Einladung dabei",
    pending:
      "Prüf einen Lebenslauf, dann bekommt ihr beide {fix} Zeilenkorrekturen mehr, dazu {tailor} angepasste Versionen mit Pro oder Max.",
  },
  toast: { region: "Benachrichtigungen", dismiss: "Schließen" },
} satisfies Translation<Messages["common"]>;

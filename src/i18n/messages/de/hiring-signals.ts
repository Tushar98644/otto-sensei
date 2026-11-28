import type { Messages } from "..";
import type { Translation } from "../../types";

// Die Seite /hiring-signals für Gründer, auf Deutsch.
export default {
  meta: {
    title: "Hiring-Signale: welche Firmen gerade für eine Rolle einstellen",
    description:
      "Sieh, welche Firmen in den letzten {days} Tagen Stellen für eine Rolle oder einen Skill ausgeschrieben haben, direkt von ihren eigenen Karriereseiten. Kostenlos in Claude und ChatGPT über {connector}.",
  },
  eyebrow: "Für Gründer, die an Firmen verkaufen",
  title: "Sieh, wer einstellt",
  titleEm: "für eine Rolle oder einen Skill",
  intro:
    "Wer für eine Rolle einstellt, braucht oft Werkzeuge für dieses Team. Gib eine Rolle oder einen Skill ein und sieh, welche Firmen in den letzten {days} Tagen passende Stellen ausgeschrieben haben, wie viele und wo ihre Karriereseite ist.",
  example: {
    title: "Ein Live-Beispiel",
    intro:
      "Die {rows} Firmen mit den meisten passenden Stellen für drei Suchen, von den Karriereseiten der Arbeitgeber, die {brand} liest. Diese Seite wird einmal am Tag aktualisiert.",
    query: "Suche: „{query}“",
    company: "Firma",
    roles: "Stellen, letzte {days} Tage",
    titles: "Beispielrollen",
    careers: "Karriereseite",
    careersLink: "Karriereseite von {company}",
    via: "über {source}",
    more: {
      one: "und {count} weitere Firma",
      other: "und {count} weitere Firmen",
    },
    none: "Keine Firma hat in den letzten {days} Tagen eine passende Stelle ausgeschrieben.",
    unavailable: "Das Live-Beispiel ist gerade nicht verfügbar. Versuch es später noch einmal.",
    note: "Gezählt werden nur Stellen auf den eigenen Karriereseiten der Arbeitgeber, die {brand} liest, etwa bei Greenhouse, Lever, Ashby und Workday. Eine Firma kann anderswo weitere Stellen haben.",
  },
  how: {
    title: "Was du siehst",
    items: {
      count: {
        title: "Wie viele Stellen",
        text: "Passende Stellen, die eine Firma in den letzten {days} Tagen zum ersten Mal ausgeschrieben hat. Eine Stelle in mehreren Städten zählt einmal.",
      },
      titles: {
        title: "Ein paar Beispielrollen",
        text: "Bis zu {titles} Jobtitel pro Firma, die neuesten zuerst, damit du siehst, um welche Art Rolle es geht.",
      },
      link: {
        title: "Wo du nachsehen kannst",
        text: "Ein Link zur eigenen Karriereseite der Firma, mit der Recruiting-Software, die sie nutzt. Keine Stellenbeschreibung wird kopiert.",
      },
    },
  },
  use: {
    title: "Nutze es in Claude oder ChatGPT",
    intro:
      "Hiring-Signale ist das Tool {tool} in {connector}, dem kostenlosen Connector von {brand}. Du brauchst kein Konto und keine Anmeldung.",
    url: "Adresse des Connectors",
    claude:
      "Öffne in Claude die Einstellungen, dann Konnektoren, dann „Benutzerdefinierten Konnektor hinzufügen“. Füge die Adresse ein und lass die Authentifizierung leer.",
    chatgpt:
      "Öffne in ChatGPT die Plugins und füge einen eigenen MCP-Server hinzu. Füge die Adresse ein und wähle keine Authentifizierung.",
    code: "In Claude Code führst du aus:",
    ask: "Dann frag zum Beispiel:",
    prompt: "Welche Firmen stellen gerade Rust-Entwickler ein? Nutze {tool}.",
    limit: "Pro Frage kommen bis zu {companies} Firmen zurück.",
  },
  waitlist: {
    title: "Mehr als eine Liste?",
    intro:
      "Vielleicht bauen wir eine ausführlichere Version. Noch gibt es sie nicht. Sag uns, welche Teile du nutzen würdest, und wir schreiben dir, falls wir sie bauen.",
    pick: "Welche Teile würdest du nutzen?",
    features: {
      filters: "Filter nach Ort, Level und Remote-Arbeit",
      alerts: "Hinweise, sobald eine Firma für deine Rollen einstellt",
      csv: "Die Liste als CSV-Datei exportieren",
    },
    email: "Geschäftliche E-Mail",
    emailHint: "Wir nutzen sie nur, um dir von Hiring-Signalen zu erzählen.",
    note: "Was verkaufst du, oder welche Rollen beobachtest du?",
    noteHint: "Freiwillig.",
    submit: "Auf die Warteliste",
    done: "Du stehst auf der Liste. Wir schreiben dir, falls wir es bauen.",
    invalidEmail: "Gib eine E-Mail-Adresse ein, etwa name@firma.de.",
    failed: "Das hat nicht geklappt. Versuch es in einer Minute noch einmal.",
    privacy:
      "Wir speichern deine E-Mail mit deiner Notiz. Lies die <link>Datenschutzerklärung</link>.",
  },
} satisfies Translation<Messages["hiringSignals"]>;

import type { Messages } from "..";
import type { Translation } from "../../types";

// The GitHub to portfolio page, in German.
export default {
  meta: {
    title: "Mach aus deinem GitHub eine Portfolio-Website",
    description:
      "Verbinde GitHub, und Otto entwirft Portfolio-Projekte aus deinen öffentlichen Repos und gemergten Pull Requests. Du prüfst jede Zeile. Mit {pro}.",
  },
  breadcrumb: "Brotkrümelnavigation",
  home: "Startseite",
  crumb: "Von GitHub zum Portfolio",
  eyebrow: "Für Entwickler · {pro}",
  title: "Mach aus deinem GitHub",
  titleEm: "eine Portfolio-Website.",
  intro:
    "Verbinde dein GitHub-Konto, und Otto liest deine öffentlichen Repos und gemergten Pull Requests. Wähl die Arbeit, auf die du stolz bist, Otto entwirft für jede eine Projektzeile, und du prüfst jede Zeile, bevor sie auf deine Seite kommt.",
  action: "Mit meinem GitHub starten",
  seePlan: "Sieh dir an, was {pro} bietet",
  plan: "Portfolios und GitHub-Projektentwürfe gibt es mit {pro} ({price} im Monat) und {max}.",
  trial: "{headline} für {price}.",
  reads: {
    title: "Was Otto mit deinem GitHub macht",
    items: {
      own: {
        title: "Liest nur das Konto, das du verbindest",
        text: "Du meldest dich einmal bei GitHub an, um es zu verbinden. Otto sucht nie ein Konto nach Namen, also kann niemand deine Arbeit auf seine Seite stellen.",
      },
      public: {
        title: "Nur öffentliche Arbeit",
        text: "Öffentliche Repos, die dir gehören (keine Forks), und deine gemergten Pull Requests. Otto postet nie etwas auf GitHub.",
      },
      drafts: {
        title: "Entwürfe, die du prüfst",
        text: "Wähl bis zu {repos} Repos und {pulls} Pull Requests auf einmal. Otto entwirft Projektzeilen aus README, Topics und Sprachen jedes Repos. Du behältst die Projekte, die du willst, und bearbeitest ihre Zeilen, sobald sie hinzugefügt sind.",
      },
      numbers: {
        title: "Deine GitHub-Zahlen, wenn du willst",
        text: "Sterne, öffentliche Repos, Follower und wichtigste Sprachen aus dem verbundenen Konto. Du kannst sie jederzeit ausblenden.",
      },
      hosted: {
        title: "Gehostet unter deinem eigenen Link",
        text: "Nichts einzurichten, keine Domain zu kaufen. Nichts geht live, bevor du veröffentlichst.",
      },
    },
  },
  designs: {
    title: "{shown} der {count} Designs",
    intro:
      "Der obere Teil jedes Designs, mit Beispielinhalt. Deins füllt sich aus deinem Lebenslauf und deinem GitHub, und du kannst das Design jederzeit wechseln.",
    alt: "Der obere Teil des Portfolio-Designs {name}, mit Beispielinhalt",
    items: {
      paper:
        "Von Hand gezeichnet, mit getuschten Karten und welligen Unterstreichungen. Mit verbundenem GitHub bekommen deine öffentlichen Repos einen eigenen Abschnitt, samt Sternen.",
      reel: "Ein riesiger rotierender Titel über einer 3D-Kugel, dann jedes Projekt in einem Geräterahmen.",
    },
  },
  steps: {
    title: "So funktioniert’s",
    items: {
      resume: {
        title: "Anmelden und einen Lebenslauf wählen",
        text: "Dein Portfolio entsteht aus einem Lebenslauf, also starte mit deinem: Lade ihn hoch oder fang einen neuen an.",
      },
      design: {
        title: "Ein Design wählen",
        text: "Jedes Design nutzt denselben Inhalt, du kannst also jederzeit wechseln.",
      },
      connect: {
        title: "GitHub verbinden",
        text: "Melde dich einmal auf deiner Portfolio-Seite bei GitHub an. Otto liest nur öffentliche Daten.",
      },
      add: {
        title: "Projekte aus GitHub hinzufügen",
        text: "Wähl Repos und Pull Requests, prüf Ottos Entwurfszeilen und behalte die, die dir gefallen.",
      },
      publish: {
        title: "Veröffentlichen",
        text: "Deine Seite geht unter deinem eigenen Link live, wenn du es sagst.",
      },
    },
  },
  faq: {
    title: "Fragen",
    drafts: { one: "{count} GitHub-Projektentwurf", other: "{count} GitHub-Projektentwürfe" },
    planTrial: "Die {days}-tägige Testphase enthält {trialDrafts}.",
    items: {
      plan: {
        question: "Brauche ich {pro}?",
        answer:
          "Ja. Portfolios gibt es mit {pro} und {max}, Hosting inklusive. {pro} kostet {price} im Monat und enthält {proDrafts} pro Monat, {max} enthält {maxDrafts}.",
      },
      username: {
        question: "Kann ich es mit jedem GitHub-Benutzernamen ausprobieren?",
        answer:
          "Nein. Otto liest nur ein GitHub-Konto, das du durch Anmelden verbunden hast. Es gibt also keine Suche nach Namen, und niemand kann deine Repos zu seiner Seite machen.",
      },
      private: {
        question: "Sieht Otto meine privaten Repos?",
        answer:
          "Nein. Otto liest öffentliche Repos, die dir gehören, und deine gemergten Pull Requests, und postet nie etwas auf GitHub.",
      },
      edit: {
        question: "Kann ich ändern, was Otto entwirft?",
        answer:
          "Ja. Du prüfst jede Zeile, bevor sie hinzukommt, und kannst Projekte später bearbeiten, umsortieren oder ausblenden.",
      },
      disconnect: {
        question: "Kann ich GitHub wieder trennen?",
        answer:
          "Ja, jederzeit, über die GitHub-Karte auf deiner Portfolio-Seite. Deine GitHub-Zahlen verschwinden dann von deiner Seite.",
      },
    },
  },
  closing: {
    title: "Dein Code, auf einer eigenen Seite.",
    art: "Otto, der Otter, winkt",
  },
} satisfies Translation<Messages["githubPortfolio"]>;

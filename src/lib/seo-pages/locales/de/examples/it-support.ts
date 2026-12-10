import type { ExampleWords } from "../../../examples";

export const itSupport: ExampleWords<"it-support"> = {
  role: "IT-Support-Spezialist",
  card: "Gelöste Tickets, eingerichtete Geräte und beseitigte Dauerprobleme, vom Helpdesk bis zum Vor-Ort-Support.",
  description:
    "Lebenslauf-Beispiel für den IT-Support mit Zahlen zu Tickets, Geräte-Setup und Erstlösungsquote, dazu gefragte Helpdesk- und Microsoft-365-Kenntnisse.",
  intro:
    "Lebensläufe im IT-Support hören oft bei „Tickets gelöst und Laptops eingerichtet“ auf. Das macht jeder Helpdesk. Wer einstellt, will sehen, wie viele, wie schnell und welche Probleme nicht wiederkamen. Dieses Beispiel zählt Tickets, Einrichtungszeit und die Lösungen, die wiederkehrende Anrufe gesenkt haben.",
  person:
    "Brian ist erfunden: ein IT-Support-Spezialist mit 7 Jahren, vom Helpdesk einer Druckerei bis zum Desktop-Support bei einem Versicherer in Des Moines. Namen, Unternehmen und Zahlen sind ausgedacht.",
  resume: {
    title: "Lebenslauf im IT-Support",
    basics: {
      headline: "IT-Support-Spezialist",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "IT-Support-Spezialist mit 7 Jahren in Helpdesk und Desktop-Support für Standorte mit 200 bis 600 Personen. Löst Probleme wenn möglich beim ersten Anruf, verwaltet Windows- und Mac-Flotten und schreibt die Anleitungen, die dieselben Tickets nicht wiederkommen lassen.",
    experience: [
      {
        title: "IT-Support-Spezialist",
        bullets: [
          "Rund 25 Tickets pro Tag in ServiceNow für 600 Beschäftigte gelöst, mit 78 % Lösung beim ersten Kontakt und einer Nutzerbewertung von 4,7 von 5.",
          "450 Windows-Laptops in Intune und 80 Macs in Jamf überführt und so die Einrichtung eines neuen Geräts von 3 Stunden auf 40 Minuten verkürzt.",
          "60 Wissensartikel zu Passwörtern, VPN und Druckern geschrieben, die diese Tickets in 6 Monaten um 30 % senkten.",
          "1.200 verwaiste Active-Directory-Konten per PowerShell-Skript entfernt und so eine Lücke geschlossen, die das jährliche Audit bemängelt hatte.",
        ],
      },
      {
        title: "Helpdesk-Techniker",
        bullets: [
          "40 Anrufe und Chats pro Tag für 3 Standorte beantwortet und weniger als 10 % der Tickets ans Netzwerkteam weitergegeben.",
          "Laptops, Telefone und Microsoft-365-Konten für 150 neue Beschäftigte eingerichtet, jeweils bereit am ersten Morgen.",
        ],
      },
    ],
    education: [{ degree: "A.A.S.", field: "Informationstechnik" }],
    skills: [
      {
        label: "Support",
        items: ["Helpdesk", "Desktop-Support", "ServiceNow", "ITIL", "Fernwartung"],
      },
      {
        label: "Systeme",
        items: [
          "Windows 11",
          "macOS",
          "Active Directory",
          "Microsoft 365",
          "Intune",
          "Jamf",
          "PowerShell",
        ],
      },
    ],
    certifications: [{ name: "CompTIA A+" }, { name: "ITIL 4 Foundation" }],
  },
  lines: [
    {
      weak: "Verantwortlich für Helpdesk-Tickets.",
      strong:
        "Rund 25 Tickets pro Tag in ServiceNow für 600 Beschäftigte gelöst, mit 78 % Lösung beim ersten Kontakt und einer Nutzerbewertung von 4,7 von 5.",
    },
    {
      weak: "Neue Laptops für Mitarbeitende eingerichtet.",
      strong:
        "450 Windows-Laptops in Intune und 80 Macs in Jamf überführt und so die Einrichtung eines neuen Geräts von 3 Stunden auf 40 Minuten verkürzt.",
    },
    {
      weak: "Unterstützung bei der Bereinigung des Active Directory.",
      strong:
        "1.200 verwaiste Active-Directory-Konten per PowerShell-Skript entfernt und so eine Lücke geschlossen, die das jährliche Audit bemängelt hatte.",
    },
  ],
  skills: [{ label: "Support" }, { label: "Systeme" }, { label: "Skripte" }],
  tips: [
    {
      title: "Nutze die Zahlen, die dein Helpdesk misst",
      text: "Tickets pro Tag, Lösung beim ersten Kontakt, Lösungszeit, Nutzerbewertung, Eskalationsquote. Kennst du eine Zahl nicht genau, nenne eine Spanne, die du im Gespräch erklären kannst.",
    },
    {
      title: "Nenne die Systeme, die du betreust",
      text: "Schreib die genauen Namen: Microsoft 365, Active Directory, Intune, Jamf, ServiceNow. Anzeigen nennen sie, und ein Recruiter sucht nach denselben Wörtern.",
    },
    {
      title: "Zeig die Lösungen, die geblieben sind",
      text: "Ein Skript, eine Anleitung oder eine geänderte Einrichtung, die eine ganze Ticketart verschwinden ließ, bringt dich vom Helpdesk in die Systemarbeit. Gib ihr eine eigene Zeile.",
    },
  ],
  mistakes: [
    {
      title: "„Technischen Support für Endanwender geleistet“",
      text: "Das ist die Stellenbezeichnung als Satz. Sag, wie viele Nutzer, welche Probleme und was dabei herauskam.",
    },
    {
      title: "Jedes System, das du je berührt hast",
      text: "Alte Betriebssysteme und Tools, die keiner mehr nutzt, schieben die aktuellen nach unten. Behalte, was die Anzeige verlangt und was du in den letzten Jahren genutzt hast.",
    },
    {
      title: "Zertifikate weglassen",
      text: "Viele Helpdesk-Anzeigen verlangen CompTIA A+ oder Ähnliches. Hast du eines, setz es gut sichtbar mit Jahr hin; lernst du gerade dafür, sag das.",
    },
  ],
  faq: [
    {
      question: "Was gehört in einen Lebenslauf im IT-Support?",
      answer:
        "Die Zahl der Nutzer, die du betreut hast, die Systeme und Tools, mit denen du arbeitest, deine Ticketzahlen, die Lösungen gegen wiederkehrende Probleme und Zertifikate wie CompTIA A+.",
    },
    {
      question: "Brauche ich ein Zertifikat für eine Stelle im IT-Support?",
      answer:
        "Nicht immer, aber viele Einstiegsstellen verlangen CompTIA A+ oder werten es positiv. Praktische Erfahrung, auch aus einem Heimlabor oder Ehrenamt, hilft ebenfalls, wenn du sie klar darstellst.",
    },
    {
      question: "Wie komme ich vom Helpdesk in eine System- oder Netzwerkrolle?",
      answer:
        "Zeig die tiefere Arbeit, die du schon machst: Skripte, Geräteverwaltung, Kontenbereinigung, Netzwerkfehler. Ergänze dann das Zertifikat oder Laborprojekt, das zur gewünschten Stelle passt.",
    },
  ],
};

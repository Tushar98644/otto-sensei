import type { ExampleWords } from "../../../examples";

export const civilEngineer: ExampleWords<"civil-engineer"> = {
  role: "Bauingenieur",
  card: "Genehmigte Pläne, eingehaltene Budgets und modellierte Hochwasser, von der Baustelle zur PE-Lizenz.",
  description:
    "Lebenslauf-Beispiel für Bauingenieure mit Zahlen zu Erschließung, Entwässerung und Budgets, dazu die gefragten Civil-3D-, HEC-RAS- und P6-Kenntnisse.",
  intro:
    "Lebensläufe von Bauingenieuren zählen oft Projektarten auf: Geländemodellierung, Entwässerung, Straßen. Wer in einem Ingenieurbüro oder einer Behörde einstellt, will auch wissen, wie groß die Projekte waren, wie sie durch die Prüfung kamen und ob sie im Budget blieben. Dieses Beispiel gibt jedem Projekt eine Größe, ein Prüfergebnis und Kosten.",
  person:
    "Rafael ist erfunden: ein lizenzierter Bauingenieur mit 8 Jahren, zuerst als Projektingenieur bei einer Straßenbaufirma, dann in der Erschließungsplanung bei einem Ingenieurbüro in Stockton. Namen, Unternehmen und Zahlen sind ausgedacht.",
  resume: {
    title: "Lebenslauf als Bauingenieur",
    basics: {
      headline: "Bauingenieur, PE",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Lizenzierter Bauingenieur mit 8 Jahren in Erschließung und Straßenbau, von der Bauleitung bis zur Planung. Zeichnet saubere Pläne in Civil 3D, modelliert Entwässerung in HEC-RAS und hält Projekte im Honorar und im Zeitplan.",
    experience: [
      {
        title: "Bauingenieur",
        bullets: [
          "Gelände-, Regenwasser- und Straßenpläne in Civil 3D für 14 Wohn- und Schulstandorte erstellt, von denen 12 bei der ersten Prüfung durch das County genehmigt wurden.",
          "Eine Bachquerung in HEC-RAS modelliert und den Durchlass neu bemessen, sodass 2 Straßen beim hundertjährlichen Hochwasser trocken bleiben und 380.000 $ gegenüber dem ersten Entwurf gespart wurden.",
          "Prüfanmerkungen pro Einreichung durch eine QS-Checkliste für Pläne und Berechnungen von 35 auf 12 gesenkt; heute nutzen sie 9 Ingenieure.",
          "Planungshonorare bis 600.000 $ pro Projekt verantwortet und 10 von 11 Projekten im Budget abgeschlossen.",
        ],
      },
      {
        title: "Projektingenieur",
        bullets: [
          "Den Zeitplan für 25 Mio. $ Straßen- und Leitungsbau in Primavera P6 gesteuert und den Ausbau einer Straße auf 2 Meilen 3 Wochen früher abgeschlossen.",
          "300 RFIs und Freigaben mit den Planern bearbeitet und die mittlere Antwortzeit unter 5 Tagen gehalten.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Bauingenieurwesen" }],
    skills: [
      {
        label: "Planung",
        items: [
          "Civil 3D",
          "AutoCAD",
          "HEC-RAS",
          "Geländemodellierung und Entwässerung",
          "Regenwasserplanung",
        ],
      },
      {
        label: "Projektabwicklung",
        items: ["Primavera P6", "Microsoft Project", "RFIs und Freigaben", "Kostenschätzung"],
      },
      { label: "Geodaten", items: ["GIS", "Bluebeam"] },
    ],
    certifications: [{ name: "Professional Engineer (PE), Bauingenieurwesen" }],
  },
  lines: [
    {
      weak: "Verantwortlich für Gelände- und Entwässerungspläne.",
      strong:
        "Gelände-, Regenwasser- und Straßenpläne in Civil 3D für 14 Wohn- und Schulstandorte erstellt, von denen 12 bei der ersten Prüfung durch das County genehmigt wurden.",
    },
    {
      weak: "Mitarbeit an der Planung eines Durchlasses.",
      strong:
        "Eine Bachquerung in HEC-RAS modelliert und den Durchlass neu bemessen, sodass 2 Straßen beim hundertjährlichen Hochwasser trocken bleiben und 380.000 $ gegenüber dem ersten Entwurf gespart wurden.",
    },
    {
      weak: "RFIs und Freigaben bearbeitet.",
      strong:
        "300 RFIs und Freigaben mit den Planern bearbeitet und die mittlere Antwortzeit unter 5 Tagen gehalten.",
    },
  ],
  skills: [{ label: "Planung" }, { label: "Projekt-Tools" }, { label: "Gebäudemodelle" }],
  tips: [
    {
      title: "Gib jedem Projekt eine Größe",
      text: "Acres, Meilen, Geschossfläche oder Baukosten. So erkennt man auf einen Blick, ob es ein Parkplatz oder ein Autobahnkreuz war.",
    },
    {
      title: "Zeig, wie deine Pläne durch die Prüfung kamen",
      text: "Behörden wie Büros achten darauf, wie viele Prüfrunden ein Plansatz brauchte. Genehmigungen in der ersten Runde und wenige Anmerkungen zeigen, dass deine Pläne sauber sind.",
    },
    {
      title: "Schreib die Lizenz wie die Kammer",
      text: "Setz PE hinter deinen Namen und gib die Lizenz mit Bundesstaat und Jahr an. Hast du die FE-Prüfung bestanden, aber noch keine Lizenz, nenne EIT oder EI, je nachdem, welchen Begriff dein Bundesstaat nutzt.",
    },
  ],
  mistakes: [
    {
      title: "Projektlisten ohne deine Rolle",
      text: "Eine Liste von Projektnamen sagt nicht, was du daran getan hast. Sag bei jedem, ob du geplant, geprüft, geleitet oder gebaut hast.",
    },
    {
      title: "Honorar und Termine weglassen",
      text: "Ingenieurbüros leben von Honoraren und Stunden. Wenn du Projekte im Budget oder vor dem Termin gehalten hast, nenne die Zahlen.",
    },
    {
      title: "Baustellenerfahrung verstecken",
      text: "Zeit auf der Baustelle als Projekt- oder Bauleiter ist ein Plus in der Planung. Lass sie mit RFIs, Abnahmen oder Zeitplänen, die du betreut hast, auf der Seite.",
    },
  ],
  faq: [
    {
      question: "Was gehört in einen Lebenslauf als Bauingenieur?",
      answer:
        "Dein PE- oder EIT-Status, Art und Größe der Projekte, an denen du gearbeitet hast, deine Rolle in jedem, die Planungs- und Terminierungstools und Ergebnisse wie Prüfrunden, Budget und Termine.",
    },
    {
      question: "Brauche ich eine PE-Lizenz, um mich als Bauingenieur in den USA zu bewerben?",
      answer:
        "Nicht für Einstiegsstellen, die oft einen EIT oder den Plan zur FE-Prüfung verlangen. Senior-Stellen, die Pläne unterschreiben und stempeln, brauchen eine PE-Lizenz in dem Bundesstaat, in dem gebaut wird.",
    },
    {
      question: "Soll ich Planungs- und Bauerfahrung trennen?",
      answer:
        "Lass jede Stelle in ihrer Reihenfolge, aber passe die Stichpunkte an die gewünschte Stelle an. Für die Planung zuerst Pläne und Modelle, für den Bau zuerst Zeitpläne, RFIs und Baustellenarbeit.",
    },
  ],
};

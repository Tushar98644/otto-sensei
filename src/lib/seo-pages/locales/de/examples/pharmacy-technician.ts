import type { ExampleWords } from "../../../examples";

export const pharmacyTechnician: ExampleWords<"pharmacy-technician"> = {
  role: "Pharmazeutisch-technischer Assistent",
  card: "Genaue Abgabe, ein sauberer Reinraum und kürzere Wartezeiten, von der Apotheke bis zur Klinik.",
  description:
    "Lebenslauf-Beispiel für PTA mit Zahlen zu Rezepten, Genauigkeit und steriler Herstellung, dazu die CPhT und die Kenntnisse, die Anzeigen fordern.",
  intro:
    "Arbeit in der Apotheke wird an zwei Dingen gemessen: Tempo und Genauigkeit. Ein PTA-Lebenslauf, der beides zeigt, in Rezepten pro Tag und gefundenen Fehlern, liest sich wie der von jemandem, dem ein Apotheker vertrauen kann. Dieses Beispiel führt vom Apothekentresen in den Reinraum für Infusionen einer Klinik.",
  person:
    "Jordan ist erfunden: ein zertifizierter PTA (in den USA Pharmacy Technician) mit 6 Jahren, zuerst in einer öffentlichen Apotheke und dann in einer Krankenhausapotheke in Kansas City. Namen, Unternehmen und Zahlen sind ausgedacht.",
  resume: {
    title: "Lebenslauf als Pharmazeutisch-technischer Assistent",
    basics: {
      headline: "Zertifizierter PTA, CPhT, CSPT",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Zertifizierter PTA mit 6 Jahren in öffentlicher Apotheke und Krankenhausapotheke, heute in der Herstellung von Infusionen in einem Krankenhaus mit 400 Betten. Arbeitet schnell, ohne Schritte auszulassen, und hält Bestand und Aufzeichnungen für jede Inspektion bereit.",
    experience: [
      {
        title: "PTA II, Reinraum",
        bullets: [
          "90 bis 120 sterile Infusionsdosen pro Schicht nach USP 797 hergestellt, ohne einen einzigen fehlgeschlagenen Media-Fill- oder Handschuh-Abklatschtest in 3 Jahren.",
          "Medikationsanamnese für 25 Neuaufnahmen am Tag in der Notaufnahme erhoben und dabei im Schnitt 2 Listenfehler pro Patient für den Apotheker gefunden.",
          "Verfallene Ware in 14 automatisierten Schränken von 38.000 $ pro Jahr auf 11.000 $ gesenkt, durch Mindestbestände auf Basis von 6 Monaten Pyxis-Verbrauchsdaten.",
          "8 Schritt-für-Schritt-Anleitungen für den Reinraum geschrieben und 5 neue Kollegen innerhalb von 6 Wochen für die selbstständige Arbeit dort eingearbeitet.",
        ],
      },
      {
        title: "PTA",
        bullets: [
          "250 bis 300 Rezepte am Tag mit 2 Apothekern erfasst und abgefüllt, dabei falsche Dosen und doppelte Verordnungen vor der Endkontrolle abgefangen.",
          "40 Anträge auf Vorabgenehmigung pro Woche mit Versicherern und Ärzten geklärt und die Wartezeit der Patienten von 5 Tagen auf 2 verkürzt.",
        ],
      },
    ],
    education: [{ degree: "Zertifikat", field: "Pharmazietechnik" }],
    skills: [
      {
        label: "Apotheke",
        items: [
          "Sterile Herstellung (USP 797)",
          "Rezepterfassung",
          "Medikationsanamnese",
          "Bestandsführung",
          "Vorabgenehmigungen",
        ],
      },
      { label: "Systeme", items: ["Epic Willow", "Pyxis", "PioneerRx"] },
    ],
    certifications: [
      { name: "Certified Pharmacy Technician (CPhT)" },
      { name: "Compounded Sterile Preparation Technician (CSPT)" },
      { name: "Registrierung als Pharmacy Technician" },
    ],
  },
  lines: [
    {
      weak: "Rezepte in einer vollen Apotheke bearbeitet.",
      strong:
        "250 bis 300 Rezepte am Tag mit 2 Apothekern erfasst und abgefüllt, dabei falsche Dosen und doppelte Verordnungen vor der Endkontrolle abgefangen.",
    },
    {
      weak: "Verantwortlich für die Herstellung von Infusionen.",
      strong:
        "90 bis 120 sterile Infusionsdosen pro Schicht nach USP 797 hergestellt, ohne einen einzigen fehlgeschlagenen Media-Fill- oder Handschuh-Abklatschtest in 3 Jahren.",
    },
    {
      weak: "Half bei der Verwaltung des Apothekenbestands.",
      strong:
        "Verfallene Ware in 14 automatisierten Schränken von 38.000 $ pro Jahr auf 11.000 $ gesenkt, durch Mindestbestände auf Basis von 6 Monaten Pyxis-Verbrauchsdaten.",
    },
  ],
  skills: [
    { label: "Arbeit in der Apotheke" },
    { label: "Dokumentation und Datenschutz" },
    { label: "Zertifikate" },
  ],
  tips: [
    {
      title: "Zeig Volumen und Genauigkeit zusammen",
      text: "Rezepte pro Tag oder Infusionsdosen pro Schicht zeigen Tempo. Gefundene Fehler, saubere Audits oder bestandene Sterilitätstests zeigen Sorgfalt. Eine Apothekenleitung will beides sehen.",
    },
    {
      title: "Schreib Zertifizierung und Registrierung aus",
      text: "Nenne die CPhT vom PTCB oder die ExCPT von der NHA, dazu deine Lizenz oder Registrierung im Bundesstaat mit Staat und Jahr. Die Regeln unterscheiden sich je nach Bundesstaat, also prüfe sie bei deinem Board of Pharmacy.",
    },
    {
      title: "Nenne Umfeld und Systeme",
      text: "Öffentliche Apotheke, Klinik, Langzeitpflege oder Versandapotheke, dazu Software und Schränke, die du genutzt hast. Der Wechsel von der Apotheke in die Klinik fällt leichter, wenn der Leser die Überschneidung sieht.",
    },
  ],
  mistakes: [
    {
      title: "Nur „Rezepte gezählt und abgefüllt“",
      text: "Das ist die Stellenbezeichnung in einem Satz. Ergänze, wie viele, mit wie vielen Apothekern und was du vor der Endkontrolle abgefangen hast.",
    },
    {
      title: "Sterile Arbeit oder Gefahrstoffe weglassen",
      text: "Reinraum, Zytostatika oder andere sterile Herstellung ist eine eigene Fähigkeit, für die Kliniken einstellen. Wenn du sie hast, nenne den Standard (USP 797 oder 800) und wie lange.",
    },
    {
      title: "Die Arbeit mit Versicherern verstecken",
      text: "Vorabgenehmigungen, abgelehnte Abrechnungen und Anrufe bei Versicherern füllen einen großen Teil des Tages in einer öffentlichen Apotheke. Gib ihnen eine Zeile mit einer Zahl.",
    },
  ],
  faq: [
    {
      question: "Was gehört in den Lebenslauf einer PTA?",
      answer:
        "Deine Zertifizierung (CPhT oder ExCPT), deine Lizenz oder Registrierung im Bundesstaat, die Art der Apotheke, das Volumen an Rezepten oder Dosen, deine Genauigkeit und die Apothekensysteme, die du genutzt hast.",
    },
    {
      question: "Brauche ich in den USA eine Zertifizierung als Pharmacy Technician?",
      answer:
        "Das hängt vom Bundesstaat ab. Viele Bundesstaaten verlangen eine Registrierung oder Lizenz, manche zusätzlich eine nationale Zertifizierung. Viele Kliniken verlangen die CPhT, auch wenn der Bundesstaat es nicht tut, also prüfe die Regeln deines Board of Pharmacy.",
    },
    {
      question: "Wie wechsle ich von der öffentlichen Apotheke in eine Krankenhausapotheke?",
      answer:
        "Zeig die Überschneidung: Volumen, Genauigkeit, Bestand und Arbeit mit Versicherern. Ergänze jede Schulung in steriler Herstellung, eine CSPT oder einen Infusionskurs, denn Krankenhausapotheken stellen genau dafür ein.",
    },
  ],
};

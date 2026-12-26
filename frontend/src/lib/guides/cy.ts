/** The questions for CY: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const cyGuide = build("CY", "el", [
  {
    slug: "metavivasi-adeias-alieias-kai-ydatokalliergeias",
    title: "Μεταβίβαση άδειας αλιείας ή υδατοκαλλιέργειας",
    hint: "Έγκριση, όρια και άδειες",
    about: "Πότε μεταβιβάζεται άδεια παράκτιας αλιείας ή υδατοκαλλιέργειας και ποιες άδειες χρειάζεται ένα χερσαίο ιχθυοτροφείο.",
    stretches: [
      {
        ask: [
          ["Μπορεί να μεταβιβαστεί η άδεια παράκτιας αλιείας;", "cy-adeia-paraktias-alieias-metavivasi"],
          ["Ποια κατηγορία άδειας αποκτά ο νέος κάτοχος;", "cy-adeia-paraktias-alieias-metavivasi", "notes"],
          ["Μεταβιβάζεται η άδεια υδατοκαλλιέργειας;", "cy-adeia-ydatokalliergeias-metavivasi"],
          ["Η αγορά εγκαταστάσεων μεταβιβάζει την άδεια;", "cy-adeia-ydatokalliergeias-metavivasi", "notes"],
          ["Ποιες άδειες χρειάζεται ένα χερσαίο ιχθυοτροφείο;", "cy-adeies-chersaiou-ichthyotrofeiou"],
        ],
      },
    ],
  },
]);

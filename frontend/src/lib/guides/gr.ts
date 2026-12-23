/** The questions for GR: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const grGuide = build("GR", "el", [
  {
    slug: "metavivasi-alieftikou-skafous",
    title: "Μεταβίβαση ή κληρονομιά αλιευτικού σκάφους",
    hint: "Έγκριση, αποδέκτες και άδεια",
    about: "Σε ποιον μπορεί να μεταβιβαστεί ένα αλιευτικό σκάφος, τι κάνουν οι κληρονόμοι και πώς ζητείται νέα άδεια.",
    stretches: [
      {
        ask: [
          ["Σε ποιον μπορεί να μεταβιβαστεί ένα αλιευτικό σκάφος;", "gr-metavivasi-alieftikou-skafous"],
          ["Πού υποβάλλεται η αίτηση;", "gr-metavivasi-alieftikou-skafous", "howToAccess"],
          ["Τι κάνουν οι κληρονόμοι όταν πεθάνει ο πλοιοκτήτης;", "gr-metavivasi-ploiou-thanatos", "howToAccess"],
          ["Πώς ζητείται νέα άδεια αλιείας;", "gr-nees-adeies-alieias", "howToAccess"],
          ["Μπορεί να αντικατασταθεί ένα σκάφος;", "gr-antikatastasi-alieftikou-skafous"],
        ],
      },
    ],
  },
]);

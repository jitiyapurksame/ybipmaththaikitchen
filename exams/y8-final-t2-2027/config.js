/* Exam configuration for Year 8 Final Exam, Term 2.
   The storage prefix must never change once a student has saved progress under it. */
const EXAM_CONFIG = {
  id: "y8-final-t2-2027",
  title: "YBIP Exam Lab",
  prefix: "ybip_y8finalt22027",
  tag: "Year 8 Final \u00b7 31 May\u20132 Jun",
  label: "Year 8 Final Exam, Term 2 \u00b7 31 May\u20132 Jun 2027",
  start: "2027-05-31",
  end: "2027-06-02",
  // subject -> its drill (a key in the Practice Drills list) and its Exam Traps group. Leave a subject out to give it neither.
  prepMap: {
    chemistry: {drill:"recall", trap:null},
    physics: {drill:"recall", trap:null},
    health: {drill:"recall", trap:null},
    biology: {drill:"recall", trap:null},
    ict: {drill:"recall", trap:null},
    english: {drill:"recall", trap:null},
    socialStudies: {drill:"recall", trap:null}
  },
  // Flashcard recall drill: flips through the flashcards of these subjects.
  recallSubjects: ["chemistry", "physics", "health", "biology", "ict", "english", "socialStudies"],
  recallName: "Flashcard Recall Drill",
  recallSub: "All subjects: flip a card, rate yourself",
  // Drills shown in this exam, in order. Only add a drill once its data exists in content.js.
  drillOrder: ["recall"]
};

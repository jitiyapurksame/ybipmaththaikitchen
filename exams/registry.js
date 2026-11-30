/* =========================================================
   EXAM REGISTRY: the only list that changes when an exam is added.
   One entry per exam. The hub draws the Year -> Term -> Midterm / Final map
   from year, term and kind. A slot with no entry shows as "Coming later".

   To add an exam: run  tools/new_exam.py  (it creates the files and prints
   the line to paste here), or fill in file and totalConcepts on an existing
   "coming later" entry once its content is built.

   Fields
     id            unique, e.g. "y8-final-t1-2026"
     year, term    8-10 and 1-2;  kind: "midterm" | "final"
     title         optional; made from year, term and kind when left out
     dates         text shown on the tile; examStart / examEnd (YYYY-MM-DD) drive the countdown
     file          the exam's page, or null while there is no content yet
     totalConcepts concepts built (the module also publishes its own count)
     pendingConcepts  planned concepts for subjects that are still empty
     storageBase   only when the module's localStorage prefix is not "ybip_" + id without dashes
     status        "active" marks the exam shown as the big Current mission card
   Once examEnd is in the past the exam shows as Completed in the map by itself.
   ========================================================= */
const EXAM_PLAN = { years: [8, 9, 10], terms: [1, 2], kinds: ["midterm", "final"] };

const EXAM_REGISTRY = [
  {
    id: "y8-midterm-2026", year: 8, term: 1, kind: "midterm",
    title: "Year 8 — Midterm, Term 1",
    dates: "30 Sept–2 Oct 2026", examStart: "2026-09-30", examEnd: "2026-10-02",
    totalConcepts: 47, file: "ybip-y8-midterm-2026.html", status: "active"
  },
  {
    id: "y8-final-t1-2026", year: 8, term: 1, kind: "final",
    title: "Year 8 — Final Exam, Term 1",
    dates: "23–25 Nov 2026", examStart: "2026-11-23", examEnd: "2026-11-25",
    totalConcepts: 120, pendingConcepts: 0,
    storageBase: "ybip_y8final1_2026",
    file: "ybip-y8-final-t1-2026.html", status: "active"
  },
  {
    id: "y8-midterm-t2-2027", year: 8, term: 2, kind: "midterm",
    title: "Year 8 — Midterm, Term 2",
    dates: "8–10 Mar 2027", examStart: "2027-03-08", examEnd: "2027-03-10",
    totalConcepts: 0, pendingConcepts: 70,
    file: null,                         // skeleton is ready: exams/y8-midterm-t2-2027/. Set file to "ybip-y8-midterm-t2-2027.html" and totalConcepts when the content is built
    status: "upcoming"
  },
  {
    id: "y8-final-t2-2027", year: 8, term: 2, kind: "final",
    title: "Year 8 — Final Exam, Term 2",
    dates: "31 May–2 Jun 2027", examStart: "2027-05-31", examEnd: "2027-06-02",
    totalConcepts: 0, pendingConcepts: 70,
    file: null,                         // skeleton is ready: exams/y8-final-t2-2027/. Set file to "ybip-y8-final-t2-2027.html" and totalConcepts when the content is built
    status: "upcoming"
  }
];

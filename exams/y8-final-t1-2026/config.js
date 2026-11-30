/* Exam configuration: the only file (with content.js) that changes for a new exam.
   storage prefix must never change once a student has saved progress under it. */
const EXAM_CONFIG = {
  id: "y8-final-t1-2026",
  title: "YBIP Exam Lab",
  prefix: "ybip_y8final1_2026",                 // every localStorage key = prefix + "_<name>_v1"
  tag: "Year 8 Final \u00B7 23\u201325 Nov",    // small tag on the home screen
  label: "Year 8 Final \u00B7 23\u201325 Nov 2026",
  start: "2026-11-23",
  end: "2026-11-25",
  // subject -> its drill (key in the Practice Drills list) and its Exam Traps group (code used in TRAP_ITEMS)
  prepMap: {
    chemistry:     {drill:"el",     trap:"ch"},
    physics:       {drill:"calc",   trap:"ph"},
    ict:           {drill:"net",    trap:"ic"},
    biology:       {drill:"recall", trap:"bi"},
    socialStudies: {drill:"text",   trap:"ss"},
    health:        {drill:"tf",     trap:"hp"},
    english:       {drill:"eng",    trap:"en"}
  },
  drillOrder: ["el","calc","text","tf","net","traps","recall","ftest","stest","ctest","eng"]   // order of the Practice Drills list
};

/* Content for Year 8 Final Exam, Term 2. Subjects with no concepts yet show as "under construction" and count as planned. */
const CONTENT = {
 "chemistry": {"label": "Chemistry", "emoji": "\u269b\ufe0f", "topics": {}},
 "physics": {"label": "Physics", "emoji": "\u26a1", "topics": {}},
 "health": {"label": "Health & PE", "emoji": "\ud83e\ude7a", "topics": {}},
 "biology": {"label": "Biology", "emoji": "\ud83e\uddec", "topics": {}},
 "ict": {"label": "ICT", "emoji": "\ud83d\udcbb", "topics": {}},
 "english": {"label": "English", "emoji": "\ud83d\udcdd", "topics": {}},
 "socialStudies": {"label": "Social Studies", "emoji": "\ud83c\udf0f", "topics": {}}
};
// Data the shared drills read. Keep these empty until the exam has the material; the matching drill stays off in config.js.
const ELEMENTS = [];
const TEXT_DRILL = {};
const NET_DRILL = {};
const ENG_DRILL = {};
const EXAM_TRAPS = [];
const TS_SUBJ = {all:["\u{1F3AF}","All subjects"]};
const TRAP_ITEMS = [];
const TRAP_FILL = [];
// Exam Day Review: {day, dateLabel, slots:[{time, subject, teacher, subjectKey, isBreak, note, link}]}
const EXAM_SCHEDULE = [];

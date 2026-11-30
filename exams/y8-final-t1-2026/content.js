/* Content for Year 8 Final, Term 1 (2026): subjects -> topics -> concepts, drill data, exam traps, timetable. */
/* ============ DATA MODEL ============
   Concept-block format: same shape for every concept, every subject,
   so this content slots straight into the long-term architecture later. */

const CONTENT = {
 "chemistry": {
  "label": "Chemistry",
  "emoji": "⚛️",
  "topics": {
   "atoms-periodic-table": {
    "label": "Atoms & the Periodic Table",
    "concepts": {
     "chem-atom-particles": {
      "title": "Inside the Atom",
      "emoji": "⚛️",
      "definition": "An atom has a nucleus (protons + neutrons) with electrons in shells around it. Atomic number = protons. Mass number = protons + neutrons.",
      "sketchPrompt": "Draw an atom: nucleus in the middle, electron shells around it.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Nucleus",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Proton +",
         "x": 0.15,
         "y": 0.22
        },
        {
         "label": "Neutron",
         "x": 0.15,
         "y": 0.78
        },
        {
         "label": "Electron −",
         "x": 0.85,
         "y": 0.22
        },
        {
         "label": "Shell",
         "x": 0.85,
         "y": 0.78
        }
       ],
       "arrows": [
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         0,
         3
        ],
        [
         0,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "nucleus",
       "proton (+)",
       "neutron (no charge)",
       "electron (−)",
       "shell"
      ],
      "keywords": [
       "proton",
       "neutron",
       "electron",
       "nucleus",
       "atomic number",
       "mass number"
      ],
      "distractors": [
       "neutrons",
       "mass"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Which particle is positively charged?",
        "a": "The proton."
       },
       {
        "type": "KNOW",
        "q": "Which particle is negatively charged?",
        "a": "The electron."
       },
       {
        "type": "KNOW",
        "q": "What do we call the total number of protons and neutrons in the nucleus?",
        "a": "The mass number."
       },
       {
        "type": "WHY",
        "q": "Why is an atom neutral overall?",
        "a": "It has equal numbers of protons (+) and electrons (−), so the charges cancel."
       },
       {
        "type": "COMPARE",
        "q": "What is the difference between atomic number and mass number?",
        "a": "Atomic number = protons only. Mass number = protons + neutrons."
       },
       {
        "type": "EXPLAIN",
        "q": "An atom has atomic number 18 and mass number 40. How many electrons and neutrons?",
        "a": "18 electrons (same as atomic number). Neutrons = 40 − 18 = 22."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why a neutral atom has equal numbers of protons and electrons.",
       "requiredKeywords": [
        "positive",
        "negative",
        "cancel"
       ],
       "distractors": [
        "neutrons",
        "mass"
       ],
       "fillSentence": [
        "Protons have a",
        "___BLANK1___",
        "charge and electrons have a",
        "___BLANK2___",
        "charge. The charges",
        "___BLANK3___",
        ", so the atom is neutral."
       ],
       "blanks": [
        {
         "answer": "positive",
         "choices": [
          "negative",
          "positive",
          "neutral"
         ]
        },
        {
         "answer": "negative",
         "choices": [
          "negative",
          "positive",
          "neutral"
         ]
        },
        {
         "answer": "cancel",
         "choices": [
          "add up",
          "cancel",
          "multiply"
         ]
        }
       ],
       "modelSentence": "Protons are positively charged and electrons are negatively charged. When their numbers are equal the charges cancel, so the atom is neutral.",
       "scrambledWords": [
        "Protons are positively charged and electrons are negatively charged.",
        "When their numbers are equal the charges cancel,",
        "so the atom is neutral."
       ],
       "modelAnswer": "Protons are positively charged and electrons are negatively charged. When their numbers are equal the charges cancel, so the atom is neutral."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is the mass number of an atom?",
        "requiredKeywords": [
         "protons",
         "neutrons",
         "nucleus"
        ],
        "distractors": [
         "electrons",
         "shells"
        ],
        "fillSentence": [
         "Mass number is the total number of",
         "___BLANK1___",
         "and",
         "___BLANK2___",
         "in the",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "protons",
          "choices": [
           "molecules",
           "protons",
           "electrons"
          ]
         },
         {
          "answer": "neutrons",
          "choices": [
           "neutrons",
           "ions",
           "electrons"
          ]
         },
         {
          "answer": "nucleus",
          "choices": [
           "orbit",
           "shell",
           "nucleus"
          ]
         }
        ],
        "modelSentence": "Mass number is the total number of protons and neutrons in the nucleus of an atom.",
        "scrambledWords": [
         "Mass number is the total number of protons and neutrons in the nucleus of an atom."
        ],
        "modelAnswer": "Mass number is the total number of protons and neutrons in the nucleus of an atom."
       },
       {
        "command": "CALCULATE",
        "text": "An atom has atomic number 18 and mass number 40. How many electrons and neutrons does it have?",
        "requiredKeywords": [
         "18",
         "22"
        ],
        "distractors": [
         "40 electrons",
         "18 neutrons"
        ],
        "fillSentence": [
         "Electrons = atomic number =",
         "___BLANK1___",
         ". Neutrons = 40 − 18 =",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "18",
          "choices": [
           "40",
           "22",
           "18"
          ]
         },
         {
          "answer": "22",
          "choices": [
           "22",
           "58",
           "18"
          ]
         }
        ],
        "modelSentence": "It has 18 electrons and 22 neutrons.",
        "scrambledWords": [
         "It has 18 electrons and 22 neutrons."
        ],
        "modelAnswer": "It has 18 electrons and 22 neutrons."
       }
      ]
     },
     "chem-history": {
      "title": "Scientists Behind the Atom & the Table",
      "emoji": "🧑‍🔬",
      "definition": "Different scientists built the atom model and the Periodic Table step by step.",
      "sketchPrompt": "Draw a timeline strip: one small box per scientist with a 3-word clue under each.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Democritus",
         "x": 0.18,
         "y": 0.3
        },
        {
         "label": "Thomson",
         "x": 0.5,
         "y": 0.3
        },
        {
         "label": "Chadwick",
         "x": 0.82,
         "y": 0.3
        },
        {
         "label": "Döbereiner",
         "x": 0.34,
         "y": 0.72
        },
        {
         "label": "Moseley",
         "x": 0.66,
         "y": 0.72
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         3,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "Democritus",
       "Thomson – plum pudding",
       "Chadwick – neutron",
       "Döbereiner – triads",
       "Moseley – atomic number"
      ],
      "keywords": [
       "Democritus",
       "Thomson",
       "Chadwick",
       "Döbereiner",
       "Moseley",
       "Berzelius",
       "triads"
      ],
      "distractors": [
       "atomic number",
       "symbols"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Who first studied the atom more than 2000 years ago?",
        "a": "Democritus, a Greek sage."
       },
       {
        "type": "KNOW",
        "q": "Who grouped elements with similar properties into groups of three?",
        "a": "Döbereiner (triads)."
       },
       {
        "type": "KNOW",
        "q": "Who arranged the elements in order of increasing atomic number?",
        "a": "Moseley."
       },
       {
        "type": "KNOW",
        "q": "Who devised writing element names as symbols?",
        "a": "Berzelius."
       },
       {
        "type": "WHY",
        "q": "Why is it called the Plum-Pudding Model?",
        "a": "Thomson pictured negative electrons scattered through a positive ball, like plums in a pudding."
       },
       {
        "type": "COMPARE",
        "q": "What did Thomson and Chadwick each contribute?",
        "a": "Thomson: Plum-Pudding Model of the atom. Chadwick: discovered the neutron."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe how Döbereiner grouped the elements.",
       "requiredKeywords": [
        "groups of three",
        "similar properties"
       ],
       "distractors": [
        "atomic number",
        "symbols"
       ],
       "fillSentence": [
        "He grouped elements into groups of",
        "___BLANK1___",
        "that had similar",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "three",
         "choices": [
          "two",
          "ten",
          "three"
         ]
        },
        {
         "answer": "properties",
         "choices": [
          "masses",
          "properties",
          "colours"
         ]
        }
       ],
       "modelSentence": "Döbereiner grouped elements with similar properties into groups of three.",
       "scrambledWords": [
        "Döbereiner grouped elements with similar properties into groups of three."
       ],
       "modelAnswer": "Döbereiner grouped elements with similar properties into groups of three."
      },
      "extraQuestions": [
       {
        "command": "NAME",
        "text": "Name the scientist who discovered the neutron.",
        "requiredKeywords": [
         "Chadwick"
        ],
        "distractors": [
         "Thomson",
         "Democritus"
        ],
        "fillSentence": [
         "The neutron was discovered by",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "Chadwick",
          "choices": [
           "Chadwick",
           "Democritus",
           "Thomson"
          ]
         }
        ],
        "modelSentence": "James Chadwick discovered the neutron.",
        "scrambledWords": [
         "James Chadwick discovered the neutron."
        ],
        "modelAnswer": "James Chadwick discovered the neutron."
       },
       {
        "command": "CORRECT",
        "text": "A student writes: 'Thomson discovered the neutron.' Correct this.",
        "requiredKeywords": [
         "Chadwick",
         "neutron",
         "Thomson",
         "Plum-Pudding"
        ],
        "distractors": [
         "Moseley",
         "triads"
        ],
        "fillSentence": [
         "The neutron was discovered by",
         "___BLANK1___",
         ". Thomson is known for the",
         "___BLANK2___",
         "Model."
        ],
        "blanks": [
         {
          "answer": "Chadwick",
          "choices": [
           "Chadwick",
           "Thomson",
           "Moseley"
          ]
         },
         {
          "answer": "Plum-Pudding",
          "choices": [
           "Shell",
           "Plum-Pudding",
           "Triad"
          ]
         }
        ],
        "modelSentence": "Chadwick discovered the neutron. Thomson is known for the Plum-Pudding Model.",
        "scrambledWords": [
         "Chadwick discovered the neutron.",
         "Thomson is known for the Plum-Pudding Model."
        ],
        "modelAnswer": "Chadwick discovered the neutron. Thomson is known for the Plum-Pudding Model."
       }
      ]
     },
     "chem-metals-groups": {
      "title": "Metals, Non-metals & Group Names",
      "emoji": "🧲",
      "definition": "Metals sit on the left of the Periodic Table, non-metals on the right, separated by a zigzag (staircase) line. Special groups have names.",
      "sketchPrompt": "Sketch a blank Periodic Table outline: shade metals left, non-metals right, draw the zigzag line, colour Groups I, VII, VIII.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Metals",
         "x": 0.16,
         "y": 0.5
        },
        {
         "label": "Zigzag line",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Non-metals",
         "x": 0.84,
         "y": 0.5
        },
        {
         "label": "Group I",
         "x": 0.16,
         "y": 0.15
        },
        {
         "label": "Group VII",
         "x": 0.84,
         "y": 0.15
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "metals",
       "non-metals",
       "zigzag line",
       "Group I",
       "Group VII",
       "Group VIII"
      ],
      "keywords": [
       "metals",
       "non-metals",
       "zigzag line",
       "alkali metals",
       "halogens",
       "noble gases"
      ],
      "distractors": [
       "top",
       "bottom"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is the other name for Group VII elements?",
        "a": "Halogens."
       },
       {
        "type": "KNOW",
        "q": "What are the Group VIII elements called?",
        "a": "Noble gases."
       },
       {
        "type": "KNOW",
        "q": "What are the Group I elements called?",
        "a": "Alkali metals."
       },
       {
        "type": "KNOW",
        "q": "Describe metals in 3 words.",
        "a": "Shiny (lustrous), mostly solid, on the left of the table."
       },
       {
        "type": "COMPARE",
        "q": "Where are metals and non-metals on the table, and what separates them?",
        "a": "Metals left, non-metals right, separated by a zigzag (staircase) line."
       },
       {
        "type": "WHY",
        "q": "Why are noble gases unreactive?",
        "a": "They already have a full outer shell of electrons."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe where metals and non-metals are found on the Periodic Table and what separates them.",
       "requiredKeywords": [
        "left",
        "right",
        "zigzag line"
       ],
       "distractors": [
        "top",
        "bottom"
       ],
       "fillSentence": [
        "Metals are on the",
        "___BLANK1___",
        "and non-metals are on the",
        "___BLANK2___",
        ". A",
        "___BLANK3___",
        "line separates them."
       ],
       "blanks": [
        {
         "answer": "left",
         "choices": [
          "left",
          "right",
          "top"
         ]
        },
        {
         "answer": "right",
         "choices": [
          "left",
          "right",
          "bottom"
         ]
        },
        {
         "answer": "zigzag",
         "choices": [
          "curved",
          "straight",
          "zigzag"
         ]
        }
       ],
       "modelSentence": "Metals are on the left and non-metals are on the right. A zigzag line separates them.",
       "scrambledWords": [
        "Metals are on the left and non-metals are on the right.",
        "A zigzag line separates them."
       ],
       "modelAnswer": "Metals are on the left and non-metals are on the right. A zigzag line separates them."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is the other name for the Group VII elements?",
        "requiredKeywords": [
         "halogens"
        ],
        "distractors": [
         "noble gases",
         "alkali metals"
        ],
        "fillSentence": [
         "Group VII elements are called the",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "halogens",
          "choices": [
           "alkali metals",
           "halogens",
           "noble gases"
          ]
         }
        ],
        "modelSentence": "Group VII elements are called the halogens.",
        "scrambledWords": [
         "Group VII elements are called the halogens."
        ],
        "modelAnswer": "Group VII elements are called the halogens."
       },
       {
        "command": "APPLY",
        "text": "Fluorine, chlorine and iodine are in Group VII. Give their group name and the number of valence electrons each has.",
        "requiredKeywords": [
         "halogens",
         "7 valence electrons"
        ],
        "distractors": [
         "noble gases",
         "8 valence electrons"
        ],
        "fillSentence": [
         "Group VII is called the",
         "___BLANK1___",
         ", so each atom has",
         "___BLANK2___",
         "valence electrons."
        ],
        "blanks": [
         {
          "answer": "halogens",
          "choices": [
           "alkali metals",
           "halogens",
           "noble gases"
          ]
         },
         {
          "answer": "7",
          "choices": [
           "7",
           "1",
           "8"
          ]
         }
        ],
        "modelSentence": "They are halogens, and each has 7 valence electrons.",
        "scrambledWords": [
         "They are halogens, and each has 7 valence electrons."
        ],
        "modelAnswer": "They are halogens, and each has 7 valence electrons."
       }
      ]
     },
     "chem-identify-element": {
      "title": "Name the Element from Period & Group",
      "emoji": "🔎",
      "definition": "Period (row) = number of shells. Group (column) = number of valence electrons. Find the row, then the column.",
      "sketchPrompt": "Draw a mini grid: rows 1–4 down the side, Groups I–VIII across the top. Put the elements from your flashcards in the right squares.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Period",
         "x": 0.2,
         "y": 0.28
        },
        {
         "label": "Group",
         "x": 0.8,
         "y": 0.28
        },
        {
         "label": "Element",
         "x": 0.5,
         "y": 0.76
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "Period (row)",
       "Group (column)",
       "element symbol"
      ],
      "keywords": [
       "period",
       "group",
       "shells",
       "valence electrons"
      ],
      "distractors": [
       "mass",
       "neutrons"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What does the Period number tell you?",
        "a": "The number of electron shells."
       },
       {
        "type": "KNOW",
        "q": "What does the Group number tell you?",
        "a": "The number of valence electrons (outer-shell electrons)."
       },
       {
        "type": "IDENTIFY",
        "q": "P3 G V",
        "a": "Phosphorus (P)."
       },
       {
        "type": "IDENTIFY",
        "q": "P6 G IV",
        "a": "Lead (Pb)."
       },
       {
        "type": "WHY",
        "q": "Why are carbon (P2 G IV) and silicon (P3 G IV) in the same group?",
        "a": "Both have 4 valence electrons. They are in different periods because carbon has 2 shells and silicon has 3."
       },
       {
        "type": "IDENTIFY",
        "q": "P1 G VIII",
        "a": "Helium (He)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how you use the Period and Group to find an element.",
       "requiredKeywords": [
        "row",
        "shells",
        "column",
        "valence electrons"
       ],
       "distractors": [
        "mass",
        "neutrons"
       ],
       "fillSentence": [
        "The Period is the",
        "___BLANK1___",
        "and shows the number of",
        "___BLANK2___",
        ". The Group is the",
        "___BLANK3___",
        "and shows the number of",
        "___BLANK4___",
        "electrons."
       ],
       "blanks": [
        {
         "answer": "row",
         "choices": [
          "row",
          "line",
          "column"
         ]
        },
        {
         "answer": "shells",
         "choices": [
          "neutrons",
          "protons",
          "shells"
         ]
        },
        {
         "answer": "column",
         "choices": [
          "row",
          "line",
          "column"
         ]
        },
        {
         "answer": "valence",
         "choices": [
          "mass",
          "atomic",
          "valence"
         ]
        }
       ],
       "modelSentence": "The Period is the row and shows the number of shells. The Group is the column and shows the number of valence electrons. Where they meet is the element.",
       "scrambledWords": [
        "The Period is the row and shows the number of shells.",
        "The Group is the column and shows the number of valence electrons.",
        "Where they meet is the element."
       ],
       "modelAnswer": "The Period is the row and shows the number of shells. The Group is the column and shows the number of valence electrons. Where they meet is the element."
      },
      "extraQuestions": [
       {
        "command": "IDENTIFY",
        "text": "Identify the element: P4 G III.",
        "requiredKeywords": [
         "gallium"
        ],
        "distractors": [
         "germanium",
         "indium"
        ],
        "fillSentence": [
         "Period 4 =",
         "___BLANK1___",
         "shells, Group III =",
         "___BLANK2___",
         "valence electrons. The element is",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "4",
          "choices": [
           "4",
           "5",
           "3"
          ]
         },
         {
          "answer": "3",
          "choices": [
           "4",
           "5",
           "3"
          ]
         },
         {
          "answer": "gallium",
          "choices": [
           "germanium",
           "indium",
           "gallium"
          ]
         }
        ],
        "modelSentence": "Gallium (Ga).",
        "scrambledWords": [
         "Gallium (Ga)."
        ],
        "modelAnswer": "Gallium (Ga)."
       },
       {
        "command": "APPLY",
        "text": "An element has 3 shells and 6 valence electrons. Give its Period, Group and name.",
        "requiredKeywords": [
         "Period 3",
         "Group VI",
         "sulfur"
        ],
        "distractors": [
         "Period 6",
         "Group III"
        ],
        "fillSentence": [
         "It is in Period",
         "___BLANK1___",
         "and Group",
         "___BLANK2___",
         ", so it is",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "3",
          "choices": [
           "4",
           "6",
           "3"
          ]
         },
         {
          "answer": "VI",
          "choices": [
           "III",
           "IV",
           "VI"
          ]
         },
         {
          "answer": "sulfur",
          "choices": [
           "sulfur",
           "chlorine",
           "silicon"
          ]
         }
        ],
        "modelSentence": "Period 3, Group VI: sulfur (S).",
        "scrambledWords": [
         "Period 3, Group VI: sulfur (S)."
        ],
        "modelAnswer": "Period 3, Group VI: sulfur (S)."
       }
      ]
     },
     "chem-period-group": {
      "title": "Find the Period & Group of an Element",
      "emoji": "📍",
      "definition": "Given an element name, write its Period (Hindu-Arabic) and Group (Roman).",
      "sketchPrompt": "Draw the mini grid again from memory and place Mg, K, I, Ar, Pb, F.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Element",
         "x": 0.18,
         "y": 0.5
        },
        {
         "label": "Period",
         "x": 0.62,
         "y": 0.25
        },
        {
         "label": "Group",
         "x": 0.62,
         "y": 0.75
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "Period (number)",
       "Group (Roman numeral)"
      ],
      "keywords": [
       "period",
       "group",
       "Hindu-Arabic",
       "Roman numerals"
      ],
      "distractors": [
       "3 valence electrons",
       "2 shells"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "How must you write Period and Group in the exam?",
        "a": "Period in Hindu-Arabic (1, 2, 3). Group in Roman numerals (I, II, III). Example: Period 3, Group II."
       },
       {
        "type": "IDENTIFY",
        "q": "Potassium: Period and Group?",
        "a": "Period 4, Group I."
       },
       {
        "type": "IDENTIFY",
        "q": "Iodine: Period and Group?",
        "a": "Period 5, Group VII."
       },
       {
        "type": "IDENTIFY",
        "q": "Lead: Period and Group?",
        "a": "Period 6, Group IV."
       },
       {
        "type": "WHY",
        "q": "Why is argon in Group VIII?",
        "a": "It has 8 valence electrons (a full outer shell). It is in Period 3 because it has 3 shells."
       },
       {
        "type": "COMPARE",
        "q": "Compare silicon and germanium.",
        "a": "Same group (IV, 4 valence electrons) but different periods: silicon Period 3, germanium Period 4."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why magnesium is in Period 3 and Group II.",
       "requiredKeywords": [
        "shells",
        "valence electrons",
        "Group II"
       ],
       "distractors": [
        "3 valence electrons",
        "2 shells"
       ],
       "fillSentence": [
        "Magnesium has",
        "___BLANK1___",
        "shells so it is in Period 3, and",
        "___BLANK2___",
        "valence electrons so it is in Group II."
       ],
       "blanks": [
        {
         "answer": "3",
         "choices": [
          "4",
          "3",
          "2"
         ]
        },
        {
         "answer": "2",
         "choices": [
          "4",
          "3",
          "2"
         ]
        }
       ],
       "modelSentence": "Magnesium has 3 shells, so it is in Period 3, and 2 valence electrons, so it is in Group II.",
       "scrambledWords": [
        "Magnesium has 3 shells,",
        "so it is in Period 3,",
        "and 2 valence electrons,",
        "so it is in Group II."
       ],
       "modelAnswer": "Magnesium has 3 shells, so it is in Period 3, and 2 valence electrons, so it is in Group II."
      },
      "extraQuestions": [
       {
        "command": "WRITE",
        "text": "Write the Period and Group of magnesium.",
        "requiredKeywords": [
         "Period 3",
         "Group II"
        ],
        "distractors": [
         "Period II",
         "Group 3"
        ],
        "fillSentence": [
         "Magnesium is in Period",
         "___BLANK1___",
         "and Group",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "3",
          "choices": [
           "4",
           "3",
           "2"
          ]
         },
         {
          "answer": "II",
          "choices": [
           "III",
           "II",
           "I"
          ]
         }
        ],
        "modelSentence": "Period 3, Group II.",
        "scrambledWords": [
         "Period 3, Group II."
        ],
        "modelAnswer": "Period 3, Group II."
       },
       {
        "command": "APPLY",
        "text": "Tin (Sn) is in Period 5, Group IV. How many shells and valence electrons does a tin atom have?",
        "requiredKeywords": [
         "5 shells",
         "4 valence electrons"
        ],
        "distractors": [
         "4 shells",
         "5 valence electrons"
        ],
        "fillSentence": [
         "Period 5 means",
         "___BLANK1___",
         "shells and Group IV means",
         "___BLANK2___",
         "valence electrons."
        ],
        "blanks": [
         {
          "answer": "5",
          "choices": [
           "4",
           "5",
           "6"
          ]
         },
         {
          "answer": "4",
          "choices": [
           "4",
           "5",
           "3"
          ]
         }
        ],
        "modelSentence": "A tin atom has 5 shells and 4 valence electrons.",
        "scrambledWords": [
         "A tin atom has 5 shells and 4 valence electrons."
        ],
        "modelAnswer": "A tin atom has 5 shells and 4 valence electrons."
       }
      ]
     },
     "chem-bohr-models": {
      "title": "Draw the Atom (Bohr Model)",
      "emoji": "🎯",
      "definition": "Draw one circle per shell (= Period). Fill inner shells first. The outer shell holds the valence electrons (= Group number).",
      "sketchPrompt": "Draw the Bohr model of magnesium, then silicon, then sulfur.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Nucleus",
         "x": 0.2,
         "y": 0.5
        },
        {
         "label": "Shells",
         "x": 0.7,
         "y": 0.22
        },
        {
         "label": "Valence e⁻",
         "x": 0.7,
         "y": 0.78
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "nucleus with symbol",
       "shells",
       "valence electrons (red line)"
      ],
      "keywords": [
       "shell",
       "nucleus",
       "valence electrons",
       "electron arrangement"
      ],
      "distractors": [
       "4 shells",
       "2, 8, 8"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "How many shells do you draw for a Period 3 element?",
        "a": "3 shells."
       },
       {
        "type": "KNOW",
        "q": "How many electrons go in the outer shell of a Group V element?",
        "a": "5 (the Group number)."
       },
       {
        "type": "WHY",
        "q": "Why do you fill the inner shells first?",
        "a": "Electrons fill the shell closest to the nucleus first (2, then 8…)."
       },
       {
        "type": "IDENTIFY",
        "q": "Electron arrangement of magnesium?",
        "a": "2, 8, 2."
       },
       {
        "type": "IDENTIFY",
        "q": "Electron arrangement of neon?",
        "a": "2, 8 (full outer shell)."
       },
       {
        "type": "EXPLAIN",
        "q": "Draw silicon: shells and valence electrons?",
        "a": "3 shells: 2, 8, 4. 4 valence electrons."
       },
       {
        "type": "IDENTIFY",
        "q": "Give the electron arrangement of Ca, K, Ge and Kr.",
        "a": "Ca 2, 8, 8, 2 · K 2, 8, 8, 1 · Ge 2, 8, 18, 4 · Kr 2, 8, 18, 8. After argon, the third shell can hold up to 18."
       },
       {
        "type": "IDENTIFY",
        "q": "How many shells and valence electrons do Se and Sn have?",
        "a": "Selenium: Period 4, Group VI = 4 shells, 6 valence electrons. Tin: Period 5, Group IV = 5 shells, 4 valence electrons."
       },
       {
        "type": "KNOW",
        "q": "Helium is in Period 1, Group VIII. How many electrons does it have?",
        "a": "2, in one shell. That one shell is already full."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how to draw the atomic model of magnesium.",
       "requiredKeywords": [
        "3 shells",
        "2, 8, 2",
        "2 valence electrons"
       ],
       "distractors": [
        "4 shells",
        "2, 8, 8"
       ],
       "fillSentence": [
        "Magnesium is in Period",
        "___BLANK1___",
        "so draw",
        "___BLANK2___",
        "shells. Fill 2 then 8 then",
        "___BLANK3___",
        ". The",
        "___BLANK4___",
        "electrons in the outer shell are the valence electrons."
       ],
       "blanks": [
        {
         "answer": "3",
         "choices": [
          "4",
          "3",
          "2"
         ]
        },
        {
         "answer": "3",
         "choices": [
          "4",
          "3",
          "2"
         ]
        },
        {
         "answer": "2",
         "choices": [
          "6",
          "8",
          "2"
         ]
        },
        {
         "answer": "2",
         "choices": [
          "3",
          "8",
          "2"
         ]
        }
       ],
       "modelSentence": "Draw a nucleus labelled Mg with 3 shells. Put 2 electrons in the first shell, 8 in the second and 2 in the third. The 2 outer electrons are the valence electrons.",
       "scrambledWords": [
        "Draw a nucleus labelled Mg with 3 shells.",
        "Put 2 electrons in the first shell,",
        "8 in the second and 2 in the third.",
        "The 2 outer electrons are the valence electrons."
       ],
       "modelAnswer": "Draw a nucleus labelled Mg with 3 shells. Put 2 electrons in the first shell, 8 in the second and 2 in the third. The 2 outer electrons are the valence electrons."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State the electron arrangement of sulfur.",
        "requiredKeywords": [
         "2, 8, 6"
        ],
        "distractors": [
         "2, 8, 8",
         "2, 6"
        ],
        "fillSentence": [
         "Sulfur is in Period",
         "___BLANK1___",
         "so it has",
         "___BLANK2___",
         "shells, and Group",
         "___BLANK3___",
         "so",
         "___BLANK4___",
         "valence electrons: 2, 8,",
         "___BLANK5___",
         "."
        ],
        "blanks": [
         {
          "answer": "3",
          "choices": [
           "4",
           "3",
           "2"
          ]
         },
         {
          "answer": "3",
          "choices": [
           "4",
           "3",
           "2"
          ]
         },
         {
          "answer": "VI",
          "choices": [
           "IV",
           "V",
           "VI"
          ]
         },
         {
          "answer": "6",
          "choices": [
           "5",
           "6",
           "8"
          ]
         },
         {
          "answer": "6",
          "choices": [
           "4",
           "6",
           "8"
          ]
         }
        ],
        "modelSentence": "Sulfur has the electron arrangement 2, 8, 6.",
        "scrambledWords": [
         "Sulfur has the electron arrangement 2, 8, 6."
        ],
        "modelAnswer": "Sulfur has the electron arrangement 2, 8, 6."
       },
       {
        "command": "DRAW AND LABEL",
        "text": "Draw and label calcium (Period 4, Group II): how many shells and valence electrons?",
        "requiredKeywords": [
         "4 shells",
         "2, 8, 8, 2",
         "2 valence electrons"
        ],
        "distractors": [
         "3 shells",
         "2, 8, 2"
        ],
        "fillSentence": [
         "Calcium has",
         "___BLANK1___",
         "shells arranged 2, 8, 8,",
         "___BLANK2___",
         ". The outer shell has",
         "___BLANK3___",
         "valence electrons."
        ],
        "blanks": [
         {
          "answer": "4",
          "choices": [
           "4",
           "5",
           "3"
          ]
         },
         {
          "answer": "2",
          "choices": [
           "1",
           "8",
           "2"
          ]
         },
         {
          "answer": "2",
          "choices": [
           "4",
           "8",
           "2"
          ]
         }
        ],
        "modelSentence": "Calcium has 4 shells arranged 2, 8, 8, 2. It has 2 valence electrons.",
        "scrambledWords": [
         "Calcium has 4 shells arranged 2, 8, 8, 2.",
         "It has 2 valence electrons."
        ],
        "modelAnswer": "Calcium has 4 shells arranged 2, 8, 8, 2. It has 2 valence electrons."
       }
      ]
     },
     "chem-diatomic": {
      "title": "Diatomic Molecules: O₂, Br₂, F₂",
      "emoji": "🔗",
      "definition": "Oxygen, bromine and fluorine exist as molecules of two atoms. The atoms share outer-shell electrons so each gets a full outer shell of 8.",
      "sketchPrompt": "Draw Br₂ (two atoms, outer shells overlapping, 1 shared pair), then O₂ (2 shared pairs), then F₂.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Atom 1",
         "x": 0.14,
         "y": 0.5
        },
        {
         "label": "Shared pair",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Atom 2",
         "x": 0.86,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         2,
         1
        ]
       ]
      },
      "sketchChecklist": [
       "shared electrons in the overlap",
       "valence electrons",
       "single bond / double bond"
      ],
      "keywords": [
       "diatomic",
       "covalent bond",
       "shared pair",
       "overlap",
       "valence electrons"
      ],
      "distractors": [
       "7 valence electrons",
       "1 pair"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Is oxygen gas drawn as one atom or two?",
        "a": "Two atoms: O₂ is a diatomic molecule."
       },
       {
        "type": "KNOW",
        "q": "How many electron pairs are shared in O₂?",
        "a": "Two pairs (a double bond, 4 shared electrons)."
       },
       {
        "type": "KNOW",
        "q": "How many electron pairs are shared in Br₂?",
        "a": "One pair (a single bond, 2 shared electrons)."
       },
       {
        "type": "WHY",
        "q": "Why do atoms in a molecule share electrons?",
        "a": "Sharing gives each atom a full outer shell of 8 electrons."
       },
       {
        "type": "COMPARE",
        "q": "Compare the bonds in F₂ and O₂.",
        "a": "F₂ has a single bond (1 shared pair). O₂ has a double bond (2 shared pairs)."
       },
       {
        "type": "IDENTIFY",
        "q": "Where do you put the shared electrons in the drawing?",
        "a": "In the overlap between the two outer shells."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why two oxygen atoms share two pairs of electrons.",
       "requiredKeywords": [
        "6 valence electrons",
        "need 2 more",
        "8"
       ],
       "distractors": [
        "7 valence electrons",
        "1 pair"
       ],
       "fillSentence": [
        "Each oxygen atom has",
        "___BLANK1___",
        "valence electrons and needs",
        "___BLANK2___",
        "more. Sharing",
        "___BLANK3___",
        "pairs gives each atom 8."
       ],
       "blanks": [
        {
         "answer": "6",
         "choices": [
          "7",
          "6",
          "8"
         ]
        },
        {
         "answer": "2",
         "choices": [
          "4",
          "1",
          "2"
         ]
        },
        {
         "answer": "2",
         "choices": [
          "1",
          "3",
          "2"
         ]
        }
       ],
       "modelSentence": "Each oxygen atom has 6 valence electrons and needs 2 more. By sharing two pairs, each atom gets 8 electrons in its outer shell.",
       "scrambledWords": [
        "Each oxygen atom has 6 valence electrons and needs 2 more.",
        "By sharing two pairs,",
        "each atom gets 8 electrons in its outer shell."
       ],
       "modelAnswer": "Each oxygen atom has 6 valence electrons and needs 2 more. By sharing two pairs, each atom gets 8 electrons in its outer shell."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is a diatomic molecule?",
        "requiredKeywords": [
         "two atoms",
         "bonded"
        ],
        "distractors": [
         "two molecules",
         "one atom"
        ],
        "fillSentence": [
         "A diatomic molecule is made of",
         "___BLANK1___",
         "atoms",
         "___BLANK2___",
         "together."
        ],
        "blanks": [
         {
          "answer": "two",
          "choices": [
           "two",
           "four",
           "three"
          ]
         },
         {
          "answer": "bonded",
          "choices": [
           "separated",
           "melted",
           "bonded"
          ]
         }
        ],
        "modelSentence": "A diatomic molecule is made of two atoms bonded together.",
        "scrambledWords": [
         "A diatomic molecule is made of two atoms bonded together."
        ],
        "modelAnswer": "A diatomic molecule is made of two atoms bonded together."
       },
       {
        "command": "DRAW AND STATE",
        "text": "Br₂: how many valence electrons does each atom have and how many pairs are shared?",
        "requiredKeywords": [
         "7 valence electrons",
         "1 pair"
        ],
        "distractors": [
         "6 valence electrons",
         "2 pairs"
        ],
        "fillSentence": [
         "Each bromine atom has",
         "___BLANK1___",
         "valence electrons. They share",
         "___BLANK2___",
         "pair, so each atom has 8."
        ],
        "blanks": [
         {
          "answer": "7",
          "choices": [
           "7",
           "6",
           "8"
          ]
         },
         {
          "answer": "1",
          "choices": [
           "1",
           "3",
           "2"
          ]
         }
        ],
        "modelSentence": "Each bromine atom has 7 valence electrons and they share 1 pair, so each atom has 8.",
        "scrambledWords": [
         "Each bromine atom has 7 valence electrons and they share 1 pair,",
         "so each atom has 8."
        ],
        "modelAnswer": "Each bromine atom has 7 valence electrons and they share 1 pair, so each atom has 8."
       }
      ]
     }
    }
   },
   "ionic-compounds": {
    "label": "Ionic Compounds",
    "concepts": {
     "chem-ion-charges": {
      "title": "Ions & Their Charges",
      "emoji": "➕",
      "definition": "An atom becomes an ion by gaining or losing electrons to get a full outer shell. Metals lose electrons and form positive ions. Non-metals gain electrons and form negative ions. The charge comes from the Group: Group I = +1, II = +2, III = +3, V = −3, VI = −2, VII = −1.",
      "sketchPrompt": "Draw a strip of the Periodic Table with Groups I, II, III and V, VI, VII. Write the ion charge under each group.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Group I: +1",
         "x": 0.18,
         "y": 0.22
        },
        {
         "label": "Group II: +2",
         "x": 0.5,
         "y": 0.22
        },
        {
         "label": "Group III: +3",
         "x": 0.82,
         "y": 0.22
        },
        {
         "label": "Group V: −3",
         "x": 0.18,
         "y": 0.78
        },
        {
         "label": "Group VI: −2",
         "x": 0.5,
         "y": 0.78
        },
        {
         "label": "Group VII: −1",
         "x": 0.82,
         "y": 0.78
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         3,
         4
        ],
        [
         4,
         5
        ]
       ]
      },
      "sketchChecklist": [
       "Group I +1",
       "Group II +2",
       "Group III +3",
       "Group V −3",
       "Group VI −2",
       "Group VII −1",
       "metals lose electrons, non-metals gain electrons"
      ],
      "keywords": [
       "ion",
       "lose",
       "gain",
       "electrons",
       "positive",
       "negative",
       "charge"
      ],
      "distractors": [
       "proton",
       "neutron"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is an ion?",
        "a": "A charged particle made when an atom gains or loses electrons."
       },
       {
        "type": "KNOW",
        "q": "Do metals form positive or negative ions? Why?",
        "a": "Positive ions. Metal atoms lose their outer electrons."
       },
       {
        "type": "KNOW",
        "q": "Do non-metals form positive or negative ions? Why?",
        "a": "Negative ions. Non-metal atoms gain electrons to fill their outer shell."
       },
       {
        "type": "IDENTIFY",
        "q": "Give the ion charge for Group I, Group II and Group III.",
        "a": "+1, +2 and +3. The charge is the same as the Group number."
       },
       {
        "type": "IDENTIFY",
        "q": "Give the ion charge for Group V, Group VI and Group VII.",
        "a": "−3, −2 and −1. The charge is 8 minus the Group number."
       },
       {
        "type": "IDENTIFY",
        "q": "Give the ion of magnesium and the ion of oxygen.",
        "a": "Mg²⁺ (Group II loses 2 electrons) and O²⁻ (Group VI gains 2 electrons)."
       },
       {
        "type": "WHY",
        "q": "Why does sodium form a +1 ion?",
        "a": "Sodium (Group I) has 1 valence electron. It loses it, so it has one more proton than electrons: +1."
       },
       {
        "type": "WHY",
        "q": "Why does chlorine form a −1 ion?",
        "a": "Chlorine (Group VII) has 7 valence electrons. It gains 1 to fill its outer shell, so it has one extra electron: −1."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why sodium forms a positive ion.",
       "requiredKeywords": [
        "lose",
        "electron",
        "positive"
       ],
       "distractors": [
        "gain",
        "negative"
       ],
       "fillSentence": [
        "Sodium has one electron in its outer shell. It",
        "___BLANK1___",
        "this electron and becomes a",
        "___BLANK2___",
        "ion."
       ],
       "blanks": [
        {
         "answer": "loses",
         "choices": [
          "loses",
          "gains",
          "shares"
         ]
        },
        {
         "answer": "positive",
         "choices": [
          "positive",
          "negative",
          "neutral"
         ]
        }
       ],
       "modelSentence": "Sodium has one electron in its outer shell. It loses this electron and becomes a positive ion.",
       "scrambledWords": [
        "Sodium has one electron in its outer shell.",
        "It loses this electron and becomes a positive ion."
       ],
       "modelAnswer": "Sodium has one electron in its outer shell. It loses this electron and becomes a positive ion."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain why fluorine forms a negative ion.",
        "requiredKeywords": [
         "gain",
         "electron",
         "negative"
        ],
        "distractors": [
         "lose",
         "positive"
        ],
        "fillSentence": [
         "Fluorine is a non-metal. It",
         "___BLANK1___",
         "an electron, so it forms a",
         "___BLANK2___",
         "ion."
        ],
        "blanks": [
         {
          "answer": "gains",
          "choices": [
           "gains",
           "loses",
           "shares"
          ]
         },
         {
          "answer": "negative",
          "choices": [
           "negative",
           "positive",
           "neutral"
          ]
         }
        ],
        "modelSentence": "Fluorine is a non-metal. It gains an electron, so it forms a negative ion.",
        "scrambledWords": [
         "Fluorine is a non-metal.",
         "It gains an electron, so it forms a negative ion."
        ],
        "modelAnswer": "Fluorine is a non-metal. It gains an electron, so it forms a negative ion."
       },
       {
        "command": "DESCRIBE",
        "text": "Describe what happens to a magnesium atom when it forms an ion.",
        "requiredKeywords": [
         "lose",
         "electrons",
         "positive"
        ],
        "distractors": [
         "gain",
         "negative"
        ],
        "fillSentence": [
         "A magnesium atom",
         "___BLANK1___",
         "two",
         "___BLANK2___",
         "and becomes a",
         "___BLANK3___",
         "ion."
        ],
        "blanks": [
         {
          "answer": "loses",
          "choices": [
           "loses",
           "gains",
           "shares"
          ]
         },
         {
          "answer": "electrons",
          "choices": [
           "electrons",
           "protons",
           "neutrons"
          ]
         },
         {
          "answer": "positive",
          "choices": [
           "positive",
           "negative",
           "neutral"
          ]
         }
        ],
        "modelSentence": "A magnesium atom loses two electrons and becomes a positive ion.",
        "scrambledWords": [
         "A magnesium atom loses two electrons and becomes a positive ion."
        ],
        "modelAnswer": "A magnesium atom loses two electrons and becomes a positive ion."
       }
      ]
     },
     "chem-ionic-formulas": {
      "title": "Writing Formulas of Ionic Compounds",
      "emoji": "🔢",
      "definition": "An ionic compound has no overall charge, so the positive and negative charges must cancel. To write the formula: (1) find each ion's charge from its Group, (2) swap the numbers so each charge becomes the other ion's subscript, (3) simplify if possible. Write the metal first. A subscript of 1 is not written. Example: Al³⁺ and S²⁻ give Al₂S₃. MgO, not Mg₂O₂, because the formula shows the simplest ratio.",
      "sketchPrompt": "Draw the two ions with their charges. Draw arrows swapping the numbers, then write the formula underneath.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Al³⁺",
         "x": 0.2,
         "y": 0.2
        },
        {
         "label": "S²⁻",
         "x": 0.8,
         "y": 0.2
        },
        {
         "label": "Swap the numbers",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Al₂S₃",
         "x": 0.5,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "metal ion has a + charge",
       "non-metal ion has a − charge",
       "swap the numbers",
       "total + charge = total − charge",
       "simplify if possible",
       "metal first"
      ],
      "keywords": [
       "charge",
       "swap",
       "subscript",
       "cancel",
       "metal",
       "non-metal",
       "formula"
      ],
      "distractors": [
       "proton",
       "mass"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Why must the charges in an ionic compound cancel?",
        "a": "The compound has no overall charge, so the total positive charge equals the total negative charge."
       },
       {
        "type": "KNOW",
        "q": "What are the steps for writing an ionic formula?",
        "a": "Find each ion's charge from its Group. Swap the numbers. Write them as small subscripts, metal first. Simplify if possible. A 1 is not written."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for sodium bromide.",
        "a": "NaBr. Na⁺ and Br⁻: one of each."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for potassium oxide.",
        "a": "K₂O. K⁺ and O²⁻: two K⁺ cancel one O²⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for aluminium sulfide.",
        "a": "Al₂S₃. Al³⁺ and S²⁻: two Al³⁺ = +6, three S²⁻ = −6."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for magnesium selenide.",
        "a": "MgSe. Mg²⁺ and Se²⁻: the charges already cancel."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for calcium iodide.",
        "a": "CaI₂. Ca²⁺ and I⁻: one Ca²⁺ needs two I⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for lithium nitride.",
        "a": "Li₃N. Li⁺ and N³⁻: three Li⁺ cancel one N³⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for beryllium phosphide.",
        "a": "Be₃P₂. Be²⁺ and P³⁻: three Be²⁺ = +6, two P³⁻ = −6."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for gallium selenide.",
        "a": "Ga₂Se₃. Ga³⁺ and Se²⁻: two Ga³⁺ = +6, three Se²⁻ = −6."
       },
       {
        "type": "WHY",
        "q": "Why is magnesium oxide MgO and not Mg₂O₂?",
        "a": "Mg²⁺ and O²⁻ already cancel. Formulas show the simplest ratio, so we simplify 2:2 to 1:1."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why the formula of potassium oxide is K₂O.",
       "requiredKeywords": [
        "ion",
        "charge",
        "cancel"
       ],
       "distractors": [
        "atom",
        "mass"
       ],
       "fillSentence": [
        "Potassium forms K⁺ and oxygen forms O²⁻. Two K⁺",
        "___BLANK1___",
        "are needed so that the",
        "___BLANK2___",
        "cancel."
       ],
       "blanks": [
        {
         "answer": "ions",
         "choices": [
          "ions",
          "atoms",
          "shells"
         ]
        },
        {
         "answer": "charges",
         "choices": [
          "charges",
          "masses",
          "electrons"
         ]
        }
       ],
       "modelSentence": "Potassium forms K⁺ and oxygen forms O²⁻. Two K⁺ ions are needed so that the charges cancel.",
       "scrambledWords": [
        "Potassium forms K⁺ and oxygen forms O²⁻.",
        "Two K⁺ ions are needed so that the charges cancel."
       ],
       "modelAnswer": "Potassium forms K⁺ and oxygen forms O²⁻. Two K⁺ ions are needed so that the charges cancel."
      },
      "extraQuestions": [
       {
        "command": "DESCRIBE",
        "text": "Describe how you work out the formula of lithium nitride.",
        "requiredKeywords": [
         "charge",
         "swap",
         "lithium"
        ],
        "distractors": [
         "atom",
         "mass"
        ],
        "fillSentence": [
         "Lithium forms Li⁺ and nitrogen forms N³⁻. Swap the",
         "___BLANK1___",
         "so three",
         "___BLANK2___",
         "ions join one nitride ion."
        ],
        "blanks": [
         {
          "answer": "charges",
          "choices": [
           "charges",
           "atoms",
           "shells"
          ]
         },
         {
          "answer": "lithium",
          "choices": [
           "lithium",
           "nitrogen",
           "sodium"
          ]
         }
        ],
        "modelSentence": "Lithium forms Li⁺ and nitrogen forms N³⁻. Swap the charges so three lithium ions join one nitride ion.",
        "scrambledWords": [
         "Lithium forms Li⁺ and nitrogen forms N³⁻.",
         "Swap the charges so three lithium ions join one nitride ion."
        ],
        "modelAnswer": "Lithium forms Li⁺ and nitrogen forms N³⁻. Swap the charges so three lithium ions join one nitride ion."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why the formula of magnesium oxide is MgO, not Mg₂O₂.",
        "requiredKeywords": [
         "charge",
         "simplest",
         "ratio"
        ],
        "distractors": [
         "mass",
         "shell"
        ],
        "fillSentence": [
         "Mg²⁺ and O²⁻ have equal and opposite",
         "___BLANK1___",
         ", so one of each is enough. The formula shows the",
         "___BLANK2___",
         "ratio."
        ],
        "blanks": [
         {
          "answer": "charges",
          "choices": [
           "charges",
           "masses",
           "shells"
          ]
         },
         {
          "answer": "simplest",
          "choices": [
           "simplest",
           "largest",
           "biggest"
          ]
         }
        ],
        "modelSentence": "Mg²⁺ and O²⁻ have equal and opposite charges, so one of each is enough. The formula shows the simplest ratio.",
        "scrambledWords": [
         "Mg²⁺ and O²⁻ have equal and opposite charges, so one of each is enough.",
         "The formula shows the simplest ratio."
        ],
        "modelAnswer": "Mg²⁺ and O²⁻ have equal and opposite charges, so one of each is enough. The formula shows the simplest ratio."
       }
      ]
     },
     "chem-naming-ionic": {
      "title": "Naming Ionic Compounds",
      "emoji": "🏷️",
      "definition": "Write the metal first, with its name unchanged. Then write the non-metal with its ending changed to -ide: oxygen → oxide, sulfur → sulfide, chlorine → chloride, fluorine → fluoride, bromine → bromide, iodine → iodide, nitrogen → nitride, phosphorus → phosphide, selenium → selenide, tellurium → telluride. The numbers in the formula are not in the name. Example: CaCl₂ = calcium chloride.",
      "sketchPrompt": "Draw a name tag: the metal name (unchanged) then the non-metal name with its ending changed to -ide. Show CaCl₂ → calcium chloride.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "CaCl₂",
         "x": 0.15,
         "y": 0.5
        },
        {
         "label": "Metal: calcium",
         "x": 0.55,
         "y": 0.2
        },
        {
         "label": "Non-metal + -ide: chloride",
         "x": 0.55,
         "y": 0.8
        },
        {
         "label": "calcium chloride",
         "x": 0.85,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ],
        [
         1,
         3
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "metal name first, unchanged",
       "non-metal name second",
       "ending changes to -ide",
       "numbers are not in the name"
      ],
      "keywords": [
       "metal",
       "non-metal",
       "ending",
       "-ide",
       "first"
      ],
      "distractors": [
       "prefix",
       "number"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Which part of an ionic compound's name comes first?",
        "a": "The metal, with its name unchanged."
       },
       {
        "type": "KNOW",
        "q": "How does the non-metal name change in the compound's name?",
        "a": "The ending changes to -ide (oxygen → oxide, sulfur → sulfide)."
       },
       {
        "type": "KNOW",
        "q": "Give the -ide names for nitrogen, phosphorus, selenium, iodine and bromine.",
        "a": "Nitride, phosphide, selenide, iodide and bromide."
       },
       {
        "type": "IDENTIFY",
        "q": "Name NaF.",
        "a": "Sodium fluoride."
       },
       {
        "type": "IDENTIFY",
        "q": "Name CaCl₂.",
        "a": "Calcium chloride. The 2 is not in the name."
       },
       {
        "type": "IDENTIFY",
        "q": "Name Al₂S₃.",
        "a": "Aluminium sulfide."
       },
       {
        "type": "IDENTIFY",
        "q": "Name K₂S and Na₂S.",
        "a": "Potassium sulfide and sodium sulfide."
       },
       {
        "type": "IDENTIFY",
        "q": "Name Li₂O, MgO and Rb₂O.",
        "a": "Lithium oxide, magnesium oxide and rubidium oxide."
       },
       {
        "type": "IDENTIFY",
        "q": "Name Na₃P and Rb₂Te.",
        "a": "Sodium phosphide and rubidium telluride. Rb is rubidium and Te is tellurium."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Name the compound Al₂S₃ and explain how the name is made.",
       "requiredKeywords": [
        "aluminium",
        "sulfide",
        "ending"
       ],
       "distractors": [
        "prefix",
        "number"
       ],
       "fillSentence": [
        "Al₂S₃ is",
        "___BLANK1___",
        "sulfide. The metal name stays the same and the non-metal",
        "___BLANK2___",
        "changes to -ide."
       ],
       "blanks": [
        {
         "answer": "aluminium",
         "choices": [
          "aluminium",
          "sodium",
          "silicon"
         ]
        },
        {
         "answer": "ending",
         "choices": [
          "ending",
          "symbol",
          "charge"
         ]
        }
       ],
       "modelSentence": "Al₂S₃ is aluminium sulfide. The metal name stays the same and the non-metal ending changes to -ide.",
       "scrambledWords": [
        "Al₂S₃ is aluminium sulfide.",
        "The metal name stays the same and the non-metal ending changes to -ide."
       ],
       "modelAnswer": "Al₂S₃ is aluminium sulfide. The metal name stays the same and the non-metal ending changes to -ide."
      },
      "extraQuestions": [
       {
        "command": "NAME",
        "text": "Name the compound Rb₂Te.",
        "requiredKeywords": [
         "rubidium",
         "telluride"
        ],
        "distractors": [
         "tellurium",
         "telluric"
        ],
        "fillSentence": [
         "Rb₂Te is",
         "___BLANK1___",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "rubidium",
          "choices": [
           "rubidium",
           "ruthenium",
           "radium"
          ]
         },
         {
          "answer": "telluride",
          "choices": [
           "telluride",
           "tellurium",
           "tellurate"
          ]
         }
        ],
        "modelSentence": "Rb₂Te is rubidium telluride.",
        "scrambledWords": [
         "Rb₂Te is rubidium telluride."
        ],
        "modelAnswer": "Rb₂Te is rubidium telluride."
       },
       {
        "command": "NAME",
        "text": "Name the compound Na₃P.",
        "requiredKeywords": [
         "sodium",
         "phosphide"
        ],
        "distractors": [
         "phosphorus",
         "phosphate"
        ],
        "fillSentence": [
         "Na₃P is",
         "___BLANK1___",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "sodium",
          "choices": [
           "sodium",
           "potassium",
           "lithium"
          ]
         },
         {
          "answer": "phosphide",
          "choices": [
           "phosphide",
           "phosphorus",
           "phosphate"
          ]
         }
        ],
        "modelSentence": "Na₃P is sodium phosphide.",
        "scrambledWords": [
         "Na₃P is sodium phosphide."
        ],
        "modelAnswer": "Na₃P is sodium phosphide."
       }
      ]
     },
     "chem-dot-cross": {
      "title": "Dot-and-Cross Models of Ionic Compounds",
      "emoji": "🔵",
      "definition": "A dot-and-cross diagram shows the valence (outer-shell) electrons: dots for the metal and crosses for the non-metal. The metal TRANSFERS its valence electrons to the non-metal so both get a full outer shell. Draw each ion in square brackets with its charge at the top right. Use the formula for the number of each ion. Example MgF₂: Mg transfers one electron to each of two F atoms, giving [Mg]²⁺ and two [F]⁻.",
      "sketchPrompt": "Draw MgF₂: Mg in the middle with its 2 outer electrons, an F atom on each side. Draw arrows for the transfer. Below, draw each ion in brackets with its charge.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "F (7 e⁻)",
         "x": 0.15,
         "y": 0.2
        },
        {
         "label": "Mg (2 e⁻)",
         "x": 0.5,
         "y": 0.2
        },
        {
         "label": "F (7 e⁻)",
         "x": 0.85,
         "y": 0.2
        },
        {
         "label": "[F]⁻",
         "x": 0.15,
         "y": 0.8
        },
        {
         "label": "[Mg]²⁺",
         "x": 0.5,
         "y": 0.8
        },
        {
         "label": "[F]⁻",
         "x": 0.85,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         1,
         0
        ],
        [
         1,
         2
        ],
        [
         0,
         3
        ],
        [
         1,
         4
        ],
        [
         2,
         5
        ]
       ]
      },
      "sketchChecklist": [
       "outer shell only",
       "dots for the metal, crosses for the non-metal",
       "arrows show the electron transfer",
       "square brackets around each ion",
       "charge at the top right",
       "correct number of each ion from the formula"
      ],
      "keywords": [
       "transfer",
       "valence electrons",
       "ion",
       "brackets",
       "charge",
       "dot",
       "cross"
      ],
      "distractors": [
       "share",
       "proton"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What do the dots and crosses show in a dot-and-cross diagram?",
        "a": "The valence (outer-shell) electrons: dots for one atom and crosses for the other, so you can see where each electron came from."
       },
       {
        "type": "KNOW",
        "q": "What happens to the electrons when an ionic bond forms?",
        "a": "The metal transfers its valence electrons to the non-metal."
       },
       {
        "type": "KNOW",
        "q": "What goes around each ion, and where is the charge written?",
        "a": "Square brackets go around the ion. The charge is at the top right, outside the bracket."
       },
       {
        "type": "WHY",
        "q": "Why do the atoms transfer electrons?",
        "a": "So that each ion has a full outer shell, which is stable."
       },
       {
        "type": "KNOW",
        "q": "How do you know how many of each atom to draw?",
        "a": "Use the formula. The subscripts give the number of each ion: Na₃P needs 3 Na and 1 P."
       },
       {
        "type": "IDENTIFY",
        "q": "Describe the dot-and-cross model of CaO.",
        "a": "Ca (2 valence electrons) transfers both to O (6 valence electrons). Result: [Ca]²⁺ and [O]²⁻, each with a full outer shell."
       },
       {
        "type": "IDENTIFY",
        "q": "Describe the dot-and-cross model of MgF₂.",
        "a": "Mg transfers one electron to each of two F atoms. Result: [Mg]²⁺ and two [F]⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Describe the dot-and-cross model of Na₃P.",
        "a": "Three Na atoms each transfer one electron to one P atom. Result: three [Na]⁺ and one [P]³⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Describe the dot-and-cross model of AlBr₃.",
        "a": "Al transfers one electron to each of three Br atoms. Result: [Al]³⁺ and three [Br]⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Describe K₃N, Rb₂S and AlP.",
        "a": "K₃N: three K each transfer 1 electron to N, giving 3 K⁺ and N³⁻. Rb₂S: two Rb each transfer 1 electron to S, giving 2 Rb⁺ and S²⁻. AlP: Al transfers 3 electrons to P, giving Al³⁺ and P³⁻."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe how a dot-and-cross diagram shows the ionic bond in MgF₂.",
       "requiredKeywords": [
        "transfer",
        "brackets",
        "charge"
       ],
       "distractors": [
        "share",
        "proton"
       ],
       "fillSentence": [
        "Magnesium",
        "___BLANK1___",
        "one electron to each of two fluorine atoms. Each ion is drawn in square",
        "___BLANK2___",
        "with its",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "transfers",
         "choices": [
          "transfers",
          "shares",
          "keeps"
         ]
        },
        {
         "answer": "brackets",
         "choices": [
          "brackets",
          "circles",
          "boxes"
         ]
        },
        {
         "answer": "charge",
         "choices": [
          "charge",
          "mass",
          "name"
         ]
        }
       ],
       "modelSentence": "Magnesium transfers one electron to each of two fluorine atoms. Each ion is drawn in square brackets with its charge.",
       "scrambledWords": [
        "Magnesium transfers one electron to each of two fluorine atoms.",
        "Each ion is drawn in square brackets with its charge."
       ],
       "modelAnswer": "Magnesium transfers one electron to each of two fluorine atoms. Each ion is drawn in square brackets with its charge."
      },
      "extraQuestions": [
       {
        "command": "DESCRIBE",
        "text": "Describe how the ions form in Na₃P.",
        "requiredKeywords": [
         "sodium",
         "transfer",
         "phosphorus"
        ],
        "distractors": [
         "share",
         "oxygen"
        ],
        "fillSentence": [
         "Three sodium atoms each",
         "___BLANK1___",
         "one electron to one",
         "___BLANK2___",
         "atom. This forms three Na⁺ ions and one P³⁻ ion."
        ],
        "blanks": [
         {
          "answer": "transfer",
          "choices": [
           "transfer",
           "share",
           "destroy"
          ]
         },
         {
          "answer": "phosphorus",
          "choices": [
           "phosphorus",
           "sodium",
           "oxygen"
          ]
         }
        ],
        "modelSentence": "Three sodium atoms each transfer one electron to one phosphorus atom. This forms three Na⁺ ions and one P³⁻ ion.",
        "scrambledWords": [
         "Three sodium atoms each transfer one electron to one phosphorus atom.",
         "This forms three Na⁺ ions and one P³⁻ ion."
        ],
        "modelAnswer": "Three sodium atoms each transfer one electron to one phosphorus atom. This forms three Na⁺ ions and one P³⁻ ion."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why two fluorine atoms are needed for each magnesium atom in MgF₂.",
        "requiredKeywords": [
         "valence",
         "electron",
         "fluorine"
        ],
        "distractors": [
         "proton",
         "neutron"
        ],
        "fillSentence": [
         "Magnesium has two",
         "___BLANK1___",
         "electrons to give away. Each",
         "___BLANK2___",
         "atom needs only one more electron, so two are needed."
        ],
        "blanks": [
         {
          "answer": "valence",
          "choices": [
           "valence",
           "inner",
           "spare"
          ]
         },
         {
          "answer": "fluorine",
          "choices": [
           "fluorine",
           "magnesium",
           "sodium"
          ]
         }
        ],
        "modelSentence": "Magnesium has two valence electrons to give away. Each fluorine atom needs only one more electron, so two are needed.",
        "scrambledWords": [
         "Magnesium has two valence electrons to give away.",
         "Each fluorine atom needs only one more electron, so two are needed."
        ],
        "modelAnswer": "Magnesium has two valence electrons to give away. Each fluorine atom needs only one more electron, so two are needed."
       }
      ]
     },
     "chem-transition": {
      "title": "Transition Metals & Roman Numerals",
      "emoji": "🔩",
      "definition": "Transition metals can have more than one possible charge. In the name, a Roman numeral in brackets shows the metal charge: FeCl₃ is iron(III) chloride because three Cl⁻ ions make 3−, so iron must be 3+. To write a formula from a name, use the Roman numeral as the positive charge, then criss-cross with the anion. Example: Fe₂S₃ is iron(III) sulfide.",
      "sketchPrompt": "Draw Fe³⁺ and Cl⁻ ions with the criss-cross arrows giving FeCl₃. Label the name iron(III) chloride and circle the Roman numeral.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Fe³⁺",
         "x": 0.2,
         "y": 0.3
        },
        {
         "label": "Cl⁻",
         "x": 0.8,
         "y": 0.3
        },
        {
         "label": "FeCl₃",
         "x": 0.5,
         "y": 0.6
        },
        {
         "label": "Iron(III) chloride",
         "x": 0.5,
         "y": 0.9
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "two ions with charges",
       "criss-cross arrows",
       "formula",
       "name with Roman numeral"
      ],
      "keywords": [
       "transition metal",
       "Roman numeral",
       "charge",
       "criss-cross",
       "anion",
       "iron(III)",
       "multiple charges"
      ],
      "distractors": [
       "covalent",
       "prefix"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Why do transition metals need a Roman numeral in their name?",
        "a": "They can have more than one possible charge, so the numeral shows which one."
       },
       {
        "type": "KNOW",
        "q": "What does the (III) in iron(III) chloride mean?",
        "a": "The iron ion has a charge of 3+."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula of iron(III) chloride.",
        "a": "FeCl₃: Fe³⁺ and Cl⁻ criss-cross."
       },
       {
        "type": "EXPLAIN",
        "q": "FeCl₂: what is the charge on iron and what is the name?",
        "a": "Two Cl⁻ make 2−, so iron is 2+. The name is iron(II) chloride."
       },
       {
        "type": "EXPLAIN",
        "q": "Write the formula of iron(III) sulfide.",
        "a": "Fe³⁺ and S²⁻ criss-cross to give Fe₂S₃."
       },
       {
        "type": "COMPARE",
        "q": "How do you name sodium chloride and iron(III) chloride differently?",
        "a": "Sodium has only one charge, so no numeral. Iron can have several charges, so it needs (III)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how you know the charge on iron in FeCl₃ and how it is named.",
       "requiredKeywords": [
        "chloride",
        "3−",
        "iron(III)"
       ],
       "distractors": [
        "covalent",
        "prefix"
       ],
       "fillSentence": [
        "Three chloride ions make a charge of",
        "___BLANK1___",
        ", so iron must be",
        "___BLANK2___",
        ". The name is iron(",
        "___BLANK3___",
        ") chloride."
       ],
       "blanks": [
        {
         "answer": "3−",
         "choices": [
          "1−",
          "3−",
          "2−"
         ]
        },
        {
         "answer": "3+",
         "choices": [
          "1+",
          "2+",
          "3+"
         ]
        },
        {
         "answer": "III",
         "choices": [
          "III",
          "II",
          "I"
         ]
        }
       ],
       "modelSentence": "Three chloride ions each have a charge of 1−, which makes 3−, so iron must be 3+. The name is iron(III) chloride.",
       "scrambledWords": [
        "Three chloride ions each have a charge of 1−, which makes 3−, so iron must be 3+.",
        "The name is iron(III) chloride."
       ],
       "modelAnswer": "Three chloride ions each have a charge of 1−, which makes 3−, so iron must be 3+. The name is iron(III) chloride."
      },
      "extraQuestions": [
       {
        "command": "WRITE",
        "text": "Write the formula for iron(III) oxide and explain how.",
        "requiredKeywords": [
         "Fe³⁺",
         "O²⁻",
         "criss-cross"
        ],
        "distractors": [
         "prefix",
         "ammonium"
        ],
        "fillSentence": [
         "Iron(III) is Fe",
         "___BLANK1___",
         "and oxide is O²⁻. Criss-cross gives",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "³⁺",
          "choices": [
           "²⁺",
           "³⁺",
           "⁺"
          ]
         },
         {
          "answer": "Fe₂O₃",
          "choices": [
           "FeO",
           "Fe₃O₂",
           "Fe₂O₃"
          ]
         }
        ],
        "modelSentence": "Iron(III) is Fe³⁺ and oxide is O²⁻. Criss-crossing the charges gives Fe₂O₃.",
        "scrambledWords": [
         "Iron(III) is Fe³⁺ and oxide is O²⁻.",
         "Criss-crossing the charges gives Fe₂O₃."
        ],
        "modelAnswer": "Iron(III) is Fe³⁺ and oxide is O²⁻. Criss-crossing the charges gives Fe₂O₃."
       },
       {
        "command": "NAME",
        "text": "Name FeCl₂ and explain the Roman numeral.",
        "requiredKeywords": [
         "chloride",
         "2−",
         "iron(II)"
        ],
        "distractors": [
         "iron(III)",
         "prefix"
        ],
        "fillSentence": [
         "Two Cl⁻ ions make",
         "___BLANK1___",
         ", so iron is 2+. The name is iron(",
         "___BLANK2___",
         ") chloride."
        ],
        "blanks": [
         {
          "answer": "2−",
          "choices": [
           "3−",
           "2−",
           "1−"
          ]
         },
         {
          "answer": "II",
          "choices": [
           "III",
           "I",
           "II"
          ]
         }
        ],
        "modelSentence": "Two chloride ions make 2−, so iron is 2+. The name is iron(II) chloride.",
        "scrambledWords": [
         "Two chloride ions make 2−, so iron is 2+.",
         "The name is iron(II) chloride."
        ],
        "modelAnswer": "Two chloride ions make 2−, so iron is 2+. The name is iron(II) chloride."
       }
      ]
     },
     "chem-polyatomic": {
      "title": "Polyatomic Ions & Brackets",
      "emoji": "🧱",
      "definition": "Polyatomic ions are groups of covalently bonded atoms that carry an overall charge. Ammonium NH₄⁺, hydroxide OH⁻, nitrate NO₃⁻, sulfate SO₄²⁻, carbonate CO₃²⁻, phosphate PO₄³⁻. In a name, use the metal name then the polyatomic name unchanged. If more than one polyatomic ion is needed, put it in brackets with the subscript outside: Al₂(SO₄)₃, Mg(NO₃)₂.",
      "sketchPrompt": "Draw six boxes, one per polyatomic ion, with its formula and charge. Add Mg²⁺ and two NO₃⁻ combining into Mg(NO₃)₂ with brackets.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "NH₄⁺ OH⁻",
         "x": 0.2,
         "y": 0.2
        },
        {
         "label": "NO₃⁻ SO₄²⁻",
         "x": 0.5,
         "y": 0.2
        },
        {
         "label": "CO₃²⁻ PO₄³⁻",
         "x": 0.8,
         "y": 0.2
        },
        {
         "label": "Mg²⁺",
         "x": 0.2,
         "y": 0.75
        },
        {
         "label": "2 × NO₃⁻",
         "x": 0.5,
         "y": 0.75
        },
        {
         "label": "Mg(NO₃)₂",
         "x": 0.82,
         "y": 0.75
        }
       ],
       "arrows": [
        [
         3,
         5
        ],
        [
         4,
         5
        ]
       ]
      },
      "sketchChecklist": [
       "six ions with charges",
       "brackets drawn",
       "subscript outside the bracket",
       "final formula"
      ],
      "keywords": [
       "polyatomic ion",
       "brackets",
       "sulfate",
       "nitrate",
       "carbonate",
       "phosphate",
       "subscript"
      ],
      "distractors": [
       "prefix",
       "Roman numeral"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a polyatomic ion?",
        "a": "A group of covalently bonded atoms that carries an overall charge."
       },
       {
        "type": "IDENTIFY",
        "q": "Give the formula and charge of nitrate, sulfate and phosphate.",
        "a": "NO₃⁻, SO₄²⁻ and PO₄³⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Give the formula and charge of ammonium, hydroxide and carbonate.",
        "a": "NH₄⁺, OH⁻ and CO₃²⁻."
       },
       {
        "type": "WHY",
        "q": "Why are brackets used in Mg(NO₃)₂?",
        "a": "Two whole nitrate ions are needed, so the polyatomic ion goes in brackets with the subscript outside."
       },
       {
        "type": "EXPLAIN",
        "q": "Write the formula for calcium hydroxide.",
        "a": "Ca²⁺ and OH⁻ gives Ca(OH)₂."
       },
       {
        "type": "EXPLAIN",
        "q": "Name Mg(NO₃)₂ and write the formula for copper(II) sulfate.",
        "a": "Magnesium nitrate. Copper(II) sulfate is CuSO₄ (no brackets, only one sulfate)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how to write the formula of aluminium sulfate.",
       "requiredKeywords": [
        "Al³⁺",
        "SO₄²⁻",
        "brackets"
       ],
       "distractors": [
        "prefix",
        "-ide"
       ],
       "fillSentence": [
        "Aluminium is Al",
        "___BLANK1___",
        "and sulfate is SO₄²⁻. Criss-cross gives Al₂",
        "___BLANK2___",
        "with brackets."
       ],
       "blanks": [
        {
         "answer": "³⁺",
         "choices": [
          "²⁺",
          "³⁺",
          "⁺"
         ]
        },
        {
         "answer": "(SO₄)₃",
         "choices": [
          "SO₄₃",
          "(SO₃)₄",
          "(SO₄)₃"
         ]
        }
       ],
       "modelSentence": "Aluminium is Al³⁺ and sulfate is SO₄²⁻. Criss-crossing gives Al₂(SO₄)₃, with brackets round the sulfate because three are needed.",
       "scrambledWords": [
        "Aluminium is Al³⁺ and sulfate is SO₄²⁻.",
        "Criss-crossing gives Al₂(SO₄)₃, with brackets round the sulfate because three are needed."
       ],
       "modelAnswer": "Aluminium is Al³⁺ and sulfate is SO₄²⁻. Criss-crossing gives Al₂(SO₄)₃, with brackets round the sulfate because three are needed."
      },
      "extraQuestions": [
       {
        "command": "NAME",
        "text": "Name the compound Mg(NO₃)₂.",
        "requiredKeywords": [
         "magnesium",
         "nitrate"
        ],
        "distractors": [
         "nitride",
         "dinitrate"
        ],
        "fillSentence": [
         "The metal is",
         "___BLANK1___",
         "and the polyatomic ion is",
         "___BLANK2___",
         ", so it is magnesium nitrate."
        ],
        "blanks": [
         {
          "answer": "magnesium",
          "choices": [
           "nitrogen",
           "magnesium",
           "manganese"
          ]
         },
         {
          "answer": "nitrate",
          "choices": [
           "nitride",
           "nitrite",
           "nitrate"
          ]
         }
        ],
        "modelSentence": "The metal is magnesium and the polyatomic ion is nitrate, so the name is magnesium nitrate.",
        "scrambledWords": [
         "The metal is magnesium and the polyatomic ion is nitrate,",
         "so the name is magnesium nitrate."
        ],
        "modelAnswer": "The metal is magnesium and the polyatomic ion is nitrate, so the name is magnesium nitrate."
       },
       {
        "command": "WRITE",
        "text": "Write the formula for copper(II) sulfate and explain.",
        "requiredKeywords": [
         "Cu²⁺",
         "SO₄²⁻",
         "CuSO₄"
        ],
        "distractors": [
         "Cu₂SO₄",
         "prefix"
        ],
        "fillSentence": [
         "Cu",
         "___BLANK1___",
         "and SO₄²⁻ have equal charges, so the formula is",
         "___BLANK2___",
         "with no brackets."
        ],
        "blanks": [
         {
          "answer": "²⁺",
          "choices": [
           "⁺",
           "²⁺",
           "³⁺"
          ]
         },
         {
          "answer": "CuSO₄",
          "choices": [
           "Cu₂SO₄",
           "Cu(SO₄)₂",
           "CuSO₄"
          ]
         }
        ],
        "modelSentence": "Copper(II) is Cu²⁺ and sulfate is SO₄²⁻. The charges are equal so they cancel one to one, and the formula is CuSO₄.",
        "scrambledWords": [
         "Copper(II) is Cu²⁺ and sulfate is SO₄²⁻.",
         "The charges are equal so they cancel one to one, and the formula is CuSO₄."
        ],
        "modelAnswer": "Copper(II) is Cu²⁺ and sulfate is SO₄²⁻. The charges are equal so they cancel one to one, and the formula is CuSO₄."
       }
      ]
     },
     "chem-covalent-naming": {
      "title": "Covalent Compounds & Greek Prefixes",
      "emoji": "🔢",
      "definition": "Covalent (molecular) compounds are non-metal + non-metal. Name the first element (use a prefix only if there is more than one atom), then the second element with the ending -ide and always a Greek prefix. Prefixes: mono 1, di 2, tri 3, tetra 4, penta 5. The prefixes give the subscripts directly, so do not criss-cross. Examples: CO₂ carbon dioxide, N₂O₄ dinitrogen tetroxide, CCl₄ carbon tetrachloride, P₂O₅ diphosphorus pentoxide.",
      "sketchPrompt": "Draw a prefix ladder (mono 1 to penta 5) and three example molecules with their names: CO₂, N₂O₄, CCl₄.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "mono 1 · di 2 · tri 3",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "tetra 4 · penta 5",
         "x": 0.5,
         "y": 0.3
        },
        {
         "label": "CO₂ carbon dioxide",
         "x": 0.2,
         "y": 0.7
        },
        {
         "label": "N₂O₄ dinitrogen tetroxide",
         "x": 0.5,
         "y": 0.85
        },
        {
         "label": "CCl₄ carbon tetrachloride",
         "x": 0.8,
         "y": 0.7
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "prefix list",
       "three formulas",
       "three names",
       "prefixes match subscripts"
      ],
      "keywords": [
       "covalent",
       "non-metal",
       "prefix",
       "mono",
       "di",
       "tri",
       "tetra"
      ],
      "distractors": [
       "Roman numeral",
       "criss-cross"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Which type of elements make a covalent compound?",
        "a": "Non-metal + non-metal."
       },
       {
        "type": "KNOW",
        "q": "List the Greek prefixes for 1, 2, 3, 4 and 5.",
        "a": "mono, di, tri, tetra, penta."
       },
       {
        "type": "WHY",
        "q": "Why do you not criss-cross for covalent compounds?",
        "a": "The prefixes in the name give the subscripts directly."
       },
       {
        "type": "IDENTIFY",
        "q": "Name CO₂ and N₂O₄.",
        "a": "Carbon dioxide and dinitrogen tetroxide."
       },
       {
        "type": "IDENTIFY",
        "q": "Name CCl₄ and P₂O₅.",
        "a": "Carbon tetrachloride and diphosphorus pentoxide."
       },
       {
        "type": "EXPLAIN",
        "q": "Write the formula for dinitrogen tetroxide.",
        "a": "N₂O₄: di means 2 nitrogen, tetra means 4 oxygen."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how the name dinitrogen tetroxide gives the formula N₂O₄.",
       "requiredKeywords": [
        "di",
        "2",
        "tetra",
        "4"
       ],
       "distractors": [
        "criss-cross",
        "Roman numeral"
       ],
       "fillSentence": [
        "___BLANK1___",
        "means 2 nitrogen atoms and",
        "___BLANK2___",
        "means",
        "___BLANK3___",
        "oxygen atoms."
       ],
       "blanks": [
        {
         "answer": "Di",
         "choices": [
          "Tri",
          "Di",
          "Mono"
         ]
        },
        {
         "answer": "tetra",
         "choices": [
          "penta",
          "mono",
          "tetra"
         ]
        },
        {
         "answer": "4",
         "choices": [
          "4",
          "5",
          "1"
         ]
        }
       ],
       "modelSentence": "Di means 2 so there are 2 nitrogen atoms. Tetra means 4 so there are 4 oxygen atoms. The prefixes give the subscripts directly: N₂O₄.",
       "scrambledWords": [
        "Di means 2 so there are 2 nitrogen atoms.",
        "Tetra means 4 so there are 4 oxygen atoms.",
        "The prefixes give the subscripts directly: N₂O₄."
       ],
       "modelAnswer": "Di means 2 so there are 2 nitrogen atoms. Tetra means 4 so there are 4 oxygen atoms. The prefixes give the subscripts directly: N₂O₄."
      },
      "extraQuestions": [
       {
        "command": "NAME",
        "text": "Name the compound CCl₄.",
        "requiredKeywords": [
         "carbon",
         "tetrachloride"
        ],
        "distractors": [
         "carbon chloride",
         "Roman numeral"
        ],
        "fillSentence": [
         "The first element is",
         "___BLANK1___",
         ", and 4 chlorine atoms give",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "carbon",
          "choices": [
           "chlorine",
           "carbon",
           "calcium"
          ]
         },
         {
          "answer": "tetrachloride",
          "choices": [
           "trichloride",
           "chloride",
           "tetrachloride"
          ]
         }
        ],
        "modelSentence": "The name is carbon tetrachloride. The prefix tetra shows four chlorine atoms.",
        "scrambledWords": [
         "The name is carbon tetrachloride.",
         "The prefix tetra shows four chlorine atoms."
        ],
        "modelAnswer": "The name is carbon tetrachloride. The prefix tetra shows four chlorine atoms."
       },
       {
        "command": "NAME",
        "text": "Name P₂O₅ and say how you know the prefixes.",
        "requiredKeywords": [
         "diphosphorus",
         "pentoxide"
        ],
        "distractors": [
         "phosphide",
         "Roman numeral"
        ],
        "fillSentence": [
         "P₂ is",
         "___BLANK1___",
         "and O₅ is",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "diphosphorus",
          "choices": [
           "phosphorus",
           "diphosphorus",
           "monophosphorus"
          ]
         },
         {
          "answer": "pentoxide",
          "choices": [
           "tetroxide",
           "oxide",
           "pentoxide"
          ]
         }
        ],
        "modelSentence": "P₂O₅ is diphosphorus pentoxide: di for two phosphorus atoms and penta for five oxygen atoms.",
        "scrambledWords": [
         "P₂O₅ is diphosphorus pentoxide: di for two phosphorus atoms and penta for five oxygen atoms."
        ],
        "modelAnswer": "P₂O₅ is diphosphorus pentoxide: di for two phosphorus atoms and penta for five oxygen atoms."
       }
      ]
     },
     "chem-which-rule": {
      "title": "Which Naming Rule?",
      "emoji": "🗂️",
      "definition": "Choose the rule from the type of compound. Binary ionic (metal + non-metal): metal + stem-ide, criss-cross and simplify. Transition ionic: Roman numeral gives the charge, then criss-cross. Polyatomic: metal + polyatomic name, brackets if the subscript is more than 1. Covalent (non-metal + non-metal): Greek prefixes + -ide, prefixes give the subscripts.",
      "sketchPrompt": "Draw a four-row table: compound type, components, naming strategy, formula strategy. Add one example in each row.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Binary ionic: NaCl",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "Transition: FeCl₃",
         "x": 0.5,
         "y": 0.38
        },
        {
         "label": "Polyatomic: Mg(NO₃)₂",
         "x": 0.5,
         "y": 0.62
        },
        {
         "label": "Covalent: CO₂",
         "x": 0.5,
         "y": 0.85
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "four rows",
       "type",
       "naming strategy",
       "formula strategy",
       "example"
      ],
      "keywords": [
       "binary ionic",
       "transition metal",
       "polyatomic",
       "covalent",
       "Roman numeral",
       "prefix",
       "criss-cross"
      ],
      "distractors": [
       "alkali",
       "indicator"
      ],
      "flashcards": [
       {
        "type": "IDENTIFY",
        "q": "NaCl: which type of compound and which name?",
        "a": "Binary ionic (metal + non-metal): sodium chloride."
       },
       {
        "type": "IDENTIFY",
        "q": "FeCl₃: which type and which name?",
        "a": "Transition ionic: iron(III) chloride."
       },
       {
        "type": "IDENTIFY",
        "q": "Mg(NO₃)₂: which type and which name?",
        "a": "Polyatomic: magnesium nitrate."
       },
       {
        "type": "IDENTIFY",
        "q": "CO₂: which type and which name?",
        "a": "Covalent: carbon dioxide."
       },
       {
        "type": "COMPARE",
        "q": "Which compound types use criss-cross and which use prefixes?",
        "a": "Ionic (binary, transition, polyatomic) use criss-cross. Covalent uses prefixes for the subscripts."
       },
       {
        "type": "EXPLAIN",
        "q": "Write the formula for calcium iodide and copper(II) sulfate.",
        "a": "CaI₂ and CuSO₄."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how to decide the naming strategy for a compound.",
       "requiredKeywords": [
        "metal",
        "non-metal",
        "transition",
        "polyatomic"
       ],
       "distractors": [
        "indicator",
        "pH"
       ],
       "fillSentence": [
        "If a",
        "___BLANK1___",
        "joins a",
        "___BLANK2___",
        "use stem-ide. If the metal is a",
        "___BLANK3___",
        "metal use a Roman numeral. If there is a polyatomic ion use its",
        "___BLANK4___",
        "."
       ],
       "blanks": [
        {
         "answer": "metal",
         "choices": [
          "gas",
          "metal",
          "salt"
         ]
        },
        {
         "answer": "non-metal",
         "choices": [
          "liquid",
          "solid",
          "non-metal"
         ]
        },
        {
         "answer": "transition",
         "choices": [
          "transition",
          "alkali",
          "noble"
         ]
        },
        {
         "answer": "name",
         "choices": [
          "number",
          "name",
          "colour"
         ]
        }
       ],
       "modelSentence": "Metal + non-metal uses stem-ide. A transition metal needs a Roman numeral. A polyatomic ion keeps its own name. Non-metal + non-metal uses Greek prefixes.",
       "scrambledWords": [
        "Metal + non-metal uses stem-ide.",
        "A transition metal needs a Roman numeral.",
        "A polyatomic ion keeps its own name.",
        "Non-metal + non-metal uses Greek prefixes."
       ],
       "modelAnswer": "Metal + non-metal uses stem-ide. A transition metal needs a Roman numeral. A polyatomic ion keeps its own name. Non-metal + non-metal uses Greek prefixes."
      },
      "extraQuestions": [
       {
        "command": "NAME",
        "text": "Name Al₂(SO₄)₃ and say which rule you used.",
        "requiredKeywords": [
         "aluminium",
         "sulfate",
         "polyatomic"
        ],
        "distractors": [
         "prefix",
         "sulfide"
        ],
        "fillSentence": [
         "It contains the",
         "___BLANK1___",
         "ion sulfate, so the name is aluminium",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "polyatomic",
          "choices": [
           "covalent",
           "polyatomic",
           "transition"
          ]
         },
         {
          "answer": "sulfate",
          "choices": [
           "sulfide",
           "sulfite",
           "sulfate"
          ]
         }
        ],
        "modelSentence": "It contains the polyatomic ion sulfate, so it is aluminium sulfate.",
        "scrambledWords": [
         "It contains the polyatomic ion sulfate, so it is aluminium sulfate."
        ],
        "modelAnswer": "It contains the polyatomic ion sulfate, so it is aluminium sulfate."
       },
       {
        "command": "WRITE",
        "text": "Write the formula for diphosphorus pentoxide and say which rule you used.",
        "requiredKeywords": [
         "P₂O₅",
         "covalent",
         "prefix"
        ],
        "distractors": [
         "criss-cross",
         "Roman numeral"
        ],
        "fillSentence": [
         "It is non-metal + non-metal, so it is",
         "___BLANK1___",
         ". The prefixes give",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "covalent",
          "choices": [
           "ionic",
           "covalent",
           "polyatomic"
          ]
         },
         {
          "answer": "P₂O₅",
          "choices": [
           "PO",
           "P₅O₂",
           "P₂O₅"
          ]
         }
        ],
        "modelSentence": "It is covalent, so the prefixes give the subscripts directly: P₂O₅.",
        "scrambledWords": [
         "It is covalent, so the prefixes give the subscripts directly: P₂O₅."
        ],
        "modelAnswer": "It is covalent, so the prefixes give the subscripts directly: P₂O₅."
       }
      ]
     }
    }
   },
   "mixtures": {
    "label": "Mixtures",
    "concepts": {
     "chem-separation": {
      "title": "Separating Mixtures",
      "emoji": "🧪",
      "definition": "Choose the separation method from the properties of the parts of the mixture.",
      "sketchPrompt": "Draw simple distillation: flask, thermometer at the side-arm, Liebig condenser, receiving flask.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Flask",
         "x": 0.15,
         "y": 0.5
        },
        {
         "label": "Condenser",
         "x": 0.5,
         "y": 0.35
        },
        {
         "label": "Distillate",
         "x": 0.85,
         "y": 0.5
        },
        {
         "label": "Thermometer",
         "x": 0.15,
         "y": 0.15
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "distillation flask",
       "heat source",
       "thermometer",
       "Liebig condenser",
       "cooling water in (bottom)",
       "cooling water out (top)",
       "distillate"
      ],
      "keywords": [
       "filtration",
       "residue",
       "filtrate",
       "decantation",
       "distillation",
       "chromatography",
       "boiling point",
       "magnet"
      ],
      "distractors": [
       "melting points",
       "filter"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is the residue in filtration?",
        "a": "The insoluble solid left on the filter paper."
       },
       {
        "type": "KNOW",
        "q": "What is the filtrate?",
        "a": "The liquid that passes through the filter paper."
       },
       {
        "type": "IDENTIFY",
        "q": "Which method separates two mixed liquids with different boiling points?",
        "a": "Distillation."
       },
       {
        "type": "WHY",
        "q": "Why is the chromatography baseline drawn in pencil?",
        "a": "Pencil does not dissolve in the solvent, so it does not run like ink would."
       },
       {
        "type": "COMPARE",
        "q": "Compare filtration and decantation.",
        "a": "Filtration uses filter paper to catch an insoluble solid. Decantation pours off the liquid from a heavy, settled solid."
       },
       {
        "type": "EXPLAIN",
        "q": "How can you separate iron filings from sulfur powder?",
        "a": "Use a magnet: iron is magnetic, sulfur is not."
       },
       {
        "type": "IDENTIFY",
        "q": "List the labels for a filtration drawing.",
        "a": "Filter funnel, filter paper, residue, filtrate, beaker, retort stand & clamp."
       },
       {
        "type": "IDENTIFY",
        "q": "List the labels for a paper chromatography drawing.",
        "a": "Chromatography paper, pencil baseline, solvent front, separated spots, solvent (kept below the baseline)."
       },
       {
        "type": "KNOW",
        "q": "How do you carry out decantation?",
        "a": "Tilt the beaker and pour the clear liquid down a glass rod into a second beaker, leaving the settled solid behind."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how distillation separates two liquids.",
       "requiredKeywords": [
        "different boiling points",
        "evaporates",
        "condenses"
       ],
       "distractors": [
        "melting points",
        "filter"
       ],
       "fillSentence": [
        "The liquids have different",
        "___BLANK1___",
        "points. The liquid with the lower point",
        "___BLANK2___",
        "first, then",
        "___BLANK3___",
        "in the condenser and is collected."
       ],
       "blanks": [
        {
         "answer": "boiling",
         "choices": [
          "melting",
          "boiling",
          "freezing"
         ]
        },
        {
         "answer": "evaporates",
         "choices": [
          "dissolves",
          "freezes",
          "evaporates"
         ]
        },
        {
         "answer": "condenses",
         "choices": [
          "filters",
          "condenses",
          "melts"
         ]
        }
       ],
       "modelSentence": "The liquids have different boiling points. The one with the lower boiling point evaporates first, then condenses in the condenser and is collected as the distillate.",
       "scrambledWords": [
        "The liquids have different boiling points.",
        "The one with the lower boiling point evaporates first,",
        "then condenses in the condenser and is collected as the distillate."
       ],
       "modelAnswer": "The liquids have different boiling points. The one with the lower boiling point evaporates first, then condenses in the condenser and is collected as the distillate."
      },
      "extraQuestions": [
       {
        "command": "DEFINE",
        "text": "What are the residue and the filtrate in filtration?",
        "requiredKeywords": [
         "residue",
         "solid",
         "filtrate",
         "liquid"
        ],
        "distractors": [
         "distillate",
         "solvent"
        ],
        "fillSentence": [
         "The",
         "___BLANK1___",
         "is the solid left in the filter paper. The",
         "___BLANK2___",
         "is the liquid that passes through."
        ],
        "blanks": [
         {
          "answer": "residue",
          "choices": [
           "distillate",
           "filtrate",
           "residue"
          ]
         },
         {
          "answer": "filtrate",
          "choices": [
           "filtrate",
           "residue",
           "solvent"
          ]
         }
        ],
        "modelSentence": "The residue is the insoluble solid left in the filter paper, and the filtrate is the liquid that passes through.",
        "scrambledWords": [
         "The residue is the insoluble solid left in the filter paper,",
         "and the filtrate is the liquid that passes through."
        ],
        "modelAnswer": "The residue is the insoluble solid left in the filter paper, and the filtrate is the liquid that passes through."
       },
       {
        "command": "CHOOSE AND EXPLAIN",
        "text": "A mixture of sand and water: which method would you use and what stays on the filter paper?",
        "requiredKeywords": [
         "filtration",
         "sand",
         "residue"
        ],
        "distractors": [
         "distillation",
         "chromatography"
        ],
        "fillSentence": [
         "Use",
         "___BLANK1___",
         ". The",
         "___BLANK2___",
         "is the",
         "___BLANK3___",
         "left on the filter paper and the water is the filtrate."
        ],
        "blanks": [
         {
          "answer": "filtration",
          "choices": [
           "filtration",
           "chromatography",
           "distillation"
          ]
         },
         {
          "answer": "sand",
          "choices": [
           "water",
           "ink",
           "sand"
          ]
         },
         {
          "answer": "residue",
          "choices": [
           "filtrate",
           "residue",
           "solvent"
          ]
         }
        ],
        "modelSentence": "Use filtration. The sand is the residue left on the filter paper, and the water is the filtrate.",
        "scrambledWords": [
         "Use filtration.",
         "The sand is the residue left on the filter paper,",
         "and the water is the filtrate."
        ],
        "modelAnswer": "Use filtration. The sand is the residue left on the filter paper, and the water is the filtrate."
       }
      ]
     },
     "chem-crystallisation": {
      "title": "Evaporation & Crystallisation",
      "emoji": "🧂",
      "definition": "Evaporation drives off a liquid solvent to recover a dissolved solid, for example salt from salt water in an evaporating dish over a Bunsen burner. Crystallisation forms pure solid crystals from a saturated solution as it cools or as the solvent evaporates.",
      "sketchPrompt": "Draw the four steps of crystallisation: dissolve and stir, heat in an evaporating basin, cool to form crystals, filter and dry between filter paper.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "1 Dissolve",
         "x": 0.12,
         "y": 0.5
        },
        {
         "label": "2 Heat in basin",
         "x": 0.37,
         "y": 0.5
        },
        {
         "label": "3 Cool: crystals",
         "x": 0.62,
         "y": 0.5
        },
        {
         "label": "4 Filter & dry",
         "x": 0.88,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "evaporating basin",
       "Bunsen burner",
       "solvent",
       "crystals",
       "filter paper",
       "4 steps in order"
      ],
      "keywords": [
       "evaporation",
       "crystallisation",
       "saturated solution",
       "solvent",
       "crystals",
       "evaporating dish",
       "cool"
      ],
      "distractors": [
       "filtrate",
       "boiling point"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is evaporation used for?",
        "a": "To drive off a liquid solvent and recover the dissolved solid."
       },
       {
        "type": "KNOW",
        "q": "What is crystallisation?",
        "a": "Forming pure solid crystals from a saturated solution when it cools or the solvent evaporates."
       },
       {
        "type": "IDENTIFY",
        "q": "List the four steps of crystallisation.",
        "a": "Dissolve the solid in a solvent and stir, heat to evaporate most of the solvent, leave the hot solution to cool so crystals form, filter and dry the crystals between filter paper."
       },
       {
        "type": "IDENTIFY",
        "q": "Label an evaporation drawing of salt water.",
        "a": "Evaporating dish, mixture of salt and water, Bunsen burner, water vapour."
       },
       {
        "type": "WHY",
        "q": "Why do crystals form as a saturated solution cools?",
        "a": "The solution cannot hold all the dissolved solid, so it comes out as crystals."
       },
       {
        "type": "EXPLAIN",
        "q": "How is salt collected from sea water in salt pans?",
        "a": "The water evaporates in the sun, leaving the salt behind."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how to get salt from salt water using evaporation.",
       "requiredKeywords": [
        "evaporating dish",
        "heat",
        "water",
        "salt"
       ],
       "distractors": [
        "filter paper",
        "condenser"
       ],
       "fillSentence": [
        "Heat the salt water in an",
        "___BLANK1___",
        ". The",
        "___BLANK2___",
        "evaporates and the",
        "___BLANK3___",
        "is left behind."
       ],
       "blanks": [
        {
         "answer": "evaporating dish",
         "choices": [
          "beaker",
          "evaporating dish",
          "funnel"
         ]
        },
        {
         "answer": "water",
         "choices": [
          "salt",
          "filter",
          "water"
         ]
        },
        {
         "answer": "salt",
         "choices": [
          "salt",
          "water",
          "ink"
         ]
        }
       ],
       "modelSentence": "Heat the salt water in an evaporating dish over a Bunsen burner. The water evaporates and the salt is left behind as a solid residue.",
       "scrambledWords": [
        "Heat the salt water in an evaporating dish over a Bunsen burner.",
        "The water evaporates and the salt is left behind as a solid residue."
       ],
       "modelAnswer": "Heat the salt water in an evaporating dish over a Bunsen burner. The water evaporates and the salt is left behind as a solid residue."
      },
      "extraQuestions": [
       {
        "command": "DESCRIBE",
        "text": "Describe the four steps of crystallisation.",
        "requiredKeywords": [
         "dissolve",
         "heat",
         "cool",
         "filter"
        ],
        "distractors": [
         "condenser",
         "magnet"
        ],
        "fillSentence": [
         "First",
         "___BLANK1___",
         "the solid in a solvent, then",
         "___BLANK2___",
         "to evaporate most of the solvent. Leave it to",
         "___BLANK3___",
         "so crystals form, then",
         "___BLANK4___",
         "and dry."
        ],
        "blanks": [
         {
          "answer": "dissolve",
          "choices": [
           "filter",
           "dissolve",
           "cool"
          ]
         },
         {
          "answer": "heat",
          "choices": [
           "freeze",
           "filter",
           "heat"
          ]
         },
         {
          "answer": "cool",
          "choices": [
           "cool",
           "boil",
           "melt"
          ]
         },
         {
          "answer": "filter",
          "choices": [
           "distil",
           "filter",
           "sieve"
          ]
         }
        ],
        "modelSentence": "Dissolve the solid in a solvent and stir. Heat to evaporate most of the solvent. Leave it to cool so crystals form. Filter and dry the crystals between filter paper.",
        "scrambledWords": [
         "Dissolve the solid in a solvent and stir.",
         "Heat to evaporate most of the solvent.",
         "Leave it to cool so crystals form.",
         "Filter and dry the crystals between filter paper."
        ],
        "modelAnswer": "Dissolve the solid in a solvent and stir. Heat to evaporate most of the solvent. Leave it to cool so crystals form. Filter and dry the crystals between filter paper."
       },
       {
        "command": "STATE",
        "text": "State what a saturated solution is used for in crystallisation.",
        "requiredKeywords": [
         "saturated",
         "crystals"
        ],
        "distractors": [
         "filtrate",
         "distillate"
        ],
        "fillSentence": [
         "A",
         "___BLANK1___",
         "solution cools and pure",
         "___BLANK2___",
         "form."
        ],
        "blanks": [
         {
          "answer": "saturated",
          "choices": [
           "dilute",
           "saturated",
           "dry"
          ]
         },
         {
          "answer": "crystals",
          "choices": [
           "gas",
           "liquid",
           "crystals"
          ]
         }
        ],
        "modelSentence": "A saturated solution cools or evaporates and pure solid crystals form.",
        "scrambledWords": [
         "A saturated solution cools or evaporates and pure solid crystals form."
        ],
        "modelAnswer": "A saturated solution cools or evaporates and pure solid crystals form."
       }
      ]
     },
     "chem-distillation": {
      "title": "Simple & Fractional Distillation",
      "emoji": "⚗️",
      "definition": "Distillation separates miscible liquids (liquids that mix) using their different boiling points. Simple distillation separates a liquid from a solution, or liquids with very different boiling points, such as water from salt water. Fractional distillation separates liquids with close boiling points using a fractionating column, for example crude oil.",
      "sketchPrompt": "Draw simple distillation: flask with heat, thermometer, condenser with cold water in at the bottom and out at the top, and the distillate flask.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Flask + heat",
         "x": 0.15,
         "y": 0.6
        },
        {
         "label": "Thermometer",
         "x": 0.15,
         "y": 0.15
        },
        {
         "label": "Condenser",
         "x": 0.5,
         "y": 0.35
        },
        {
         "label": "Cold water in (bottom)",
         "x": 0.5,
         "y": 0.8
        },
        {
         "label": "Distillate",
         "x": 0.85,
         "y": 0.6
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         2,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "distillation flask",
       "heat",
       "thermometer",
       "condenser",
       "cold water in at the bottom",
       "cold water out at the top",
       "distillate"
      ],
      "keywords": [
       "distillation",
       "miscible",
       "boiling point",
       "condenser",
       "distillate",
       "fractionating column",
       "vapour"
      ],
      "distractors": [
       "filtrate",
       "residue"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What are miscible liquids?",
        "a": "Liquids that mix with each other or dissolve in each other."
       },
       {
        "type": "KNOW",
        "q": "What does distillation separate?",
        "a": "Miscible liquids or volatile components, based on their different boiling points."
       },
       {
        "type": "COMPARE",
        "q": "Compare simple and fractional distillation.",
        "a": "Simple: liquids with very different boiling points, one stage. Fractional: liquids with close boiling points, uses a fractionating column."
       },
       {
        "type": "IDENTIFY",
        "q": "Label a simple distillation drawing.",
        "a": "Thermometer, distillation flask, heat, condenser, cold water in (bottom), cold water out (top), distillate."
       },
       {
        "type": "WHY",
        "q": "Why does cold water go in at the bottom of the condenser?",
        "a": "So the condenser stays full of cold water and cools the vapour well."
       },
       {
        "type": "EXPLAIN",
        "q": "How is crude oil separated in a fractionating tower?",
        "a": "It is heated and the vapours rise. Each fraction condenses at a different height by its boiling point: gases at the top, residue (bitumen) at the bottom."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why fractional distillation is used instead of simple distillation for two liquids with close boiling points.",
       "requiredKeywords": [
        "close boiling points",
        "fractionating column"
       ],
       "distractors": [
        "filter",
        "magnet"
       ],
       "fillSentence": [
        "Fractional distillation uses a",
        "___BLANK1___",
        "because the liquids have",
        "___BLANK2___",
        "boiling points."
       ],
       "blanks": [
        {
         "answer": "fractionating column",
         "choices": [
          "funnel",
          "fractionating column",
          "magnet"
         ]
        },
        {
         "answer": "close",
         "choices": [
          "very different",
          "no",
          "close"
         ]
        }
       ],
       "modelSentence": "The liquids have close boiling points, so a fractionating column is needed to separate them in repeated evaporation and condensation steps.",
       "scrambledWords": [
        "The liquids have close boiling points,",
        "so a fractionating column is needed to separate them in repeated evaporation and condensation steps."
       ],
       "modelAnswer": "The liquids have close boiling points, so a fractionating column is needed to separate them in repeated evaporation and condensation steps."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain how simple distillation gets pure water from salt water.",
        "requiredKeywords": [
         "evaporates",
         "condenser",
         "distillate"
        ],
        "distractors": [
         "filter paper",
         "residue"
        ],
        "fillSentence": [
         "The water",
         "___BLANK1___",
         ", then",
         "___BLANK2___",
         "in the condenser and is collected as the",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "evaporates",
          "choices": [
           "melts",
           "evaporates",
           "freezes"
          ]
         },
         {
          "answer": "condenses",
          "choices": [
           "boils",
           "burns",
           "condenses"
          ]
         },
         {
          "answer": "distillate",
          "choices": [
           "distillate",
           "residue",
           "filtrate"
          ]
         }
        ],
        "modelSentence": "The water evaporates and the salt stays behind. The vapour condenses in the condenser and is collected as pure water, the distillate.",
        "scrambledWords": [
         "The water evaporates and the salt stays behind.",
         "The vapour condenses in the condenser and is collected as pure water, the distillate."
        ],
        "modelAnswer": "The water evaporates and the salt stays behind. The vapour condenses in the condenser and is collected as pure water, the distillate."
       },
       {
        "command": "STATE",
        "text": "State what is collected at the top and at the bottom of a fractionating tower.",
        "requiredKeywords": [
         "gases",
         "residue"
        ],
        "distractors": [
         "distillate",
         "crystals"
        ],
        "fillSentence": [
         "Refinery",
         "___BLANK1___",
         "leave at the top and the",
         "___BLANK2___",
         "stays at the bottom."
        ],
        "blanks": [
         {
          "answer": "gases",
          "choices": [
           "bitumen",
           "gases",
           "crystals"
          ]
         },
         {
          "answer": "residue",
          "choices": [
           "petrol",
           "gas",
           "residue"
          ]
         }
        ],
        "modelSentence": "Refinery gas leaves at the top where it is coolest. The residue, used to make bitumen, stays at the bottom.",
        "scrambledWords": [
         "Refinery gas leaves at the top where it is coolest.",
         "The residue, used to make bitumen, stays at the bottom."
        ],
        "modelAnswer": "Refinery gas leaves at the top where it is coolest. The residue, used to make bitumen, stays at the bottom."
       }
      ]
     },
     "chem-choose-method": {
      "title": "Choosing a Separation Method",
      "emoji": "🧭",
      "definition": "Match the method to the property of the mixture. Filtration: insoluble solid from liquid. Sedimentation + decantation: heavy solid settles, pour off liquid. Magnet: magnetic from non-magnetic. Sieving: big and fine particles. Sublimation: solid turns directly to gas. Chromatography: colours with different affinities. Winnowing and threshing separate grain. Flotation: lighter solids float.",
      "sketchPrompt": "Draw a table of four mixtures (iron + sand, sand + water, ink colours, salt water) with an arrow to the best method for each.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Iron + sand",
         "x": 0.15,
         "y": 0.15
        },
        {
         "label": "Sand + water",
         "x": 0.15,
         "y": 0.4
        },
        {
         "label": "Ink colours",
         "x": 0.15,
         "y": 0.65
        },
        {
         "label": "Salt water",
         "x": 0.15,
         "y": 0.9
        },
        {
         "label": "Magnet",
         "x": 0.85,
         "y": 0.15
        },
        {
         "label": "Filtration",
         "x": 0.85,
         "y": 0.4
        },
        {
         "label": "Chromatography",
         "x": 0.85,
         "y": 0.65
        },
        {
         "label": "Evaporation",
         "x": 0.85,
         "y": 0.9
        }
       ],
       "arrows": [
        [
         0,
         4
        ],
        [
         1,
         5
        ],
        [
         2,
         6
        ],
        [
         3,
         7
        ]
       ]
      },
      "sketchChecklist": [
       "four mixtures",
       "four methods",
       "arrows",
       "reason for each"
      ],
      "keywords": [
       "magnet",
       "sieving",
       "sublimation",
       "chromatography",
       "sedimentation",
       "winnowing",
       "flotation"
      ],
      "distractors": [
       "crystals",
       "condenser"
      ],
      "flashcards": [
       {
        "type": "IDENTIFY",
        "q": "Which method separates iron filings from sand?",
        "a": "Magnetic separation: iron is magnetic and sand is not."
       },
       {
        "type": "IDENTIFY",
        "q": "Which method separates the coloured parts of an ink?",
        "a": "Chromatography, using stationary and mobile phases."
       },
       {
        "type": "KNOW",
        "q": "What is sublimation?",
        "a": "A solid changes directly to a gas without becoming a liquid first."
       },
       {
        "type": "KNOW",
        "q": "What is sedimentation?",
        "a": "Heavy solids settle at the bottom of a liquid over time."
       },
       {
        "type": "IDENTIFY",
        "q": "Which method separates big and fine particles?",
        "a": "Sieving, using a strainer or screen."
       },
       {
        "type": "EXPLAIN",
        "q": "How does winnowing separate grain from husks?",
        "a": "Air blows the lighter husks (chaff) away while the heavier grains fall back down."
       }
      ],
      "question": {
       "command": "CHOOSE AND EXPLAIN",
       "text": "A mixture of iron filings and sulfur powder: which method and why?",
       "requiredKeywords": [
        "magnet",
        "iron",
        "magnetic"
       ],
       "distractors": [
        "filtration",
        "distillation"
       ],
       "fillSentence": [
        "Use a",
        "___BLANK1___",
        "because",
        "___BLANK2___",
        "is",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "magnet",
         "choices": [
          "filter",
          "magnet",
          "condenser"
         ]
        },
        {
         "answer": "iron",
         "choices": [
          "sulfur",
          "water",
          "iron"
         ]
        },
        {
         "answer": "magnetic",
         "choices": [
          "magnetic",
          "soluble",
          "liquid"
         ]
        }
       ],
       "modelSentence": "Use a magnet because iron is magnetic and sulfur is not, so the iron filings are pulled out.",
       "scrambledWords": [
        "Use a magnet because iron is magnetic and sulfur is not,",
        "so the iron filings are pulled out."
       ],
       "modelAnswer": "Use a magnet because iron is magnetic and sulfur is not, so the iron filings are pulled out."
      },
      "extraQuestions": [
       {
        "command": "CHOOSE AND EXPLAIN",
        "text": "A mixture of sand and water: name two methods you could use.",
        "requiredKeywords": [
         "filtration",
         "decantation"
        ],
        "distractors": [
         "magnet",
         "chromatography"
        ],
        "fillSentence": [
         "Use",
         "___BLANK1___",
         "with filter paper, or",
         "___BLANK2___",
         "after the sand settles."
        ],
        "blanks": [
         {
          "answer": "filtration",
          "choices": [
           "sublimation",
           "filtration",
           "sieving"
          ]
         },
         {
          "answer": "decantation",
          "choices": [
           "evaporation",
           "distillation",
           "decantation"
          ]
         }
        ],
        "modelSentence": "Use filtration with filter paper to catch the sand, or let the sand settle and use decantation to pour off the water.",
        "scrambledWords": [
         "Use filtration with filter paper to catch the sand,",
         "or let the sand settle and use decantation to pour off the water."
        ],
        "modelAnswer": "Use filtration with filter paper to catch the sand, or let the sand settle and use decantation to pour off the water."
       },
       {
        "command": "CHOOSE AND EXPLAIN",
        "text": "Which method separates the dyes in a black ink, and why?",
        "requiredKeywords": [
         "chromatography",
         "affinities"
        ],
        "distractors": [
         "distillation",
         "magnet"
        ],
        "fillSentence": [
         "___BLANK1___",
         "separates the dyes because they have different",
         "___BLANK2___",
         "for the paper and solvent."
        ],
        "blanks": [
         {
          "answer": "Chromatography",
          "choices": [
           "Filtration",
           "Chromatography",
           "Evaporation"
          ]
         },
         {
          "answer": "affinities",
          "choices": [
           "colours",
           "masses",
           "affinities"
          ]
         }
        ],
        "modelSentence": "Chromatography separates the dyes because each one has a different affinity for the stationary phase and the mobile phase.",
        "scrambledWords": [
         "Chromatography separates the dyes because each one has a different affinity for the stationary phase and the mobile phase."
        ],
        "modelAnswer": "Chromatography separates the dyes because each one has a different affinity for the stationary phase and the mobile phase."
       }
      ]
     }
    }
   },
   "reactions": {
    "label": "Reactions",
    "concepts": {
     "chem-reactions": {
      "title": "Types of Reactions & Balancing",
      "emoji": "⚖️",
      "definition": "Five reaction types; to balance, change coefficients (big numbers in front), never subscripts.",
      "sketchPrompt": "Draw each reaction type with coloured blocks (e.g. A + B joining into AB).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Reactants",
         "x": 0.2,
         "y": 0.5
        },
        {
         "label": "Products",
         "x": 0.8,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ]
       ]
      },
      "sketchChecklist": [
       "reactants",
       "arrow",
       "products",
       "coefficient"
      ],
      "keywords": [
       "synthesis",
       "decomposition",
       "displacement",
       "combustion",
       "coefficient",
       "subscript"
      ],
      "distractors": [
       "subscripts"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a synthesis reaction?",
        "a": "Two or more simple substances combine to make one compound (A + B → AB)."
       },
       {
        "type": "KNOW",
        "q": "What is a decomposition reaction?",
        "a": "One compound breaks into two or more simpler products (AB → A + B)."
       },
       {
        "type": "KNOW",
        "q": "What does combustion produce?",
        "a": "Heat, light, carbon dioxide and water (a fuel reacting with oxygen)."
       },
       {
        "type": "WHY",
        "q": "Why must you never change the subscripts when balancing?",
        "a": "Changing a subscript changes the substance. Only change the coefficients."
       },
       {
        "type": "COMPARE",
        "q": "Compare single and double displacement.",
        "a": "Single: a more reactive element swaps places with another. Double: two compounds swap partners."
       },
       {
        "type": "EXPLAIN",
        "q": "Balance H₂ + O₂ → H₂O.",
        "a": "2H₂ + O₂ → 2H₂O."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain the three steps for balancing a chemical equation.",
       "requiredKeywords": [
        "word equation",
        "formulas",
        "coefficients"
       ],
       "distractors": [
        "subscripts"
       ],
       "fillSentence": [
        "Write the",
        "___BLANK1___",
        "equation, swap in the correct",
        "___BLANK2___",
        ", then add",
        "___BLANK3___",
        "until the atoms match."
       ],
       "blanks": [
        {
         "answer": "word",
         "choices": [
          "ionic",
          "balanced",
          "word"
         ]
        },
        {
         "answer": "formulas",
         "choices": [
          "formulas",
          "states",
          "colours"
         ]
        },
        {
         "answer": "coefficients",
         "choices": [
          "coefficients",
          "charges",
          "subscripts"
         ]
        }
       ],
       "modelSentence": "Write the word equation, substitute the correct chemical formulas, then add coefficients in front of the formulas until the atoms match on both sides. Never change subscripts.",
       "scrambledWords": [
        "Write the word equation,",
        "substitute the correct chemical formulas,",
        "then add coefficients in front of the formulas until the atoms match on both sides.",
        "Never change subscripts."
       ],
       "modelAnswer": "Write the word equation, substitute the correct chemical formulas, then add coefficients in front of the formulas until the atoms match on both sides. Never change subscripts."
      },
      "extraQuestions": [
       {
        "command": "IDENTIFY",
        "text": "Which type of reaction is AB → A + B?",
        "requiredKeywords": [
         "decomposition"
        ],
        "distractors": [
         "synthesis",
         "combustion"
        ],
        "fillSentence": [
         "AB → A + B is a",
         "___BLANK1___",
         "reaction."
        ],
        "blanks": [
         {
          "answer": "decomposition",
          "choices": [
           "decomposition",
           "combustion",
           "synthesis"
          ]
         }
        ],
        "modelSentence": "It is a decomposition reaction.",
        "scrambledWords": [
         "It is a decomposition reaction."
        ],
        "modelAnswer": "It is a decomposition reaction."
       },
       {
        "command": "BALANCE",
        "text": "Balance: Na + Cl₂ → NaCl.",
        "requiredKeywords": [
         "2Na",
         "Cl₂",
         "2NaCl"
        ],
        "distractors": [
         "Na₂",
         "NaCl₂"
        ],
        "fillSentence": [
         "2Na +",
         "___BLANK1___",
         "→",
         "___BLANK2___",
         "NaCl."
        ],
        "blanks": [
         {
          "answer": "Cl₂",
          "choices": [
           "Cl₂",
           "Cl",
           "Cl₃"
          ]
         },
         {
          "answer": "2",
          "choices": [
           "1",
           "3",
           "2"
          ]
         }
        ],
        "modelSentence": "2Na + Cl₂ → 2NaCl.",
        "scrambledWords": [
         "2Na + Cl₂ → 2NaCl."
        ],
        "modelAnswer": "2Na + Cl₂ → 2NaCl."
       }
      ]
     },
     "chem-salts": {
      "title": "Making Salts",
      "emoji": "🧂",
      "definition": "A salt can be made in four ways listed in the revision guide.",
      "sketchPrompt": "Draw four short word-equation strips with coloured arrows, one per method.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Acid",
         "x": 0.15,
         "y": 0.25
        },
        {
         "label": "Base/carbonate",
         "x": 0.15,
         "y": 0.75
        },
        {
         "label": "Salt",
         "x": 0.85,
         "y": 0.3
        },
        {
         "label": "Water",
         "x": 0.85,
         "y": 0.72
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         2
        ],
        [
         0,
         3
        ],
        [
         1,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "acid",
       "carbonate",
       "salt",
       "water",
       "carbon dioxide"
      ],
      "keywords": [
       "salt",
       "acid",
       "carbonate",
       "neutralisation",
       "metal halide",
       "hydroxide"
      ],
      "distractors": [
       "hydrogen",
       "oxygen"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Acid + metal carbonate → ?",
        "a": "Salt + water + carbon dioxide."
       },
       {
        "type": "KNOW",
        "q": "Acid + base → ?",
        "a": "Salt + water (neutralisation)."
       },
       {
        "type": "KNOW",
        "q": "Reactive metal + halogen → ?",
        "a": "A metal halide (a salt)."
       },
       {
        "type": "WHY",
        "q": "Why do bubbles appear when acid is added to a carbonate?",
        "a": "Carbon dioxide gas is produced."
       },
       {
        "type": "COMPARE",
        "q": "Compare acid + carbonate with acid + base.",
        "a": "Both make a salt and water. The carbonate reaction also gives carbon dioxide."
       },
       {
        "type": "EXPLAIN",
        "q": "What do sodium and chlorine make?",
        "a": "Sodium chloride (a metal halide, a salt)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why bubbles appear when acid reacts with a metal carbonate.",
       "requiredKeywords": [
        "carbon dioxide",
        "gas"
       ],
       "distractors": [
        "hydrogen",
        "oxygen"
       ],
       "fillSentence": [
        "The reaction makes",
        "___BLANK1___",
        "gas, which appears as",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "carbon dioxide",
         "choices": [
          "carbon dioxide",
          "oxygen",
          "chlorine"
         ]
        },
        {
         "answer": "bubbles",
         "choices": [
          "bubbles",
          "crystals",
          "liquid"
         ]
        }
       ],
       "modelSentence": "The reaction produces carbon dioxide gas, which appears as bubbles.",
       "scrambledWords": [
        "The reaction produces carbon dioxide gas, which appears as bubbles."
       ],
       "modelAnswer": "The reaction produces carbon dioxide gas, which appears as bubbles."
      },
      "extraQuestions": [
       {
        "command": "WRITE",
        "text": "Write the word equation for neutralisation.",
        "requiredKeywords": [
         "acid",
         "base",
         "salt",
         "water"
        ],
        "distractors": [
         "carbon dioxide",
         "hydrogen"
        ],
        "fillSentence": [
         "___BLANK1___",
         "+ base →",
         "___BLANK2___",
         "+",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "acid",
          "choices": [
           "water",
           "acid",
           "salt"
          ]
         },
         {
          "answer": "salt",
          "choices": [
           "metal",
           "acid",
           "salt"
          ]
         },
         {
          "answer": "water",
          "choices": [
           "water",
           "hydrogen",
           "oxygen"
          ]
         }
        ],
        "modelSentence": "Acid + base → salt + water.",
        "scrambledWords": [
         "Acid + base → salt + water."
        ],
        "modelAnswer": "Acid + base → salt + water."
       },
       {
        "command": "PREDICT",
        "text": "Predict the products of potassium + water.",
        "requiredKeywords": [
         "potassium hydroxide",
         "hydrogen"
        ],
        "distractors": [
         "potassium chloride",
         "oxygen"
        ],
        "fillSentence": [
         "Potassium + water →",
         "___BLANK1___",
         "hydroxide +",
         "___BLANK2___",
         "gas."
        ],
        "blanks": [
         {
          "answer": "potassium",
          "choices": [
           "potassium",
           "calcium",
           "sodium"
          ]
         },
         {
          "answer": "hydrogen",
          "choices": [
           "hydrogen",
           "oxygen",
           "chlorine"
          ]
         }
        ],
        "modelSentence": "Potassium + water → potassium hydroxide + hydrogen gas.",
        "scrambledWords": [
         "Potassium + water → potassium hydroxide + hydrogen gas."
        ],
        "modelAnswer": "Potassium + water → potassium hydroxide + hydrogen gas."
       }
      ]
     },
     "chem-rates": {
      "title": "Speeding Up Reactions",
      "emoji": "⏱️",
      "definition": "Four factors increase the rate of a reaction by making particles collide more often or with more energy.",
      "sketchPrompt": "Draw two beakers of particles: few particles vs many particles (concentration), and a big lump vs crushed pieces (surface area).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Surface area",
         "x": 0.18,
         "y": 0.14
        },
        {
         "label": "Temperature",
         "x": 0.18,
         "y": 0.38
        },
        {
         "label": "Concentration",
         "x": 0.18,
         "y": 0.62
        },
        {
         "label": "Catalyst",
         "x": 0.18,
         "y": 0.86
        },
        {
         "label": "Faster",
         "x": 0.82,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         4
        ],
        [
         1,
         4
        ],
        [
         2,
         4
        ],
        [
         3,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "low concentration",
       "high concentration",
       "large lump",
       "crushed pieces",
       "more collisions"
      ],
      "keywords": [
       "surface area",
       "temperature",
       "concentration",
       "catalyst",
       "collisions",
       "gas volume",
       "mass loss"
      ],
      "distractors": [
       "boiling point",
       "filter"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Name the four factors that increase reaction rate.",
        "a": "Surface area, temperature, concentration, catalyst."
       },
       {
        "type": "KNOW",
        "q": "Is a catalyst used up in the reaction?",
        "a": "No. It lowers the energy needed and is not consumed."
       },
       {
        "type": "WHY",
        "q": "Why does crushing a solid speed up a reaction?",
        "a": "More surface area is exposed, so there are more collisions."
       },
       {
        "type": "WHY",
        "q": "Why does heating speed up a reaction?",
        "a": "Particles gain kinetic energy, so collisions are faster and more energetic."
       },
       {
        "type": "COMPARE",
        "q": "Compare higher concentration and larger surface area.",
        "a": "Higher concentration packs more particles into the same volume. Larger surface area exposes more of a solid. Both increase collisions."
       },
       {
        "type": "EXPLAIN",
        "q": "How can you monitor the rate of a reaction that gives off gas?",
        "a": "Measure the volume of gas produced (or the mass lost) over time."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why crushing a solid makes a reaction faster.",
       "requiredKeywords": [
        "surface area",
        "collisions"
       ],
       "distractors": [
        "boiling point",
        "filter"
       ],
       "fillSentence": [
        "Crushing gives a larger",
        "___BLANK1___",
        "area, so there are more",
        "___BLANK2___",
        "between particles."
       ],
       "blanks": [
        {
         "answer": "surface",
         "choices": [
          "mass",
          "volume",
          "surface"
         ]
        },
        {
         "answer": "collisions",
         "choices": [
          "bonds",
          "filters",
          "collisions"
         ]
        }
       ],
       "modelSentence": "Crushing exposes more surface area, so there are more collisions between particles and the reaction is faster.",
       "scrambledWords": [
        "Crushing exposes more surface area,",
        "so there are more collisions between particles and the reaction is faster."
       ],
       "modelAnswer": "Crushing exposes more surface area, so there are more collisions between particles and the reaction is faster."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State four factors that increase the rate of a reaction.",
        "requiredKeywords": [
         "surface area",
         "temperature",
         "concentration",
         "catalyst"
        ],
        "distractors": [
         "pressure of air",
         "colour"
        ],
        "fillSentence": [
         "The four factors are surface area,",
         "___BLANK1___",
         ",",
         "___BLANK2___",
         "and",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "temperature",
          "choices": [
           "pressure",
           "temperature",
           "colour"
          ]
         },
         {
          "answer": "concentration",
          "choices": [
           "concentration",
           "mass",
           "volume"
          ]
         },
         {
          "answer": "catalyst",
          "choices": [
           "catalyst",
           "solvent",
           "filter"
          ]
         }
        ],
        "modelSentence": "Surface area, temperature, concentration and catalysts increase the rate of reaction.",
        "scrambledWords": [
         "Surface area, temperature, concentration and catalysts increase the rate of reaction."
        ],
        "modelAnswer": "Surface area, temperature, concentration and catalysts increase the rate of reaction."
       },
       {
        "command": "SUGGEST",
        "text": "A reaction gives off a gas. Suggest two ways to monitor its rate.",
        "requiredKeywords": [
         "gas volume",
         "mass lost"
        ],
        "distractors": [
         "colour",
         "temperature of room"
        ],
        "fillSentence": [
         "Measure the",
         "___BLANK1___",
         "of gas collected, or the",
         "___BLANK2___",
         "lost, over time."
        ],
        "blanks": [
         {
          "answer": "volume",
          "choices": [
           "volume",
           "density",
           "colour"
          ]
         },
         {
          "answer": "mass",
          "choices": [
           "height",
           "mass",
           "time"
          ]
         }
        ],
        "modelSentence": "Measure the volume of gas collected or the mass lost over time.",
        "scrambledWords": [
         "Measure the volume of gas collected or the mass lost over time."
        ],
        "modelAnswer": "Measure the volume of gas collected or the mass lost over time."
       }
      ]
     },
     "chem-displacement": {
      "title": "Single & Double Displacement",
      "emoji": "🔄",
      "definition": "Single displacement (replacement): one element replaces another in a compound, A + BC → AC + B, for example Zn + 2HCl → ZnCl₂ + H₂. Double displacement: two compounds swap partners, AB + CD → AD + CB, for example AgNO₃ + NaCl → AgCl + NaNO₃. A precipitate is shown with ↓ and a gas with ↑.",
      "sketchPrompt": "Draw single displacement as coloured circles A + BC → AC + B, then double displacement AB + CD → AD + CB with swap arrows.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "A + BC",
         "x": 0.15,
         "y": 0.25
        },
        {
         "label": "AC + B",
         "x": 0.85,
         "y": 0.25
        },
        {
         "label": "AB + CD",
         "x": 0.15,
         "y": 0.75
        },
        {
         "label": "AD + CB",
         "x": 0.85,
         "y": 0.75
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "circles for atoms",
       "single: one swaps",
       "double: two swap",
       "arrows",
       "labels A B C D"
      ],
      "keywords": [
       "single displacement",
       "double displacement",
       "replaces",
       "swap",
       "cations",
       "anions",
       "reactivity"
      ],
      "distractors": [
       "decomposition",
       "combustion"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a single displacement reaction?",
        "a": "One element replaces another element in a compound: A + BC → AC + B."
       },
       {
        "type": "KNOW",
        "q": "What is a double displacement reaction?",
        "a": "The cations and anions of two compounds switch places: AB + CD → AD + CB."
       },
       {
        "type": "IDENTIFY",
        "q": "Which type is Zn + 2HCl → ZnCl₂ + H₂?",
        "a": "Single displacement: zinc replaces hydrogen."
       },
       {
        "type": "IDENTIFY",
        "q": "Which type is AgNO₃ + NaCl → AgCl + NaNO₃?",
        "a": "Double displacement: the partners swap."
       },
       {
        "type": "IDENTIFY",
        "q": "Which type is Cl₂ + 2NaBr → 2NaCl + Br₂?",
        "a": "Single displacement: chlorine replaces bromine."
       },
       {
        "type": "COMPARE",
        "q": "What is the difference between single and double displacement?",
        "a": "Single: one element swaps into a compound. Double: two compounds swap partners."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain the difference between single and double displacement reactions.",
       "requiredKeywords": [
        "single",
        "element",
        "double",
        "swap"
       ],
       "distractors": [
        "synthesis",
        "combustion"
       ],
       "fillSentence": [
        "In a",
        "___BLANK1___",
        "displacement one",
        "___BLANK2___",
        "replaces another. In a",
        "___BLANK3___",
        "displacement two compounds",
        "___BLANK4___",
        "partners."
       ],
       "blanks": [
        {
         "answer": "single",
         "choices": [
          "double",
          "single",
          "triple"
         ]
        },
        {
         "answer": "element",
         "choices": [
          "compound",
          "gas",
          "element"
         ]
        },
        {
         "answer": "double",
         "choices": [
          "double",
          "single",
          "simple"
         ]
        },
        {
         "answer": "swap",
         "choices": [
          "combine",
          "swap",
          "burn"
         ]
        }
       ],
       "modelSentence": "In a single displacement one element replaces another element in a compound. In a double displacement two compounds swap partners.",
       "scrambledWords": [
        "In a single displacement one element replaces another element in a compound.",
        "In a double displacement two compounds swap partners."
       ],
       "modelAnswer": "In a single displacement one element replaces another element in a compound. In a double displacement two compounds swap partners."
      },
      "extraQuestions": [
       {
        "command": "IDENTIFY",
        "text": "Which type of reaction is Mg + Cu(NO₃)₂ → Mg(NO₃)₂ + Cu?",
        "requiredKeywords": [
         "single displacement"
        ],
        "distractors": [
         "double displacement",
         "synthesis"
        ],
        "fillSentence": [
         "It is a",
         "___BLANK1___",
         "reaction."
        ],
        "blanks": [
         {
          "answer": "single displacement",
          "choices": [
           "double displacement",
           "single displacement",
           "combustion"
          ]
         }
        ],
        "modelSentence": "It is a single displacement reaction because magnesium replaces copper.",
        "scrambledWords": [
         "It is a single displacement reaction because magnesium replaces copper."
        ],
        "modelAnswer": "It is a single displacement reaction because magnesium replaces copper."
       },
       {
        "command": "IDENTIFY",
        "text": "Which type of reaction is HCl + NaOH → NaCl + H₂O?",
        "requiredKeywords": [
         "double displacement",
         "neutralisation"
        ],
        "distractors": [
         "synthesis",
         "single displacement"
        ],
        "fillSentence": [
         "It is a",
         "___BLANK1___",
         "reaction, also called",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "double displacement",
          "choices": [
           "single displacement",
           "double displacement",
           "decomposition"
          ]
         },
         {
          "answer": "neutralisation",
          "choices": [
           "combustion",
           "synthesis",
           "neutralisation"
          ]
         }
        ],
        "modelSentence": "It is a double displacement reaction because the partners swap. It is also neutralisation.",
        "scrambledWords": [
         "It is a double displacement reaction because the partners swap.",
         "It is also neutralisation."
        ],
        "modelAnswer": "It is a double displacement reaction because the partners swap. It is also neutralisation."
       }
      ]
     },
     "chem-combustion-types": {
      "title": "Combustion & Spotting Reaction Types",
      "emoji": "🔥",
      "definition": "Combustion is a fuel reacting with oxygen to give oxidised products and heat. A hydrocarbon + oxygen → carbon dioxide + water + heat, for example CH₄ + 2O₂ → CO₂ + 2H₂O. To name a reaction, look at the shape: A + B → AB synthesis; AB → A + B decomposition; hydrocarbon + O₂ → CO₂ + H₂O combustion; A + BC → AC + B single displacement; AB + CD → AD + CB double displacement.",
      "sketchPrompt": "Draw five rows, one per reaction type, with coloured circles showing the pattern. Add the combustion row with fire.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Synthesis A+B→AB",
         "x": 0.5,
         "y": 0.1
        },
        {
         "label": "Decomposition AB→A+B",
         "x": 0.5,
         "y": 0.3
        },
        {
         "label": "Combustion",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Single displacement",
         "x": 0.5,
         "y": 0.7
        },
        {
         "label": "Double displacement",
         "x": 0.5,
         "y": 0.9
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "five rows",
       "circles for each pattern",
       "arrows",
       "names in each row"
      ],
      "keywords": [
       "combustion",
       "hydrocarbon",
       "oxygen",
       "carbon dioxide",
       "water",
       "synthesis",
       "decomposition"
      ],
      "distractors": [
       "hydrogen",
       "nitrogen"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What does combustion of a hydrocarbon produce?",
        "a": "Carbon dioxide, water and heat."
       },
       {
        "type": "KNOW",
        "q": "Write the word equation for combustion of a hydrocarbon.",
        "a": "Hydrocarbon + oxygen → carbon dioxide + water + heat."
       },
       {
        "type": "IDENTIFY",
        "q": "Which type is 3H₂ + N₂ → 2NH₃?",
        "a": "Synthesis: two substances combine into one."
       },
       {
        "type": "IDENTIFY",
        "q": "Which type is 2H₂O → 2H₂ + O₂?",
        "a": "Decomposition: one compound breaks into simpler substances."
       },
       {
        "type": "IDENTIFY",
        "q": "Which type is C₃H₈ + 5O₂ → 3CO₂ + 4H₂O?",
        "a": "Combustion: a hydrocarbon burns in oxygen."
       },
       {
        "type": "EXPLAIN",
        "q": "Balance CH₄ + O₂ → CO₂ + H₂O.",
        "a": "CH₄ + 2O₂ → CO₂ + 2H₂O."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how you know that CH₄ + 2O₂ → CO₂ + 2H₂O is combustion.",
       "requiredKeywords": [
        "hydrocarbon",
        "oxygen",
        "carbon dioxide",
        "water"
       ],
       "distractors": [
        "synthesis",
        "displacement"
       ],
       "fillSentence": [
        "It is combustion because a",
        "___BLANK1___",
        "reacts with",
        "___BLANK2___",
        "to make",
        "___BLANK3___",
        "and",
        "___BLANK4___",
        "."
       ],
       "blanks": [
        {
         "answer": "hydrocarbon",
         "choices": [
          "metal",
          "hydrocarbon",
          "salt"
         ]
        },
        {
         "answer": "oxygen",
         "choices": [
          "hydrogen",
          "nitrogen",
          "oxygen"
         ]
        },
        {
         "answer": "carbon dioxide",
         "choices": [
          "carbon dioxide",
          "chlorine",
          "ammonia"
         ]
        },
        {
         "answer": "water",
         "choices": [
          "salt",
          "water",
          "acid"
         ]
        }
       ],
       "modelSentence": "It is combustion because a hydrocarbon (methane) reacts with oxygen to make carbon dioxide and water, releasing heat.",
       "scrambledWords": [
        "It is combustion because a hydrocarbon (methane) reacts with oxygen to make carbon dioxide and water,",
        "releasing heat."
       ],
       "modelAnswer": "It is combustion because a hydrocarbon (methane) reacts with oxygen to make carbon dioxide and water, releasing heat."
      },
      "extraQuestions": [
       {
        "command": "IDENTIFY",
        "text": "Name the type of reaction: 2Na + Cl₂ → 2NaCl.",
        "requiredKeywords": [
         "synthesis"
        ],
        "distractors": [
         "decomposition",
         "combustion"
        ],
        "fillSentence": [
         "It is a",
         "___BLANK1___",
         "reaction because two substances join to make",
         "___BLANK2___",
         "product."
        ],
        "blanks": [
         {
          "answer": "synthesis",
          "choices": [
           "decomposition",
           "synthesis",
           "combustion"
          ]
         },
         {
          "answer": "one",
          "choices": [
           "two",
           "three",
           "one"
          ]
         }
        ],
        "modelSentence": "It is a synthesis reaction because sodium and chlorine join to make one compound, sodium chloride.",
        "scrambledWords": [
         "It is a synthesis reaction because sodium and chlorine join to make one compound,",
         "sodium chloride."
        ],
        "modelAnswer": "It is a synthesis reaction because sodium and chlorine join to make one compound, sodium chloride."
       },
       {
        "command": "IDENTIFY",
        "text": "Name the type of reaction: H₂CO₃ → CO₂ + H₂O.",
        "requiredKeywords": [
         "decomposition"
        ],
        "distractors": [
         "synthesis",
         "combustion"
        ],
        "fillSentence": [
         "It is a",
         "___BLANK1___",
         "reaction because one compound breaks into",
         "___BLANK2___",
         "products."
        ],
        "blanks": [
         {
          "answer": "decomposition",
          "choices": [
           "synthesis",
           "decomposition",
           "displacement"
          ]
         },
         {
          "answer": "two",
          "choices": [
           "one",
           "no",
           "two"
          ]
         }
        ],
        "modelSentence": "It is a decomposition reaction because one compound, carbonic acid, breaks down into carbon dioxide and water.",
        "scrambledWords": [
         "It is a decomposition reaction because one compound,",
         "carbonic acid, breaks down into carbon dioxide and water."
        ],
        "modelAnswer": "It is a decomposition reaction because one compound, carbonic acid, breaks down into carbon dioxide and water."
       }
      ]
     }
    }
   },
   "acids-bases": {
    "label": "Acids, Bases & Indicators",
    "concepts": {
     "chem-acids": {
      "title": "Acids",
      "emoji": "🍋",
      "definition": "An acid is a solution with an excess of H⁺ ions. The more H⁺ ions, the more acidic the solution. Acids taste sour, conduct electricity, are corrosive, some react strongly with metals, and they turn blue litmus paper red.",
      "sketchPrompt": "Draw a beaker labelled Acid with H⁺ ions inside. Add a blue litmus strip turning red, and four everyday acids around it (lemon, vinegar, fizzy drink, tea).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Acid (H⁺)",
         "x": 0.5,
         "y": 0.45
        },
        {
         "label": "Blue litmus → red",
         "x": 0.82,
         "y": 0.2
        },
        {
         "label": "Lemon: citric",
         "x": 0.15,
         "y": 0.2
        },
        {
         "label": "Vinegar: ethanoic",
         "x": 0.15,
         "y": 0.8
        },
        {
         "label": "Fizzy drink: carbonic",
         "x": 0.85,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         1
        ]
       ]
      },
      "sketchChecklist": [
       "beaker",
       "H⁺ ions",
       "blue litmus turns red",
       "sour",
       "everyday acids"
      ],
      "keywords": [
       "acid",
       "H⁺ ions",
       "sour",
       "corrosive",
       "conduct electricity",
       "blue litmus",
       "red"
      ],
      "distractors": [
       "OH⁻ ions",
       "slippery"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is an acid?",
        "a": "A solution with an excess of H⁺ ions."
       },
       {
        "type": "KNOW",
        "q": "What does an acid do to blue litmus paper?",
        "a": "It turns the blue litmus paper red."
       },
       {
        "type": "IDENTIFY",
        "q": "Name the acid in vinegar, in lemons and in vitamin C.",
        "a": "Ethanoic (acetic) acid, citric acid and ascorbic acid."
       },
       {
        "type": "IDENTIFY",
        "q": "Give two uses of acids.",
        "a": "Sulfuric acid makes fertilisers, steel, paints and plastics. Sulfuric acid is also in car batteries."
       },
       {
        "type": "WHY",
        "q": "Why are acids called corrosive?",
        "a": "They break down certain substances. Many acids can corrode fabric, skin and paper."
       },
       {
        "type": "COMPARE",
        "q": "How does a very acidic solution differ from a weakly acidic one?",
        "a": "It has more H⁺ ions: the more H⁺ ions, the more acidic the solution."
       }
      ],
      "question": {
       "command": "LIST",
       "text": "State three properties of an acid.",
       "requiredKeywords": [
        "sour",
        "corrosive",
        "conduct electricity"
       ],
       "distractors": [
        "slippery",
        "bitter"
       ],
       "fillSentence": [
        "An acid tastes",
        "___BLANK1___",
        ", is",
        "___BLANK2___",
        "and can",
        "___BLANK3___",
        "electricity."
       ],
       "blanks": [
        {
         "answer": "sour",
         "choices": [
          "bitter",
          "sour",
          "sweet"
         ]
        },
        {
         "answer": "corrosive",
         "choices": [
          "slippery",
          "neutral",
          "corrosive"
         ]
        },
        {
         "answer": "conduct",
         "choices": [
          "conduct",
          "insulate",
          "block"
         ]
        }
       ],
       "modelSentence": "An acid tastes sour, is corrosive and can conduct electricity. It also turns blue litmus paper red.",
       "scrambledWords": [
        "An acid tastes sour, is corrosive and can conduct electricity.",
        "It also turns blue litmus paper red."
       ],
       "modelAnswer": "An acid tastes sour, is corrosive and can conduct electricity. It also turns blue litmus paper red."
      },
      "extraQuestions": [
       {
        "command": "DEFINE",
        "text": "What ion is found in excess in an acid?",
        "requiredKeywords": [
         "H⁺ ions"
        ],
        "distractors": [
         "OH⁻ ions"
        ],
        "fillSentence": [
         "An acid has an excess of",
         "___BLANK1___",
         "ions."
        ],
        "blanks": [
         {
          "answer": "H⁺",
          "choices": [
           "OH⁻",
           "H⁺",
           "Na⁺"
          ]
         }
        ],
        "modelSentence": "An acid is a solution that has an excess of H⁺ ions.",
        "scrambledWords": [
         "An acid is a solution that has an excess of H⁺ ions."
        ],
        "modelAnswer": "An acid is a solution that has an excess of H⁺ ions."
       },
       {
        "command": "DESCRIBE",
        "text": "Describe what happens to blue litmus paper in an acid.",
        "requiredKeywords": [
         "blue litmus",
         "red"
        ],
        "distractors": [
         "blue",
         "green"
        ],
        "fillSentence": [
         "Blue litmus paper turns",
         "___BLANK1___",
         "in an acid."
        ],
        "blanks": [
         {
          "answer": "red",
          "choices": [
           "blue",
           "red",
           "green"
          ]
         }
        ],
        "modelSentence": "Blue litmus paper turns red in an acid.",
        "scrambledWords": [
         "Blue litmus paper turns red in an acid."
        ],
        "modelAnswer": "Blue litmus paper turns red in an acid."
       }
      ]
     },
     "chem-bases": {
      "title": "Bases & Alkalis",
      "emoji": "🧼",
      "definition": "A base is a solution with an excess of OH⁻ ions. Another word for base is alkali. Bases can accept hydrogen ions. They feel slippery, taste bitter, are corrosive, can conduct electricity, do not react with metals, and turn red litmus paper blue.",
      "sketchPrompt": "Draw a beaker labelled Base with OH⁻ ions inside. Add a red litmus strip turning blue and four everyday bases (soap, ammonia, oven cleaner, baking soda).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Base (OH⁻)",
         "x": 0.5,
         "y": 0.45
        },
        {
         "label": "Red litmus → blue",
         "x": 0.82,
         "y": 0.2
        },
        {
         "label": "Soap",
         "x": 0.15,
         "y": 0.2
        },
        {
         "label": "Ammonia",
         "x": 0.15,
         "y": 0.8
        },
        {
         "label": "Oven cleaner",
         "x": 0.85,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         1
        ]
       ]
      },
      "sketchChecklist": [
       "beaker",
       "OH⁻ ions",
       "red litmus turns blue",
       "slippery",
       "everyday bases"
      ],
      "keywords": [
       "base",
       "alkali",
       "OH⁻ ions",
       "slippery",
       "bitter",
       "red litmus",
       "blue"
      ],
      "distractors": [
       "H⁺ ions",
       "sour"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a base?",
        "a": "A solution with an excess of OH⁻ ions. Another word for base is alkali."
       },
       {
        "type": "KNOW",
        "q": "What does a base do to red litmus paper?",
        "a": "It turns the red litmus paper blue."
       },
       {
        "type": "KNOW",
        "q": "What can a base accept?",
        "a": "Hydrogen ions (H⁺)."
       },
       {
        "type": "IDENTIFY",
        "q": "Give three everyday products that contain bases.",
        "a": "Soap, ammonia and oven cleaner (also chalk and baking soda)."
       },
       {
        "type": "WHY",
        "q": "Why are bases useful in cleaning products?",
        "a": "The OH⁻ ions interact strongly with dirt and grease."
       },
       {
        "type": "COMPARE",
        "q": "Compare acids and bases in taste and feel.",
        "a": "Acids taste sour. Bases taste bitter and feel slippery."
       }
      ],
      "question": {
       "command": "LIST",
       "text": "State three properties of a base.",
       "requiredKeywords": [
        "slippery",
        "bitter",
        "corrosive"
       ],
       "distractors": [
        "sour",
        "H⁺ ions"
       ],
       "fillSentence": [
        "A base feels",
        "___BLANK1___",
        ", tastes",
        "___BLANK2___",
        "and is",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "slippery",
         "choices": [
          "sticky",
          "slippery",
          "dry"
         ]
        },
        {
         "answer": "bitter",
         "choices": [
          "sour",
          "sweet",
          "bitter"
         ]
        },
        {
         "answer": "corrosive",
         "choices": [
          "corrosive",
          "harmless",
          "sour"
         ]
        }
       ],
       "modelSentence": "A base feels slippery, tastes bitter and is corrosive. It also turns red litmus paper blue.",
       "scrambledWords": [
        "A base feels slippery, tastes bitter and is corrosive.",
        "It also turns red litmus paper blue."
       ],
       "modelAnswer": "A base feels slippery, tastes bitter and is corrosive. It also turns red litmus paper blue."
      },
      "extraQuestions": [
       {
        "command": "DEFINE",
        "text": "What ion is found in excess in a base?",
        "requiredKeywords": [
         "OH⁻ ions"
        ],
        "distractors": [
         "H⁺ ions"
        ],
        "fillSentence": [
         "A base has an excess of",
         "___BLANK1___",
         "ions."
        ],
        "blanks": [
         {
          "answer": "OH⁻",
          "choices": [
           "H⁺",
           "OH⁻",
           "Cl⁻"
          ]
         }
        ],
        "modelSentence": "A base is a solution that has an excess of OH⁻ ions.",
        "scrambledWords": [
         "A base is a solution that has an excess of OH⁻ ions."
        ],
        "modelAnswer": "A base is a solution that has an excess of OH⁻ ions."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why bases are used in cleaning products.",
        "requiredKeywords": [
         "OH⁻ ions",
         "dirt",
         "grease"
        ],
        "distractors": [
         "H⁺ ions",
         "sour"
        ],
        "fillSentence": [
         "The",
         "___BLANK1___",
         "ions interact strongly with",
         "___BLANK2___",
         "and grease."
        ],
        "blanks": [
         {
          "answer": "OH⁻",
          "choices": [
           "H⁺",
           "OH⁻",
           "Na⁺"
          ]
         },
         {
          "answer": "dirt",
          "choices": [
           "water",
           "air",
           "dirt"
          ]
         }
        ],
        "modelSentence": "The OH⁻ ions in bases interact strongly with dirt and grease, so they help clean.",
        "scrambledWords": [
         "The OH⁻ ions in bases interact strongly with dirt and grease,",
         "so they help clean."
        ],
        "modelAnswer": "The OH⁻ ions in bases interact strongly with dirt and grease, so they help clean."
       }
      ]
     },
     "chem-ph-scale": {
      "title": "The pH Scale",
      "emoji": "🌈",
      "definition": "pH measures how acidic or basic a solution is. The scale runs from 0 to 14. Below 7 is acidic, 7 is neutral (pure water), above 7 is basic. pH 0 is very acidic and pH 14 is very basic. A change of 1 pH unit is a tenfold change in acidity.",
      "sketchPrompt": "Draw a pH number line 0 to 14, coloured red to purple. Mark acidic, neutral (7) and basic. Add lemon, water and soap on the line.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "0 very acidic",
         "x": 0.1,
         "y": 0.5
        },
        {
         "label": "7 neutral",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "14 very basic",
         "x": 0.9,
         "y": 0.5
        },
        {
         "label": "Lemon",
         "x": 0.15,
         "y": 0.2
        },
        {
         "label": "Water",
         "x": 0.5,
         "y": 0.2
        },
        {
         "label": "Soap",
         "x": 0.8,
         "y": 0.2
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "numbers 0 to 14",
       "acidic below 7",
       "neutral 7",
       "basic above 7",
       "colour gradient",
       "examples"
      ],
      "keywords": [
       "pH",
       "0 to 14",
       "acidic",
       "neutral",
       "basic",
       "7",
       "tenfold"
      ],
      "distractors": [
       "twofold",
       "15"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What does pH measure?",
        "a": "How acidic or basic a solution is."
       },
       {
        "type": "KNOW",
        "q": "What is the range of the pH scale?",
        "a": "0 to 14."
       },
       {
        "type": "IDENTIFY",
        "q": "What pH is neutral? Give an example.",
        "a": "pH 7, such as pure water."
       },
       {
        "type": "COMPARE",
        "q": "Compare pH 1 and pH 2.",
        "a": "pH 1 is ten times more acidic than pH 2. It is not twice as acidic."
       },
       {
        "type": "IDENTIFY",
        "q": "Put these in order from most acidic to most basic: soap, lemon, water.",
        "a": "Lemon (about 2), water (7), soap (about 10)."
       },
       {
        "type": "EXPLAIN",
        "q": "Solution A has pH 3 and solution B has pH 5. How many times more acidic is A?",
        "a": "Each pH unit is ten times, so 10 × 10 = 100 times more acidic."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain what pH 3, pH 7 and pH 11 tell you.",
       "requiredKeywords": [
        "acidic",
        "neutral",
        "basic"
       ],
       "distractors": [
        "0 to 14",
        "tenfold"
       ],
       "fillSentence": [
        "pH 3 is",
        "___BLANK1___",
        ", pH 7 is",
        "___BLANK2___",
        "and pH 11 is",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "acidic",
         "choices": [
          "basic",
          "acidic",
          "neutral"
         ]
        },
        {
         "answer": "neutral",
         "choices": [
          "acidic",
          "basic",
          "neutral"
         ]
        },
        {
         "answer": "basic",
         "choices": [
          "basic",
          "acidic",
          "neutral"
         ]
        }
       ],
       "modelSentence": "pH 3 is acidic because it is below 7, pH 7 is neutral, and pH 11 is basic because it is above 7.",
       "scrambledWords": [
        "pH 3 is acidic because it is below 7,",
        "pH 7 is neutral, and pH 11 is basic because it is above 7."
       ],
       "modelAnswer": "pH 3 is acidic because it is below 7, pH 7 is neutral, and pH 11 is basic because it is above 7."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State how acidity changes for each 1 unit change in pH.",
        "requiredKeywords": [
         "tenfold",
         "tenfold"
        ],
        "distractors": [
         "twice",
         "half"
        ],
        "fillSentence": [
         "A change of 1 pH unit is a",
         "___BLANK1___",
         "change in acidity."
        ],
        "blanks": [
         {
          "answer": "tenfold",
          "choices": [
           "twofold",
           "tenfold",
           "small"
          ]
         }
        ],
        "modelSentence": "A change of 1 pH unit represents a tenfold change in acidity.",
        "scrambledWords": [
         "A change of 1 pH unit represents a tenfold change in acidity."
        ],
        "modelAnswer": "A change of 1 pH unit represents a tenfold change in acidity."
       },
       {
        "command": "EXPLAIN",
        "text": "A solution has pH 1 and another has pH 2. Compare how acidic they are.",
        "requiredKeywords": [
         "ten times",
         "more acidic",
         "pH 1"
        ],
        "distractors": [
         "twice",
         "less acidic"
        ],
        "fillSentence": [
         "The solution with pH 1 is",
         "___BLANK1___",
         "more acidic than pH 2."
        ],
        "blanks": [
         {
          "answer": "ten times",
          "choices": [
           "twice",
           "ten times",
           "half"
          ]
         }
        ],
        "modelSentence": "The solution with pH 1 is ten times more acidic than the solution with pH 2, not twice as acidic.",
        "scrambledWords": [
         "The solution with pH 1 is ten times more acidic than the solution with pH 2,",
         "not twice as acidic."
        ],
        "modelAnswer": "The solution with pH 1 is ten times more acidic than the solution with pH 2, not twice as acidic."
       }
      ]
     },
     "chem-indicators": {
      "title": "Indicators & Colours",
      "emoji": "🧪",
      "definition": "An indicator changes colour depending on the pH. Litmus: red in acid, blue in base. Methyl orange: red-orange in acid, yellow in neutral and base. Phenolphthalein: colourless in acid and neutral, pink in base. Bromothymol blue: yellow at pH 4, blue at pH 10. Universal indicator: red (very acidic) to green (neutral) to purple (very basic).",
      "sketchPrompt": "Draw three beakers (acid, neutral, base) and colour each one for litmus, methyl orange and phenolphthalein. Add a universal indicator colour strip.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Acid",
         "x": 0.2,
         "y": 0.3
        },
        {
         "label": "Neutral",
         "x": 0.5,
         "y": 0.3
        },
        {
         "label": "Base",
         "x": 0.8,
         "y": 0.3
        },
        {
         "label": "Universal strip",
         "x": 0.5,
         "y": 0.8
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "three beakers",
       "litmus colours",
       "methyl orange colours",
       "phenolphthalein colours",
       "universal indicator strip"
      ],
      "keywords": [
       "indicator",
       "litmus",
       "methyl orange",
       "phenolphthalein",
       "universal indicator",
       "bromothymol blue",
       "pink"
      ],
      "distractors": [
       "filter paper",
       "solvent"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is an indicator?",
        "a": "A substance that changes colour depending on whether a solution is acidic, neutral or basic."
       },
       {
        "type": "IDENTIFY",
        "q": "What colour is phenolphthalein in a base? In an acid?",
        "a": "Pink in a base. Colourless in an acid (and in neutral)."
       },
       {
        "type": "IDENTIFY",
        "q": "What colour is methyl orange in acid, neutral and base?",
        "a": "Red-orange in acid. Yellow in neutral and in base."
       },
       {
        "type": "COMPARE",
        "q": "Compare litmus in an acid and in a base.",
        "a": "Blue litmus turns red in an acid. Red litmus turns blue in a base."
       },
       {
        "type": "IDENTIFY",
        "q": "What colour is universal indicator at pH 7?",
        "a": "Green. Red is very acidic and purple is very basic."
       },
       {
        "type": "WHY",
        "q": "Why is universal indicator more useful than litmus?",
        "a": "It shows a different colour for each pH, so you can tell how acidic or basic, not just which."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how you could use litmus paper to tell an acid from a base.",
       "requiredKeywords": [
        "blue litmus",
        "red",
        "red litmus"
       ],
       "distractors": [
        "pink",
        "yellow"
       ],
       "fillSentence": [
        "An acid turns blue litmus",
        "___BLANK1___",
        ". A base turns red litmus",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "red",
         "choices": [
          "blue",
          "red",
          "pink"
         ]
        },
        {
         "answer": "blue",
         "choices": [
          "red",
          "yellow",
          "blue"
         ]
        }
       ],
       "modelSentence": "An acid turns blue litmus paper red. A base turns red litmus paper blue. A neutral solution changes neither.",
       "scrambledWords": [
        "An acid turns blue litmus paper red.",
        "A base turns red litmus paper blue.",
        "A neutral solution changes neither."
       ],
       "modelAnswer": "An acid turns blue litmus paper red. A base turns red litmus paper blue. A neutral solution changes neither."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State the colour of phenolphthalein in a base.",
        "requiredKeywords": [
         "pink"
        ],
        "distractors": [
         "yellow",
         "red"
        ],
        "fillSentence": [
         "Phenolphthalein turns",
         "___BLANK1___",
         "in a base."
        ],
        "blanks": [
         {
          "answer": "pink",
          "choices": [
           "yellow",
           "pink",
           "blue"
          ]
         }
        ],
        "modelSentence": "Phenolphthalein turns pink in a base and stays colourless in an acid or neutral solution.",
        "scrambledWords": [
         "Phenolphthalein turns pink in a base and stays colourless in an acid or neutral solution."
        ],
        "modelAnswer": "Phenolphthalein turns pink in a base and stays colourless in an acid or neutral solution."
       },
       {
        "command": "DESCRIBE",
        "text": "Describe the colours of universal indicator from very acidic to very basic.",
        "requiredKeywords": [
         "red",
         "green",
         "purple"
        ],
        "distractors": [
         "pink",
         "colourless"
        ],
        "fillSentence": [
         "Universal indicator goes from",
         "___BLANK1___",
         "(acid) to",
         "___BLANK2___",
         "(neutral) to",
         "___BLANK3___",
         "(base)."
        ],
        "blanks": [
         {
          "answer": "red",
          "choices": [
           "purple",
           "red",
           "colourless"
          ]
         },
         {
          "answer": "green",
          "choices": [
           "pink",
           "yellow",
           "green"
          ]
         },
         {
          "answer": "purple",
          "choices": [
           "purple",
           "red",
           "orange"
          ]
         }
        ],
        "modelSentence": "Universal indicator is red in a very acidic solution, green when neutral and purple in a very basic solution.",
        "scrambledWords": [
         "Universal indicator is red in a very acidic solution,",
         "green when neutral and purple in a very basic solution."
        ],
        "modelAnswer": "Universal indicator is red in a very acidic solution, green when neutral and purple in a very basic solution."
       }
      ]
     },
     "chem-neutralisation": {
      "title": "Neutralisation & Common Salts",
      "emoji": "⚖️",
      "definition": "A reaction between an acid and a base is called neutralisation. The mixture is less acidic or basic than the starting solutions. Acid + base → salt + water. Common salts: sodium chloride (food flavouring and preservative), calcium chloride (de-icer), potassium chloride (salt substitute), ammonium nitrate (fertiliser and cold packs).",
      "sketchPrompt": "Draw an acid flask (pH 2) and a base flask (pH 12) with arrows into a third flask (pH about 8). Label the products: salt and water.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Base pH 12",
         "x": 0.15,
         "y": 0.25
        },
        {
         "label": "Acid pH 2",
         "x": 0.85,
         "y": 0.25
        },
        {
         "label": "Mixture pH about 8",
         "x": 0.5,
         "y": 0.8
        },
        {
         "label": "Salt + water",
         "x": 0.5,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         3
        ],
        [
         1,
         3
        ],
        [
         3,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "acid flask",
       "base flask",
       "arrows to mixture",
       "pH values",
       "salt + water"
      ],
      "keywords": [
       "neutralisation",
       "acid",
       "base",
       "salt",
       "water",
       "more neutral",
       "pH"
      ],
      "distractors": [
       "carbon dioxide",
       "hydrogen"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is neutralisation?",
        "a": "A reaction between an acid and a base."
       },
       {
        "type": "KNOW",
        "q": "Write the word equation for neutralisation.",
        "a": "Acid + base → salt + water."
       },
       {
        "type": "EXPLAIN",
        "q": "Hydrochloric acid reacts with sodium hydroxide. What are the products?",
        "a": "Sodium chloride (a salt) and water."
       },
       {
        "type": "WHY",
        "q": "Why is a mixed acid and base less acidic or basic than the starting solutions?",
        "a": "They react with each other, so the solution moves closer to neutral."
       },
       {
        "type": "IDENTIFY",
        "q": "Name two common salts and a use for each.",
        "a": "Sodium chloride: food flavouring and preservative. Calcium chloride: de-icing roads."
       },
       {
        "type": "IDENTIFY",
        "q": "What are the uses of ammonium nitrate?",
        "a": "Fertiliser and the active ingredient in cold packs."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain what happens when an acid is mixed with a base.",
       "requiredKeywords": [
        "neutralisation",
        "salt",
        "water"
       ],
       "distractors": [
        "carbon dioxide",
        "hydrogen"
       ],
       "fillSentence": [
        "The acid and base react in",
        "___BLANK1___",
        "to make a",
        "___BLANK2___",
        "and",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "neutralisation",
         "choices": [
          "combustion",
          "neutralisation",
          "decomposition"
         ]
        },
        {
         "answer": "salt",
         "choices": [
          "metal",
          "gas",
          "salt"
         ]
        },
        {
         "answer": "water",
         "choices": [
          "water",
          "oxygen",
          "acid"
         ]
        }
       ],
       "modelSentence": "The acid and base react in a neutralisation reaction to make a salt and water. The mixture is closer to neutral than the starting solutions.",
       "scrambledWords": [
        "The acid and base react in a neutralisation reaction to make a salt and water.",
        "The mixture is closer to neutral than the starting solutions."
       ],
       "modelAnswer": "The acid and base react in a neutralisation reaction to make a salt and water. The mixture is closer to neutral than the starting solutions."
      },
      "extraQuestions": [
       {
        "command": "PREDICT",
        "text": "An acid of pH 2 is mixed with a base of pH 12. Suggest the pH of the mixture.",
        "requiredKeywords": [
         "more neutral",
         "between"
        ],
        "distractors": [
         "more acidic",
         "pH 14"
        ],
        "fillSentence": [
         "The mixture is",
         "___BLANK1___",
         "than either starting solution, with a pH",
         "___BLANK2___",
         "2 and 12."
        ],
        "blanks": [
         {
          "answer": "more neutral",
          "choices": [
           "more acidic",
           "more neutral",
           "more basic"
          ]
         },
         {
          "answer": "between",
          "choices": [
           "below",
           "above",
           "between"
          ]
         }
        ],
        "modelSentence": "The mixture is more neutral than either starting solution, so its pH is between 2 and 12 (about 8 in the example).",
        "scrambledWords": [
         "The mixture is more neutral than either starting solution,",
         "so its pH is between 2 and 12 (about 8 in the example)."
        ],
        "modelAnswer": "The mixture is more neutral than either starting solution, so its pH is between 2 and 12 (about 8 in the example)."
       },
       {
        "command": "STATE",
        "text": "State one use of sodium chloride and one use of calcium chloride.",
        "requiredKeywords": [
         "food",
         "de-icer"
        ],
        "distractors": [
         "fertiliser",
         "cold packs"
        ],
        "fillSentence": [
         "Sodium chloride flavours and preserves",
         "___BLANK1___",
         ". Calcium chloride is a",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "food",
          "choices": [
           "roads",
           "food",
           "plants"
          ]
         },
         {
          "answer": "de-icer",
          "choices": [
           "fertiliser",
           "fuel",
           "de-icer"
          ]
         }
        ],
        "modelSentence": "Sodium chloride is used as food flavouring and a preservative. Calcium chloride is used as a de-icer for roads and walkways.",
        "scrambledWords": [
         "Sodium chloride is used as food flavouring and a preservative.",
         "Calcium chloride is used as a de-icer for roads and walkways."
        ],
        "modelAnswer": "Sodium chloride is used as food flavouring and a preservative. Calcium chloride is used as a de-icer for roads and walkways."
       }
      ]
     }
    }
   },
   "school-reviewer": {
    "label": "School Reviewer (T1 Final)",
    "concepts": {
     "chem-rev-separation": {
      "title": "School Reviewer: Name That Separation",
      "emoji": "🧪",
      "definition": "From the school reviewer: match each separation process to what it does. Magnetism pulls out magnetic materials. Winnowing uses wind. Sedimentation lets heavy solids settle. Sieving uses a screen. Threshing beats stalks. Distillation uses boiling points. Evaporation drives off a solvent. Filtration uses filter paper. Crystallization makes crystals.",
      "sketchPrompt": "Pick two processes (for example sedimentation and filtration). For each one, draw the mixture, the process, and the separated parts.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Mixture",
         "x": 0.2,
         "y": 0.5
        },
        {
         "label": "Process",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Separated parts",
         "x": 0.8,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "mixture",
       "process name",
       "separated parts",
       "arrows"
      ],
      "keywords": [
       "sedimentation",
       "filtration",
       "decantation",
       "chromatography",
       "sieving",
       "threshing",
       "winnowing",
       "evaporation",
       "distillation",
       "crystallization",
       "magnetism"
      ],
      "distractors": [
       "digestion",
       "respiration"
      ],
      "flashcards": [
       {
        "type": "IDENTIFY",
        "q": "Which process pulls magnetic materials (such as iron filings) away from non-magnetic components?",
        "a": "Magnetism (a magnet pulls out the iron)."
       },
       {
        "type": "IDENTIFY",
        "q": "Which process uses wind blowing through the mixture to separate the lighter parts from the heavier ones?",
        "a": "Winnowing."
       },
       {
        "type": "IDENTIFY",
        "q": "In which process do heavier solids settle at the bottom of the container?",
        "a": "Sedimentation."
       },
       {
        "type": "IDENTIFY",
        "q": "Which process uses a strainer or a big screen to separate smaller solids from bigger ones?",
        "a": "Sieving."
       },
       {
        "type": "IDENTIFY",
        "q": "Which process beats the stalks to separate the grains from them?",
        "a": "Threshing."
       },
       {
        "type": "IDENTIFY",
        "q": "Which process separates miscible liquids or volatile components using differences in their boiling points?",
        "a": "Distillation."
       },
       {
        "type": "IDENTIFY",
        "q": "Which process drives off a liquid solvent to recover a dissolved solid residue?",
        "a": "Evaporation."
       },
       {
        "type": "IDENTIFY",
        "q": "Which process separates insoluble solid particles from a liquid using filter paper (a porous barrier)?",
        "a": "Filtration."
       },
       {
        "type": "IDENTIFY",
        "q": "Which process forms pure solid crystals from a saturated solution on cooling or solvent evaporation?",
        "a": "Crystallization."
       },
       {
        "type": "COMPARE",
        "q": "Compare sedimentation and decantation.",
        "a": "Sedimentation: the heavy solid settles to the bottom. Decantation: you then pour off the liquid from the settled solid."
       },
       {
        "type": "IDENTIFY",
        "q": "Which process separates coloured substances, for example the dyes in ink, on paper?",
        "a": "Chromatography."
       }
      ],
      "question": {
       "command": "IDENTIFY",
       "text": "Name the process in which heavier solids settle at the bottom of the container.",
       "requiredKeywords": [
        "sedimentation"
       ],
       "distractors": [
        "filtration",
        "evaporation"
       ],
       "fillSentence": [
        "Heavier solids settle at the bottom of the container in",
        "___BLANK1___",
        "."
       ],
       "blanks": [
        {
         "answer": "sedimentation",
         "choices": [
          "sedimentation",
          "evaporation",
          "winnowing"
         ]
        }
       ],
       "modelSentence": "The process is sedimentation.",
       "scrambledWords": [
        "The process is sedimentation."
       ],
       "modelAnswer": "The process is sedimentation."
      },
      "extraQuestions": [
       {
        "command": "IDENTIFY",
        "text": "Name the process that uses wind to separate lighter parts from heavier parts.",
        "requiredKeywords": [
         "winnowing"
        ],
        "distractors": [
         "threshing",
         "sieving"
        ],
        "fillSentence": [
         "Wind separates lighter parts from heavier parts in",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "winnowing",
          "choices": [
           "winnowing",
           "threshing",
           "sieving"
          ]
         }
        ],
        "modelSentence": "The process is winnowing.",
        "scrambledWords": [
         "The process is winnowing."
        ],
        "modelAnswer": "The process is winnowing."
       },
       {
        "command": "IDENTIFY",
        "text": "Name the process that pulls iron filings away from non-magnetic materials.",
        "requiredKeywords": [
         "magnetism"
        ],
        "distractors": [
         "filtration",
         "distillation"
        ],
        "fillSentence": [
         "Iron filings are pulled out by",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "magnetism",
          "choices": [
           "magnetism",
           "evaporation",
           "sieving"
          ]
         }
        ],
        "modelSentence": "The process is magnetism. A magnet pulls out the iron.",
        "scrambledWords": [
         "The process is magnetism. A magnet pulls out the iron."
        ],
        "modelAnswer": "The process is magnetism. A magnet pulls out the iron."
       }
      ]
     },
     "chem-rev-names": {
      "title": "School Reviewer: Name the Compound",
      "emoji": "🏷️",
      "definition": "From the school reviewer. Metal name first, then the non-metal or ion name. -ide for two elements (oxide, bromide), -ate or -ite for polyatomic ions (sulfate, sulfite, carbonate). Acids start with hydrogen.",
      "keywords": [
       "metal",
       "non-metal",
       "ion",
       "-ide",
       "-ate",
       "-ite",
       "hydrogen"
      ],
      "distractors": [
       "atom",
       "mass"
      ],
      "flashcards": [
       {
        "type": "IDENTIFY",
        "q": "Name MgCO₃.",
        "a": "Magnesium carbonate."
       },
       {
        "type": "IDENTIFY",
        "q": "Name Li₂Cr₂O₇.",
        "a": "Lithium dichromate."
       },
       {
        "type": "IDENTIFY",
        "q": "Name HBr.",
        "a": "Hydrogen bromide (hydrobromic acid in water)."
       },
       {
        "type": "IDENTIFY",
        "q": "Name FrOH.",
        "a": "Francium hydroxide."
       },
       {
        "type": "IDENTIFY",
        "q": "Name BeSO₃.",
        "a": "Beryllium sulfite."
       },
       {
        "type": "IDENTIFY",
        "q": "Name Al₂O₃.",
        "a": "Aluminium oxide."
       },
       {
        "type": "IDENTIFY",
        "q": "Name K₂SO₄.",
        "a": "Potassium sulfate."
       },
       {
        "type": "IDENTIFY",
        "q": "Name CaO.",
        "a": "Calcium oxide."
       },
       {
        "type": "IDENTIFY",
        "q": "Name HNO₃.",
        "a": "Hydrogen nitrate (nitric acid)."
       },
       {
        "type": "IDENTIFY",
        "q": "Name GaBr₃.",
        "a": "Gallium bromide."
       },
       {
        "type": "COMPARE",
        "q": "What is the difference between sulfate (SO₄) and sulfite (SO₃)?",
        "a": "Sulfate has one more oxygen (SO₄). Sulfite has SO₃."
       }
      ],
      "question": {
       "command": "IDENTIFY",
       "text": "Name the compound K₂SO₄.",
       "requiredKeywords": [
        "potassium",
        "sulfate"
       ],
       "distractors": [
        "sulfite",
        "sulfide"
       ],
       "fillSentence": [
        "K₂SO₄ is potassium",
        "___BLANK1___",
        "."
       ],
       "blanks": [
        {
         "answer": "sulfate",
         "choices": [
          "sulfate",
          "sulfite",
          "sulfide"
         ]
        }
       ],
       "modelSentence": "K₂SO₄ is potassium sulfate.",
       "scrambledWords": [
        "K₂SO₄ is potassium sulfate."
       ],
       "modelAnswer": "K₂SO₄ is potassium sulfate."
      },
      "extraQuestions": [
       {
        "command": "IDENTIFY",
        "text": "Name the compound MgCO₃.",
        "requiredKeywords": [
         "magnesium",
         "carbonate"
        ],
        "distractors": [
         "carbide",
         "oxide"
        ],
        "fillSentence": [
         "MgCO₃ is",
         "___BLANK1___",
         "carbonate."
        ],
        "blanks": [
         {
          "answer": "magnesium",
          "choices": [
           "magnesium",
           "manganese",
           "molybdenum"
          ]
         }
        ],
        "modelSentence": "MgCO₃ is magnesium carbonate.",
        "scrambledWords": [
         "MgCO₃ is magnesium carbonate."
        ],
        "modelAnswer": "MgCO₃ is magnesium carbonate."
       },
       {
        "command": "IDENTIFY",
        "text": "Name the compound BeSO₃.",
        "requiredKeywords": [
         "beryllium",
         "sulfite"
        ],
        "distractors": [
         "sulfate",
         "sulfide"
        ],
        "fillSentence": [
         "BeSO₃ is beryllium",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "sulfite",
          "choices": [
           "sulfite",
           "sulfate",
           "sulfide"
          ]
         }
        ],
        "modelSentence": "BeSO₃ is beryllium sulfite.",
        "scrambledWords": [
         "BeSO₃ is beryllium sulfite."
        ],
        "modelAnswer": "BeSO₃ is beryllium sulfite."
       }
      ]
     },
     "chem-rev-formulas": {
      "title": "School Reviewer: Write the Formula",
      "emoji": "✍️",
      "definition": "From the school reviewer. Find each ion's charge, swap the numbers, write them as small subscripts, simplify if you can. Brackets for polyatomic ions. A 1 is not written.",
      "keywords": [
       "charge",
       "swap",
       "subscript",
       "cancel",
       "formula"
      ],
      "distractors": [
       "mass",
       "atom"
      ],
      "flashcards": [
       {
        "type": "IDENTIFY",
        "q": "Write the formula for lithium fluoride.",
        "a": "LiF. Li⁺ and F⁻: one of each."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for magnesium sulfide.",
        "a": "MgS. Mg²⁺ and S²⁻ cancel."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for potassium hydroxide.",
        "a": "KOH. K⁺ and OH⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for hydrogen sulfate.",
        "a": "H₂SO₄ (sulfuric acid). Two H⁺ for one SO₄²⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for potassium bromide.",
        "a": "KBr. K⁺ and Br⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for gallium oxide.",
        "a": "Ga₂O₃. Ga³⁺ and O²⁻: swap the charges."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for calcium chloride.",
        "a": "CaCl₂. Ca²⁺ needs two Cl⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for beryllium iodide.",
        "a": "BeI₂. Be²⁺ needs two I⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for hydrogen carbonate.",
        "a": "H₂CO₃ (carbonic acid). Two H⁺ for one CO₃²⁻."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for rubidium sulfate.",
        "a": "Rb₂SO₄. Two Rb⁺ for one SO₄²⁻."
       },
       {
        "type": "WHY",
        "q": "Why is gallium oxide Ga₂O₃ and not GaO?",
        "a": "Ga³⁺ and O²⁻ do not cancel one to one. Two Ga³⁺ (+6) balance three O²⁻ (−6)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why the formula of gallium oxide is Ga₂O₃.",
       "requiredKeywords": [
        "charge",
        "swap",
        "gallium"
       ],
       "distractors": [
        "atom",
        "mass"
       ],
       "fillSentence": [
        "Gallium forms Ga³⁺ and oxygen forms O²⁻. Swap the",
        "___BLANK1___",
        "so two",
        "___BLANK2___",
        "ions join three oxide ions."
       ],
       "blanks": [
        {
         "answer": "charges",
         "choices": [
          "charges",
          "atoms",
          "shells"
         ]
        },
        {
         "answer": "gallium",
         "choices": [
          "gallium",
          "oxygen",
          "sodium"
         ]
        }
       ],
       "modelSentence": "Gallium forms Ga³⁺ and oxygen forms O²⁻. Swap the charges so two gallium ions join three oxide ions.",
       "scrambledWords": [
        "Gallium forms Ga³⁺ and oxygen forms O²⁻.",
        "Swap the charges so two gallium ions join three oxide ions."
       ],
       "modelAnswer": "Gallium forms Ga³⁺ and oxygen forms O²⁻. Swap the charges so two gallium ions join three oxide ions."
      },
      "extraQuestions": [
       {
        "command": "DESCRIBE",
        "text": "Describe how you work out the formula of rubidium sulfate.",
        "requiredKeywords": [
         "balance",
         "rubidium",
         "sulfate"
        ],
        "distractors": [
         "atom",
         "mass"
        ],
        "fillSentence": [
         "Rubidium forms Rb⁺ and sulfate is SO₄²⁻. Two",
         "___BLANK1___",
         "ions balance one sulfate ion, so the formula is Rb₂SO₄."
        ],
        "blanks": [
         {
          "answer": "rubidium",
          "choices": [
           "rubidium",
           "sulfur",
           "oxygen"
          ]
         }
        ],
        "modelSentence": "Rubidium forms Rb⁺ and sulfate is SO₄²⁻. Two rubidium ions balance one sulfate ion, so the formula is Rb₂SO₄.",
        "scrambledWords": [
         "Rubidium forms Rb⁺ and sulfate is SO₄²⁻.",
         "Two rubidium ions balance one sulfate ion, so the formula is Rb₂SO₄."
        ],
        "modelAnswer": "Rubidium forms Rb⁺ and sulfate is SO₄²⁻. Two rubidium ions balance one sulfate ion, so the formula is Rb₂SO₄."
       }
      ]
     },
     "chem-rev-abs": {
      "title": "School Reviewer: Acid, Base or Salt?",
      "emoji": "⚗️",
      "definition": "From the school reviewer. Acids start with H (HNO₃, H₃PO₄). Bases and alkalis end in OH (KOH, NaOH). Salts are a metal joined to a non-metal or a polyatomic ion (CaCl₂, CuSO₄).",
      "keywords": [
       "acid",
       "base",
       "salt",
       "hydrogen",
       "hydroxide",
       "metal"
      ],
      "distractors": [
       "mixture",
       "element"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "How can you spot an acid from its formula?",
        "a": "It starts with H (hydrogen), for example HNO₃ and H₃PO₄."
       },
       {
        "type": "KNOW",
        "q": "How can you spot a base from its formula?",
        "a": "It ends in OH (hydroxide), for example KOH and NaOH."
       },
       {
        "type": "KNOW",
        "q": "What is a salt?",
        "a": "A metal joined to a non-metal or a polyatomic ion, for example CaCl₂ and CuSO₄."
       },
       {
        "type": "IDENTIFY",
        "q": "Acid, base or salt? HNO₃",
        "a": "Acid (A)."
       },
       {
        "type": "IDENTIFY",
        "q": "Acid, base or salt? CuSO₄",
        "a": "Salt (S)."
       },
       {
        "type": "IDENTIFY",
        "q": "Acid, base or salt? KOH",
        "a": "Base (B)."
       },
       {
        "type": "IDENTIFY",
        "q": "Acid, base or salt? H₃PO₄",
        "a": "Acid (A)."
       },
       {
        "type": "IDENTIFY",
        "q": "Acid, base or salt? NaOH",
        "a": "Base (B)."
       },
       {
        "type": "IDENTIFY",
        "q": "Acid, base or salt? Ca(OH)₂",
        "a": "Base (B)."
       },
       {
        "type": "IDENTIFY",
        "q": "Acid, base or salt? LiOH",
        "a": "Base (B)."
       },
       {
        "type": "IDENTIFY",
        "q": "Acid, base or salt? CaCl₂",
        "a": "Salt (S)."
       },
       {
        "type": "IDENTIFY",
        "q": "Acid, base or salt? MgI₂",
        "a": "Salt (S)."
       },
       {
        "type": "IDENTIFY",
        "q": "Acid, base or salt? AlBr₃",
        "a": "Salt (S)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how you can tell that NaOH is a base.",
       "requiredKeywords": [
        "hydroxide",
        "OH"
       ],
       "distractors": [
        "hydrogen",
        "salt"
       ],
       "fillSentence": [
        "NaOH is a base because its formula ends in",
        "___BLANK1___",
        "."
       ],
       "blanks": [
        {
         "answer": "OH",
         "choices": [
          "OH",
          "H",
          "Cl"
         ]
        }
       ],
       "modelSentence": "NaOH is a base because its formula ends in OH (hydroxide).",
       "scrambledWords": [
        "NaOH is a base because its formula ends in OH (hydroxide)."
       ],
       "modelAnswer": "NaOH is a base because its formula ends in OH (hydroxide)."
      },
      "extraQuestions": [
       {
        "command": "IDENTIFY",
        "text": "Is CaCl₂ an acid, a base or a salt?",
        "requiredKeywords": [
         "salt"
        ],
        "distractors": [
         "acid",
         "base"
        ],
        "fillSentence": [
         "CaCl₂ is a metal joined to a non-metal, so it is a",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "salt",
          "choices": [
           "salt",
           "acid",
           "base"
          ]
         }
        ],
        "modelSentence": "CaCl₂ is a salt.",
        "scrambledWords": [
         "CaCl₂ is a salt."
        ],
        "modelAnswer": "CaCl₂ is a salt."
       },
       {
        "command": "IDENTIFY",
        "text": "Is H₃PO₄ an acid, a base or a salt?",
        "requiredKeywords": [
         "acid"
        ],
        "distractors": [
         "base",
         "salt"
        ],
        "fillSentence": [
         "H₃PO₄ starts with H, so it is an",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "acid",
          "choices": [
           "acid",
           "base",
           "salt"
          ]
         }
        ],
        "modelSentence": "H₃PO₄ is an acid.",
        "scrambledWords": [
         "H₃PO₄ is an acid."
        ],
        "modelAnswer": "H₃PO₄ is an acid."
       }
      ]
     },
     "chem-rev-types": {
      "title": "School Reviewer: Reaction Types",
      "emoji": "💥",
      "definition": "From the school reviewer. Synthesis: A + B → AB. Decomposition: AB → A + B. Single displacement: A + BC → AC + B. Double displacement: AB + CD → AD + CB (acid + base is neutralisation).",
      "keywords": [
       "synthesis",
       "decomposition",
       "single displacement",
       "double displacement",
       "neutralisation"
      ],
      "distractors": [
       "combustion"
      ],
      "flashcards": [
       {
        "type": "IDENTIFY",
        "q": "Type of reaction? P + O₂ → P₂O₅",
        "a": "Synthesis (two substances join into one)."
       },
       {
        "type": "IDENTIFY",
        "q": "Type of reaction? Ag₂O → Ag + O₂",
        "a": "Decomposition (one compound breaks apart)."
       },
       {
        "type": "IDENTIFY",
        "q": "Type of reaction? K + MgBr₂ → KBr + Mg",
        "a": "Single displacement (K swaps with Mg)."
       },
       {
        "type": "IDENTIFY",
        "q": "Type of reaction? HNO₃ + Ba(OH)₂ → Ba(NO₃)₂ + H₂O",
        "a": "Double displacement. It is also neutralisation (acid + base → salt + water)."
       },
       {
        "type": "IDENTIFY",
        "q": "Type of reaction? KClO₃ → KCl + O₂",
        "a": "Decomposition."
       },
       {
        "type": "IDENTIFY",
        "q": "Type of reaction? N₂ + H₂ → NH₃",
        "a": "Synthesis."
       },
       {
        "type": "IDENTIFY",
        "q": "Type of reaction? Fe(OH)₃ + CaF₂ → Ca(OH)₂ + FeF₃",
        "a": "Double displacement (two compounds swap partners)."
       },
       {
        "type": "IDENTIFY",
        "q": "Type of reaction? Al + S → Al₂S₃",
        "a": "Synthesis."
       },
       {
        "type": "IDENTIFY",
        "q": "Type of reaction? NaCl → Na + Cl₂",
        "a": "Decomposition."
       },
       {
        "type": "IDENTIFY",
        "q": "Type of reaction? Al + Fe₂O₃ → Al₂O₃ + Fe",
        "a": "Single displacement (Al swaps with Fe)."
       },
       {
        "type": "COMPARE",
        "q": "How do you tell single from double displacement?",
        "a": "Single: one element swaps with an element in a compound. Double: two compounds swap partners."
       }
      ],
      "question": {
       "command": "IDENTIFY",
       "text": "Which type of reaction is Ag₂O → Ag + O₂?",
       "requiredKeywords": [
        "decomposition"
       ],
       "distractors": [
        "synthesis",
        "combustion"
       ],
       "fillSentence": [
        "One compound breaks into simpler substances, so Ag₂O → Ag + O₂ is a",
        "___BLANK1___",
        "reaction."
       ],
       "blanks": [
        {
         "answer": "decomposition",
         "choices": [
          "decomposition",
          "synthesis",
          "displacement"
         ]
        }
       ],
       "modelSentence": "It is a decomposition reaction.",
       "scrambledWords": [
        "It is a decomposition reaction."
       ],
       "modelAnswer": "It is a decomposition reaction."
      },
      "extraQuestions": [
       {
        "command": "IDENTIFY",
        "text": "Which type of reaction is Al + S → Al₂S₃?",
        "requiredKeywords": [
         "synthesis"
        ],
        "distractors": [
         "decomposition",
         "displacement"
        ],
        "fillSentence": [
         "Two elements join to make one compound, so it is a",
         "___BLANK1___",
         "reaction."
        ],
        "blanks": [
         {
          "answer": "synthesis",
          "choices": [
           "synthesis",
           "decomposition",
           "displacement"
          ]
         }
        ],
        "modelSentence": "It is a synthesis reaction.",
        "scrambledWords": [
         "It is a synthesis reaction."
        ],
        "modelAnswer": "It is a synthesis reaction."
       },
       {
        "command": "IDENTIFY",
        "text": "Which type of reaction is K + MgBr₂ → KBr + Mg?",
        "requiredKeywords": [
         "single",
         "displacement"
        ],
        "distractors": [
         "synthesis",
         "decomposition"
        ],
        "fillSentence": [
         "An element swaps with an element in a compound, so it is a",
         "___BLANK1___",
         "displacement reaction."
        ],
        "blanks": [
         {
          "answer": "single",
          "choices": [
           "single",
           "double",
           "triple"
          ]
         }
        ],
        "modelSentence": "It is a single displacement reaction.",
        "scrambledWords": [
         "It is a single displacement reaction."
        ],
        "modelAnswer": "It is a single displacement reaction."
       }
      ]
     }
    }
   }
  },
  "traps": [
   "Period = Hindu-Arabic (3). Group = Roman (II). Never 'Period III' or 'Group 2'.",
   "Number of shells = Period. Valence electrons = Group (helium has 2).",
   "O₂, Br₂ and F₂ are two-atom molecules: draw two overlapping outer shells with shared pairs.",
   "Always label the valence electrons on atomic models.",
   "Filtration residue = solid on the paper; filtrate = liquid through.",
   "Chromatography baseline in pencil, above the solvent level.",
   "When balancing, change coefficients, never subscripts."
  ]
 },
 "biology": {
  "label": "Biology",
  "emoji": "🧬",
  "topics": {
   "nutrients": {
    "label": "Nutrients & Food Tests",
    "concepts": {
     "bio-molecules": {
      "title": "Carbohydrates, Lipids, Proteins & Water",
      "emoji": "🍚",
      "definition": "We eat food for energy, growth, health and the repair of body tissues. Food contains key biological molecules. Carbohydrates give energy, lipids store energy and insulate, proteins build and repair the body, and water is the solvent for chemical reactions and transport.",
      "sketchPrompt": "Draw a plate in four parts: bread/rice, butter or oil, egg or meat, and a glass of water. Write each one's job beside it.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Carbohydrates",
         "x": 0.2,
         "y": 0.25
        },
        {
         "label": "Lipids",
         "x": 0.8,
         "y": 0.25
        },
        {
         "label": "Proteins",
         "x": 0.2,
         "y": 0.75
        },
        {
         "label": "Water",
         "x": 0.8,
         "y": 0.75
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "carbohydrates (energy)",
       "lipids (energy store, insulation)",
       "proteins (growth, repair)",
       "water (solvent, transport)",
       "why we eat: energy, growth, health, repair"
      ],
      "keywords": [
       "carbohydrates",
       "lipids",
       "proteins",
       "water",
       "energy",
       "growth",
       "repair"
      ],
      "distractors": [
       "insulation",
       "heat"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is the main job of carbohydrates?",
        "a": "They are the main source of energy."
       },
       {
        "type": "KNOW",
        "q": "What do lipids do in the body?",
        "a": "Store energy for a long time, insulate, and help build cell structures."
       },
       {
        "type": "KNOW",
        "q": "What do proteins do?",
        "a": "They build the body for growth and repair damaged tissue."
       },
       {
        "type": "KNOW",
        "q": "Why does the body need water?",
        "a": "It is the solvent for chemical reactions and carries substances around the body."
       },
       {
        "type": "COMPARE",
        "q": "Compare carbohydrates and lipids as energy sources.",
        "a": "Carbohydrates are the main energy source for daily use. Lipids store energy for the long term."
       },
       {
        "type": "EXPLAIN",
        "q": "An injured muscle needs repair. Which nutrient is needed most?",
        "a": "Protein."
       },
       {
        "type": "KNOW",
        "q": "Give four reasons why we eat food.",
        "a": "For energy, growth, health and repair of body tissues."
       },
       {
        "type": "KNOW",
        "q": "What is another name for lipids?",
        "a": "Fats. The school slides use the word 'fats'."
       },
       {
        "type": "KNOW",
        "q": "Name the nutrient groups in food.",
        "a": "Carbohydrates, fats (lipids), proteins, vitamins, minerals, water and fibre."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why growing teenagers need plenty of protein.",
       "requiredKeywords": [
        "growth",
        "repair",
        "tissue"
       ],
       "distractors": [
        "insulation",
        "heat"
       ],
       "fillSentence": [
        "Proteins are the building blocks for",
        "___BLANK1___",
        "and for",
        "___BLANK2___",
        "of damaged",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "growth",
         "choices": [
          "energy",
          "growth",
          "heat"
         ]
        },
        {
         "answer": "repair",
         "choices": [
          "insulation",
          "repair",
          "storage"
         ]
        },
        {
         "answer": "tissue",
         "choices": [
          "bones",
          "skin",
          "tissue"
         ]
        }
       ],
       "modelSentence": "Proteins are the building blocks for growth and for repair of damaged tissue.",
       "scrambledWords": [
        "Proteins are the building blocks for growth and for repair of damaged tissue."
       ],
       "modelAnswer": "Proteins are the building blocks for growth and for repair of damaged tissue."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State the main job of carbohydrates in the body.",
        "requiredKeywords": [
         "energy"
        ],
        "distractors": [
         "growth",
         "insulation"
        ],
        "fillSentence": [
         "Carbohydrates are the main source of",
         "___BLANK1___",
         "for the body."
        ],
        "blanks": [
         {
          "answer": "energy",
          "choices": [
           "energy",
           "growth",
           "repair"
          ]
         }
        ],
        "modelSentence": "Carbohydrates are the main source of energy for the body.",
        "scrambledWords": [
         "Carbohydrates are the main source of energy for the body."
        ],
        "modelAnswer": "Carbohydrates are the main source of energy for the body."
       },
       {
        "command": "COMPARE",
        "text": "Compare carbohydrates and lipids.",
        "requiredKeywords": [
         "energy",
         "long-term",
         "storage"
        ],
        "distractors": [
         "growth",
         "repair"
        ],
        "fillSentence": [
         "Both give",
         "___BLANK1___",
         ", but lipids are used for",
         "___BLANK2___",
         "storage."
        ],
        "blanks": [
         {
          "answer": "energy",
          "choices": [
           "energy",
           "water",
           "protein"
          ]
         },
         {
          "answer": "long-term",
          "choices": [
           "long-term",
           "daily",
           "short-term"
          ]
         }
        ],
        "modelSentence": "Both give energy, but lipids are used for long-term storage.",
        "scrambledWords": [
         "Both give energy, but lipids are used for long-term storage."
        ],
        "modelAnswer": "Both give energy, but lipids are used for long-term storage."
       }
      ]
     },
     "bio-carb-types": {
      "title": "Sugars & Starch: Types of Carbohydrate",
      "emoji": "🍞",
      "definition": "Carbohydrates are sugars and starches. Sugars are single molecules (monosaccharides: glucose, fructose, galactose) or double molecules (disaccharides). Starch is a polysaccharide: hundreds to thousands of sugar monomers bonded together. Glucose is C₆H₁₂O₆.",
      "sketchPrompt": "Draw three rows: monosaccharide (one circle), disaccharide (two circles joined) and polysaccharide (a long chain of circles). Write glucose = C₆H₁₂O₆.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Monosaccharide",
         "x": 0.2,
         "y": 0.2
        },
        {
         "label": "Disaccharide",
         "x": 0.2,
         "y": 0.5
        },
        {
         "label": "Polysaccharide",
         "x": 0.2,
         "y": 0.8
        },
        {
         "label": "1 sugar (glucose)",
         "x": 0.82,
         "y": 0.2
        },
        {
         "label": "2 sugars joined",
         "x": 0.82,
         "y": 0.5
        },
        {
         "label": "100s of sugars = starch",
         "x": 0.78,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         3
        ],
        [
         1,
         4
        ],
        [
         2,
         5
        ]
       ]
      },
      "sketchChecklist": [
       "monosaccharide = 1 sugar",
       "disaccharide = 2 sugars",
       "polysaccharide = starch",
       "glucose = C₆H₁₂O₆",
       "monomer = one unit"
      ],
      "keywords": [
       "monosaccharide",
       "disaccharide",
       "polysaccharide",
       "glucose",
       "monomer",
       "starch"
      ],
      "distractors": [
       "protein",
       "lipid"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a monosaccharide? Give three examples.",
        "a": "A single sugar molecule (a monomer): glucose, fructose and galactose."
       },
       {
        "type": "KNOW",
        "q": "What is a disaccharide?",
        "a": "A double sugar: two sugar monomers bonded together."
       },
       {
        "type": "KNOW",
        "q": "What is the chemical formula of glucose?",
        "a": "C₆H₁₂O₆."
       },
       {
        "type": "KNOW",
        "q": "What is starch made of?",
        "a": "Starch is a polysaccharide: hundreds to thousands of sugar monomers bonded together."
       },
       {
        "type": "COMPARE",
        "q": "Compare sugars and starch.",
        "a": "Sugars are small: single (mono) or double (di) molecules. Starch is very long: a polysaccharide of hundreds to thousands of sugar monomers."
       },
       {
        "type": "WHY",
        "q": "Glucose, fructose and galactose are all monosaccharides. Why do they have different shapes?",
        "a": "The carbon, hydrogen and oxygen atoms are bonded to each other in different ways."
       },
       {
        "type": "EXPLAIN",
        "q": "What do the words mono, di and poly tell you about a sugar?",
        "a": "Mono = one sugar unit, di = two sugar units, poly = many (hundreds to thousands) sugar units."
       },
       {
        "type": "IDENTIFY",
        "q": "Iodine turns a food blue-black. Which type of carbohydrate is in it?",
        "a": "Starch, which is a polysaccharide."
       }
      ],
      "question": {
       "command": "COMPARE",
       "text": "Compare a monosaccharide with a polysaccharide.",
       "requiredKeywords": [
        "single",
        "polysaccharide",
        "monomers"
       ],
       "distractors": [
        "protein",
        "water"
       ],
       "fillSentence": [
        "A monosaccharide is a",
        "___BLANK1___",
        "sugar molecule. A polysaccharide is made of hundreds of sugar",
        "___BLANK2___",
        "bonded together."
       ],
       "blanks": [
        {
         "answer": "single",
         "choices": [
          "single",
          "double",
          "long"
         ]
        },
        {
         "answer": "monomers",
         "choices": [
          "monomers",
          "proteins",
          "acids"
         ]
        }
       ],
       "modelSentence": "A monosaccharide is a single sugar molecule. A polysaccharide is made of hundreds of sugar monomers bonded together.",
       "scrambledWords": [
        "A monosaccharide is a single sugar molecule.",
        "A polysaccharide is made of hundreds of sugar monomers bonded together."
       ],
       "modelAnswer": "A monosaccharide is a single sugar molecule. A polysaccharide is made of hundreds of sugar monomers bonded together."
      },
      "extraQuestions": [
       {
        "command": "NAME",
        "text": "Name three monosaccharides.",
        "requiredKeywords": [
         "glucose",
         "fructose",
         "galactose"
        ],
        "distractors": [
         "starch",
         "protein"
        ],
        "fillSentence": [
         "Three monosaccharides are",
         "___BLANK1___",
         ",",
         "___BLANK2___",
         "and",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "glucose",
          "choices": [
           "glucose",
           "starch",
           "protein"
          ]
         },
         {
          "answer": "fructose",
          "choices": [
           "fructose",
           "lipid",
           "fibre"
          ]
         },
         {
          "answer": "galactose",
          "choices": [
           "galactose",
           "water",
           "iodine"
          ]
         }
        ],
        "modelSentence": "Three monosaccharides are glucose, fructose and galactose.",
        "scrambledWords": [
         "Three monosaccharides are glucose, fructose and galactose."
        ],
        "modelAnswer": "Three monosaccharides are glucose, fructose and galactose."
       },
       {
        "command": "IDENTIFY",
        "text": "A food turns blue-black with iodine solution. Which carbohydrate does it contain, and what type is it?",
        "requiredKeywords": [
         "starch",
         "polysaccharide"
        ],
        "distractors": [
         "glucose",
         "disaccharide"
        ],
        "fillSentence": [
         "The food contains",
         "___BLANK1___",
         ", which is a",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "starch",
          "choices": [
           "starch",
           "glucose",
           "protein"
          ]
         },
         {
          "answer": "polysaccharide",
          "choices": [
           "polysaccharide",
           "monosaccharide",
           "disaccharide"
          ]
         }
        ],
        "modelSentence": "The food contains starch, which is a polysaccharide.",
        "scrambledWords": [
         "The food contains starch, which is a polysaccharide."
        ],
        "modelAnswer": "The food contains starch, which is a polysaccharide."
       },
       {
        "command": "DESCRIBE",
        "text": "Describe what starch is made of.",
        "requiredKeywords": [
         "sugar",
         "monomers",
         "bonded"
        ],
        "distractors": [
         "protein",
         "water"
        ],
        "fillSentence": [
         "Starch is made of hundreds to thousands of",
         "___BLANK1___",
         "monomers",
         "___BLANK2___",
         "together."
        ],
        "blanks": [
         {
          "answer": "sugar",
          "choices": [
           "sugar",
           "protein",
           "fat"
          ]
         },
         {
          "answer": "bonded",
          "choices": [
           "bonded",
           "separated",
           "dissolved"
          ]
         }
        ],
        "modelSentence": "Starch is made of hundreds to thousands of sugar monomers bonded together.",
        "scrambledWords": [
         "Starch is made of hundreds to thousands of sugar monomers bonded together."
        ],
        "modelAnswer": "Starch is made of hundreds to thousands of sugar monomers bonded together."
       }
      ]
     },
     "bio-food-tests": {
      "title": "Testing Food for Nutrients",
      "emoji": "🧫",
      "definition": "Chemical tests show which nutrients a food contains: iodine for starch, Benedict's for reducing sugar such as glucose, biuret for protein and the ethanol test for lipids.",
      "sketchPrompt": "Draw four test tubes in a row. Under each write the test name and the colour change for a positive result.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Iodine",
         "x": 0.15,
         "y": 0.3
        },
        {
         "label": "Benedict's",
         "x": 0.38,
         "y": 0.3
        },
        {
         "label": "Biuret",
         "x": 0.62,
         "y": 0.3
        },
        {
         "label": "Ethanol",
         "x": 0.85,
         "y": 0.3
        },
        {
         "label": "Positive colour",
         "x": 0.5,
         "y": 0.78
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "iodine → blue-black (starch)",
       "Benedict's + heat → brick-red (sugar)",
       "biuret → purple (protein)",
       "ethanol → cloudy white (lipid)"
      ],
      "keywords": [
       "iodine",
       "starch",
       "Benedict's",
       "sugar",
       "biuret",
       "protein",
       "lipid",
       "emulsion"
      ],
      "distractors": [
       "iodine",
       "blue-black"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Which test shows starch is present, and what is the positive colour?",
        "a": "Iodine solution turns from orange-brown to blue-black."
       },
       {
        "type": "KNOW",
        "q": "Which test shows a sugar is present?",
        "a": "Benedict's solution, heated: it changes from blue to green or orange, then brick-red. More sugar gives a redder colour."
       },
       {
        "type": "KNOW",
        "q": "Which test shows protein is present?",
        "a": "The biuret test: the colour changes from blue to purple."
       },
       {
        "type": "KNOW",
        "q": "Which test shows lipid is present?",
        "a": "The ethanol test: a cloudy white emulsion forms."
       },
       {
        "type": "WHY",
        "q": "Why do we heat Benedict's solution?",
        "a": "The sugar test only works when the mixture is heated."
       },
       {
        "type": "EXPLAIN",
        "q": "Iodine solution turns blue-black on a food. What does the food contain?",
        "a": "Starch."
       },
       {
        "type": "WHY",
        "q": "Why can the Benedict's colour be green in one food and brick-red in another?",
        "a": "The colour depends on the amount of sugar. More reducing sugar gives a colour closer to brick-red."
       },
       {
        "type": "KNOW",
        "q": "Give the colour sequence for the Benedict's test.",
        "a": "Blue (no sugar) → green → orange → brick-red (a lot of reducing sugar)."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe how to test a food for protein.",
       "requiredKeywords": [
        "biuret",
        "purple"
       ],
       "distractors": [
        "iodine",
        "blue-black"
       ],
       "fillSentence": [
        "Add",
        "___BLANK1___",
        "solution. If protein is present, the colour changes to",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "biuret",
         "choices": [
          "iodine",
          "biuret",
          "Benedict's"
         ]
        },
        {
         "answer": "purple",
         "choices": [
          "purple",
          "brick-red",
          "blue-black"
         ]
        }
       ],
       "modelSentence": "Add biuret solution. If protein is present, the colour changes to purple.",
       "scrambledWords": [
        "Add biuret solution.",
        "If protein is present, the colour changes to purple."
       ],
       "modelAnswer": "Add biuret solution. If protein is present, the colour changes to purple."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "Which test shows that starch is present in a food?",
        "requiredKeywords": [
         "iodine",
         "blue-black"
        ],
        "distractors": [
         "biuret",
         "Benedict's"
        ],
        "fillSentence": [
         "Add",
         "___BLANK1___",
         "solution. A positive result turns",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "iodine",
          "choices": [
           "iodine",
           "ethanol",
           "biuret"
          ]
         },
         {
          "answer": "blue-black",
          "choices": [
           "purple",
           "blue-black",
           "cloudy white"
          ]
         }
        ],
        "modelSentence": "Add iodine solution. A positive result turns blue-black.",
        "scrambledWords": [
         "Add iodine solution.",
         "A positive result turns blue-black."
        ],
        "modelAnswer": "Add iodine solution. A positive result turns blue-black."
       },
       {
        "command": "IDENTIFY",
        "text": "A food gives a cloudy white emulsion with ethanol. Which nutrient does it contain?",
        "requiredKeywords": [
         "lipid"
        ],
        "distractors": [
         "starch",
         "protein"
        ],
        "fillSentence": [
         "A cloudy white emulsion shows the food contains",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "lipid",
          "choices": [
           "lipid",
           "protein",
           "starch"
          ]
         }
        ],
        "modelSentence": "A cloudy white emulsion shows the food contains lipid.",
        "scrambledWords": [
         "A cloudy white emulsion shows the food contains lipid."
        ],
        "modelAnswer": "A cloudy white emulsion shows the food contains lipid."
       }
      ]
     },
     "bio-vitamins": {
      "title": "Vitamins & Deficiency Diseases",
      "emoji": "🍊",
      "definition": "Vitamins are needed in small amounts. Not getting enough of one over time causes a deficiency disease: vitamin B → beri-beri, vitamin D → rickets, vitamin C → scurvy. Vitamin D is made in the skin in sunlight, and is also found in oily fish.",
      "sketchPrompt": "Draw a three-row table: Vitamin | What it does | Disease if missing. Fill in B, D and C.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Vitamin B",
         "x": 0.2,
         "y": 0.2
        },
        {
         "label": "Vitamin D",
         "x": 0.2,
         "y": 0.5
        },
        {
         "label": "Vitamin C",
         "x": 0.2,
         "y": 0.8
        },
        {
         "label": "Beri-beri",
         "x": 0.8,
         "y": 0.2
        },
        {
         "label": "Rickets",
         "x": 0.8,
         "y": 0.5
        },
        {
         "label": "Scurvy",
         "x": 0.8,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         3
        ],
        [
         1,
         4
        ],
        [
         2,
         5
        ]
       ]
      },
      "sketchChecklist": [
       "vitamin B → beri-beri",
       "vitamin D → rickets",
       "vitamin C → scurvy",
       "what it does",
       "symptoms",
       "sunlight makes vitamin D in the skin"
      ],
      "keywords": [
       "vitamin B",
       "beri-beri",
       "vitamin D",
       "rickets",
       "vitamin C",
       "scurvy",
       "deficiency"
      ],
      "distractors": [
       "energy",
       "blood"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Which disease is caused by a lack of vitamin C?",
        "a": "Scurvy."
       },
       {
        "type": "KNOW",
        "q": "Which disease is caused by a lack of vitamin D?",
        "a": "Rickets."
       },
       {
        "type": "KNOW",
        "q": "Which disease is caused by a lack of vitamin B?",
        "a": "Beri-beri."
       },
       {
        "type": "WHY",
        "q": "Why does lack of vitamin D cause rickets?",
        "a": "Vitamin D helps the body absorb calcium. Without it the bones are soft and weak."
       },
       {
        "type": "COMPARE",
        "q": "Compare the symptoms of scurvy and beri-beri.",
        "a": "Scurvy: bleeding gums, skin bleeding, poor wound healing. Beri-beri: nerve damage, muscle weakness, poor coordination."
       },
       {
        "type": "EXPLAIN",
        "q": "A sailor has bleeding gums and wounds that heal slowly. Which vitamin is missing?",
        "a": "Vitamin C (he has scurvy)."
       },
       {
        "type": "KNOW",
        "q": "What is the main source of vitamin D for most people?",
        "a": "Sunlight. The skin makes vitamin D when it is exposed to sunshine."
       },
       {
        "type": "KNOW",
        "q": "Which foods contain vitamin D?",
        "a": "Oily fish such as mackerel, salmon and tuna."
       },
       {
        "type": "WHY",
        "q": "Why do people in Scotland risk vitamin D deficiency in winter?",
        "a": "At high latitudes there is very little sunshine in winter, so the skin makes too little vitamin D. Eating oily fish helps prevent it."
       },
       {
        "type": "WHY",
        "q": "Give two reasons why vitamin D deficiency is increasing in Thailand.",
        "a": "People spend a lot of time indoors (for example playing video games) and some avoid the sun to keep their skin less tanned."
       },
       {
        "type": "KNOW",
        "q": "How many essential vitamins are there, and which are they?",
        "a": "There are 13 essential vitamins: A, C, D, E, K and the B complex (thiamine, riboflavin, niacin, pantothenic acid, biotin, B6, B12 and folate)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why a lack of vitamin D causes rickets.",
       "requiredKeywords": [
        "calcium",
        "absorb",
        "bones"
       ],
       "distractors": [
        "energy",
        "blood"
       ],
       "fillSentence": [
        "Vitamin D helps the body",
        "___BLANK1___",
        "___BLANK2___",
        ". Without it the",
        "___BLANK3___",
        "become soft and weak."
       ],
       "blanks": [
        {
         "answer": "absorb",
         "choices": [
          "make",
          "release",
          "absorb"
         ]
        },
        {
         "answer": "calcium",
         "choices": [
          "sugar",
          "calcium",
          "iron"
         ]
        },
        {
         "answer": "bones",
         "choices": [
          "nerves",
          "muscles",
          "bones"
         ]
        }
       ],
       "modelSentence": "Vitamin D helps the body absorb calcium. Without it the bones become soft and weak.",
       "scrambledWords": [
        "Vitamin D helps the body absorb calcium.",
        "Without it the bones become soft and weak."
       ],
       "modelAnswer": "Vitamin D helps the body absorb calcium. Without it the bones become soft and weak."
      },
      "extraQuestions": [
       {
        "command": "NAME",
        "text": "Name the deficiency disease caused by a lack of vitamin C.",
        "requiredKeywords": [
         "scurvy"
        ],
        "distractors": [
         "rickets",
         "beri-beri"
        ],
        "fillSentence": [
         "A lack of vitamin C causes",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "scurvy",
          "choices": [
           "rickets",
           "beri-beri",
           "scurvy"
          ]
         }
        ],
        "modelSentence": "A lack of vitamin C causes scurvy.",
        "scrambledWords": [
         "A lack of vitamin C causes scurvy."
        ],
        "modelAnswer": "A lack of vitamin C causes scurvy."
       },
       {
        "command": "IDENTIFY",
        "text": "A child has bowed legs. Which vitamin is missing and what is the disease?",
        "requiredKeywords": [
         "vitamin D",
         "rickets"
        ],
        "distractors": [
         "vitamin C",
         "scurvy"
        ],
        "fillSentence": [
         "The child lacks vitamin",
         "___BLANK1___",
         "and has",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "D",
          "choices": [
           "C",
           "B",
           "D"
          ]
         },
         {
          "answer": "rickets",
          "choices": [
           "rickets",
           "beri-beri",
           "scurvy"
          ]
         }
        ],
        "modelSentence": "The child lacks vitamin D and has rickets.",
        "scrambledWords": [
         "The child lacks vitamin D and has rickets."
        ],
        "modelAnswer": "The child lacks vitamin D and has rickets."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why a child who stays indoors all day may lack vitamin D.",
        "requiredKeywords": [
         "skin",
         "sunlight",
         "calcium"
        ],
        "distractors": [
         "energy",
         "blood"
        ],
        "fillSentence": [
         "Vitamin D is made in the",
         "___BLANK1___",
         "when it is exposed to",
         "___BLANK2___",
         ". Staying indoors means too little is made, so less",
         "___BLANK3___",
         "is absorbed."
        ],
        "blanks": [
         {
          "answer": "skin",
          "choices": [
           "skin",
           "blood",
           "bones"
          ]
         },
         {
          "answer": "sunlight",
          "choices": [
           "sunlight",
           "water",
           "food"
          ]
         },
         {
          "answer": "calcium",
          "choices": [
           "calcium",
           "sugar",
           "iron"
          ]
         }
        ],
        "modelSentence": "Vitamin D is made in the skin when it is exposed to sunlight. Staying indoors means too little is made, so less calcium is absorbed.",
        "scrambledWords": [
         "Vitamin D is made in the skin when it is exposed to sunlight.",
         "Staying indoors means too little is made, so less calcium is absorbed."
        ],
        "modelAnswer": "Vitamin D is made in the skin when it is exposed to sunlight. Staying indoors means too little is made, so less calcium is absorbed."
       }
      ]
     },
     "bio-vitamin-a": {
      "title": "Vitamin A: Jobs, Sources & Too Much",
      "emoji": "🥕",
      "definition": "Vitamin A helps you see in the dark and supports immune function (white blood cells fighting pathogens). Sources: orange vegetables (carrots, pumpkin, sweet potato), dark green leaves, and liver, fish and dairy. It is fat-soluble and stored in the liver. Too much from animal sources (liver, supplements) causes hypervitaminosis A. Too much beta-carotene from plants only turns the skin orange (carotenosis).",
      "sketchPrompt": "Draw vitamin A in the middle. Arrows IN from its sources (orange vegetables; liver and dairy). Arrows OUT to its jobs (seeing in the dark; immune function).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Vitamin A",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Seeing in the dark",
         "x": 0.8,
         "y": 0.2
        },
        {
         "label": "Immune function",
         "x": 0.8,
         "y": 0.8
        },
        {
         "label": "Orange veg (carrots)",
         "x": 0.2,
         "y": 0.2
        },
        {
         "label": "Liver & dairy",
         "x": 0.2,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         0,
         1
        ],
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "sees in the dark",
       "immune function",
       "orange vegetables (beta-carotene)",
       "liver, fish, dairy",
       "fat-soluble, stored in the liver",
       "too much animal source = hypervitaminosis A",
       "too much plant source = orange skin"
      ],
      "keywords": [
       "vitamin A",
       "immune",
       "fat-soluble",
       "liver",
       "beta-carotene",
       "hypervitaminosis A",
       "carotenosis"
      ],
      "distractors": [
       "rickets",
       "calcium"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Give two jobs of vitamin A.",
        "a": "Seeing properly in the dark, and immune function (white blood cells fighting pathogens)."
       },
       {
        "type": "KNOW",
        "q": "Name good sources of vitamin A.",
        "a": "Orange vegetables (carrots, pumpkin, sweet potato), dark green leaves, and liver, fish and dairy foods."
       },
       {
        "type": "KNOW",
        "q": "What type of vitamin is vitamin A, and where is it stored?",
        "a": "It is fat-soluble and is stored in the liver."
       },
       {
        "type": "KNOW",
        "q": "What is beta-carotene?",
        "a": "The plant source of vitamin A. It is in all leaves but hidden by green chlorophyll, and is abundant in orange vegetables."
       },
       {
        "type": "COMPARE",
        "q": "Compare too much vitamin A from animal foods and from plants.",
        "a": "Animal sources (liver, supplements) can cause hypervitaminosis A, which is toxic. Too much beta-carotene from plants only turns the skin orange (carotenosis)."
       },
       {
        "type": "WHY",
        "q": "Why is eating a polar bear's liver dangerous?",
        "a": "The liver is full of stored vitamin A. Too much is toxic and can cause death."
       },
       {
        "type": "EXPLAIN",
        "q": "A person eats a lot of carrots and their skin turns orange. What is this called?",
        "a": "Carotenosis. Too much plant beta-carotene turns the skin orange, but it is not toxic like hypervitaminosis A."
       },
       {
        "type": "KNOW",
        "q": "Besides seeing in the dark and immune function, what else is vitamin A needed for?",
        "a": "A healthy pregnancy and breastfeeding."
       },
       {
        "type": "WHY",
        "q": "Why is too much vitamin A a special danger for children?",
        "a": "Children are especially vulnerable to vitamin A toxicity. People also differ genetically in how vulnerable they are."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why eating too much liver can be harmful.",
       "requiredKeywords": [
        "vitamin A",
        "stored",
        "toxic"
       ],
       "distractors": [
        "energy",
        "calcium"
       ],
       "fillSentence": [
        "Liver contains a lot of",
        "___BLANK1___",
        ", which is",
        "___BLANK2___",
        "in the body. Too much is",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "vitamin A",
         "choices": [
          "vitamin A",
          "vitamin C",
          "calcium"
         ]
        },
        {
         "answer": "stored",
         "choices": [
          "stored",
          "digested",
          "absorbed"
         ]
        },
        {
         "answer": "toxic",
         "choices": [
          "toxic",
          "useful",
          "harmless"
         ]
        }
       ],
       "modelSentence": "Liver contains a lot of vitamin A, which is stored in the body. Too much is toxic.",
       "scrambledWords": [
        "Liver contains a lot of vitamin A, which is stored in the body.",
        "Too much is toxic."
       ],
       "modelAnswer": "Liver contains a lot of vitamin A, which is stored in the body. Too much is toxic."
      },
      "extraQuestions": [
       {
        "command": "NAME",
        "text": "Name two jobs of vitamin A.",
        "requiredKeywords": [
         "dark",
         "immune"
        ],
        "distractors": [
         "bones",
         "calcium"
        ],
        "fillSentence": [
         "Vitamin A helps you see in the",
         "___BLANK1___",
         "and supports",
         "___BLANK2___",
         "function."
        ],
        "blanks": [
         {
          "answer": "dark",
          "choices": [
           "dark",
           "water",
           "sun"
          ]
         },
         {
          "answer": "immune",
          "choices": [
           "immune",
           "digestive",
           "bone"
          ]
         }
        ],
        "modelSentence": "Vitamin A helps you see in the dark and supports immune function.",
        "scrambledWords": [
         "Vitamin A helps you see in the dark and supports immune function."
        ],
        "modelAnswer": "Vitamin A helps you see in the dark and supports immune function."
       },
       {
        "command": "IDENTIFY",
        "text": "Which substance in orange vegetables is a plant source of vitamin A?",
        "requiredKeywords": [
         "beta-carotene"
        ],
        "distractors": [
         "calcium",
         "iodine"
        ],
        "fillSentence": [
         "The plant source of vitamin A is",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "beta-carotene",
          "choices": [
           "beta-carotene",
           "haemoglobin",
           "chlorophyll"
          ]
         }
        ],
        "modelSentence": "The plant source of vitamin A is beta-carotene.",
        "scrambledWords": [
         "The plant source of vitamin A is beta-carotene."
        ],
        "modelAnswer": "The plant source of vitamin A is beta-carotene."
       },
       {
        "command": "DESCRIBE",
        "text": "Describe the difference between hypervitaminosis A and carotenosis.",
        "requiredKeywords": [
         "animal",
         "toxic",
         "orange"
        ],
        "distractors": [
         "rickets",
         "scurvy"
        ],
        "fillSentence": [
         "Hypervitaminosis A is caused by too much vitamin A from",
         "___BLANK1___",
         "sources and is",
         "___BLANK2___",
         ". Carotenosis only turns the skin",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "animal",
          "choices": [
           "animal",
           "plant",
           "water"
          ]
         },
         {
          "answer": "toxic",
          "choices": [
           "toxic",
           "harmless",
           "useful"
          ]
         },
         {
          "answer": "orange",
          "choices": [
           "orange",
           "blue",
           "green"
          ]
         }
        ],
        "modelSentence": "Hypervitaminosis A is caused by too much vitamin A from animal sources and is toxic. Carotenosis only turns the skin orange.",
        "scrambledWords": [
         "Hypervitaminosis A is caused by too much vitamin A from animal sources and is toxic.",
         "Carotenosis only turns the skin orange."
        ],
        "modelAnswer": "Hypervitaminosis A is caused by too much vitamin A from animal sources and is toxic. Carotenosis only turns the skin orange."
       }
      ]
     },
     "bio-vitamin-c": {
      "title": "Vitamin C: Jobs, Sources & Scurvy",
      "emoji": "🍊",
      "definition": "Vitamin C keeps the skin healthy and is essential for healthy blood vessels and bones. Good sources are citrus fruits, Ma Yom, chillies, potatoes and brassicas such as cabbage. Too little vitamin C causes scurvy: the skin begins to bleed, especially between the teeth, and the person feels weak. European sailors on long voyages in small ships often got scurvy. Large Chinese junks carried fruiting plants in pots, so their sailors stayed healthy.",
      "sketchPrompt": "Draw vitamin C in the middle. Arrows IN from its sources (citrus fruits; cabbage, chillies and potatoes). Arrows OUT to its jobs (healthy skin; blood vessels and bones). Add what happens with too little: scurvy.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Vitamin C",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Healthy skin",
         "x": 0.8,
         "y": 0.2
        },
        {
         "label": "Blood vessels & bones",
         "x": 0.8,
         "y": 0.8
        },
        {
         "label": "Citrus fruits",
         "x": 0.2,
         "y": 0.2
        },
        {
         "label": "Cabbage, chillies, potatoes",
         "x": 0.2,
         "y": 0.8
        },
        {
         "label": "Too little = scurvy",
         "x": 0.5,
         "y": 0.92
        }
       ],
       "arrows": [
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         0,
         1
        ],
        [
         0,
         2
        ],
        [
         0,
         5
        ]
       ]
      },
      "sketchChecklist": [
       "keeps the skin healthy",
       "healthy blood vessels and bones",
       "citrus fruits",
       "cabbage, chillies, potatoes, Ma Yom",
       "too little = scurvy",
       "bleeding gums and skin"
      ],
      "keywords": [
       "vitamin C",
       "skin",
       "blood vessels",
       "bones",
       "scurvy",
       "citrus",
       "fruit"
      ],
      "distractors": [
       "rickets",
       "calcium"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Give three things vitamin C keeps healthy.",
        "a": "The skin, the blood vessels and the bones."
       },
       {
        "type": "KNOW",
        "q": "Name good sources of vitamin C.",
        "a": "Citrus fruits, Ma Yom, chillies, potatoes and brassicas such as cabbage."
       },
       {
        "type": "KNOW",
        "q": "What disease is caused by too little vitamin C?",
        "a": "Scurvy."
       },
       {
        "type": "KNOW",
        "q": "What are the symptoms of scurvy?",
        "a": "The skin begins to bleed, especially between the teeth (bleeding gums), and the person feels weak."
       },
       {
        "type": "WHY",
        "q": "Why do people who cannot get enough fruit and vegetables get scurvy?",
        "a": "Fruit and vegetables are the main source of vitamin C. Without it the skin, blood vessels and bones cannot stay healthy."
       },
       {
        "type": "WHY",
        "q": "Why did European sailors on small ships often get scurvy, but Chinese sailors did not?",
        "a": "Small ships had little fresh fruit and vegetables, so little vitamin C. Large Chinese junks carried fruiting plants in pots, so the sailors stayed healthy."
       },
       {
        "type": "COMPARE",
        "q": "Compare the deficiency diseases of vitamin C and vitamin D.",
        "a": "Too little vitamin C causes scurvy (bleeding skin and gums). Too little vitamin D causes rickets (weak bones, because calcium is not absorbed)."
       },
       {
        "type": "EXPLAIN",
        "q": "A person eats no fruit or vegetables for months and their gums bleed. What is wrong?",
        "a": "They lack vitamin C and have scurvy."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why sailors on small ships on long voyages often got scurvy.",
       "requiredKeywords": [
        "fruit",
        "vitamin C",
        "scurvy"
       ],
       "distractors": [
        "calcium",
        "energy"
       ],
       "fillSentence": [
        "They had little",
        "___BLANK1___",
        ", so they did not get enough",
        "___BLANK2___",
        ". A lack of vitamin C causes",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "fresh fruit",
         "choices": [
          "fresh fruit",
          "sunlight",
          "salt"
         ]
        },
        {
         "answer": "vitamin C",
         "choices": [
          "vitamin C",
          "vitamin D",
          "calcium"
         ]
        },
        {
         "answer": "scurvy",
         "choices": [
          "scurvy",
          "rickets",
          "carotenosis"
         ]
        }
       ],
       "modelSentence": "They had little fresh fruit, so they did not get enough vitamin C. A lack of vitamin C causes scurvy.",
       "scrambledWords": [
        "They had little fresh fruit, so they did not get enough vitamin C.",
        "A lack of vitamin C causes scurvy."
       ],
       "modelAnswer": "They had little fresh fruit, so they did not get enough vitamin C. A lack of vitamin C causes scurvy."
      },
      "extraQuestions": [
       {
        "command": "NAME",
        "text": "Name two things vitamin C keeps healthy.",
        "requiredKeywords": [
         "skin",
         "blood vessels"
        ],
        "distractors": [
         "muscles",
         "nerves"
        ],
        "fillSentence": [
         "Vitamin C keeps the",
         "___BLANK1___",
         "healthy and is essential for healthy",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "skin",
          "choices": [
           "skin",
           "hair",
           "lungs"
          ]
         },
         {
          "answer": "blood vessels",
          "choices": [
           "blood vessels",
           "muscles",
           "nerves"
          ]
         }
        ],
        "modelSentence": "Vitamin C keeps the skin healthy and is essential for healthy blood vessels.",
        "scrambledWords": [
         "Vitamin C keeps the skin healthy and is essential for healthy blood vessels."
        ],
        "modelAnswer": "Vitamin C keeps the skin healthy and is essential for healthy blood vessels."
       },
       {
        "command": "DESCRIBE",
        "text": "Describe the symptoms of scurvy.",
        "requiredKeywords": [
         "gums",
         "bleed"
        ],
        "distractors": [
         "swell",
         "itch"
        ],
        "fillSentence": [
         "In scurvy the skin and",
         "___BLANK1___",
         "___BLANK2___",
         ", especially between the teeth."
        ],
        "blanks": [
         {
          "answer": "gums",
          "choices": [
           "gums",
           "eyes",
           "bones"
          ]
         },
         {
          "answer": "bleed",
          "choices": [
           "bleed",
           "swell",
           "peel"
          ]
         }
        ],
        "modelSentence": "In scurvy the skin and gums bleed, especially between the teeth.",
        "scrambledWords": [
         "In scurvy the skin and gums bleed, especially between the teeth."
        ],
        "modelAnswer": "In scurvy the skin and gums bleed, especially between the teeth."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain how Chinese sailors stayed healthier than European sailors on long voyages.",
        "requiredKeywords": [
         "fruit",
         "vitamin C"
        ],
        "distractors": [
         "calcium",
         "salt"
        ],
        "fillSentence": [
         "Chinese junks carried",
         "___BLANK1___",
         "in pots, so the sailors got enough",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "fruiting plants",
          "choices": [
           "fruiting plants",
           "salt fish",
           "water barrels"
          ]
         },
         {
          "answer": "vitamin C",
          "choices": [
           "vitamin C",
           "vitamin D",
           "calcium"
          ]
         }
        ],
        "modelSentence": "Chinese junks carried fruiting plants in pots, so the sailors got enough vitamin C.",
        "scrambledWords": [
         "Chinese junks carried fruiting plants in pots, so the sailors got enough vitamin C."
        ],
        "modelAnswer": "Chinese junks carried fruiting plants in pots, so the sailors got enough vitamin C."
       }
      ]
     },
     "bio-minerals-water": {
      "title": "Minerals & Water",
      "emoji": "💧",
      "definition": "Minerals are needed in small amounts for the body to work, for example calcium for bones and teeth and iron for red blood cells. Water is the solvent for chemical reactions and carries substances around the body.",
      "sketchPrompt": "Draw a body outline. Label bones and teeth (calcium), blood (iron) and a water drop (solvent / transport).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Calcium",
         "x": 0.2,
         "y": 0.25
        },
        {
         "label": "Iron",
         "x": 0.2,
         "y": 0.75
        },
        {
         "label": "Water",
         "x": 0.8,
         "y": 0.5
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "calcium → bones and teeth",
       "iron → red blood cells",
       "water → solvent, transport"
      ],
      "keywords": [
       "minerals",
       "calcium",
       "iron",
       "water",
       "solvent",
       "transport"
      ],
      "distractors": [
       "energy",
       "insulation"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Why does the body need water?",
        "a": "It is the solvent for chemical reactions and carries substances around."
       },
       {
        "type": "KNOW",
        "q": "Which mineral is needed for strong bones and teeth?",
        "a": "Calcium."
       },
       {
        "type": "KNOW",
        "q": "Which mineral is needed to make red blood cells carry oxygen?",
        "a": "Iron."
       },
       {
        "type": "WHY",
        "q": "Why is water called a solvent in the body?",
        "a": "Substances dissolve in it, so chemical reactions can happen."
       },
       {
        "type": "COMPARE",
        "q": "Compare what the body needs minerals and vitamins for.",
        "a": "Both are needed in small amounts to keep the body working. They have different jobs."
       },
       {
        "type": "EXPLAIN",
        "q": "A teenager's bones are growing fast. Which mineral is important?",
        "a": "Calcium."
       },
       {
        "type": "KNOW",
        "q": "What do the symbols Ca²⁺ and Fe²⁺/Fe³⁺ stand for?",
        "a": "Calcium ions and iron ions. Iron can form Fe²⁺ or Fe³⁺."
       },
       {
        "type": "KNOW",
        "q": "What are metabolic processes?",
        "a": "How the body is built and repaired using enzymes and food. Food is broken down by digestion, then new molecules are made with the help of enzymes."
       },
       {
        "type": "KNOW",
        "q": "Why do enzymes need minerals such as zinc and copper?",
        "a": "These minerals are cofactors. The enzymes will not work unless the cofactors are present."
       },
       {
        "type": "KNOW",
        "q": "Which mineral is in phosphate, and where is phosphate used in the body?",
        "a": "Phosphorus. Phosphate is in the skeleton and teeth (calcium apatite) and in ATP, the molecule organisms use for energy."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why calcium is important for teenagers.",
       "requiredKeywords": [
        "bones",
        "teeth",
        "strong"
       ],
       "distractors": [
        "energy",
        "insulation"
       ],
       "fillSentence": [
        "Calcium makes",
        "___BLANK1___",
        "and",
        "___BLANK2___",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "bones",
         "choices": [
          "nerves",
          "muscles",
          "bones"
         ]
        },
        {
         "answer": "teeth",
         "choices": [
          "skin",
          "teeth",
          "hair"
         ]
        },
        {
         "answer": "strong",
         "choices": [
          "soft",
          "strong",
          "weak"
         ]
        }
       ],
       "modelSentence": "Calcium makes bones and teeth strong.",
       "scrambledWords": [
        "Calcium makes bones and teeth strong."
       ],
       "modelAnswer": "Calcium makes bones and teeth strong."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State two reasons the body needs water.",
        "requiredKeywords": [
         "solvent",
         "transport"
        ],
        "distractors": [
         "energy",
         "growth"
        ],
        "fillSentence": [
         "Water is a",
         "___BLANK1___",
         "for reactions and helps",
         "___BLANK2___",
         "substances."
        ],
        "blanks": [
         {
          "answer": "solvent",
          "choices": [
           "solvent",
           "fuel",
           "store"
          ]
         },
         {
          "answer": "transport",
          "choices": [
           "transport",
           "freeze",
           "burn"
          ]
         }
        ],
        "modelSentence": "Water is a solvent for reactions and helps transport substances.",
        "scrambledWords": [
         "Water is a solvent for reactions and helps transport substances."
        ],
        "modelAnswer": "Water is a solvent for reactions and helps transport substances."
       },
       {
        "command": "SUGGEST",
        "text": "A person feels tired and has pale skin. Which mineral might they lack?",
        "requiredKeywords": [
         "iron"
        ],
        "distractors": [
         "calcium",
         "sodium"
        ],
        "fillSentence": [
         "They may lack",
         "___BLANK1___",
         ", which is needed for red blood cells."
        ],
        "blanks": [
         {
          "answer": "iron",
          "choices": [
           "sugar",
           "calcium",
           "iron"
          ]
         }
        ],
        "modelSentence": "They may lack iron, which is needed for red blood cells.",
        "scrambledWords": [
         "They may lack iron, which is needed for red blood cells."
        ],
        "modelAnswer": "They may lack iron, which is needed for red blood cells."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why the body needs minerals such as zinc and copper.",
        "requiredKeywords": [
         "cofactor",
         "enzyme"
        ],
        "distractors": [
         "bones",
         "fibre"
        ],
        "fillSentence": [
         "Minerals such as zinc and copper are",
         "___BLANK1___",
         "in",
         "___BLANK2___",
         ", which will not work without them."
        ],
        "blanks": [
         {
          "answer": "cofactors",
          "choices": [
           "cofactors",
           "vitamins",
           "fibre"
          ]
         },
         {
          "answer": "enzymes",
          "choices": [
           "enzymes",
           "bones",
           "ions"
          ]
         }
        ],
        "modelSentence": "Minerals such as zinc and copper are cofactors in enzymes, which will not work without them.",
        "scrambledWords": [
         "Minerals such as zinc and copper are cofactors in enzymes, which will not work without them."
        ],
        "modelAnswer": "Minerals such as zinc and copper are cofactors in enzymes, which will not work without them."
       }
      ]
     }
    }
   },
   "healthy-diet": {
    "label": "Healthy Diet",
    "concepts": {
     "bio-balanced-diet": {
      "title": "Balanced Diet & Energy",
      "emoji": "🥗",
      "definition": "A balanced diet gives the correct amounts of nutrients, minerals, water and energy for the body's daily needs. The energy needed depends on age, sex, activity level and growth.",
      "sketchPrompt": "Draw a plate for a healthy diet with all the food groups. Beside it, draw two people: an active athlete and someone sitting. Show who needs more energy.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Food groups",
         "x": 0.2,
         "y": 0.3
        },
        {
         "label": "Energy needs",
         "x": 0.8,
         "y": 0.3
        },
        {
         "label": "Age / sex",
         "x": 0.8,
         "y": 0.7
        },
        {
         "label": "Activity",
         "x": 0.5,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         1,
         2
        ],
        [
         1,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "food groups on the plate",
       "athlete (more energy)",
       "sitting person (less energy)"
      ],
      "keywords": [
       "balanced diet",
       "energy",
       "age",
       "sex",
       "activity",
       "food groups",
       "nutrients"
      ],
      "distractors": [
       "age",
       "sleep"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a balanced diet?",
        "a": "Food with the right proportions of nutrients, minerals, water and energy for daily needs."
       },
       {
        "type": "KNOW",
        "q": "Name three things that change how much energy a person needs.",
        "a": "Age, sex, physical activity (and growth stage)."
       },
       {
        "type": "WHY",
        "q": "Why do teenagers need a lot of energy?",
        "a": "They are growing quickly and are often active."
       },
       {
        "type": "COMPARE",
        "q": "Who needs more energy: a daily runner or a person who sits all day?",
        "a": "The runner, because activity uses more energy."
       },
       {
        "type": "EXPLAIN",
        "q": "Why should you eat from all the food groups?",
        "a": "Each group supplies different nutrients the body needs."
       },
       {
        "type": "EXPLAIN",
        "q": "A diet has lots of sweets and no vegetables. Is it balanced?",
        "a": "No. It lacks other nutrients, minerals and fibre."
       },
       {
        "type": "WHY",
        "q": "Why is a balanced diet different in different countries?",
        "a": "Different countries have different foods and different people need different amounts. A balanced diet must still give enough energy, vitamins, minerals, fibre and water."
       },
       {
        "type": "KNOW",
        "q": "What should a balanced diet have lots of, quite a lot of, and not too much of?",
        "a": "Lots of fresh fruit and vegetables (minerals, vitamins, fibre). Plenty of rice, bread and pasta (starch, fibre). Quite a lot of meat, fish, eggs, pulses and dairy (protein). Not too many sweets or sugary foods."
       },
       {
        "type": "KNOW",
        "q": "Which foods must you not eat too much of?",
        "a": "Fats, red meat, sugars and starches."
       },
       {
        "type": "WHY",
        "q": "Why can an unbalanced diet harm your health?",
        "a": "It can cause metabolic diseases or weight gain, which can lead to other medical problems."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why a daily runner needs more energy than someone who sits all day.",
       "requiredKeywords": [
        "activity",
        "energy",
        "muscles"
       ],
       "distractors": [
        "age",
        "sleep"
       ],
       "fillSentence": [
        "Running is more physical",
        "___BLANK1___",
        ", so the runner uses more",
        "___BLANK2___",
        "than the person who sits."
       ],
       "blanks": [
        {
         "answer": "activity",
         "choices": [
          "rest",
          "activity",
          "food"
         ]
        },
        {
         "answer": "energy",
         "choices": [
          "energy",
          "water",
          "sleep"
         ]
        }
       ],
       "modelSentence": "Running is more physical activity, so the runner's muscles use more energy than the person who sits.",
       "scrambledWords": [
        "Running is more physical activity,",
        "so the runner's muscles use more energy than the person who sits."
       ],
       "modelAnswer": "Running is more physical activity, so the runner's muscles use more energy than the person who sits."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is a balanced diet?",
        "requiredKeywords": [
         "nutrients",
         "proportions",
         "energy"
        ],
        "distractors": [
         "sugar",
         "fat"
        ],
        "fillSentence": [
         "A balanced diet has the correct",
         "___BLANK1___",
         "of nutrients, minerals, water and",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "proportions",
          "choices": [
           "proportions",
           "colours",
           "sizes"
          ]
         },
         {
          "answer": "energy",
          "choices": [
           "energy",
           "heat",
           "light"
          ]
         }
        ],
        "modelSentence": "A balanced diet has the correct proportions of nutrients, minerals, water and energy.",
        "scrambledWords": [
         "A balanced diet has the correct proportions of nutrients,",
         "minerals,",
         "water and energy."
        ],
        "modelAnswer": "A balanced diet has the correct proportions of nutrients, minerals, water and energy."
       },
       {
        "command": "NAME",
        "text": "Name three things that affect how much energy a person needs.",
        "requiredKeywords": [
         "age",
         "sex",
         "activity"
        ],
        "distractors": [
         "height",
         "eye colour"
        ],
        "fillSentence": [
         "Energy needs depend on age,",
         "___BLANK1___",
         "and physical",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "sex",
          "choices": [
           "height",
           "sex",
           "hair"
          ]
         },
         {
          "answer": "activity",
          "choices": [
           "rest",
           "activity",
           "diet"
          ]
         }
        ],
        "modelSentence": "Energy needs depend on age, sex and physical activity.",
        "scrambledWords": [
         "Energy needs depend on age, sex and physical activity."
        ],
        "modelAnswer": "Energy needs depend on age, sex and physical activity."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why eating too much fat and sugar is not part of a balanced diet.",
        "requiredKeywords": [
         "weight",
         "metabolic"
        ],
        "distractors": [
         "bones",
         "fibre"
        ],
        "fillSentence": [
         "Too much fat or sugar can cause",
         "___BLANK1___",
         "gain and",
         "___BLANK2___",
         "diseases."
        ],
        "blanks": [
         {
          "answer": "weight",
          "choices": [
           "weight",
           "height",
           "muscle"
          ]
         },
         {
          "answer": "metabolic",
          "choices": [
           "metabolic",
           "bone",
           "skin"
          ]
         }
        ],
        "modelSentence": "Too much fat or sugar can cause weight gain and metabolic diseases.",
        "scrambledWords": [
         "Too much fat or sugar can cause weight gain and metabolic diseases."
        ],
        "modelAnswer": "Too much fat or sugar can cause weight gain and metabolic diseases."
       }
      ]
     },
     "bio-fibre": {
      "title": "Fibre & Ultra-Processed Food",
      "emoji": "🥦",
      "definition": "Fibre is plant material the body cannot digest. It helps food move through the gut. Diets high in ultra-processed food and low in fibre are linked to metabolic diseases such as diabetes.",
      "sketchPrompt": "Draw two plates side by side: one with vegetables, fruit and whole grains (high fibre), one with fast food and sweets (UPF). Draw a happy and an unhappy gut under them.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "High fibre",
         "x": 0.2,
         "y": 0.3
        },
        {
         "label": "UPF",
         "x": 0.8,
         "y": 0.3
        },
        {
         "label": "Healthy gut",
         "x": 0.2,
         "y": 0.8
        },
        {
         "label": "Diabetes risk",
         "x": 0.8,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "high-fibre plate",
       "ultra-processed plate",
       "healthy gut",
       "metabolic disease risk"
      ],
      "keywords": [
       "fibre",
       "ultra-processed food",
       "gut",
       "digestion",
       "diabetes",
       "metabolic"
      ],
      "distractors": [
       "energy",
       "bones"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is fibre?",
        "a": "Plant material that the body cannot digest."
       },
       {
        "type": "KNOW",
        "q": "What does fibre do in the gut?",
        "a": "It keeps food moving and helps digestion run smoothly."
       },
       {
        "type": "KNOW",
        "q": "What does UPF stand for?",
        "a": "Ultra-processed food."
       },
       {
        "type": "WHY",
        "q": "Why are people getting less fibre today?",
        "a": "They eat more ultra-processed foods, which are low in fibre."
       },
       {
        "type": "COMPARE",
        "q": "Compare a high-fibre diet with a diet full of UPFs.",
        "a": "High fibre keeps the gut healthy. A diet full of UPFs is linked to metabolic diseases such as diabetes."
       },
       {
        "type": "EXPLAIN",
        "q": "Name one disease linked to low fibre and high UPF intake.",
        "a": "Diabetes."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why fibre is beneficial.",
       "requiredKeywords": [
        "gut",
        "digestion",
        "smooth"
       ],
       "distractors": [
        "energy",
        "bones"
       ],
       "fillSentence": [
        "Fibre helps food move through the",
        "___BLANK1___",
        "so",
        "___BLANK2___",
        "is smooth."
       ],
       "blanks": [
        {
         "answer": "gut",
         "choices": [
          "lungs",
          "heart",
          "gut"
         ]
        },
        {
         "answer": "digestion",
         "choices": [
          "growth",
          "breathing",
          "digestion"
         ]
        }
       ],
       "modelSentence": "Fibre helps food move through the gut so digestion is smooth.",
       "scrambledWords": [
        "Fibre helps food move through the gut so digestion is smooth."
       ],
       "modelAnswer": "Fibre helps food move through the gut so digestion is smooth."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain the link between ultra-processed food and diabetes.",
        "requiredKeywords": [
         "low fibre",
         "UPF",
         "metabolic"
        ],
        "distractors": [
         "high fibre",
         "exercise"
        ],
        "fillSentence": [
         "Diets high in",
         "___BLANK1___",
         "and low in",
         "___BLANK2___",
         "are linked to",
         "___BLANK3___",
         "diseases such as diabetes."
        ],
        "blanks": [
         {
          "answer": "UPF",
          "choices": [
           "fibre",
           "UPF",
           "protein"
          ]
         },
         {
          "answer": "fibre",
          "choices": [
           "sugar",
           "water",
           "fibre"
          ]
         },
         {
          "answer": "metabolic",
          "choices": [
           "bone",
           "heart",
           "metabolic"
          ]
         }
        ],
        "modelSentence": "Diets high in UPF and low in fibre are linked to metabolic diseases such as diabetes.",
        "scrambledWords": [
         "Diets high in UPF and low in fibre are linked to metabolic diseases such as diabetes."
        ],
        "modelAnswer": "Diets high in UPF and low in fibre are linked to metabolic diseases such as diabetes."
       },
       {
        "command": "WHAT IS",
        "text": "What is fibre?",
        "requiredKeywords": [
         "plant",
         "digest"
        ],
        "distractors": [
         "animal",
         "vitamin"
        ],
        "fillSentence": [
         "Fibre is",
         "___BLANK1___",
         "material that the body cannot",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "plant",
          "choices": [
           "metal",
           "animal",
           "plant"
          ]
         },
         {
          "answer": "digest",
          "choices": [
           "see",
           "taste",
           "digest"
          ]
         }
        ],
        "modelSentence": "Fibre is plant material that the body cannot digest.",
        "scrambledWords": [
         "Fibre is plant material that the body cannot digest."
        ],
        "modelAnswer": "Fibre is plant material that the body cannot digest."
       }
      ]
     },
     "bio-fibre-types": {
      "title": "Fibre Types & Peristalsis",
      "emoji": "🌾",
      "definition": "Fibre comes from plants such as vegetables and grains. It is soluble or insoluble, and regular fibre is linked to good health. Bulking fibre absorbs and holds water, which promotes bowel movements. Viscous fibre thickens the faecal mass. Fermentable fibre feeds the single-celled organisms (prokaryotes) in the gut, which ferment it and make short-chain fatty acids that are critical for gut health. Fibre helps peristalsis: the way the gut moves food along its length.",
      "sketchPrompt": "Draw fibre at the top with three arrows down: bulking, viscous and fermentable. Under each one, write what it does.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Fibre",
         "x": 0.5,
         "y": 0.12
        },
        {
         "label": "Bulking",
         "x": 0.2,
         "y": 0.5
        },
        {
         "label": "Viscous",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Fermentable",
         "x": 0.8,
         "y": 0.5
        },
        {
         "label": "Holds water",
         "x": 0.2,
         "y": 0.88
        },
        {
         "label": "Thickens faecal mass",
         "x": 0.5,
         "y": 0.88
        },
        {
         "label": "Feeds gut bacteria",
         "x": 0.8,
         "y": 0.88
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ],
        [
         0,
         3
        ],
        [
         1,
         4
        ],
        [
         2,
         5
        ],
        [
         3,
         6
        ]
       ]
      },
      "sketchChecklist": [
       "fibre is in vegetables and grains",
       "bulking fibre: absorbs and holds water",
       "viscous fibre: thickens the faecal mass",
       "fermentable fibre: feeds gut microorganisms",
       "short-chain fatty acids are critical for gut health",
       "peristalsis moves food along the gut"
      ],
      "keywords": [
       "fibre",
       "bulking",
       "viscous",
       "fermentable",
       "peristalsis",
       "gut",
       "water"
      ],
      "distractors": [
       "enzymes",
       "calcium"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Which foods are rich in fibre?",
        "a": "Vegetables and grains."
       },
       {
        "type": "KNOW",
        "q": "What are the two groups of dietary fibre?",
        "a": "Soluble and insoluble."
       },
       {
        "type": "KNOW",
        "q": "What is peristalsis?",
        "a": "The way the gut moves food along its whole length, from the stomach to the anus."
       },
       {
        "type": "KNOW",
        "q": "What does bulking fibre do?",
        "a": "It absorbs and holds water, which promotes bowel movements."
       },
       {
        "type": "KNOW",
        "q": "What does viscous fibre do?",
        "a": "It thickens the faecal mass."
       },
       {
        "type": "KNOW",
        "q": "What does fermentable fibre do?",
        "a": "It feeds the single-celled organisms (prokaryotes) in the gut. They ferment it and make short-chain fatty acids, which are critical for gut health."
       },
       {
        "type": "COMPARE",
        "q": "Compare bulking, viscous and fermentable fibre.",
        "a": "Bulking fibre holds water. Viscous fibre thickens the faecal mass. Fermentable fibre feeds the gut microorganisms."
       },
       {
        "type": "WHY",
        "q": "Why is eating fibre regularly linked to good health?",
        "a": "Fibre helps peristalsis and bowel movements, and feeds the gut microorganisms that make short-chain fatty acids."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe the three types of fibre and what each one does.",
       "requiredKeywords": [
        "bulking",
        "viscous",
        "fermentable"
       ],
       "distractors": [
        "enzymes",
        "calcium"
       ],
       "fillSentence": [
        "___BLANK1___",
        "fibre holds water.",
        "___BLANK2___",
        "fibre thickens the faecal mass.",
        "___BLANK3___",
        "fibre feeds the gut microorganisms."
       ],
       "blanks": [
        {
         "answer": "Bulking",
         "choices": [
          "Bulking",
          "Soluble",
          "Mineral"
         ]
        },
        {
         "answer": "Viscous",
         "choices": [
          "Viscous",
          "Bulking",
          "Mineral"
         ]
        },
        {
         "answer": "Fermentable",
         "choices": [
          "Fermentable",
          "Insoluble",
          "Vitamin"
         ]
        }
       ],
       "modelSentence": "Bulking fibre holds water. Viscous fibre thickens the faecal mass. Fermentable fibre feeds the gut microorganisms.",
       "scrambledWords": [
        "Bulking fibre holds water.",
        "Viscous fibre thickens the faecal mass.",
        "Fermentable fibre feeds the gut microorganisms."
       ],
       "modelAnswer": "Bulking fibre holds water. Viscous fibre thickens the faecal mass. Fermentable fibre feeds the gut microorganisms."
      },
      "extraQuestions": [
       {
        "command": "DEFINE",
        "text": "What is peristalsis?",
        "requiredKeywords": [
         "gut",
         "food"
        ],
        "distractors": [
         "blood",
         "bones"
        ],
        "fillSentence": [
         "Peristalsis is how the",
         "___BLANK1___",
         "moves",
         "___BLANK2___",
         "along its length."
        ],
        "blanks": [
         {
          "answer": "gut",
          "choices": [
           "gut",
           "heart",
           "lung"
          ]
         },
         {
          "answer": "food",
          "choices": [
           "food",
           "blood",
           "air"
          ]
         }
        ],
        "modelSentence": "Peristalsis is how the gut moves food along its length.",
        "scrambledWords": [
         "Peristalsis is how the gut moves food along its length."
        ],
        "modelAnswer": "Peristalsis is how the gut moves food along its length."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why bulking fibre helps bowel movements.",
        "requiredKeywords": [
         "water",
         "bowel"
        ],
        "distractors": [
         "calcium",
         "vitamin"
        ],
        "fillSentence": [
         "Bulking fibre absorbs and holds",
         "___BLANK1___",
         ", which promotes",
         "___BLANK2___",
         "movements."
        ],
        "blanks": [
         {
          "answer": "water",
          "choices": [
           "water",
           "oxygen",
           "iron"
          ]
         },
         {
          "answer": "bowel",
          "choices": [
           "bowel",
           "bone",
           "blood"
          ]
         }
        ],
        "modelSentence": "Bulking fibre absorbs and holds water, which promotes bowel movements.",
        "scrambledWords": [
         "Bulking fibre absorbs and holds water, which promotes bowel movements."
        ],
        "modelAnswer": "Bulking fibre absorbs and holds water, which promotes bowel movements."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain how fermentable fibre helps gut health.",
        "requiredKeywords": [
         "fatty acids",
         "gut"
        ],
        "distractors": [
         "calcium",
         "oxygen"
        ],
        "fillSentence": [
         "Fermentable fibre feeds the gut",
         "___BLANK1___",
         ", which make short-chain",
         "___BLANK2___",
         "that are critical for gut health."
        ],
        "blanks": [
         {
          "answer": "microorganisms",
          "choices": [
           "microorganisms",
           "enzymes",
           "vitamins"
          ]
         },
         {
          "answer": "fatty acids",
          "choices": [
           "fatty acids",
           "minerals",
           "proteins"
          ]
         }
        ],
        "modelSentence": "Fermentable fibre feeds the gut microorganisms, which make short-chain fatty acids that are critical for gut health.",
        "scrambledWords": [
         "Fermentable fibre feeds the gut microorganisms, which make short-chain fatty acids that are critical for gut health."
        ],
        "modelAnswer": "Fermentable fibre feeds the gut microorganisms, which make short-chain fatty acids that are critical for gut health."
       }
      ]
     }
    }
   },
   "growth-health": {
    "label": "Growth & Health",
    "concepts": {
     "bio-growth": {
      "title": "Growth, Development & Exercise",
      "emoji": "🌱",
      "definition": "Growth is an increase in size, mass or number of cells that can be measured. Development is an increase in complexity: skills and organ systems mature.",
      "sketchPrompt": "Draw a baby, a child and a teenager. Under them mark GROWTH (taller, heavier) on one line and DEVELOPMENT (new skills) on another.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Growth",
         "x": 0.2,
         "y": 0.3
        },
        {
         "label": "Development",
         "x": 0.8,
         "y": 0.3
        },
        {
         "label": "Size, mass",
         "x": 0.2,
         "y": 0.75
        },
        {
         "label": "Skills",
         "x": 0.8,
         "y": 0.75
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "growth (size, mass)",
       "development (skills, maturity)",
       "baby",
       "child",
       "teenager"
      ],
      "keywords": [
       "growth",
       "development",
       "size",
       "mass",
       "skills",
       "exercise",
       "health"
      ],
      "distractors": [
       "skills",
       "complexity"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is growth?",
        "a": "A measurable increase in size, mass or number of cells."
       },
       {
        "type": "KNOW",
        "q": "What is development?",
        "a": "An increase in complexity: skills and organ systems become more mature."
       },
       {
        "type": "COMPARE",
        "q": "Compare growth and development.",
        "a": "Growth can be measured (size, mass). Development is about new skills and maturity."
       },
       {
        "type": "EXPLAIN",
        "q": "A baby doubles her weight in six months. Growth or development?",
        "a": "Growth."
       },
       {
        "type": "EXPLAIN",
        "q": "A toddler learns to walk. Growth or development?",
        "a": "Development."
       },
       {
        "type": "WHY",
        "q": "Why is regular exercise good for health?",
        "a": "It keeps the heart, muscles and bones healthy."
       }
      ],
      "question": {
       "command": "WHAT IS",
       "text": "What is growth?",
       "requiredKeywords": [
        "increase",
        "size",
        "mass"
       ],
       "distractors": [
        "skills",
        "complexity"
       ],
       "fillSentence": [
        "Growth is an",
        "___BLANK1___",
        "in",
        "___BLANK2___",
        "or mass that can be measured."
       ],
       "blanks": [
        {
         "answer": "increase",
         "choices": [
          "decrease",
          "increase",
          "change"
         ]
        },
        {
         "answer": "size",
         "choices": [
          "speed",
          "colour",
          "size"
         ]
        }
       ],
       "modelSentence": "Growth is an increase in size or mass that can be measured.",
       "scrambledWords": [
        "Growth is an increase in size or mass that can be measured."
       ],
       "modelAnswer": "Growth is an increase in size or mass that can be measured."
      },
      "extraQuestions": [
       {
        "command": "COMPARE",
        "text": "Compare growth and development.",
        "requiredKeywords": [
         "measured",
         "skills",
         "complexity"
        ],
        "distractors": [
         "size only"
        ],
        "fillSentence": [
         "Growth can be",
         "___BLANK1___",
         ", but development is an increase in",
         "___BLANK2___",
         "and",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "measured",
          "choices": [
           "measured",
           "ignored",
           "stopped"
          ]
         },
         {
          "answer": "complexity",
          "choices": [
           "complexity",
           "mass",
           "size"
          ]
         },
         {
          "answer": "skills",
          "choices": [
           "weight",
           "height",
           "skills"
          ]
         }
        ],
        "modelSentence": "Growth can be measured, but development is an increase in complexity and skills.",
        "scrambledWords": [
         "Growth can be measured,",
         "but development is an increase in complexity and skills."
        ],
        "modelAnswer": "Growth can be measured, but development is an increase in complexity and skills."
       },
       {
        "command": "CLASSIFY",
        "text": "A child learns to talk. Is this growth or development? Explain.",
        "requiredKeywords": [
         "development",
         "skills"
        ],
        "distractors": [
         "growth",
         "size"
        ],
        "fillSentence": [
         "This is",
         "___BLANK1___",
         "because the child gains new",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "development",
          "choices": [
           "development",
           "growth",
           "weight"
          ]
         },
         {
          "answer": "skills",
          "choices": [
           "height",
           "skills",
           "size"
          ]
         }
        ],
        "modelSentence": "This is development because the child gains new skills.",
        "scrambledWords": [
         "This is development because the child gains new skills."
        ],
        "modelAnswer": "This is development because the child gains new skills."
       }
      ]
     },
     "bio-smoking": {
      "title": "The Effects of Smoking",
      "emoji": "🚭",
      "definition": "Tobacco smoke carries harmful substances into the lungs and blood: nicotine, tar, carbon monoxide and tiny particles. They harm smokers, people who breathe the smoke, and a country's public health.",
      "sketchPrompt": "Draw lungs, with arrows from the smoke into the blood and on to the brain. Label the four harmful substances.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Smoke",
         "x": 0.12,
         "y": 0.3
        },
        {
         "label": "Lungs",
         "x": 0.4,
         "y": 0.3
        },
        {
         "label": "Blood",
         "x": 0.68,
         "y": 0.3
        },
        {
         "label": "Brain",
         "x": 0.88,
         "y": 0.3
        },
        {
         "label": "Nicotine / tar / CO / particles",
         "x": 0.5,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "nicotine",
       "tar",
       "carbon monoxide",
       "particles (PM2.5 / PM5 / PM10)",
       "lungs",
       "blood",
       "brain"
      ],
      "keywords": [
       "nicotine",
       "tar",
       "carbon monoxide",
       "particulates",
       "haemoglobin",
       "passive smoking",
       "public health"
      ],
      "distractors": [
       "tar",
       "nicotine"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Which substance in smoke is addictive?",
        "a": "Nicotine."
       },
       {
        "type": "KNOW",
        "q": "What does tar do?",
        "a": "It coats the lungs, destroys cilia and causes cancer."
       },
       {
        "type": "KNOW",
        "q": "What does carbon monoxide do?",
        "a": "It binds to haemoglobin so less oxygen is carried around the body."
       },
       {
        "type": "WHY",
        "q": "Why are the tiny particles in smoke so harmful?",
        "a": "They go deep into the lungs, cross into the blood and travel to organs such as the brain."
       },
       {
        "type": "COMPARE",
        "q": "Compare the harm to a smoker and to a passive smoker.",
        "a": "A smoker breathes in the smoke directly. A passive smoker breathes in other people's smoke and is also harmed."
       },
       {
        "type": "EXPLAIN",
        "q": "How does smoking affect a country as a whole?",
        "a": "It adds to the cost of public health."
       },
       {
        "type": "WHY",
        "q": "How does nicotine harm the heart and blood vessels?",
        "a": "Nicotine damages blood vessels and makes them narrower. This raises blood pressure, and smokers are more likely to get coronary heart disease (CHD)."
       },
       {
        "type": "KNOW",
        "q": "What does 'carcinogenic' mean?",
        "a": "Able to increase the chance of getting cancer. Some chemicals in tar are carcinogenic."
       },
       {
        "type": "KNOW",
        "q": "Which cancer does smoking especially cause?",
        "a": "Lung cancer."
       },
       {
        "type": "EXPLAIN",
        "q": "How does a tumour form?",
        "a": "Carcinogens trigger uncontrolled growth of cells, which forms a tumour. The cancer may spread around the body (metastasise)."
       },
       {
        "type": "KNOW",
        "q": "What compound does carbon monoxide form in the blood?",
        "a": "Carboxyhaemoglobin. Less haemoglobin is then free to carry oxygen."
       },
       {
        "type": "WHY",
        "q": "Why can a smoker's cells not make a normal amount of energy?",
        "a": "Carbon monoxide reduces the oxygen available to all the body's cells, so they cannot release a normal amount of energy."
       },
       {
        "type": "WHY",
        "q": "How do the tiny particles (particulates, PM2.5) in smoke damage the lungs?",
        "a": "They travel deep into the lungs and damage the walls of the alveoli. The lungs have large damaged spaces and cannot take in enough oxygen."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how carbon monoxide harms the body.",
       "requiredKeywords": [
        "haemoglobin",
        "oxygen"
       ],
       "distractors": [
        "tar",
        "nicotine"
       ],
       "fillSentence": [
        "Carbon monoxide binds to",
        "___BLANK1___",
        ", so less",
        "___BLANK2___",
        "is carried to the body."
       ],
       "blanks": [
        {
         "answer": "haemoglobin",
         "choices": [
          "plasma",
          "tar",
          "haemoglobin"
         ]
        },
        {
         "answer": "oxygen",
         "choices": [
          "water",
          "carbon dioxide",
          "oxygen"
         ]
        }
       ],
       "modelSentence": "Carbon monoxide binds to haemoglobin, so less oxygen is carried to the body.",
       "scrambledWords": [
        "Carbon monoxide binds to haemoglobin,",
        "so less oxygen is carried to the body."
       ],
       "modelAnswer": "Carbon monoxide binds to haemoglobin, so less oxygen is carried to the body."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain why smoking harms people who do not smoke and a country.",
        "requiredKeywords": [
         "passive smoking",
         "public health"
        ],
        "distractors": [
         "exercise",
         "diet"
        ],
        "fillSentence": [
         "Non-smokers are harmed by",
         "___BLANK1___",
         "smoking, and smoking raises the cost of",
         "___BLANK2___",
         "health."
        ],
        "blanks": [
         {
          "answer": "passive",
          "choices": [
           "passive",
           "active",
           "light"
          ]
         },
         {
          "answer": "public",
          "choices": [
           "school",
           "public",
           "private"
          ]
         }
        ],
        "modelSentence": "Non-smokers are harmed by passive smoking, and smoking raises the cost of public health.",
        "scrambledWords": [
         "Non-smokers are harmed by passive smoking,",
         "and smoking raises the cost of public health."
        ],
        "modelAnswer": "Non-smokers are harmed by passive smoking, and smoking raises the cost of public health."
       },
       {
        "command": "NAME",
        "text": "Name the addictive substance in cigarette smoke.",
        "requiredKeywords": [
         "nicotine"
        ],
        "distractors": [
         "tar",
         "carbon monoxide"
        ],
        "fillSentence": [
         "The addictive substance in smoke is",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "nicotine",
          "choices": [
           "nicotine",
           "tar",
           "oxygen"
          ]
         }
        ],
        "modelSentence": "The addictive substance in smoke is nicotine.",
        "scrambledWords": [
         "The addictive substance in smoke is nicotine."
        ],
        "modelAnswer": "The addictive substance in smoke is nicotine."
       },
       {
        "command": "DESCRIBE",
        "text": "Describe what particulates in smoke do to the alveoli.",
        "requiredKeywords": [
         "alveoli",
         "damage",
         "oxygen"
        ],
        "distractors": [
         "bones",
         "fibre"
        ],
        "fillSentence": [
         "Tiny particles travel deep into the lungs and",
         "___BLANK1___",
         "the walls of the",
         "___BLANK2___",
         ", so the lungs get less",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "damage",
          "choices": [
           "damage",
           "repair",
           "thicken"
          ]
         },
         {
          "answer": "alveoli",
          "choices": [
           "alveoli",
           "bronchi",
           "ribs"
          ]
         },
         {
          "answer": "oxygen",
          "choices": [
           "oxygen",
           "food",
           "water"
          ]
         }
        ],
        "modelSentence": "Tiny particles travel deep into the lungs and damage the walls of the alveoli, so the lungs get less oxygen.",
        "scrambledWords": [
         "Tiny particles travel deep into the lungs and damage the walls of the alveoli, so the lungs get less oxygen."
        ],
        "modelAnswer": "Tiny particles travel deep into the lungs and damage the walls of the alveoli, so the lungs get less oxygen."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain how smoking can lead to lung cancer.",
        "requiredKeywords": [
         "tar",
         "carcinogen",
         "cells"
        ],
        "distractors": [
         "oxygen",
         "fibre"
        ],
        "fillSentence": [
         "Tar contains",
         "___BLANK1___",
         ", which cause uncontrolled growth of",
         "___BLANK2___",
         "that forms a tumour."
        ],
        "blanks": [
         {
          "answer": "carcinogens",
          "choices": [
           "carcinogens",
           "vitamins",
           "minerals"
          ]
         },
         {
          "answer": "cells",
          "choices": [
           "cells",
           "bones",
           "nutrients"
          ]
         }
        ],
        "modelSentence": "Tar contains carcinogens, which cause uncontrolled growth of cells that forms a tumour.",
        "scrambledWords": [
         "Tar contains carcinogens, which cause uncontrolled growth of cells that forms a tumour."
        ],
        "modelAnswer": "Tar contains carcinogens, which cause uncontrolled growth of cells that forms a tumour."
       }
      ]
     }
    }
   },
   "moving-body": {
    "label": "Moving the Body",
    "concepts": {
     "bio-skeleton": {
      "title": "The Skeleton & Joints",
      "emoji": "🦴",
      "definition": "The skeleton protects organs, supports the body and gives leverage at joints. In the arm, the humerus meets the radius and ulna at the elbow joint.",
      "sketchPrompt": "Draw the arm bones: humerus, then radius and ulna, meeting at the elbow joint. Label each one.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Humerus",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "Elbow joint",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Radius",
         "x": 0.3,
         "y": 0.85
        },
        {
         "label": "Ulna",
         "x": 0.7,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         1,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "humerus",
       "radius",
       "ulna",
       "elbow joint"
      ],
      "keywords": [
       "skeleton",
       "joint",
       "humerus",
       "radius",
       "ulna",
       "elbow",
       "protect",
       "support"
      ],
      "distractors": [
       "energy",
       "digest"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Name three jobs of the skeleton.",
        "a": "Protects organs, supports the body, and gives leverage at joints."
       },
       {
        "type": "KNOW",
        "q": "What is a joint?",
        "a": "A place where two or more bones meet."
       },
       {
        "type": "KNOW",
        "q": "Name the bone in the upper arm.",
        "a": "The humerus."
       },
       {
        "type": "KNOW",
        "q": "Name the two bones in the lower arm.",
        "a": "The radius and the ulna."
       },
       {
        "type": "WHY",
        "q": "Why is the elbow joint useful?",
        "a": "It lets the lower arm bend and straighten."
       },
       {
        "type": "EXPLAIN",
        "q": "Which part of the skeleton protects the brain?",
        "a": "The skull."
       }
      ],
      "question": {
       "command": "STATE",
       "text": "State two functions of the skeleton.",
       "requiredKeywords": [
        "protect",
        "support"
       ],
       "distractors": [
        "energy",
        "digest"
       ],
       "fillSentence": [
        "The skeleton",
        "___BLANK1___",
        "delicate organs and",
        "___BLANK2___",
        "the body."
       ],
       "blanks": [
        {
         "answer": "protects",
         "choices": [
          "digests",
          "burns",
          "protects"
         ]
        },
        {
         "answer": "supports",
         "choices": [
          "cools",
          "feeds",
          "supports"
         ]
        }
       ],
       "modelSentence": "The skeleton protects delicate organs and supports the body.",
       "scrambledWords": [
        "The skeleton protects delicate organs and supports the body."
       ],
       "modelAnswer": "The skeleton protects delicate organs and supports the body."
      },
      "extraQuestions": [
       {
        "command": "NAME",
        "text": "Name the bones of the arm.",
        "requiredKeywords": [
         "humerus",
         "radius",
         "ulna"
        ],
        "distractors": [
         "femur",
         "tibia"
        ],
        "fillSentence": [
         "The upper arm has the",
         "___BLANK1___",
         "and the lower arm has the",
         "___BLANK2___",
         "and the",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "humerus",
          "choices": [
           "femur",
           "humerus",
           "skull"
          ]
         },
         {
          "answer": "radius",
          "choices": [
           "femur",
           "tibia",
           "radius"
          ]
         },
         {
          "answer": "ulna",
          "choices": [
           "spine",
           "femur",
           "ulna"
          ]
         }
        ],
        "modelSentence": "The upper arm has the humerus and the lower arm has the radius and the ulna.",
        "scrambledWords": [
         "The upper arm has the humerus and the lower arm has the radius and the ulna."
        ],
        "modelAnswer": "The upper arm has the humerus and the lower arm has the radius and the ulna."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why the elbow joint is important for movement.",
        "requiredKeywords": [
         "bend",
         "straighten",
         "joint"
        ],
        "distractors": [
         "digest",
         "breathe"
        ],
        "fillSentence": [
         "The elbow",
         "___BLANK1___",
         "lets the arm",
         "___BLANK2___",
         "and",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "joint",
          "choices": [
           "bone",
           "joint",
           "muscle"
          ]
         },
         {
          "answer": "bend",
          "choices": [
           "sleep",
           "stop",
           "bend"
          ]
         },
         {
          "answer": "straighten",
          "choices": [
           "straighten",
           "freeze",
           "shrink"
          ]
         }
        ],
        "modelSentence": "The elbow joint lets the arm bend and straighten.",
        "scrambledWords": [
         "The elbow joint lets the arm bend and straighten."
        ],
        "modelAnswer": "The elbow joint lets the arm bend and straighten."
       }
      ]
     },
     "bio-skeleton-types": {
      "title": "Types of Skeleton, Bones & Joints",
      "emoji": "🦴",
      "definition": "An exoskeleton is outside the body (invertebrates). An endoskeleton is inside the body (vertebrates) and is made of bone. Bones are hard and strong and contain a lot of calcium. Bones contain living cells: osteoblasts and osteoclasts. If there is not enough calcium the bones do not grow properly (rickets), often because of too little vitamin D. Bones cannot bend, so they meet at joints. In a hinge joint the bones work like a hinge. In a ball and socket joint a ball fits inside a cup.",
      "sketchPrompt": "Draw 'skeleton' at the top and split it into exoskeleton (outside) and endoskeleton (inside). Under the endoskeleton, add bone with calcium, then joints, then the two types of joint.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Skeleton",
         "x": 0.5,
         "y": 0.1
        },
        {
         "label": "Exoskeleton (outside)",
         "x": 0.2,
         "y": 0.4
        },
        {
         "label": "Endoskeleton (inside)",
         "x": 0.8,
         "y": 0.4
        },
        {
         "label": "Bone: hard, calcium",
         "x": 0.8,
         "y": 0.65
        },
        {
         "label": "Joints",
         "x": 0.5,
         "y": 0.85
        },
        {
         "label": "Hinge joint",
         "x": 0.2,
         "y": 0.9
        },
        {
         "label": "Ball and socket joint",
         "x": 0.8,
         "y": 0.92
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ],
        [
         2,
         3
        ],
        [
         3,
         4
        ],
        [
         4,
         5
        ],
        [
         4,
         6
        ]
       ]
      },
      "sketchChecklist": [
       "exoskeleton: outside the body (invertebrates)",
       "endoskeleton: inside the body (vertebrates)",
       "bones are hard and strong and contain calcium",
       "too little calcium: bones do not grow properly (rickets)",
       "joints are where two bones meet",
       "hinge joint",
       "ball and socket joint"
      ],
      "keywords": [
       "exoskeleton",
       "endoskeleton",
       "vertebrates",
       "calcium",
       "joint",
       "hinge",
       "socket"
      ],
      "distractors": [
       "tendon",
       "blood"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Where is an exoskeleton, and which animals have one?",
        "a": "An exoskeleton is outside the body. Invertebrates have one."
       },
       {
        "type": "KNOW",
        "q": "Where is an endoskeleton, and which animals have one?",
        "a": "An endoskeleton is inside the body and is made of bone. Vertebrates have one."
       },
       {
        "type": "KNOW",
        "q": "What are bones like, and which mineral do they contain a lot of?",
        "a": "Bones are hard and strong. They contain a lot of calcium."
       },
       {
        "type": "WHY",
        "q": "What happens to bones if the body does not have enough calcium?",
        "a": "The bones do not grow properly. This deficiency disease is called rickets, often caused by a lack of vitamin D."
       },
       {
        "type": "KNOW",
        "q": "Which living cells are found in bone?",
        "a": "Osteoblasts and osteoclasts."
       },
       {
        "type": "WHY",
        "q": "Why do we need joints?",
        "a": "Bones cannot bend. Joints are where two bones meet, so the body can move."
       },
       {
        "type": "COMPARE",
        "q": "Compare a hinge joint with a ball and socket joint.",
        "a": "A hinge joint works like a hinge. A ball and socket joint has a ball-shaped end that fits inside a cup (the socket)."
       },
       {
        "type": "EXPLAIN",
        "q": "A beetle has its skeleton on the outside of its body. What is this called, and is the beetle a vertebrate?",
        "a": "An exoskeleton. The beetle is an invertebrate."
       }
      ],
      "question": {
       "command": "COMPARE",
       "text": "Compare an exoskeleton with an endoskeleton.",
       "requiredKeywords": [
        "outside",
        "inside",
        "vertebrate"
       ],
       "distractors": [
        "tendon",
        "blood"
       ],
       "fillSentence": [
        "An exoskeleton is",
        "___BLANK1___",
        "the body and is found in invertebrates. An endoskeleton is",
        "___BLANK2___",
        "the body and is found in",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "outside",
         "choices": [
          "outside",
          "inside",
          "behind"
         ]
        },
        {
         "answer": "inside",
         "choices": [
          "inside",
          "outside",
          "above"
         ]
        },
        {
         "answer": "vertebrates",
         "choices": [
          "vertebrates",
          "insects",
          "plants"
         ]
        }
       ],
       "modelSentence": "An exoskeleton is outside the body and is found in invertebrates. An endoskeleton is inside the body and is found in vertebrates.",
       "scrambledWords": [
        "An exoskeleton is outside the body and is found in invertebrates.",
        "An endoskeleton is inside the body and is found in vertebrates."
       ],
       "modelAnswer": "An exoskeleton is outside the body and is found in invertebrates. An endoskeleton is inside the body and is found in vertebrates."
      },
      "extraQuestions": [
       {
        "command": "COMPARE",
        "text": "Compare a hinge joint with a ball and socket joint.",
        "requiredKeywords": [
         "hinge",
         "ball",
         "socket"
        ],
        "distractors": [
         "tendon",
         "muscle"
        ],
        "fillSentence": [
         "A hinge joint works like a",
         "___BLANK1___",
         ". A ball and socket joint has a ball that fits inside a cup, called the",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "hinge",
          "choices": [
           "hinge",
           "spring",
           "wheel"
          ]
         },
         {
          "answer": "socket",
          "choices": [
           "socket",
           "tendon",
           "bone"
          ]
         }
        ],
        "modelSentence": "A hinge joint works like a hinge. A ball and socket joint has a ball that fits inside a cup, called the socket.",
        "scrambledWords": [
         "A hinge joint works like a hinge.",
         "A ball and socket joint has a ball that fits inside a cup, called the socket."
        ],
        "modelAnswer": "A hinge joint works like a hinge. A ball and socket joint has a ball that fits inside a cup, called the socket."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why we need joints.",
        "requiredKeywords": [
         "bend",
         "joints"
        ],
        "distractors": [
         "grow",
         "tendons"
        ],
        "fillSentence": [
         "Bones cannot",
         "___BLANK1___",
         ", so",
         "___BLANK2___",
         "are needed where two bones meet to allow movement."
        ],
        "blanks": [
         {
          "answer": "bend",
          "choices": [
           "bend",
           "grow",
           "break"
          ]
         },
         {
          "answer": "joints",
          "choices": [
           "joints",
           "tendons",
           "muscles"
          ]
         }
        ],
        "modelSentence": "Bones cannot bend, so joints are needed where two bones meet to allow movement.",
        "scrambledWords": [
         "Bones cannot bend, so joints are needed where two bones meet to allow movement."
        ],
        "modelAnswer": "Bones cannot bend, so joints are needed where two bones meet to allow movement."
       },
       {
        "command": "NAME",
        "text": "Name the type of skeleton found inside the body of a vertebrate.",
        "requiredKeywords": [
         "endoskeleton"
        ],
        "distractors": [
         "exoskeleton",
         "joint"
        ],
        "fillSentence": [
         "The skeleton inside the body of a vertebrate is called an",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "endoskeleton",
          "choices": [
           "endoskeleton",
           "exoskeleton",
           "joint"
          ]
         }
        ],
        "modelSentence": "The skeleton inside the body of a vertebrate is called an endoskeleton.",
        "scrambledWords": [
         "The skeleton inside the body of a vertebrate is called an endoskeleton."
        ],
        "modelAnswer": "The skeleton inside the body of a vertebrate is called an endoskeleton."
       }
      ]
     },
     "bio-muscles": {
      "title": "Muscles & Antagonistic Pairs",
      "emoji": "💪",
      "definition": "Muscles can only pull (contract). They work in antagonistic pairs across a joint. To bend the elbow the biceps contracts and the triceps relaxes. To straighten it the triceps contracts and the biceps relaxes.",
      "sketchPrompt": "Draw the arm twice: bending and straightening. Show the biceps and triceps each time, shading the muscle that is contracted.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Biceps",
         "x": 0.25,
         "y": 0.25
        },
        {
         "label": "Triceps",
         "x": 0.25,
         "y": 0.75
        },
        {
         "label": "Contract / relax",
         "x": 0.75,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "biceps",
       "triceps",
       "contracted (short, thick)",
       "relaxed (long, thin)",
       "bending",
       "straightening"
      ],
      "keywords": [
       "muscle",
       "contract",
       "relax",
       "biceps",
       "triceps",
       "antagonistic",
       "tendon"
      ],
      "distractors": [
       "push",
       "same"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Can muscles push or pull?",
        "a": "They can only pull, by contracting."
       },
       {
        "type": "KNOW",
        "q": "What happens to the biceps and triceps when you bend the elbow?",
        "a": "The biceps contracts and the triceps relaxes."
       },
       {
        "type": "KNOW",
        "q": "What happens when you straighten the elbow?",
        "a": "The triceps contracts and the biceps relaxes."
       },
       {
        "type": "WHY",
        "q": "Why do muscles work in pairs?",
        "a": "A muscle can only pull, so another muscle must pull the bone back the other way."
       },
       {
        "type": "COMPARE",
        "q": "Compare a contracted and a relaxed muscle.",
        "a": "Contracted: shorter and thicker. Relaxed: longer and thinner."
       },
       {
        "type": "EXPLAIN",
        "q": "You straighten your arm. Which muscle shortens?",
        "a": "The triceps."
       },
       {
        "type": "KNOW",
        "q": "What are tendons?",
        "a": "Tough cords that join muscles to bones."
       },
       {
        "type": "EXPLAIN",
        "q": "How does a contracting muscle move a bone?",
        "a": "It pulls on the tendon attached to the bone, which makes the bone move at the joint."
       },
       {
        "type": "KNOW",
        "q": "Where do muscles get the energy to contract?",
        "a": "From the molecule ATP. The energy comes from nutrients such as glucose and is made available by respiration."
       },
       {
        "type": "WHY",
        "q": "Why do active muscles need more energy?",
        "a": "The more a muscle contracts, the more energy it uses."
       },
       {
        "type": "KNOW",
        "q": "What makes a muscle contract?",
        "a": "An electrical impulse that travels down a motor neuron from the central nervous system (CNS)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why muscles work in antagonistic pairs.",
       "requiredKeywords": [
        "pull",
        "pair",
        "opposite"
       ],
       "distractors": [
        "push",
        "same"
       ],
       "fillSentence": [
        "A muscle can only",
        "___BLANK1___",
        ", so",
        "___BLANK2___",
        "muscles work in",
        "___BLANK3___",
        "pairs to move a bone both ways."
       ],
       "blanks": [
        {
         "answer": "pull",
         "choices": [
          "pull",
          "push",
          "stretch"
         ]
        },
        {
         "answer": "two",
         "choices": [
          "two",
          "six",
          "three"
         ]
        },
        {
         "answer": "opposite",
         "choices": [
          "opposite",
          "single",
          "similar"
         ]
        }
       ],
       "modelSentence": "A muscle can only pull, so two muscles work in opposite pairs to move a bone both ways.",
       "scrambledWords": [
        "A muscle can only pull,",
        "so two muscles work in opposite pairs to move a bone both ways."
       ],
       "modelAnswer": "A muscle can only pull, so two muscles work in opposite pairs to move a bone both ways."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "What happens to the biceps and triceps when you straighten your arm?",
        "requiredKeywords": [
         "triceps",
         "contracts",
         "biceps",
         "relaxes"
        ],
        "distractors": [
         "humerus",
         "radius"
        ],
        "fillSentence": [
         "The",
         "___BLANK1___",
         "contracts and the",
         "___BLANK2___",
         "relaxes."
        ],
        "blanks": [
         {
          "answer": "triceps",
          "choices": [
           "triceps",
           "humerus",
           "biceps"
          ]
         },
         {
          "answer": "biceps",
          "choices": [
           "triceps",
           "biceps",
           "radius"
          ]
         }
        ],
        "modelSentence": "The triceps contracts and the biceps relaxes.",
        "scrambledWords": [
         "The triceps contracts and the biceps relaxes."
        ],
        "modelAnswer": "The triceps contracts and the biceps relaxes."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain how the elbow bends.",
        "requiredKeywords": [
         "biceps",
         "contracts",
         "triceps",
         "relaxes"
        ],
        "distractors": [
         "triceps contracts"
        ],
        "fillSentence": [
         "To bend the elbow the",
         "___BLANK1___",
         "contracts and the",
         "___BLANK2___",
         "relaxes."
        ],
        "blanks": [
         {
          "answer": "biceps",
          "choices": [
           "tendon",
           "triceps",
           "biceps"
          ]
         },
         {
          "answer": "triceps",
          "choices": [
           "triceps",
           "humerus",
           "biceps"
          ]
         }
        ],
        "modelSentence": "To bend the elbow the biceps contracts and the triceps relaxes.",
        "scrambledWords": [
         "To bend the elbow the biceps contracts and the triceps relaxes."
        ],
        "modelAnswer": "To bend the elbow the biceps contracts and the triceps relaxes."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain how a muscle moves a bone.",
        "requiredKeywords": [
         "contract",
         "tendon",
         "joint"
        ],
        "distractors": [
         "skin",
         "nerve"
        ],
        "fillSentence": [
         "When the muscle",
         "___BLANK1___",
         "it pulls on the",
         "___BLANK2___",
         ", which moves the bone at the",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "contracts",
          "choices": [
           "contracts",
           "relaxes",
           "grows"
          ]
         },
         {
          "answer": "tendon",
          "choices": [
           "tendon",
           "skin",
           "nerve"
          ]
         },
         {
          "answer": "joint",
          "choices": [
           "joint",
           "skin",
           "brain"
          ]
         }
        ],
        "modelSentence": "When the muscle contracts it pulls on the tendon, which moves the bone at the joint.",
        "scrambledWords": [
         "When the muscle contracts it pulls on the tendon, which moves the bone at the joint."
        ],
        "modelAnswer": "When the muscle contracts it pulls on the tendon, which moves the bone at the joint."
       },
       {
        "command": "STATE",
        "text": "State where muscles get the energy to contract.",
        "requiredKeywords": [
         "glucose",
         "respiration"
        ],
        "distractors": [
         "calcium",
         "fibre"
        ],
        "fillSentence": [
         "Muscles get energy from",
         "___BLANK1___",
         ", which is released by",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "glucose",
          "choices": [
           "glucose",
           "calcium",
           "fibre"
          ]
         },
         {
          "answer": "respiration",
          "choices": [
           "respiration",
           "digestion",
           "breathing"
          ]
         }
        ],
        "modelSentence": "Muscles get energy from glucose, which is released by respiration.",
        "scrambledWords": [
         "Muscles get energy from glucose, which is released by respiration."
        ],
        "modelAnswer": "Muscles get energy from glucose, which is released by respiration."
       }
      ]
     }
    }
   }
  }
 },
 "physics": {
  "label": "Physics",
  "emoji": "⚡",
  "topics": {
   "forces-energy": {
    "label": "Forces & Energy",
    "concepts": {
     "phys-forces": {
      "title": "Forces & Motion",
      "emoji": "💪",
      "definition": "A force is a push or a pull. It is measured in newtons (N). A force can change an object's speed, direction or shape. A force always comes from an interaction with another object, and it can act on an object that is not moving.",
      "sketchPrompt": "Draw a football with a force arrow showing a kick, then a sponge being squashed with force arrows.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Force arrow",
         "x": 0.2,
         "y": 0.3
        },
        {
         "label": "Ball",
         "x": 0.5,
         "y": 0.3
        },
        {
         "label": "Sponge",
         "x": 0.8,
         "y": 0.3
        },
        {
         "label": "Shape changes",
         "x": 0.8,
         "y": 0.78
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "force arrow",
       "direction of the force",
       "ball",
       "sponge changing shape"
      ],
      "keywords": [
       "force",
       "push",
       "pull",
       "newton",
       "speed",
       "direction",
       "shape"
      ],
      "distractors": [
       "colour",
       "mass"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a force?",
        "a": "A push or a pull."
       },
       {
        "type": "KNOW",
        "q": "What unit is force measured in?",
        "a": "Newtons (N)."
       },
       {
        "type": "KNOW",
        "q": "Name three effects a force can have on an object.",
        "a": "It can change the object's speed, its direction or its shape."
       },
       {
        "type": "WHY",
        "q": "Why does a squashed sponge show that a force is acting?",
        "a": "The force changes the sponge's shape."
       },
       {
        "type": "COMPARE",
        "q": "Compare a push and a pull.",
        "a": "A push moves an object away from you. A pull moves it towards you."
       },
       {
        "type": "EXPLAIN",
        "q": "A goalkeeper catches a fast ball. What effect does the force have?",
        "a": "It slows the ball down (changes its speed) until it stops."
       },
       {
        "type": "EXPLAIN",
        "q": "A book rests on a table and is not moving. Is a force acting on it?",
        "a": "Yes. Weight acts down and the table's contact force acts up. They are balanced, so it does not move."
       },
       {
        "type": "KNOW",
        "q": "What is a force pair?",
        "a": "When two objects interact, each one exerts a force on the other."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe three effects a force can have on an object.",
       "requiredKeywords": [
        "speed",
        "direction",
        "shape"
       ],
       "distractors": [
        "colour",
        "mass"
       ],
       "fillSentence": [
        "A force can change an object's",
        "___BLANK1___",
        ", its",
        "___BLANK2___",
        "or its",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "speed",
         "choices": [
          "mass",
          "speed",
          "colour"
         ]
        },
        {
         "answer": "direction",
         "choices": [
          "direction",
          "colour",
          "size only"
         ]
        },
        {
         "answer": "shape",
         "choices": [
          "shape",
          "density",
          "colour"
         ]
        }
       ],
       "modelSentence": "A force can change an object's speed, its direction or its shape.",
       "scrambledWords": [
        "A force can change an object's speed,",
        "its direction or its shape."
       ],
       "modelAnswer": "A force can change an object's speed, its direction or its shape."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is a force?",
        "requiredKeywords": [
         "push",
         "pull"
        ],
        "distractors": [
         "energy",
         "heat"
        ],
        "fillSentence": [
         "A force is a",
         "___BLANK1___",
         "or a",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "push",
          "choices": [
           "energy",
           "push",
           "heat"
          ]
         },
         {
          "answer": "pull",
          "choices": [
           "weight",
           "pull",
           "speed"
          ]
         }
        ],
        "modelSentence": "A force is a push or a pull.",
        "scrambledWords": [
         "A force is a push or a pull."
        ],
        "modelAnswer": "A force is a push or a pull."
       },
       {
        "command": "STATE",
        "text": "A goalkeeper catches a fast-moving ball. State the effect of the force on the ball.",
        "requiredKeywords": [
         "slows",
         "speed"
        ],
        "distractors": [
         "colour",
         "shape only"
        ],
        "fillSentence": [
         "The force",
         "___BLANK1___",
         "the ball down, so it changes the ball's",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "slows",
          "choices": [
           "speeds",
           "slows",
           "spins"
          ]
         },
         {
          "answer": "speed",
          "choices": [
           "mass",
           "speed",
           "colour"
          ]
         }
        ],
        "modelSentence": "The force slows the ball down, so it changes the ball's speed.",
        "scrambledWords": [
         "The force slows the ball down,",
         "so it changes the ball's speed."
        ],
        "modelAnswer": "The force slows the ball down, so it changes the ball's speed."
       }
      ]
     },
     "phys-weight": {
      "title": "Weight vs Mass",
      "emoji": "⚖️",
      "definition": "Mass is the amount of matter in an object, measured in kilograms (kg). It never changes. Weight is the force of gravity pulling on that mass, measured in newtons (N). Weight = mass × gravitational field strength (W = m × g).",
      "sketchPrompt": "Draw a 1 kg mass on Earth and on the Moon. Show a long weight arrow on Earth and a short one on the Moon. Write the mass and the weight beside each.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Mass 1 kg",
         "x": 0.5,
         "y": 0.4
        },
        {
         "label": "Earth",
         "x": 0.2,
         "y": 0.85
        },
        {
         "label": "Moon",
         "x": 0.8,
         "y": 0.85
        },
        {
         "label": "Weight (long)",
         "x": 0.2,
         "y": 0.6
        },
        {
         "label": "Weight (short)",
         "x": 0.8,
         "y": 0.6
        }
       ],
       "arrows": [
        [
         0,
         3
        ],
        [
         0,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "mass in kg",
       "weight in N",
       "weight arrow down",
       "Earth",
       "Moon",
       "mass stays the same"
      ],
      "keywords": [
       "mass",
       "weight",
       "kg",
       "newton",
       "gravity",
       "force",
       "g"
      ],
      "distractors": [
       "volume",
       "pounds"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is mass?",
        "a": "The amount of matter in an object, measured in kilograms (kg)."
       },
       {
        "type": "KNOW",
        "q": "What is weight?",
        "a": "The force of gravity acting on a mass, measured in newtons (N)."
       },
       {
        "type": "KNOW",
        "q": "Write the weight formula.",
        "a": "Weight = mass × gravitational field strength (W = m × g)."
       },
       {
        "type": "WHY",
        "q": "Why is your weight less on the Moon but your mass is the same?",
        "a": "The Moon's gravity is weaker, so it pulls with less force. The amount of matter does not change."
       },
       {
        "type": "COMPARE",
        "q": "Compare mass and weight.",
        "a": "Mass: amount of matter, in kg, never changes. Weight: a force from gravity, in N, changes with the gravity."
       },
       {
        "type": "EXPLAIN",
        "q": "An apple has a mass of 0.2 kg. Calculate its weight on Earth (g = 10 N/kg).",
        "a": "W = 0.2 × 10 = 2 N."
       },
       {
        "type": "EXPLAIN",
        "q": "A bag has a mass of 5 kg. What is its weight on Earth (g = 10 N/kg)?",
        "a": "W = 5 × 10 = 50 N."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why an astronaut's weight is less on the Moon but their mass stays the same.",
       "requiredKeywords": [
        "gravity",
        "weaker",
        "mass"
       ],
       "distractors": [
        "stronger",
        "volume"
       ],
       "fillSentence": [
        "The Moon's",
        "___BLANK1___",
        "is",
        "___BLANK2___",
        ", so the weight is less, but the",
        "___BLANK3___",
        "stays the same."
       ],
       "blanks": [
        {
         "answer": "gravity",
         "choices": [
          "mass",
          "volume",
          "gravity"
         ]
        },
        {
         "answer": "weaker",
         "choices": [
          "the same",
          "weaker",
          "stronger"
         ]
        },
        {
         "answer": "mass",
         "choices": [
          "mass",
          "colour",
          "speed"
         ]
        }
       ],
       "modelSentence": "The Moon's gravity is weaker, so the weight is less, but the mass stays the same.",
       "scrambledWords": [
        "The Moon's gravity is weaker,",
        "so the weight is less, but the mass stays the same."
       ],
       "modelAnswer": "The Moon's gravity is weaker, so the weight is less, but the mass stays the same."
      },
      "extraQuestions": [
       {
        "command": "CALCULATE",
        "text": "A rock has a mass of 3 kg. Calculate its weight on Earth (g = 10 N/kg).",
        "requiredKeywords": [
         "30 N"
        ],
        "distractors": [
         "0.3 N",
         "13 N"
        ],
        "fillSentence": [
         "Weight = mass × g =",
         "___BLANK1___",
         "× 10 =",
         "___BLANK2___",
         "N."
        ],
        "blanks": [
         {
          "answer": "3",
          "choices": [
           "10",
           "30",
           "3"
          ]
         },
         {
          "answer": "30",
          "choices": [
           "13",
           "30",
           "0.3"
          ]
         }
        ],
        "modelSentence": "Weight = mass × g = 3 × 10 = 30 N.",
        "scrambledWords": [
         "Weight = mass × g = 3 × 10 = 30 N."
        ],
        "modelAnswer": "Weight = mass × g = 3 × 10 = 30 N."
       },
       {
        "command": "STATE",
        "text": "State the unit of mass and the unit of weight.",
        "requiredKeywords": [
         "kg",
         "newtons"
        ],
        "distractors": [
         "pascals",
         "metres"
        ],
        "fillSentence": [
         "Mass is measured in",
         "___BLANK1___",
         "and weight is measured in",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "kg",
          "choices": [
           "N",
           "m",
           "kg"
          ]
         },
         {
          "answer": "newtons",
          "choices": [
           "pascals",
           "newtons",
           "kilograms"
          ]
         }
        ],
        "modelSentence": "Mass is measured in kg and weight is measured in newtons.",
        "scrambledWords": [
         "Mass is measured in kg and weight is measured in newtons."
        ],
        "modelAnswer": "Mass is measured in kg and weight is measured in newtons."
       }
      ]
     },
     "phys-balanced": {
      "title": "Balanced & Unbalanced Forces",
      "emoji": "🪢",
      "definition": "Balanced forces are equal in size and opposite in direction. The resultant force is 0 N and the motion does not change. Unbalanced forces have a resultant force, so the object changes speed or direction. Forces in the same direction add. Forces in opposite directions subtract. A resultant force in the direction of motion makes the object speed up (accelerate).",
      "sketchPrompt": "Draw a tug of war. Team A pulls left and Team B pulls right with arrows of equal length. Write the resultant force and show that the rope is not moving.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Team A",
         "x": 0.15,
         "y": 0.5
        },
        {
         "label": "Rope",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Team B",
         "x": 0.85,
         "y": 0.5
        },
        {
         "label": "Pull A",
         "x": 0.3,
         "y": 0.25
        },
        {
         "label": "Pull B",
         "x": 0.7,
         "y": 0.25
        },
        {
         "label": "Resultant 0 N",
         "x": 0.5,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "equal arrows",
       "opposite directions",
       "resultant 0 N",
       "rope not moving"
      ],
      "keywords": [
       "balanced",
       "unbalanced",
       "resultant force",
       "equal",
       "opposite",
       "0 N",
       "speed",
       "direction"
      ],
      "distractors": [
       "same direction",
       "mass"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What are balanced forces?",
        "a": "Forces that are equal in size and opposite in direction."
       },
       {
        "type": "KNOW",
        "q": "What is the resultant force when forces are balanced?",
        "a": "0 N, so the motion does not change."
       },
       {
        "type": "WHY",
        "q": "Why is the tug-of-war rope not moving?",
        "a": "Both teams pull with equal force in opposite directions, so the forces are balanced."
       },
       {
        "type": "COMPARE",
        "q": "Compare balanced and unbalanced forces.",
        "a": "Balanced: equal and opposite, no change in motion. Unbalanced: there is a resultant force, so speed or direction changes."
       },
       {
        "type": "EXPLAIN",
        "q": "Forces of 5 N (left) and 10 N (right) act on a box. What is the resultant force?",
        "a": "10 − 5 = 5 N to the right."
       },
       {
        "type": "EXPLAIN",
        "q": "A bowling ball rolls at constant speed in a straight line. Balanced or unbalanced?",
        "a": "Balanced: its speed and direction do not change."
       },
       {
        "type": "EXPLAIN",
        "q": "A coconut falls from a tree and gets faster. Balanced or unbalanced?",
        "a": "Unbalanced: its speed is changing."
       },
       {
        "type": "EXPLAIN",
        "q": "A cyclist is pushed forward by 220 N and held back by 160 N. What is the resultant force?",
        "a": "220 − 160 = 60 N forward, in the direction of the bigger force."
       },
       {
        "type": "WHY",
        "q": "Why is the resultant force 60 N and not 160 N or 220 N?",
        "a": "The forces act in opposite directions, so subtract the smaller from the larger. The resultant is the difference, not one of the forces."
       },
       {
        "type": "KNOW",
        "q": "What is the effect of a resultant force on motion?",
        "a": "It changes the motion: the object speeds up, slows down or changes direction."
       },
       {
        "type": "EXPLAIN",
        "q": "The resultant force on a moving cyclist is 60 N forward. What happens to the cyclist?",
        "a": "The cyclist speeds up (accelerates) in the forward direction."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why the tug-of-war rope is not moving.",
       "requiredKeywords": [
        "balanced",
        "equal",
        "opposite"
       ],
       "distractors": [
        "unbalanced",
        "different"
       ],
       "fillSentence": [
        "The forces are",
        "___BLANK1___",
        "because both teams pull with",
        "___BLANK2___",
        "force in",
        "___BLANK3___",
        "directions."
       ],
       "blanks": [
        {
         "answer": "balanced",
         "choices": [
          "unbalanced",
          "zero",
          "balanced"
         ]
        },
        {
         "answer": "equal",
         "choices": [
          "no",
          "equal",
          "different"
         ]
        },
        {
         "answer": "opposite",
         "choices": [
          "opposite",
          "the same",
          "any"
         ]
        }
       ],
       "modelSentence": "The forces are balanced because both teams pull with equal force in opposite directions.",
       "scrambledWords": [
        "The forces are balanced because both teams pull with equal force in opposite directions."
       ],
       "modelAnswer": "The forces are balanced because both teams pull with equal force in opposite directions."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "The rope starts to move towards Team B. Give two changes that could make this happen.",
        "requiredKeywords": [
         "more people",
         "pull harder"
        ],
        "distractors": [
         "pull less",
         "stand still"
        ],
        "fillSentence": [
         "Team B could add",
         "___BLANK1___",
         "or",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "more people",
          "choices": [
           "fewer people",
           "a longer rope",
           "more people"
          ]
         },
         {
          "answer": "pull harder",
          "choices": [
           "stand still",
           "pull harder",
           "pull less"
          ]
         }
        ],
        "modelSentence": "Team B could add more people or pull harder.",
        "scrambledWords": [
         "Team B could add more people or pull harder."
        ],
        "modelAnswer": "Team B could add more people or pull harder."
       },
       {
        "command": "CALCULATE",
        "text": "Two forces of 5 N and 10 N push a box in the same direction. Calculate the resultant force.",
        "requiredKeywords": [
         "15 N"
        ],
        "distractors": [
         "5 N",
         "50 N"
        ],
        "fillSentence": [
         "Same direction, so add: 5 + 10 =",
         "___BLANK1___",
         "N."
        ],
        "blanks": [
         {
          "answer": "15",
          "choices": [
           "5",
           "50",
           "15"
          ]
         }
        ],
        "modelSentence": "Same direction, so add: 5 + 10 = 15 N.",
        "scrambledWords": [
         "Same direction,",
         "so add: 5 + 10 = 15 N."
        ],
        "modelAnswer": "Same direction, so add: 5 + 10 = 15 N."
       },
       {
        "command": "CALCULATE",
        "text": "A cyclist is pushed forward by 220 N. Friction and drag push back with 160 N. Calculate the resultant force.",
        "requiredKeywords": [
         "60"
        ],
        "distractors": [
         "160",
         "380"
        ],
        "fillSentence": [
         "Resultant force = 220 −",
         "___BLANK1___",
         "=",
         "___BLANK2___",
         "N forward."
        ],
        "blanks": [
         {
          "answer": "160",
          "choices": [
           "160",
           "220",
           "380"
          ]
         },
         {
          "answer": "60",
          "choices": [
           "60",
           "380",
           "110"
          ]
         }
        ],
        "modelSentence": "Resultant force = 220 − 160 = 60 N forward.",
        "scrambledWords": [
         "Resultant force = 220 − 160 = 60 N forward."
        ],
        "modelAnswer": "Resultant force = 220 − 160 = 60 N forward."
       },
       {
        "command": "STATE",
        "text": "State the effect of a 60 N resultant force acting forwards on a moving cyclist.",
        "requiredKeywords": [
         "speed",
         "forward"
        ],
        "distractors": [
         "stop",
         "backward"
        ],
        "fillSentence": [
         "The cyclist",
         "___BLANK1___",
         "up in the",
         "___BLANK2___",
         "direction."
        ],
        "blanks": [
         {
          "answer": "speeds",
          "choices": [
           "speeds",
           "slows",
           "stops"
          ]
         },
         {
          "answer": "forward",
          "choices": [
           "forward",
           "backward",
           "upward"
          ]
         }
        ],
        "modelSentence": "The cyclist speeds up in the forward direction.",
        "scrambledWords": [
         "The cyclist speeds up in the forward direction."
        ],
        "modelAnswer": "The cyclist speeds up in the forward direction."
       }
      ]
     },
     "phys-force-diagrams": {
      "title": "Force Diagrams",
      "emoji": "➡️",
      "definition": "A force diagram shows every force on an object as an arrow. Each arrow points in the direction of the force, is longer for a bigger force, and is labelled with the force's name. Common forces: weight (down), contact force (up from a surface), friction, air resistance, tension, upthrust and thrust.",
      "sketchPrompt": "Draw a box on the floor with a weight arrow down and a contact force arrow up, the same length. Then add Arun's push and friction, equal and opposite, for a box that does not move.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Box",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Weight",
         "x": 0.5,
         "y": 0.88
        },
        {
         "label": "Contact force",
         "x": 0.5,
         "y": 0.12
        },
        {
         "label": "Push",
         "x": 0.12,
         "y": 0.5
        },
        {
         "label": "Friction",
         "x": 0.88,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ],
        [
         0,
         3
        ],
        [
         0,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "weight arrow down",
       "contact force arrow up",
       "push arrow",
       "friction arrow",
       "every arrow labelled",
       "equal arrows when balanced"
      ],
      "keywords": [
       "arrow",
       "label",
       "weight",
       "contact force",
       "friction",
       "air resistance",
       "direction",
       "length"
      ],
      "distractors": [
       "colour",
       "speed"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What three things should a force arrow show?",
        "a": "Direction (where it points), size (length) and the name of the force (a label)."
       },
       {
        "type": "KNOW",
        "q": "Which two forces act on a box resting on the floor?",
        "a": "Weight (down) and contact force (up)."
       },
       {
        "type": "KNOW",
        "q": "Name the upward force on an object floating in water.",
        "a": "Upthrust."
       },
       {
        "type": "WHY",
        "q": "Why are the weight and contact force arrows the same length on a resting box?",
        "a": "The forces are balanced, so the box stays still."
       },
       {
        "type": "COMPARE",
        "q": "Compare friction and air resistance.",
        "a": "Friction acts between surfaces that touch. Air resistance acts on an object moving through air. Both act against the motion."
       },
       {
        "type": "EXPLAIN",
        "q": "Arun pushes a box sideways but it does not move. Which force balances his push?",
        "a": "Friction, equal in size and opposite in direction."
       },
       {
        "type": "EXPLAIN",
        "q": "A parachutist falls at constant speed. Which two forces act on them?",
        "a": "Weight (down) and air resistance (up). They are equal, so balanced."
       }
      ],
      "question": {
       "command": "STATE",
       "text": "A box is on the floor and is not moving. State the two forces acting on the box.",
       "requiredKeywords": [
        "weight",
        "contact force"
       ],
       "distractors": [
        "speed",
        "energy"
       ],
       "fillSentence": [
        "The box has",
        "___BLANK1___",
        "acting down and a",
        "___BLANK2___",
        "acting up."
       ],
       "blanks": [
        {
         "answer": "weight",
         "choices": [
          "mass",
          "speed",
          "weight"
         ]
        },
        {
         "answer": "contact force",
         "choices": [
          "thrust",
          "contact force",
          "friction"
         ]
        }
       ],
       "modelSentence": "The box has weight acting down and a contact force acting up.",
       "scrambledWords": [
        "The box has weight acting down and a contact force acting up."
       ],
       "modelAnswer": "The box has weight acting down and a contact force acting up."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Arun pushes the box sideways but it does not move. Explain why.",
        "requiredKeywords": [
         "push",
         "friction",
         "balanced"
        ],
        "distractors": [
         "unbalanced",
         "thrust"
        ],
        "fillSentence": [
         "Arun's",
         "___BLANK1___",
         "is balanced by",
         "___BLANK2___",
         ", so the forces are",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "push",
          "choices": [
           "pull",
           "weight",
           "push"
          ]
         },
         {
          "answer": "friction",
          "choices": [
           "tension",
           "friction",
           "upthrust"
          ]
         },
         {
          "answer": "balanced",
          "choices": [
           "balanced",
           "unbalanced",
           "zero"
          ]
         }
        ],
        "modelSentence": "Arun's push is balanced by friction, so the forces are balanced.",
        "scrambledWords": [
         "Arun's push is balanced by friction,",
         "so the forces are balanced."
        ],
        "modelAnswer": "Arun's push is balanced by friction, so the forces are balanced."
       },
       {
        "command": "DESCRIBE",
        "text": "Describe how to draw a force arrow correctly.",
        "requiredKeywords": [
         "direction",
         "length",
         "label"
        ],
        "distractors": [
         "colour",
         "frame"
        ],
        "fillSentence": [
         "Each arrow points in the",
         "___BLANK1___",
         "of the force, its",
         "___BLANK2___",
         "shows the size, and it needs a",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "direction",
          "choices": [
           "colour",
           "height",
           "direction"
          ]
         },
         {
          "answer": "length",
          "choices": [
           "shape",
           "length",
           "colour"
          ]
         },
         {
          "answer": "label",
          "choices": [
           "label",
           "title",
           "border"
          ]
         }
        ],
        "modelSentence": "Each arrow points in the direction of the force, its length shows the size, and it needs a label.",
        "scrambledWords": [
         "Each arrow points in the direction of the force,",
         "its length shows the size, and it needs a label."
        ],
        "modelAnswer": "Each arrow points in the direction of the force, its length shows the size, and it needs a label."
       }
      ]
     },
     "phys-distance": {
      "title": "Distance vs Displacement",
      "emoji": "🚲",
      "definition": "Distance is the total length of the path an object travels. Displacement is the shortest straight-line length from the start point to the end point, in a stated direction. Distance is never less than displacement.",
      "sketchPrompt": "Draw a curvy path from a start house to an end house. Label the curvy path distance and a dashed straight line displacement.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Start",
         "x": 0.1,
         "y": 0.8
        },
        {
         "label": "End",
         "x": 0.9,
         "y": 0.7
        },
        {
         "label": "Distance (path)",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "Displacement (straight)",
         "x": 0.5,
         "y": 0.9
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         2,
         1
        ],
        [
         0,
         3
        ],
        [
         3,
         1
        ]
       ]
      },
      "sketchChecklist": [
       "start",
       "end",
       "curvy path = distance",
       "straight line = displacement"
      ],
      "keywords": [
       "distance",
       "displacement",
       "path",
       "shortest",
       "straight line",
       "start",
       "end"
      ],
      "distractors": [
       "longest",
       "speed"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is distance?",
        "a": "The total length of the path an object travels."
       },
       {
        "type": "KNOW",
        "q": "What is displacement?",
        "a": "The shortest straight-line length from the start to the end, with a direction."
       },
       {
        "type": "COMPARE",
        "q": "Compare distance and displacement.",
        "a": "Distance follows the whole path. Displacement is the straight line from start to end and has a direction."
       },
       {
        "type": "EXPLAIN",
        "q": "A cyclist rides 4 m from A to B, then 3 m from B to C. The straight line A to C is 5 m. State the distance and displacement.",
        "a": "Distance = 4 + 3 = 7 m. Displacement = 5 m."
       },
       {
        "type": "WHY",
        "q": "Why is distance never smaller than displacement?",
        "a": "A straight line is the shortest possible route between two points."
       },
       {
        "type": "EXPLAIN",
        "q": "A runner completes one 400 m lap and stops at the start. What are her distance and displacement?",
        "a": "Distance = 400 m. Displacement = 0 m (she ended where she started)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain the difference between distance and displacement.",
       "requiredKeywords": [
        "total path",
        "shortest",
        "straight line"
       ],
       "distractors": [
        "longest",
        "speed"
       ],
       "fillSentence": [
        "Distance is the",
        "___BLANK1___",
        "travelled. Displacement is the",
        "___BLANK2___",
        "___BLANK3___",
        "from the start to the end."
       ],
       "blanks": [
        {
         "answer": "total path",
         "choices": [
          "shortest line",
          "speed",
          "total path"
         ]
        },
        {
         "answer": "shortest",
         "choices": [
          "curviest",
          "shortest",
          "longest"
         ]
        },
        {
         "answer": "straight line",
         "choices": [
          "straight line",
          "path",
          "time"
         ]
        }
       ],
       "modelSentence": "Distance is the total path travelled. Displacement is the shortest straight line from the start to the end.",
       "scrambledWords": [
        "Distance is the total path travelled. Displacement is the shortest straight line from the start to the end."
       ],
       "modelAnswer": "Distance is the total path travelled. Displacement is the shortest straight line from the start to the end."
      },
      "extraQuestions": [
       {
        "command": "CALCULATE",
        "text": "A cyclist rides 4 m to B and then 3 m to C. Calculate the total distance.",
        "requiredKeywords": [
         "7 m"
        ],
        "distractors": [
         "12 m",
         "1 m"
        ],
        "fillSentence": [
         "Distance = 4 + 3 =",
         "___BLANK1___",
         "m."
        ],
        "blanks": [
         {
          "answer": "7",
          "choices": [
           "1",
           "12",
           "7"
          ]
         }
        ],
        "modelSentence": "Distance = 4 + 3 = 7 m.",
        "scrambledWords": [
         "Distance = 4 + 3 = 7 m."
        ],
        "modelAnswer": "Distance = 4 + 3 = 7 m."
       },
       {
        "command": "STATE",
        "text": "A runner completes one lap of a track and stops at the start. State her displacement.",
        "requiredKeywords": [
         "0 m"
        ],
        "distractors": [
         "400 m",
         "1 m"
        ],
        "fillSentence": [
         "She ends where she started, so her displacement is",
         "___BLANK1___",
         "m."
        ],
        "blanks": [
         {
          "answer": "0",
          "choices": [
           "400",
           "1",
           "0"
          ]
         }
        ],
        "modelSentence": "She ends where she started, so her displacement is 0 m.",
        "scrambledWords": [
         "She ends where she started,",
         "so her displacement is 0 m."
        ],
        "modelAnswer": "She ends where she started, so her displacement is 0 m."
       }
      ]
     },
     "phys-speed": {
      "title": "Speed",
      "emoji": "🏃",
      "definition": "Speed tells you how fast something moves. Speed = distance ÷ time. Average speed = total distance ÷ total time. Distance is measured with a ruler, tape or trundle wheel and time with a stopwatch.",
      "sketchPrompt": "Draw a formula triangle with Distance on top and Speed and Time underneath. Add a car between a start line and a finish line.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Distance",
         "x": 0.5,
         "y": 0.18
        },
        {
         "label": "Speed",
         "x": 0.25,
         "y": 0.75
        },
        {
         "label": "Time",
         "x": 0.75,
         "y": 0.75
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "distance",
       "time",
       "speed",
       "start line",
       "finish line",
       "units"
      ],
      "keywords": [
       "speed",
       "distance",
       "time",
       "m/s",
       "km/h",
       "average speed",
       "stopwatch"
      ],
      "distractors": [
       "multiply",
       "add"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Write the speed formula.",
        "a": "Speed = distance ÷ time."
       },
       {
        "type": "KNOW",
        "q": "Give two units of speed.",
        "a": "m/s and km/h."
       },
       {
        "type": "WHY",
        "q": "Why must distance and time use matching units?",
        "a": "Metres with seconds give m/s; kilometres with hours give km/h."
       },
       {
        "type": "COMPARE",
        "q": "Compare finding distance and finding time.",
        "a": "Distance = speed × time. Time = distance ÷ speed."
       },
       {
        "type": "EXPLAIN",
        "q": "An object travels 100 m in 20 s. What is its speed?",
        "a": "100 ÷ 20 = 5 m/s."
       },
       {
        "type": "EXPLAIN",
        "q": "A car travels 150 km in 2 h. What is its speed?",
        "a": "150 ÷ 2 = 75 km/h."
       },
       {
        "type": "KNOW",
        "q": "Which instrument measures time, and which can measure distance?",
        "a": "A stopwatch measures time. A ruler, tape measure or trundle wheel measures distance."
       },
       {
        "type": "EXPLAIN",
        "q": "Road detectors are 1.2 m apart. A car takes 0.050 s between them. What is its speed? Is it over a 25 m/s limit?",
        "a": "1.2 ÷ 0.050 = 24 m/s. This is below 25 m/s, so it is not breaking the limit."
       },
       {
        "type": "EXPLAIN",
        "q": "A jet flies 1200 km in 1 h 20 min. What is its speed in m/s?",
        "a": "Convert first: 1 200 000 m and 4800 s. Speed = 1 200 000 ÷ 4800 = 250 m/s."
       },
       {
        "type": "EXPLAIN",
        "q": "A ball takes 1.2 s to travel 18 m from A to B, then travels 21 m from B to C at the same speed. Find the speed A to B and the time B to C.",
        "a": "A to B: 18 ÷ 1.2 = 15 m/s. B to C: time = 21 ÷ 15 = 1.4 s."
       },
       {
        "type": "WHY",
        "q": "Why do we not use 39 m (18 + 21) to find the speed from A to B?",
        "a": "The ball only travelled 18 m in the 1.2 s. Use only the distance and time for the part the question asks about."
       },
       {
        "type": "KNOW",
        "q": "What is the unit of speed: m or m/s?",
        "a": "m/s. A plain 'm' is a distance."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how to find the time taken when you know the distance and the speed.",
       "requiredKeywords": [
        "divide",
        "distance",
        "speed"
       ],
       "distractors": [
        "multiply",
        "add"
       ],
       "fillSentence": [
        "To find the time,",
        "___BLANK1___",
        "the",
        "___BLANK2___",
        "by the",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "divide",
         "choices": [
          "add",
          "divide",
          "multiply"
         ]
        },
        {
         "answer": "distance",
         "choices": [
          "mass",
          "distance",
          "force"
         ]
        },
        {
         "answer": "speed",
         "choices": [
          "weight",
          "speed",
          "force"
         ]
        }
       ],
       "modelSentence": "To find the time, divide the distance by the speed.",
       "scrambledWords": [
        "To find the time, divide the distance by the speed."
       ],
       "modelAnswer": "To find the time, divide the distance by the speed."
      },
      "extraQuestions": [
       {
        "command": "CALCULATE",
        "text": "A cyclist travels 100 m in 20 s. Calculate the speed.",
        "requiredKeywords": [
         "5 m/s"
        ],
        "distractors": [
         "2000 m/s",
         "80 m/s"
        ],
        "fillSentence": [
         "Speed = distance ÷ time =",
         "___BLANK1___",
         "÷ 20 =",
         "___BLANK2___",
         "m/s."
        ],
        "blanks": [
         {
          "answer": "100",
          "choices": [
           "100",
           "120",
           "20"
          ]
         },
         {
          "answer": "5",
          "choices": [
           "5",
           "2000",
           "80"
          ]
         }
        ],
        "modelSentence": "Speed = 100 ÷ 20 = 5 m/s.",
        "scrambledWords": [
         "Speed = 100 ÷ 20 = 5 m/s."
        ],
        "modelAnswer": "Speed = 100 ÷ 20 = 5 m/s."
       },
       {
        "command": "CALCULATE",
        "text": "A car travels 90 km in 1.5 h. Calculate its speed.",
        "requiredKeywords": [
         "60 km/h"
        ],
        "distractors": [
         "135 km/h",
         "45 km/h"
        ],
        "fillSentence": [
         "Speed =",
         "___BLANK1___",
         "÷ 1.5 =",
         "___BLANK2___",
         "km/h."
        ],
        "blanks": [
         {
          "answer": "90",
          "choices": [
           "1.5",
           "135",
           "90"
          ]
         },
         {
          "answer": "60",
          "choices": [
           "45",
           "6",
           "60"
          ]
         }
        ],
        "modelSentence": "Speed = 90 ÷ 1.5 = 60 km/h.",
        "scrambledWords": [
         "Speed = 90 ÷ 1.5 = 60 km/h."
        ],
        "modelAnswer": "Speed = 90 ÷ 1.5 = 60 km/h."
       },
       {
        "command": "EXPLAIN",
        "text": "Two detectors are buried 1 m apart in a road. Explain how a vehicle's speed is calculated.",
        "requiredKeywords": [
         "distance",
         "time",
         "divide"
        ],
        "distractors": [
         "multiply",
         "mass"
        ],
        "fillSentence": [
         "The timer measures the",
         "___BLANK1___",
         "between the detectors, and the speed is the",
         "___BLANK2___",
         "between them",
         "___BLANK3___",
         "by the time."
        ],
        "blanks": [
         {
          "answer": "time",
          "choices": [
           "mass",
           "force",
           "time"
          ]
         },
         {
          "answer": "distance",
          "choices": [
           "volume",
           "distance",
           "weight"
          ]
         },
         {
          "answer": "divided",
          "choices": [
           "divided",
           "multiplied",
           "added"
          ]
         }
        ],
        "modelSentence": "The timer measures the time between the detectors, and the speed is the distance between them divided by the time.",
        "scrambledWords": [
         "The timer measures the time between the detectors,",
         "and the speed is the distance between them divided by the time."
        ],
        "modelAnswer": "The timer measures the time between the detectors, and the speed is the distance between them divided by the time."
       },
       {
        "command": "CALCULATE",
        "text": "Detectors 1.2 m apart time a car at 0.050 s. Calculate its speed.",
        "requiredKeywords": [
         "24 m/s"
        ],
        "distractors": [
         "60 m/s",
         "0.06 m/s"
        ],
        "fillSentence": [
         "Speed = 1.2 ÷ 0.050 =",
         "___BLANK1___",
         "m/s."
        ],
        "blanks": [
         {
          "answer": "24",
          "choices": [
           "60",
           "0.06",
           "24"
          ]
         }
        ],
        "modelSentence": "Speed = 1.2 ÷ 0.050 = 24 m/s.",
        "scrambledWords": [
         "Speed = 1.2 ÷ 0.050 = 24 m/s."
        ],
        "modelAnswer": "Speed = 1.2 ÷ 0.050 = 24 m/s."
       },
       {
        "command": "CALCULATE",
        "text": "A ball travels 18 m from A to B in 1.2 s. Calculate its average speed.",
        "requiredKeywords": [
         "15"
        ],
        "distractors": [
         "21.6",
         "0.07"
        ],
        "fillSentence": [
         "Speed = 18 ÷ 1.2 =",
         "___BLANK1___",
         "m/s."
        ],
        "blanks": [
         {
          "answer": "15",
          "choices": [
           "15",
           "21.6",
           "0.07"
          ]
         }
        ],
        "modelSentence": "Speed = 18 ÷ 1.2 = 15 m/s.",
        "scrambledWords": [
         "Speed = 18 ÷ 1.2 = 15 m/s."
        ],
        "modelAnswer": "Speed = 18 ÷ 1.2 = 15 m/s."
       },
       {
        "command": "CALCULATE",
        "text": "The ball then travels 21 m from B to C at the same average speed of 15 m/s. Calculate the time taken.",
        "requiredKeywords": [
         "1.4"
        ],
        "distractors": [
         "2.6",
         "315"
        ],
        "fillSentence": [
         "Time = 21 ÷ 15 =",
         "___BLANK1___",
         "s."
        ],
        "blanks": [
         {
          "answer": "1.4",
          "choices": [
           "1.4",
           "2.6",
           "315"
          ]
         }
        ],
        "modelSentence": "Time = 21 ÷ 15 = 1.4 s.",
        "scrambledWords": [
         "Time = 21 ÷ 15 = 1.4 s."
        ],
        "modelAnswer": "Time = 21 ÷ 15 = 1.4 s."
       }
      ]
     },
     "phys-velocity": {
      "title": "Speed, Velocity & Instantaneous Speed",
      "emoji": "🚗",
      "definition": "Speed = distance ÷ time and has no direction. Velocity = displacement ÷ time and has a direction. Average speed = total distance ÷ total time. Instantaneous speed is the speed at one moment, such as the reading on a car's speedometer.",
      "sketchPrompt": "Draw two cars. Label one 'speed 20 m/s, velocity 20 m/s east' and the other 'speed 20 m/s, velocity 20 m/s west'. Add a speedometer for instantaneous speed.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Car (east)",
         "x": 0.25,
         "y": 0.4
        },
        {
         "label": "Car (west)",
         "x": 0.75,
         "y": 0.4
        },
        {
         "label": "East →",
         "x": 0.25,
         "y": 0.15
        },
        {
         "label": "← West",
         "x": 0.75,
         "y": 0.15
        },
        {
         "label": "Speedometer",
         "x": 0.5,
         "y": 0.82
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "two cars",
       "speed 20 m/s",
       "velocity with direction",
       "speedometer"
      ],
      "keywords": [
       "speed",
       "velocity",
       "direction",
       "displacement",
       "average",
       "instantaneous"
      ],
      "distractors": [
       "mass",
       "force"
      ],
      "flashcards": [
       {
        "type": "COMPARE",
        "q": "Compare speed and velocity.",
        "a": "Speed has size only. Velocity has size and a direction."
       },
       {
        "type": "KNOW",
        "q": "Write the formula for average speed.",
        "a": "Average speed = total distance ÷ total time."
       },
       {
        "type": "KNOW",
        "q": "What is velocity?",
        "a": "Displacement ÷ time: the speed in a stated direction."
       },
       {
        "type": "KNOW",
        "q": "What is instantaneous speed?",
        "a": "The speed at one particular moment, such as the speedometer reading."
       },
       {
        "type": "WHY",
        "q": "Two cars both travel at 20 m/s, one east and one west. Why are their velocities different?",
        "a": "Velocity includes direction. Their speeds are the same but their directions are different."
       },
       {
        "type": "EXPLAIN",
        "q": "A car travels 150 km in 2 h. What is 75 km/h called, and what does the speedometer show?",
        "a": "75 km/h is the average speed. The speedometer shows the instantaneous speed."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain the difference between speed and velocity.",
       "requiredKeywords": [
        "fast",
        "direction"
       ],
       "distractors": [
        "mass",
        "force"
       ],
       "fillSentence": [
        "Speed tells you only how",
        "___BLANK1___",
        "an object moves, but velocity also gives the",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "fast",
         "choices": [
          "heavy",
          "far",
          "fast"
         ]
        },
        {
         "answer": "direction",
         "choices": [
          "colour",
          "direction",
          "mass"
         ]
        }
       ],
       "modelSentence": "Speed tells you only how fast an object moves, but velocity also gives the direction.",
       "scrambledWords": [
        "Speed tells you only how fast an object moves,",
        "but velocity also gives the direction."
       ],
       "modelAnswer": "Speed tells you only how fast an object moves, but velocity also gives the direction."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "What is the speed shown on a car's speedometer at one moment called?",
        "requiredKeywords": [
         "instantaneous"
        ],
        "distractors": [
         "average",
         "total"
        ],
        "fillSentence": [
         "It is the",
         "___BLANK1___",
         "speed."
        ],
        "blanks": [
         {
          "answer": "instantaneous",
          "choices": [
           "average",
           "total",
           "instantaneous"
          ]
         }
        ],
        "modelSentence": "It is the instantaneous speed.",
        "scrambledWords": [
         "It is the instantaneous speed."
        ],
        "modelAnswer": "It is the instantaneous speed."
       },
       {
        "command": "CALCULATE",
        "text": "A car travels 150 km in 2 h. Calculate its average speed.",
        "requiredKeywords": [
         "75 km/h"
        ],
        "distractors": [
         "300 km/h",
         "148 km/h"
        ],
        "fillSentence": [
         "Average speed = total distance ÷ total time =",
         "___BLANK1___",
         "÷ 2 =",
         "___BLANK2___",
         "km/h."
        ],
        "blanks": [
         {
          "answer": "150",
          "choices": [
           "75",
           "2",
           "150"
          ]
         },
         {
          "answer": "75",
          "choices": [
           "148",
           "75",
           "300"
          ]
         }
        ],
        "modelSentence": "Average speed = total distance ÷ total time = 150 ÷ 2 = 75 km/h.",
        "scrambledWords": [
         "Average speed = total distance ÷ total time = 150 ÷ 2 = 75 km/h."
        ],
        "modelAnswer": "Average speed = total distance ÷ total time = 150 ÷ 2 = 75 km/h."
       }
      ]
     },
     "phys-movement": {
      "title": "Describing Movement",
      "emoji": "📈",
      "definition": "A distance–time graph shows how far an object has moved over time. A flat line means it is not moving. A steeper line means it is moving faster.",
      "sketchPrompt": "Draw a distance–time graph with three lines: one flat, one gently sloping and one steep. Label each one.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Distance",
         "x": 0.12,
         "y": 0.15
        },
        {
         "label": "Time",
         "x": 0.85,
         "y": 0.85
        },
        {
         "label": "Flat = stationary",
         "x": 0.75,
         "y": 0.22
        },
        {
         "label": "Steep = fast",
         "x": 0.4,
         "y": 0.45
        }
       ],
       "arrows": [
        [
         0,
         1
        ]
       ]
      },
      "sketchChecklist": [
       "time (horizontal axis)",
       "distance (vertical axis)",
       "stationary (flat line)",
       "slow (gentle line)",
       "fast (steep line)"
      ],
      "keywords": [
       "distance–time graph",
       "stationary",
       "constant speed",
       "steeper",
       "faster"
      ],
      "distractors": [
       "flatter",
       "less distance"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What does a flat line on a distance–time graph show?",
        "a": "The object is stationary (not moving)."
       },
       {
        "type": "KNOW",
        "q": "What goes on each axis of a distance–time graph?",
        "a": "Time on the horizontal axis, distance on the vertical axis."
       },
       {
        "type": "WHY",
        "q": "Why does a steeper line mean a faster object?",
        "a": "It covers more distance in the same time."
       },
       {
        "type": "COMPARE",
        "q": "Line A rises 20 m in 4 s. Line B rises 20 m in 10 s. Which is faster?",
        "a": "Line A: the same distance in less time."
       },
       {
        "type": "EXPLAIN",
        "q": "What does a straight sloping line show about the speed?",
        "a": "The object moves at a constant speed."
       },
       {
        "type": "EXPLAIN",
        "q": "A straight line goes from 0 m at 0 s to 20 m at 4 s. What is the speed?",
        "a": "20 ÷ 4 = 5 m/s."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how a distance–time graph shows which of two objects is faster.",
       "requiredKeywords": [
        "steeper",
        "more distance",
        "same time"
       ],
       "distractors": [
        "flatter",
        "less distance"
       ],
       "fillSentence": [
        "The",
        "___BLANK1___",
        "line is faster because it covers more",
        "___BLANK2___",
        "in the",
        "___BLANK3___",
        "time."
       ],
       "blanks": [
        {
         "answer": "steeper",
         "choices": [
          "flatter",
          "shorter",
          "steeper"
         ]
        },
        {
         "answer": "distance",
         "choices": [
          "mass",
          "distance",
          "force"
         ]
        },
        {
         "answer": "same",
         "choices": [
          "same",
          "shorter",
          "longer"
         ]
        }
       ],
       "modelSentence": "The steeper line is faster because it covers more distance in the same time.",
       "scrambledWords": [
        "The steeper line is faster because it covers more distance in the same time."
       ],
       "modelAnswer": "The steeper line is faster because it covers more distance in the same time."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "What does a horizontal line on a distance–time graph show?",
        "requiredKeywords": [
         "stationary"
        ],
        "distractors": [
         "accelerating",
         "falling"
        ],
        "fillSentence": [
         "A horizontal line shows the object is",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "stationary",
          "choices": [
           "accelerating",
           "falling",
           "stationary"
          ]
         }
        ],
        "modelSentence": "A horizontal line shows the object is stationary (not moving).",
        "scrambledWords": [
         "A horizontal line shows the object is stationary (not moving)."
        ],
        "modelAnswer": "A horizontal line shows the object is stationary (not moving)."
       },
       {
        "command": "CALCULATE",
        "text": "A distance–time graph is a straight line from 0 m at 0 s to 20 m at 4 s. Calculate the speed.",
        "requiredKeywords": [
         "5 m/s"
        ],
        "distractors": [
         "80 m/s",
         "16 m/s"
        ],
        "fillSentence": [
         "Speed =",
         "___BLANK1___",
         "÷ 4 =",
         "___BLANK2___",
         "m/s."
        ],
        "blanks": [
         {
          "answer": "20",
          "choices": [
           "4",
           "20",
           "80"
          ]
         },
         {
          "answer": "5",
          "choices": [
           "5",
           "16",
           "80"
          ]
         }
        ],
        "modelSentence": "Speed = 20 ÷ 4 = 5 m/s.",
        "scrambledWords": [
         "Speed = 20 ÷ 4 = 5 m/s."
        ],
        "modelAnswer": "Speed = 20 ÷ 4 = 5 m/s."
       }
      ]
     },
     "phys-moments": {
      "title": "Turning Forces: Moments",
      "emoji": "🔧",
      "definition": "A moment is the turning effect of a force about a pivot. Moment = force × perpendicular distance from the pivot.",
      "sketchPrompt": "Draw a beam on a triangular pivot. Add a downward force arrow at a distance from the pivot, a double arrow for the distance, and a curved arrow for the turn.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Pivot",
         "x": 0.5,
         "y": 0.78
        },
        {
         "label": "Force (F)",
         "x": 0.85,
         "y": 0.4
        },
        {
         "label": "Distance (d)",
         "x": 0.7,
         "y": 0.15
        },
        {
         "label": "Turn",
         "x": 0.2,
         "y": 0.3
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "pivot / fulcrum",
       "force (F) in N",
       "distance (d) in m",
       "curved arrow showing the turn",
       "beam"
      ],
      "keywords": [
       "moment",
       "pivot",
       "force",
       "distance",
       "N·m",
       "clockwise",
       "anticlockwise"
      ],
      "distractors": [
       "mass",
       "speed"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a moment?",
        "a": "The turning effect of a force about a pivot."
       },
       {
        "type": "KNOW",
        "q": "Write the moment formula and its unit.",
        "a": "Moment = force × perpendicular distance. Unit: N·m."
       },
       {
        "type": "WHY",
        "q": "Why is it easier to loosen a nut with a long spanner?",
        "a": "A longer distance from the pivot gives a bigger moment for the same force."
       },
       {
        "type": "COMPARE",
        "q": "Name two ways to increase a moment.",
        "a": "Increase the force or increase the distance from the pivot."
       },
       {
        "type": "EXPLAIN",
        "q": "A force of 20 N acts 3 m from a pivot. What is the moment?",
        "a": "20 × 3 = 60 N·m."
       },
       {
        "type": "EXPLAIN",
        "q": "A force of 15 N acts 0.4 m from a pivot. What is the moment?",
        "a": "15 × 0.4 = 6 N·m."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain two ways to increase the turning effect of a force.",
       "requiredKeywords": [
        "increase the force",
        "increase the distance",
        "pivot"
       ],
       "distractors": [
        "mass",
        "speed"
       ],
       "fillSentence": [
        "You can increase the",
        "___BLANK1___",
        "or increase the",
        "___BLANK2___",
        "from the",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "force",
         "choices": [
          "mass",
          "speed",
          "force"
         ]
        },
        {
         "answer": "distance",
         "choices": [
          "area",
          "distance",
          "time"
         ]
        },
        {
         "answer": "pivot",
         "choices": [
          "spring",
          "load",
          "pivot"
         ]
        }
       ],
       "modelSentence": "You can increase the force or increase the distance from the pivot.",
       "scrambledWords": [
        "You can increase the force or increase the distance from the pivot."
       ],
       "modelAnswer": "You can increase the force or increase the distance from the pivot."
      },
      "extraQuestions": [
       {
        "command": "CALCULATE",
        "text": "A force of 20 N acts 3 m from a pivot. Calculate the moment.",
        "requiredKeywords": [
         "60 N·m"
        ],
        "distractors": [
         "6 N·m",
         "23 N·m"
        ],
        "fillSentence": [
         "Moment = force × distance =",
         "___BLANK1___",
         "× 3 =",
         "___BLANK2___",
         "N·m."
        ],
        "blanks": [
         {
          "answer": "20",
          "choices": [
           "17",
           "3",
           "20"
          ]
         },
         {
          "answer": "60",
          "choices": [
           "600",
           "6",
           "60"
          ]
         }
        ],
        "modelSentence": "Moment = 20 × 3 = 60 N·m.",
        "scrambledWords": [
         "Moment = 20 × 3 = 60 N·m."
        ],
        "modelAnswer": "Moment = 20 × 3 = 60 N·m."
       },
       {
        "command": "CALCULATE",
        "text": "A force of 15 N acts 0.4 m from a pivot. Calculate the moment.",
        "requiredKeywords": [
         "6 N·m"
        ],
        "distractors": [
         "60 N·m",
         "15.4 N·m"
        ],
        "fillSentence": [
         "Moment =",
         "___BLANK1___",
         "× 0.4 =",
         "___BLANK2___",
         "N·m."
        ],
        "blanks": [
         {
          "answer": "15",
          "choices": [
           "0.4",
           "15",
           "19"
          ]
         },
         {
          "answer": "6",
          "choices": [
           "6",
           "0.6",
           "60"
          ]
         }
        ],
        "modelSentence": "Moment = 15 × 0.4 = 6 N·m.",
        "scrambledWords": [
         "Moment = 15 × 0.4 = 6 N·m."
        ],
        "modelAnswer": "Moment = 15 × 0.4 = 6 N·m."
       }
      ]
     },
     "phys-pressure-solids": {
      "title": "Pressure in Solids",
      "emoji": "👠",
      "definition": "Pressure shows how concentrated a force is on a surface: pressure = force ÷ area. The same force on a smaller area gives a higher pressure.",
      "sketchPrompt": "Draw two blocks with the same force arrow: one standing on a small area, one on a large area. Mark which has the higher pressure.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Force (F)",
         "x": 0.5,
         "y": 0.12
        },
        {
         "label": "Small area",
         "x": 0.2,
         "y": 0.8
        },
        {
         "label": "Large area",
         "x": 0.8,
         "y": 0.8
        },
        {
         "label": "High / low pressure",
         "x": 0.5,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "force arrow (F)",
       "small area",
       "large area",
       "high pressure",
       "low pressure"
      ],
      "keywords": [
       "pressure",
       "force",
       "area",
       "pascal",
       "N/m²",
       "high pressure",
       "low pressure"
      ],
      "distractors": [
       "smaller area",
       "higher pressure"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Write the pressure formula.",
        "a": "Pressure = force ÷ area."
       },
       {
        "type": "KNOW",
        "q": "Give two units of pressure.",
        "a": "Pa (N/m²) and N/cm²."
       },
       {
        "type": "WHY",
        "q": "Why does a sharp knife cut better than a blunt one?",
        "a": "The same force acts on a smaller area, so the pressure is higher."
       },
       {
        "type": "WHY",
        "q": "Why do snowshoes stop you sinking?",
        "a": "They spread your weight over a larger area, so the pressure is lower."
       },
       {
        "type": "COMPARE",
        "q": "Compare high heels and flat shoes.",
        "a": "Heels: small area, high pressure. Flat shoes: large area, lower pressure."
       },
       {
        "type": "EXPLAIN",
        "q": "A force of 600 N acts on 0.2 m². What is the pressure?",
        "a": "600 ÷ 0.2 = 3000 Pa."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why snowshoes stop a person sinking into snow.",
       "requiredKeywords": [
        "larger area",
        "lower pressure"
       ],
       "distractors": [
        "smaller area",
        "higher pressure"
       ],
       "fillSentence": [
        "Snowshoes spread the force over a",
        "___BLANK1___",
        "___BLANK2___",
        ", so the",
        "___BLANK3___",
        "is lower."
       ],
       "blanks": [
        {
         "answer": "larger",
         "choices": [
          "smaller",
          "larger",
          "heavier"
         ]
        },
        {
         "answer": "area",
         "choices": [
          "weight",
          "mass",
          "area"
         ]
        },
        {
         "answer": "pressure",
         "choices": [
          "speed",
          "pressure",
          "force"
         ]
        }
       ],
       "modelSentence": "Snowshoes spread the force over a larger area, so the pressure is lower.",
       "scrambledWords": [
        "Snowshoes spread the force over a larger area,",
        "so the pressure is lower."
       ],
       "modelAnswer": "Snowshoes spread the force over a larger area, so the pressure is lower."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain why a sharp pin goes into a wall easily.",
        "requiredKeywords": [
         "small area",
         "high pressure"
        ],
        "distractors": [
         "large area",
         "low pressure"
        ],
        "fillSentence": [
         "The tip has a very",
         "___BLANK1___",
         "area, so the same force gives a",
         "___BLANK2___",
         "pressure."
        ],
        "blanks": [
         {
          "answer": "small",
          "choices": [
           "large",
           "small",
           "wide"
          ]
         },
         {
          "answer": "high",
          "choices": [
           "high",
           "zero",
           "low"
          ]
         }
        ],
        "modelSentence": "The tip has a very small area, so the same force gives a high pressure.",
        "scrambledWords": [
         "The tip has a very small area,",
         "so the same force gives a high pressure."
        ],
        "modelAnswer": "The tip has a very small area, so the same force gives a high pressure."
       },
       {
        "command": "CALCULATE",
        "text": "A box pushes down with a force of 200 N on an area of 0.5 m². Calculate the pressure.",
        "requiredKeywords": [
         "400 Pa"
        ],
        "distractors": [
         "100 Pa",
         "40 Pa"
        ],
        "fillSentence": [
         "Pressure = force ÷ area =",
         "___BLANK1___",
         "÷ 0.5 =",
         "___BLANK2___",
         "Pa."
        ],
        "blanks": [
         {
          "answer": "200",
          "choices": [
           "200",
           "100",
           "0.5"
          ]
         },
         {
          "answer": "400",
          "choices": [
           "40",
           "100",
           "400"
          ]
         }
        ],
        "modelSentence": "Pressure = 200 ÷ 0.5 = 400 Pa.",
        "scrambledWords": [
         "Pressure = 200 ÷ 0.5 = 400 Pa."
        ],
        "modelAnswer": "Pressure = 200 ÷ 0.5 = 400 Pa."
       }
      ]
     },
     "phys-pressure-fluids": {
      "title": "Pressure in Liquids & Gases",
      "emoji": "🌊",
      "definition": "Liquids and gases are fluids. At a given depth, fluid pressure acts equally in all directions and it increases with depth. Gas pressure comes from particles hitting the walls of the container.",
      "sketchPrompt": "Draw a bottle of water with three holes at different heights. Add jet arrows: the lowest hole shoots furthest.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Low pressure",
         "x": 0.2,
         "y": 0.2
        },
        {
         "label": "Medium",
         "x": 0.2,
         "y": 0.5
        },
        {
         "label": "High pressure",
         "x": 0.2,
         "y": 0.8
        },
        {
         "label": "Longest jet",
         "x": 0.8,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "low depth / low pressure",
       "high depth / high pressure",
       "jet arrows",
       "water level"
      ],
      "keywords": [
       "fluid",
       "depth",
       "pressure",
       "particles",
       "collide",
       "walls",
       "weight"
      ],
      "distractors": [
       "below",
       "beside"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What are fluids?",
        "a": "Liquids and gases."
       },
       {
        "type": "KNOW",
        "q": "How does pressure in a liquid change with depth?",
        "a": "It increases as the depth increases."
       },
       {
        "type": "WHY",
        "q": "Why does pressure increase with depth?",
        "a": "There is more weight of fluid above pushing down."
       },
       {
        "type": "WHY",
        "q": "How do gas particles create pressure?",
        "a": "They move around and collide with the container walls. Many collisions every second give a pressure."
       },
       {
        "type": "COMPARE",
        "q": "In a bottle with holes at different heights, which jet goes furthest?",
        "a": "The lowest hole: it is deepest, so the pressure is greatest."
       },
       {
        "type": "EXPLAIN",
        "q": "A diver swims deeper. What happens to the pressure on the diver?",
        "a": "It increases because there is more water above."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why pressure increases with depth.",
       "requiredKeywords": [
        "weight",
        "above"
       ],
       "distractors": [
        "below",
        "beside"
       ],
       "fillSentence": [
        "Deeper down there is more",
        "___BLANK1___",
        "of fluid",
        "___BLANK2___",
        "pushing down."
       ],
       "blanks": [
        {
         "answer": "weight",
         "choices": [
          "weight",
          "speed",
          "heat"
         ]
        },
        {
         "answer": "above",
         "choices": [
          "above",
          "below",
          "beside"
         ]
        }
       ],
       "modelSentence": "Deeper down there is more weight of fluid above pushing down, so the pressure is greater.",
       "scrambledWords": [
        "Deeper down there is more weight of fluid above pushing down,",
        "so the pressure is greater."
       ],
       "modelAnswer": "Deeper down there is more weight of fluid above pushing down, so the pressure is greater."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain how a gas produces pressure on the walls of its container.",
        "requiredKeywords": [
         "particles",
         "collide",
         "walls"
        ],
        "distractors": [
         "dissolve",
         "freeze"
        ],
        "fillSentence": [
         "Gas",
         "___BLANK1___",
         "move around and",
         "___BLANK2___",
         "with the",
         "___BLANK3___",
         "of the container."
        ],
        "blanks": [
         {
          "answer": "particles",
          "choices": [
           "magnets",
           "particles",
           "liquids"
          ]
         },
         {
          "answer": "collide",
          "choices": [
           "dissolve",
           "freeze",
           "collide"
          ]
         },
         {
          "answer": "walls",
          "choices": [
           "water",
           "walls",
           "colour"
          ]
         }
        ],
        "modelSentence": "Gas particles move around and collide with the walls of the container, which produces pressure.",
        "scrambledWords": [
         "Gas particles move around and collide with the walls of the container,",
         "which produces pressure."
        ],
        "modelAnswer": "Gas particles move around and collide with the walls of the container, which produces pressure."
       },
       {
        "command": "STATE",
        "text": "State how pressure in a liquid changes as the depth increases.",
        "requiredKeywords": [
         "increases",
         "depth"
        ],
        "distractors": [
         "decreases",
         "stays the same"
        ],
        "fillSentence": [
         "Pressure in a liquid",
         "___BLANK1___",
         "as the",
         "___BLANK2___",
         "increases."
        ],
        "blanks": [
         {
          "answer": "increases",
          "choices": [
           "increases",
           "stays the same",
           "decreases"
          ]
         },
         {
          "answer": "depth",
          "choices": [
           "volume",
           "speed",
           "depth"
          ]
         }
        ],
        "modelSentence": "Pressure in a liquid increases as the depth increases.",
        "scrambledWords": [
         "Pressure in a liquid increases as the depth increases."
        ],
        "modelAnswer": "Pressure in a liquid increases as the depth increases."
       }
      ]
     },
     "phys-dt-shapes": {
      "title": "Distance–Time Graph Shapes",
      "emoji": "📈",
      "definition": "Time runs along the horizontal axis and distance up the vertical axis. A horizontal line = stopped. A straight diagonal line = constant speed. A curve getting steeper = accelerating. A curve getting flatter = decelerating. The steeper the line, the faster the object. Speed = gradient = distance ÷ time. A straight line sloping down means the object is moving back towards the start.",
      "sketchPrompt": "Draw four small distance–time graphs: stopped (flat), constant speed (diagonal), accelerating (curving up) and decelerating (curving flat). Label each.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Stopped",
         "x": 0.2,
         "y": 0.25
        },
        {
         "label": "Constant speed",
         "x": 0.8,
         "y": 0.25
        },
        {
         "label": "Accelerating",
         "x": 0.2,
         "y": 0.75
        },
        {
         "label": "Decelerating",
         "x": 0.8,
         "y": 0.75
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "axes labelled Time and Distance",
       "flat line",
       "straight diagonal line",
       "curve upwards",
       "curve flattening",
       "four labels"
      ],
      "keywords": [
       "stopped",
       "constant speed",
       "accelerating",
       "decelerating",
       "gradient",
       "steeper",
       "curve"
      ],
      "distractors": [
       "velocity",
       "displacement"
      ],
      "flashcards": [
       {
        "type": "IDENTIFY",
        "q": "What does a horizontal line on a distance–time graph show?",
        "a": "The object is stopped. Time goes on but the distance does not change."
       },
       {
        "type": "IDENTIFY",
        "q": "What does a straight diagonal line show?",
        "a": "The object moves at a constant speed."
       },
       {
        "type": "IDENTIFY",
        "q": "What does a curve that gets steeper show?",
        "a": "The object is accelerating: its speed is increasing."
       },
       {
        "type": "IDENTIFY",
        "q": "What does a curve that gets flatter show?",
        "a": "The object is decelerating: its speed is decreasing."
       },
       {
        "type": "COMPARE",
        "q": "Two objects travel the same distance. The steeper line arrives first. Which is faster?",
        "a": "The steeper line is faster: it covers the same distance in less time."
       },
       {
        "type": "EXPLAIN",
        "q": "An object moves at 3 m/s. How far has it moved after 4 s and after 12 s?",
        "a": "After 4 s: 12 m. After 12 s: 36 m."
       },
       {
        "type": "IDENTIFY",
        "q": "What does a straight line sloping DOWN show?",
        "a": "The object is moving back towards the start. Its distance from the start is getting smaller."
       },
       {
        "type": "WHY",
        "q": "Why is a straight sloping line 'constant speed' and not 'increasing speed'?",
        "a": "The distance changes by the same amount every second, so the speed does not change. Increasing speed would be a curve getting steeper."
       },
       {
        "type": "EXPLAIN",
        "q": "A graph goes up in a straight line (P to Q), is flat (Q to R), then goes down in a straight line (R to S). Describe each part.",
        "a": "P to Q: constant speed away from the start. Q to R: stationary (stopped). R to S: constant speed, moving back to the start."
       },
       {
        "type": "KNOW",
        "q": "Why write 'constant speed' instead of just 'slow' or 'fast'?",
        "a": "'Slow' and 'fast' do not say what the graph shows. Name the type of motion: constant speed, stationary, accelerating, or moving back."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how a distance–time graph shows an object that is accelerating.",
       "requiredKeywords": [
        "curve",
        "steeper",
        "speed"
       ],
       "distractors": [
        "horizontal",
        "flatter"
       ],
       "fillSentence": [
        "The line is a",
        "___BLANK1___",
        "that gets",
        "___BLANK2___",
        ", so the",
        "___BLANK3___",
        "is increasing."
       ],
       "blanks": [
        {
         "answer": "curve",
         "choices": [
          "straight line",
          "curve",
          "flat line"
         ]
        },
        {
         "answer": "steeper",
         "choices": [
          "flatter",
          "lower",
          "steeper"
         ]
        },
        {
         "answer": "speed",
         "choices": [
          "speed",
          "mass",
          "time"
         ]
        }
       ],
       "modelSentence": "The line curves upwards and gets steeper. The steeper gradient shows the speed is increasing, so the object is accelerating.",
       "scrambledWords": [
        "The line curves upwards and gets steeper.",
        "The steeper gradient shows the speed is increasing, so the object is accelerating."
       ],
       "modelAnswer": "The line curves upwards and gets steeper. The steeper gradient shows the speed is increasing, so the object is accelerating."
      },
      "extraQuestions": [
       {
        "command": "DESCRIBE",
        "text": "Describe the motion shown by a curve that gets flatter.",
        "requiredKeywords": [
         "decelerating",
         "gradient",
         "speed"
        ],
        "distractors": [
         "accelerating",
         "steeper"
        ],
        "fillSentence": [
         "The gradient gets",
         "___BLANK1___",
         ", so the object is",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "smaller",
          "choices": [
           "bigger",
           "smaller",
           "steeper"
          ]
         },
         {
          "answer": "decelerating",
          "choices": [
           "accelerating",
           "stopped",
           "decelerating"
          ]
         }
        ],
        "modelSentence": "The line gets flatter, so the gradient and the speed decrease. The object is decelerating.",
        "scrambledWords": [
         "The line gets flatter, so the gradient and the speed decrease.",
         "The object is decelerating."
        ],
        "modelAnswer": "The line gets flatter, so the gradient and the speed decrease. The object is decelerating."
       },
       {
        "command": "CALCULATE",
        "text": "A straight line goes from 0 m at 0 s to 36 m at 12 s. Calculate the speed.",
        "requiredKeywords": [
         "36",
         "12",
         "3 m/s"
        ],
        "distractors": [
         "432",
         "24"
        ],
        "fillSentence": [
         "Speed =",
         "___BLANK1___",
         "÷",
         "___BLANK2___",
         "= 36 ÷ 12 =",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "distance",
          "choices": [
           "time",
           "distance",
           "mass"
          ]
         },
         {
          "answer": "time",
          "choices": [
           "distance",
           "force",
           "time"
          ]
         },
         {
          "answer": "3 m/s",
          "choices": [
           "3 m/s",
           "24 m/s",
           "48 m/s"
          ]
         }
        ],
        "modelSentence": "Speed = distance ÷ time = 36 ÷ 12 = 3 m/s.",
        "scrambledWords": [
         "Speed = distance ÷ time = 36 ÷ 12 = 3 m/s."
        ],
        "modelAnswer": "Speed = distance ÷ time = 36 ÷ 12 = 3 m/s."
       },
       {
        "command": "DESCRIBE",
        "text": "Describe the motion shown by a straight line that slopes down on a distance–time graph.",
        "requiredKeywords": [
         "back",
         "start"
        ],
        "distractors": [
         "faster",
         "stopped"
        ],
        "fillSentence": [
         "The object is moving",
         "___BLANK1___",
         "towards its",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "back",
          "choices": [
           "back",
           "forwards",
           "faster"
          ]
         },
         {
          "answer": "start",
          "choices": [
           "start",
           "finish",
           "peak"
          ]
         }
        ],
        "modelSentence": "The object is moving back towards its start.",
        "scrambledWords": [
         "The object is moving back towards its start."
        ],
        "modelAnswer": "The object is moving back towards its start."
       },
       {
        "command": "DESCRIBE",
        "text": "A vehicle's graph rises in a straight line, is flat, then falls in a straight line. Describe the speed in each section.",
        "requiredKeywords": [
         "constant",
         "back"
        ],
        "distractors": [
         "increasing",
         "faster"
        ],
        "fillSentence": [
         "First the vehicle moves at",
         "___BLANK1___",
         "speed. Then it is",
         "___BLANK2___",
         ". Then it moves",
         "___BLANK3___",
         "to the start."
        ],
        "blanks": [
         {
          "answer": "constant",
          "choices": [
           "constant",
           "increasing",
           "decreasing"
          ]
         },
         {
          "answer": "stationary",
          "choices": [
           "stationary",
           "accelerating",
           "faster"
          ]
         },
         {
          "answer": "back",
          "choices": [
           "back",
           "forward",
           "away"
          ]
         }
        ],
        "modelSentence": "First the vehicle moves at constant speed. Then it is stationary. Then it moves back to the start.",
        "scrambledWords": [
         "First the vehicle moves at constant speed.",
         "Then it is stationary.",
         "Then it moves back to the start."
        ],
        "modelAnswer": "First the vehicle moves at constant speed. Then it is stationary. Then it moves back to the start."
       }
      ]
     },
     "phys-principle-moments": {
      "title": "The Principle of Moments",
      "emoji": "⚖️",
      "definition": "A beam is balanced when the clockwise moment equals the anticlockwise moment. Moment = force × distance from the pivot (N·m). To find an unknown force or distance, write clockwise moment = anticlockwise moment, then solve. Example: 50 N × 0.8 m = 40 N·m and 100 N × 0.4 m = 40 N·m, so the beam balances.",
      "sketchPrompt": "Draw a balanced beam on a pivot with 50 N at 0.8 m on the left and 100 N at 0.4 m on the right. Show each moment and mark clockwise and anticlockwise.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Pivot",
         "x": 0.5,
         "y": 0.7
        },
        {
         "label": "50 N, 0.8 m",
         "x": 0.15,
         "y": 0.3
        },
        {
         "label": "100 N, 0.4 m",
         "x": 0.8,
         "y": 0.3
        },
        {
         "label": "Anticlockwise",
         "x": 0.2,
         "y": 0.85
        },
        {
         "label": "Clockwise",
         "x": 0.8,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         1,
         0
        ],
        [
         2,
         0
        ]
       ]
      },
      "sketchChecklist": [
       "beam",
       "pivot",
       "forces with arrows",
       "distances from pivot",
       "clockwise",
       "anticlockwise",
       "moments calculated"
      ],
      "keywords": [
       "principle of moments",
       "clockwise",
       "anticlockwise",
       "pivot",
       "balanced",
       "N·m",
       "moment"
      ],
      "distractors": [
       "pressure",
       "Pa"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "State the principle of moments.",
        "a": "When a beam is balanced, the clockwise moment equals the anticlockwise moment."
       },
       {
        "type": "KNOW",
        "q": "Write the moment formula.",
        "a": "Moment = force × distance from the pivot (N·m)."
       },
       {
        "type": "EXPLAIN",
        "q": "A 50 N force is 0.8 m from the pivot and a 100 N force is 0.4 m on the other side. Is the beam balanced?",
        "a": "Yes. 50 × 0.8 = 40 N·m and 100 × 0.4 = 40 N·m, so the moments are equal."
       },
       {
        "type": "EXPLAIN",
        "q": "A 15 N force and a 25 N force balance a beam. The 25 N force is 12 cm from the pivot. Find the distance x of the 15 N force.",
        "a": "15 × x = 25 × 12 = 300, so x = 300 ÷ 15 = 20 cm."
       },
       {
        "type": "EXPLAIN",
        "q": "A 10 N force is 0.35 m from the pivot. Force F is 0.2 m on the other side. Find F for balance.",
        "a": "10 × 0.35 = 3.5 N·m. F = 3.5 ÷ 0.2 = 17.5 N."
       },
       {
        "type": "WHY",
        "q": "Name two ways a lighter child can balance a heavier child on a seesaw.",
        "a": "Sit further from the pivot, or the heavier child sits closer to the pivot."
       },
       {
        "type": "EXPLAIN",
        "q": "A beam balances. A 3.9 N cylinder is 25 cm from the pivot and a block is 42 cm from the pivot on the other side. Find the weight of the block.",
        "a": "Moment of cylinder = 3.9 × 25 = 97.5 N·cm. Block: W × 42 = 97.5, so W = 97.5 ÷ 42 = 2.32 N."
       },
       {
        "type": "WHY",
        "q": "How can you check that a block weight of 2.32 N is sensible?",
        "a": "The block is further from the pivot, so it needs a smaller force than the 3.9 N cylinder. 2.32 N is smaller, so it is sensible. Check the decimal point: 23 N would be wrong."
       },
       {
        "type": "KNOW",
        "q": "Must you change cm to m before using the principle of moments?",
        "a": "No, if both distances use the same unit. Keep cm with cm, or m with m."
       }
      ],
      "question": {
       "command": "CALCULATE",
       "text": "A seesaw is 4.0 m long with the pivot in the middle. A boy weighing 400 N sits 1.5 m from the pivot. How far must his 300 N sister sit to balance it?",
       "requiredKeywords": [
        "400",
        "1.5",
        "600",
        "300",
        "2.0"
       ],
       "distractors": [
        "pressure",
        "area"
       ],
       "fillSentence": [
        "Boy: 400 × 1.5 =",
        "___BLANK1___",
        "N·m. Girl: 300 × d = 600, so d =",
        "___BLANK2___",
        "m."
       ],
       "blanks": [
        {
         "answer": "600",
         "choices": [
          "300",
          "600",
          "400"
         ]
        },
        {
         "answer": "2.0",
         "choices": [
          "1.5",
          "0.5",
          "2.0"
         ]
        }
       ],
       "modelSentence": "Boy: 400 × 1.5 = 600 N·m. For balance 300 × d = 600, so d = 600 ÷ 300 = 2.0 m from the pivot.",
       "scrambledWords": [
        "Boy: 400 × 1.5 = 600 N·m.",
        "For balance 300 × d = 600, so d = 600 ÷ 300 = 2.0 m from the pivot."
       ],
       "modelAnswer": "Boy: 400 × 1.5 = 600 N·m. For balance 300 × d = 600, so d = 600 ÷ 300 = 2.0 m from the pivot."
      },
      "extraQuestions": [
       {
        "command": "CALCULATE",
        "text": "A beam is balanced. A 75 N force is 40 cm from the pivot. Force F is 25 cm on the other side. Calculate F.",
        "requiredKeywords": [
         "75",
         "40",
         "3000",
         "25",
         "120 N"
        ],
        "distractors": [
         "30",
         "1875"
        ],
        "fillSentence": [
         "75 × 40 =",
         "___BLANK1___",
         "N·cm. F × 25 = 3000, so F =",
         "___BLANK2___",
         "N."
        ],
        "blanks": [
         {
          "answer": "3000",
          "choices": [
           "1875",
           "3000",
           "115"
          ]
         },
         {
          "answer": "120",
          "choices": [
           "75",
           "30",
           "120"
          ]
         }
        ],
        "modelSentence": "75 × 40 = 3000 N·cm. F × 25 = 3000, so F = 3000 ÷ 25 = 120 N.",
        "scrambledWords": [
         "75 × 40 = 3000 N·cm.",
         "F × 25 = 3000, so F = 3000 ÷ 25 = 120 N."
        ],
        "modelAnswer": "75 × 40 = 3000 N·cm. F × 25 = 3000, so F = 3000 ÷ 25 = 120 N."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain how you know a beam is balanced.",
        "requiredKeywords": [
         "clockwise",
         "anticlockwise",
         "equal"
        ],
        "distractors": [
         "pressure",
         "area"
        ],
        "fillSentence": [
         "The",
         "___BLANK1___",
         "moment is",
         "___BLANK2___",
         "to the",
         "___BLANK3___",
         "moment."
        ],
        "blanks": [
         {
          "answer": "clockwise",
          "choices": [
           "upward",
           "clockwise",
           "total"
          ]
         },
         {
          "answer": "equal",
          "choices": [
           "greater",
           "smaller",
           "equal"
          ]
         },
         {
          "answer": "anticlockwise",
          "choices": [
           "anticlockwise",
           "downward",
           "zero"
          ]
         }
        ],
        "modelSentence": "The beam is balanced when the clockwise moment is equal to the anticlockwise moment.",
        "scrambledWords": [
         "The beam is balanced when the clockwise moment is equal to the anticlockwise moment."
        ],
        "modelAnswer": "The beam is balanced when the clockwise moment is equal to the anticlockwise moment."
       },
       {
        "command": "CALCULATE",
        "text": "A beam balances. A 3.9 N cylinder is 25 cm from the pivot. The block is 42 cm from the pivot on the other side. Calculate the weight of the block.",
        "requiredKeywords": [
         "2.3"
        ],
        "distractors": [
         "23",
         "6.55"
        ],
        "fillSentence": [
         "W × 42 = 3.9 × 25, so W = 97.5 ÷ 42 =",
         "___BLANK1___",
         "N."
        ],
        "blanks": [
         {
          "answer": "2.32",
          "choices": [
           "2.32",
           "23.2",
           "6.55"
          ]
         }
        ],
        "modelSentence": "W × 42 = 3.9 × 25, so W = 97.5 ÷ 42 = 2.32 N.",
        "scrambledWords": [
         "W × 42 = 3.9 × 25, so W = 97.5 ÷ 42 = 2.32 N."
        ],
        "modelAnswer": "W × 42 = 3.9 × 25, so W = 97.5 ÷ 42 = 2.32 N."
       }
      ]
     },
     "phys-atm-pressure": {
      "title": "Atmospheric Pressure",
      "emoji": "🌍",
      "definition": "The atmosphere is a layer of air with weight, so it makes pressure. Atmospheric pressure drops as altitude increases. It is greatest at sea level. About 100 000 Pa at sea level. One atmosphere (atm) is the average air pressure at sea level at 15 °C. Force = pressure × area.",
      "sketchPrompt": "Draw a mountain and the sea with air layers above. Show many air particles at sea level and fewer high up, with arrows for pressure.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "High altitude: low pressure",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "Mountain",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Sea level: high pressure",
         "x": 0.5,
         "y": 0.9
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "sea level",
       "mountain top",
       "air particles",
       "more particles at the bottom",
       "pressure arrows"
      ],
      "keywords": [
       "atmospheric pressure",
       "altitude",
       "sea level",
       "atm",
       "100 000 Pa",
       "air",
       "weight"
      ],
      "distractors": [
       "depth",
       "water"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "How does atmospheric pressure change as altitude increases?",
        "a": "It decreases (drops)."
       },
       {
        "type": "KNOW",
        "q": "What is one atmosphere (atm)?",
        "a": "The average air pressure at sea level at a temperature of 15 °C (59 °F)."
       },
       {
        "type": "IDENTIFY",
        "q": "Where is atmospheric pressure greatest?",
        "a": "At sea level (the lowest altitude)."
       },
       {
        "type": "WHY",
        "q": "Why is air pressure lower on a mountain top?",
        "a": "There is less air above pushing down, so the pressure is lower."
       },
       {
        "type": "EXPLAIN",
        "q": "Atmospheric pressure is about 100 000 Pa. Find the force on a person of surface area 2.0 m².",
        "a": "F = P × A = 100 000 × 2.0 = 200 000 N."
       },
       {
        "type": "IDENTIFY",
        "q": "What is the approximate atmospheric pressure at sea level?",
        "a": "About 100 000 Pa."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why atmospheric pressure is lower at higher altitude.",
       "requiredKeywords": [
        "altitude",
        "less air",
        "pressure"
       ],
       "distractors": [
        "depth",
        "water"
       ],
       "fillSentence": [
        "As",
        "___BLANK1___",
        "increases there is",
        "___BLANK2___",
        "air above, so the",
        "___BLANK3___",
        "drops."
       ],
       "blanks": [
        {
         "answer": "altitude",
         "choices": [
          "depth",
          "altitude",
          "mass"
         ]
        },
        {
         "answer": "less",
         "choices": [
          "more",
          "the same",
          "less"
         ]
        },
        {
         "answer": "pressure",
         "choices": [
          "pressure",
          "weight",
          "volume"
         ]
        }
       ],
       "modelSentence": "As altitude increases there is less air above, so the atmospheric pressure drops.",
       "scrambledWords": [
        "As altitude increases there is less air above,",
        "so the atmospheric pressure drops."
       ],
       "modelAnswer": "As altitude increases there is less air above, so the atmospheric pressure drops."
      },
      "extraQuestions": [
       {
        "command": "CALCULATE",
        "text": "Atmospheric pressure is 100 000 Pa. Calculate the force on a person with a surface area of 2.0 m².",
        "requiredKeywords": [
         "100 000",
         "2.0",
         "200 000 N"
        ],
        "distractors": [
         "50 000",
         "20 000"
        ],
        "fillSentence": [
         "Force =",
         "___BLANK1___",
         "× area = 100 000 × 2.0 =",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "pressure",
          "choices": [
           "area",
           "pressure",
           "mass"
          ]
         },
         {
          "answer": "200 000",
          "choices": [
           "50 000",
           "102 N",
           "200 000"
          ]
         }
        ],
        "modelSentence": "Force = pressure × area = 100 000 × 2.0 = 200 000 N.",
        "scrambledWords": [
         "Force = pressure × area = 100 000 × 2.0 = 200 000 N."
        ],
        "modelAnswer": "Force = pressure × area = 100 000 × 2.0 = 200 000 N."
       },
       {
        "command": "STATE",
        "text": "State where atmospheric pressure is greatest.",
        "requiredKeywords": [
         "sea level",
         "greatest"
        ],
        "distractors": [
         "mountain",
         "space"
        ],
        "fillSentence": [
         "Atmospheric pressure is greatest at",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "sea level",
          "choices": [
           "a mountain top",
           "sea level",
           "high altitude"
          ]
         }
        ],
        "modelSentence": "Atmospheric pressure is greatest at sea level, the lowest altitude.",
        "scrambledWords": [
         "Atmospheric pressure is greatest at sea level, the lowest altitude."
        ],
        "modelAnswer": "Atmospheric pressure is greatest at sea level, the lowest altitude."
       }
      ]
     },
     "phys-gas-pressure": {
      "title": "Gas Pressure: Amount & Volume",
      "emoji": "🎈",
      "definition": "Gas pressure comes from gas particles hitting the walls of the container. More gas squashed into the same container means more particles and more collisions, so a higher pressure. The same gas squashed into a smaller volume has more frequent collisions, so a higher pressure. The air in a balloon pushes outwards on all the walls.",
      "sketchPrompt": "Draw three boxes of gas particles: a few particles, many particles, and the same particles squashed into a small box. Add arrows for particles hitting the walls.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Few particles: low",
         "x": 0.15,
         "y": 0.5
        },
        {
         "label": "More gas: high",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Smaller volume: high",
         "x": 0.85,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "box",
       "particles as dots",
       "arrows hitting walls",
       "three cases",
       "labels"
      ],
      "keywords": [
       "gas pressure",
       "particles",
       "collide",
       "walls",
       "volume",
       "more gas",
       "smaller volume"
      ],
      "distractors": [
       "depth",
       "altitude"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What causes gas pressure?",
        "a": "Gas particles colliding with the walls of the container."
       },
       {
        "type": "WHY",
        "q": "Why does a balloon get bigger when you blow air in?",
        "a": "More air particles hit the inside walls, so the pressure pushes the balloon outwards."
       },
       {
        "type": "EXPLAIN",
        "q": "What happens to the pressure when more gas is squashed into a container?",
        "a": "The pressure increases: more particles means more collisions with the walls."
       },
       {
        "type": "EXPLAIN",
        "q": "What happens to the pressure when a gas is squashed into a smaller volume?",
        "a": "The pressure increases: the particles hit the walls more often."
       },
       {
        "type": "COMPARE",
        "q": "What happens to water pressure if more water is added to a column?",
        "a": "The pressure at the bottom increases because there is more weight of water above."
       },
       {
        "type": "EXPLAIN",
        "q": "A mass is placed on top of a water column. What happens to the pressure?",
        "a": "The pressure increases because there is extra force on the water."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why the pressure of a gas increases when it is squashed into a smaller volume.",
       "requiredKeywords": [
        "particles",
        "collide",
        "walls",
        "more often"
       ],
       "distractors": [
        "depth",
        "altitude"
       ],
       "fillSentence": [
        "The",
        "___BLANK1___",
        "are closer, so they",
        "___BLANK2___",
        "with the walls",
        "___BLANK3___",
        ", increasing the pressure."
       ],
       "blanks": [
        {
         "answer": "particles",
         "choices": [
          "walls",
          "particles",
          "colours"
         ]
        },
        {
         "answer": "collide",
         "choices": [
          "melt",
          "freeze",
          "collide"
         ]
        },
        {
         "answer": "more often",
         "choices": [
          "more often",
          "less often",
          "never"
         ]
        }
       ],
       "modelSentence": "The gas particles are closer together, so they collide with the walls more often. This increases the pressure.",
       "scrambledWords": [
        "The gas particles are closer together, so they collide with the walls more often.",
        "This increases the pressure."
       ],
       "modelAnswer": "The gas particles are closer together, so they collide with the walls more often. This increases the pressure."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain why pumping more air into a tyre increases the pressure.",
        "requiredKeywords": [
         "more particles",
         "collisions",
         "walls"
        ],
        "distractors": [
         "volume decreases",
         "depth"
        ],
        "fillSentence": [
         "More air means",
         "___BLANK1___",
         "particles, so there are more",
         "___BLANK2___",
         "with the",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "more",
          "choices": [
           "fewer",
           "more",
           "no"
          ]
         },
         {
          "answer": "collisions",
          "choices": [
           "filters",
           "bonds",
           "collisions"
          ]
         },
         {
          "answer": "walls",
          "choices": [
           "walls",
           "water",
           "ground"
          ]
         }
        ],
        "modelSentence": "More air means more particles, so there are more collisions with the tyre walls and the pressure increases.",
        "scrambledWords": [
         "More air means more particles,",
         "so there are more collisions with the tyre walls and the pressure increases."
        ],
        "modelAnswer": "More air means more particles, so there are more collisions with the tyre walls and the pressure increases."
       },
       {
        "command": "STATE",
        "text": "State what happens to the pressure at the bottom of a water column when more water is added.",
        "requiredKeywords": [
         "increases",
         "weight"
        ],
        "distractors": [
         "decreases",
         "same"
        ],
        "fillSentence": [
         "The pressure",
         "___BLANK1___",
         "because there is more",
         "___BLANK2___",
         "of water above."
        ],
        "blanks": [
         {
          "answer": "increases",
          "choices": [
           "decreases",
           "increases",
           "stays the same"
          ]
         },
         {
          "answer": "weight",
          "choices": [
           "colour",
           "air",
           "weight"
          ]
         }
        ],
        "modelSentence": "The pressure increases because there is more weight of water above.",
        "scrambledWords": [
         "The pressure increases because there is more weight of water above."
        ],
        "modelAnswer": "The pressure increases because there is more weight of water above."
       }
      ]
     },
     "phys-pressure-calc": {
      "title": "Pressure Calculations: P = F ÷ A",
      "emoji": "🧮",
      "definition": "Pressure = force ÷ area. Rearranged: force = pressure × area, and area = force ÷ pressure. Use the formula triangle with F on top and P and A underneath. Units: force N, area m², pressure Pa (N/m²). Same force on a smaller area means higher pressure.",
      "sketchPrompt": "Draw a formula triangle with F on top and P and A at the bottom. Add a worked example next to it.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Force F",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "Pressure P",
         "x": 0.25,
         "y": 0.8
        },
        {
         "label": "Area A",
         "x": 0.75,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "triangle",
       "F on top",
       "P and A at bottom",
       "units",
       "worked example"
      ],
      "keywords": [
       "pressure",
       "force",
       "area",
       "Pa",
       "N/m²",
       "divide",
       "multiply"
      ],
      "distractors": [
       "moment",
       "N·m"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Write the three forms of the pressure formula.",
        "a": "P = F ÷ A, F = P × A, A = F ÷ P."
       },
       {
        "type": "KNOW",
        "q": "What units go with force, area and pressure?",
        "a": "Force: N. Area: m². Pressure: Pa (N/m²)."
       },
       {
        "type": "EXPLAIN",
        "q": "A force of 600 N acts on 0.2 m². Find the pressure.",
        "a": "600 ÷ 0.2 = 3000 Pa."
       },
       {
        "type": "EXPLAIN",
        "q": "A pressure of 500 Pa acts on 4 m². Find the force.",
        "a": "F = P × A = 500 × 4 = 2000 N."
       },
       {
        "type": "EXPLAIN",
        "q": "A force of 900 N produces 300 Pa. Find the area.",
        "a": "A = F ÷ P = 900 ÷ 300 = 3 m²."
       },
       {
        "type": "COMPARE",
        "q": "Same weight on two feet or on one foot: which has the higher pressure?",
        "a": "One foot: the same force on half the area gives double the pressure."
       },
       {
        "type": "EXPLAIN",
        "q": "A bottle weighs 12 N and its base area is 25 cm². Find the pressure in N/cm².",
        "a": "P = F ÷ A = 12 ÷ 25 = 0.48 N/cm²."
       },
       {
        "type": "EXPLAIN",
        "q": "Give that pressure in pascals (Pa).",
        "a": "25 cm² = 0.0025 m² (divide by 10 000). P = 12 ÷ 0.0025 = 4800 Pa."
       },
       {
        "type": "KNOW",
        "q": "The question wants the pressure in N/cm². Which area unit do you use?",
        "a": "cm². Keep the unit the question asks for. Only change to m² if the answer must be in Pa."
       }
      ],
      "question": {
       "command": "CALCULATE",
       "text": "A box exerts a force of 200 N on an area of 0.5 m². Calculate the pressure.",
       "requiredKeywords": [
        "200",
        "0.5",
        "400 Pa"
       ],
       "distractors": [
        "100",
        "moment"
       ],
       "fillSentence": [
        "Pressure =",
        "___BLANK1___",
        "÷",
        "___BLANK2___",
        "= 200 ÷ 0.5 =",
        "___BLANK3___",
        "Pa."
       ],
       "blanks": [
        {
         "answer": "force",
         "choices": [
          "area",
          "force",
          "volume"
         ]
        },
        {
         "answer": "area",
         "choices": [
          "force",
          "time",
          "area"
         ]
        },
        {
         "answer": "400",
         "choices": [
          "400",
          "100",
          "0.0025"
         ]
        }
       ],
       "modelSentence": "Pressure = force ÷ area = 200 ÷ 0.5 = 400 Pa.",
       "scrambledWords": [
        "Pressure = force ÷ area = 200 ÷ 0.5 = 400 Pa."
       ],
       "modelAnswer": "Pressure = force ÷ area = 200 ÷ 0.5 = 400 Pa."
      },
      "extraQuestions": [
       {
        "command": "CALCULATE",
        "text": "Pressure is 1000 Pa on an area of 3 m². Calculate the force.",
        "requiredKeywords": [
         "1000",
         "3",
         "3000 N"
        ],
        "distractors": [
         "333",
         "300"
        ],
        "fillSentence": [
         "Force =",
         "___BLANK1___",
         "× area = 1000 × 3 =",
         "___BLANK2___",
         "N."
        ],
        "blanks": [
         {
          "answer": "pressure",
          "choices": [
           "area",
           "pressure",
           "mass"
          ]
         },
         {
          "answer": "3000",
          "choices": [
           "333",
           "1003",
           "3000"
          ]
         }
        ],
        "modelSentence": "Force = pressure × area = 1000 × 3 = 3000 N.",
        "scrambledWords": [
         "Force = pressure × area = 1000 × 3 = 3000 N."
        ],
        "modelAnswer": "Force = pressure × area = 1000 × 3 = 3000 N."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why a person standing on one foot exerts more pressure than on two feet.",
        "requiredKeywords": [
         "same force",
         "smaller area",
         "higher pressure"
        ],
        "distractors": [
         "more mass",
         "less weight"
        ],
        "fillSentence": [
         "The",
         "___BLANK1___",
         "force acts on a",
         "___BLANK2___",
         "area, so the pressure is",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "same",
          "choices": [
           "bigger",
           "same",
           "smaller"
          ]
         },
         {
          "answer": "smaller",
          "choices": [
           "bigger",
           "longer",
           "smaller"
          ]
         },
         {
          "answer": "higher",
          "choices": [
           "higher",
           "lower",
           "zero"
          ]
         }
        ],
        "modelSentence": "The same force acts on a smaller area, so the pressure is higher.",
        "scrambledWords": [
         "The same force acts on a smaller area, so the pressure is higher."
        ],
        "modelAnswer": "The same force acts on a smaller area, so the pressure is higher."
       },
       {
        "command": "CALCULATE",
        "text": "A plastic bottle has a weight of 12 N. The area in contact with the bench is 25 cm². Calculate the pressure in N/cm².",
        "requiredKeywords": [
         "0.48"
        ],
        "distractors": [
         "2.08",
         "300"
        ],
        "fillSentence": [
         "Pressure = 12 ÷ 25 =",
         "___BLANK1___",
         "N/cm²."
        ],
        "blanks": [
         {
          "answer": "0.48",
          "choices": [
           "0.48",
           "2.08",
           "300"
          ]
         }
        ],
        "modelSentence": "Pressure = 12 ÷ 25 = 0.48 N/cm².",
        "scrambledWords": [
         "Pressure = 12 ÷ 25 = 0.48 N/cm²."
        ],
        "modelAnswer": "Pressure = 12 ÷ 25 = 0.48 N/cm²."
       }
      ]
     }
    }
   },
   "light": {
    "label": "Light",
    "concepts": {
     "phys-reflection": {
      "title": "Reflection of Light",
      "emoji": "🪞",
      "definition": "Reflection is light bouncing off a surface. Law of reflection: angle of incidence = angle of reflection, both measured from the normal.",
      "sketchPrompt": "Draw a mirror with hatching underneath, a dashed normal at 90°, an incident ray and a reflected ray with arrows. Mark angles i and r.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Normal",
         "x": 0.5,
         "y": 0.12
        },
        {
         "label": "Incident ray",
         "x": 0.15,
         "y": 0.3
        },
        {
         "label": "Reflected ray",
         "x": 0.85,
         "y": 0.3
        },
        {
         "label": "Mirror",
         "x": 0.5,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         1,
         3
        ],
        [
         3,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "mirror (hatched)",
       "normal (dashed, 90°)",
       "incident ray with arrow",
       "reflected ray with arrow",
       "angle i",
       "angle r"
      ],
      "keywords": [
       "reflection",
       "incident ray",
       "reflected ray",
       "normal",
       "angle of incidence",
       "angle of reflection",
       "mirror"
      ],
      "distractors": [
       "wavy",
       "colours"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "State the law of reflection.",
        "a": "The angle of incidence equals the angle of reflection."
       },
       {
        "type": "KNOW",
        "q": "What is the normal?",
        "a": "A dashed line drawn at 90° to the surface where the ray hits."
       },
       {
        "type": "WHY",
        "q": "Why must you measure angles from the normal?",
        "a": "The law of reflection uses the normal, not the mirror surface."
       },
       {
        "type": "IDENTIFY",
        "q": "What is the ray that hits the mirror called?",
        "a": "The incident ray."
       },
       {
        "type": "EXPLAIN",
        "q": "A ray hits at 30° to the normal. What is the angle of reflection?",
        "a": "30°."
       },
       {
        "type": "EXPLAIN",
        "q": "A ray makes 40° with the mirror surface. What is the angle of reflection?",
        "a": "The angle of incidence is 90° − 40° = 50°, so the angle of reflection is 50°."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how to draw a correct ray diagram for reflection in a plane mirror.",
       "requiredKeywords": [
        "normal",
        "90°",
        "arrows",
        "equal"
       ],
       "distractors": [
        "wavy",
        "colours"
       ],
       "fillSentence": [
        "Draw a",
        "___BLANK1___",
        "normal at",
        "___BLANK2___",
        "° to the mirror, then the incident and reflected rays with",
        "___BLANK3___",
        "so that both angles are",
        "___BLANK4___",
        "."
       ],
       "blanks": [
        {
         "answer": "dashed",
         "choices": [
          "wavy",
          "dashed",
          "thick"
         ]
        },
        {
         "answer": "90",
         "choices": [
          "45",
          "180",
          "90"
         ]
        },
        {
         "answer": "arrows",
         "choices": [
          "labels",
          "arrows",
          "colours"
         ]
        },
        {
         "answer": "equal",
         "choices": [
          "different",
          "zero",
          "equal"
         ]
        }
       ],
       "modelSentence": "Draw a dashed normal at 90° to the mirror, then the incident and reflected rays with arrows so that both angles are equal.",
       "scrambledWords": [
        "Draw a dashed normal at 90° to the mirror,",
        "then the incident and reflected rays with arrows so that both angles are equal."
       ],
       "modelAnswer": "Draw a dashed normal at 90° to the mirror, then the incident and reflected rays with arrows so that both angles are equal."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State the law of reflection.",
        "requiredKeywords": [
         "incidence",
         "reflection",
         "equal"
        ],
        "distractors": [
         "refraction",
         "dispersion"
        ],
        "fillSentence": [
         "The angle of",
         "___BLANK1___",
         "equals the angle of",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "incidence",
          "choices": [
           "refraction",
           "dispersion",
           "incidence"
          ]
         },
         {
          "answer": "reflection",
          "choices": [
           "absorption",
           "refraction",
           "reflection"
          ]
         }
        ],
        "modelSentence": "The angle of incidence equals the angle of reflection.",
        "scrambledWords": [
         "The angle of incidence equals the angle of reflection."
        ],
        "modelAnswer": "The angle of incidence equals the angle of reflection."
       },
       {
        "command": "CALCULATE",
        "text": "A ray makes an angle of 40° with the surface of a mirror. What is the angle of reflection?",
        "requiredKeywords": [
         "50°"
        ],
        "distractors": [
         "40°",
         "130°"
        ],
        "fillSentence": [
         "The angle of incidence is 90° − 40° =",
         "___BLANK1___",
         "°, so the angle of reflection is",
         "___BLANK2___",
         "°."
        ],
        "blanks": [
         {
          "answer": "50",
          "choices": [
           "40",
           "50",
           "130"
          ]
         },
         {
          "answer": "50",
          "choices": [
           "40",
           "50",
           "130"
          ]
         }
        ],
        "modelSentence": "The angle of incidence is 90° − 40° = 50°, so the angle of reflection is 50°.",
        "scrambledWords": [
         "The angle of incidence is 90° − 40° = 50°,",
         "so the angle of reflection is 50°."
        ],
        "modelAnswer": "The angle of incidence is 90° − 40° = 50°, so the angle of reflection is 50°."
       }
      ]
     },
     "phys-refraction": {
      "title": "Refraction of Light",
      "emoji": "🔍",
      "definition": "Refraction is the bending of light as it passes from one medium to another, because its speed changes. Light entering glass or water from air bends towards the normal.",
      "sketchPrompt": "Draw the boundary between air (top) and glass (bottom), a dashed normal, an incident ray in the air, and a refracted ray bending towards the normal.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Air",
         "x": 0.15,
         "y": 0.15
        },
        {
         "label": "Glass / water",
         "x": 0.15,
         "y": 0.85
        },
        {
         "label": "Incident ray",
         "x": 0.75,
         "y": 0.18
        },
        {
         "label": "Refracted ray",
         "x": 0.75,
         "y": 0.82
        }
       ],
       "arrows": [
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "boundary",
       "normal (dashed)",
       "incident ray with arrow",
       "refracted ray with arrow",
       "angle i (air)",
       "angle r (glass)"
      ],
      "keywords": [
       "refraction",
       "medium",
       "denser",
       "normal",
       "bends",
       "speed"
      ],
      "distractors": [
       "colour",
       "brightness"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is refraction?",
        "a": "The bending of light as it passes from one medium to another."
       },
       {
        "type": "KNOW",
        "q": "Which way does light bend when it goes from air into glass?",
        "a": "Towards the normal."
       },
       {
        "type": "WHY",
        "q": "Why does light bend when it enters glass?",
        "a": "Its speed changes."
       },
       {
        "type": "COMPARE",
        "q": "Compare reflection and refraction.",
        "a": "Reflection: light bounces back off a surface. Refraction: light bends as it passes into another medium."
       },
       {
        "type": "EXPLAIN",
        "q": "Light goes from air into water. Is the angle in the water bigger or smaller than in the air?",
        "a": "Smaller, because it bends towards the normal."
       },
       {
        "type": "IDENTIFY",
        "q": "Where do you measure the angles of incidence and refraction from?",
        "a": "From the normal."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why light bends when it passes from air into glass.",
       "requiredKeywords": [
        "speed",
        "changes",
        "normal"
       ],
       "distractors": [
        "colour",
        "brightness"
       ],
       "fillSentence": [
        "The",
        "___BLANK1___",
        "of light",
        "___BLANK2___",
        "in glass, so the ray bends towards the",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "speed",
         "choices": [
          "brightness",
          "speed",
          "colour"
         ]
        },
        {
         "answer": "changes",
         "choices": [
          "changes",
          "stays the same",
          "doubles"
         ]
        },
        {
         "answer": "normal",
         "choices": [
          "mirror",
          "boundary",
          "normal"
         ]
        }
       ],
       "modelSentence": "The speed of light changes in glass, so the ray bends towards the normal.",
       "scrambledWords": [
        "The speed of light changes in glass,",
        "so the ray bends towards the normal."
       ],
       "modelAnswer": "The speed of light changes in glass, so the ray bends towards the normal."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is refraction?",
        "requiredKeywords": [
         "bending",
         "light",
         "medium"
        ],
        "distractors": [
         "reflection",
         "absorbing"
        ],
        "fillSentence": [
         "Refraction is the",
         "___BLANK1___",
         "of",
         "___BLANK2___",
         "as it passes from one",
         "___BLANK3___",
         "to another."
        ],
        "blanks": [
         {
          "answer": "bending",
          "choices": [
           "bending",
           "reflecting",
           "absorbing"
          ]
         },
         {
          "answer": "light",
          "choices": [
           "sound",
           "heat",
           "light"
          ]
         },
         {
          "answer": "medium",
          "choices": [
           "medium",
           "mirror",
           "colour"
          ]
         }
        ],
        "modelSentence": "Refraction is the bending of light as it passes from one medium to another.",
        "scrambledWords": [
         "Refraction is the bending of light as it passes from one medium to another."
        ],
        "modelAnswer": "Refraction is the bending of light as it passes from one medium to another."
       },
       {
        "command": "STATE",
        "text": "A ray of light passes from air into water. State which way it bends.",
        "requiredKeywords": [
         "towards the normal"
        ],
        "distractors": [
         "away from the normal"
        ],
        "fillSentence": [
         "The ray bends",
         "___BLANK1___",
         "the",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "towards",
          "choices": [
           "along",
           "towards",
           "away from"
          ]
         },
         {
          "answer": "normal",
          "choices": [
           "mirror",
           "surface",
           "normal"
          ]
         }
        ],
        "modelSentence": "The ray bends towards the normal.",
        "scrambledWords": [
         "The ray bends towards the normal."
        ],
        "modelAnswer": "The ray bends towards the normal."
       }
      ]
     },
     "phys-rainbows": {
      "title": "Rainbows & Colours of Light",
      "emoji": "🌈",
      "definition": "White light is a mixture of seven colours. A glass prism splits white light into the spectrum. This is called dispersion.",
      "sketchPrompt": "Draw a triangular prism with one white ray going in and a fan of coloured rays coming out, in the right order.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "White light",
         "x": 0.12,
         "y": 0.5
        },
        {
         "label": "Prism",
         "x": 0.4,
         "y": 0.5
        },
        {
         "label": "Red",
         "x": 0.88,
         "y": 0.25
        },
        {
         "label": "Violet",
         "x": 0.88,
         "y": 0.75
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         1,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "prism",
       "white light in",
       "spectrum out",
       "red (bent least)",
       "violet (bent most)"
      ],
      "keywords": [
       "dispersion",
       "prism",
       "spectrum",
       "white light",
       "red",
       "violet"
      ],
      "distractors": [
       "joins",
       "reflects"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is dispersion?",
        "a": "The splitting of white light into its colours."
       },
       {
        "type": "KNOW",
        "q": "Name the colours of the visible spectrum in order.",
        "a": "Red, orange, yellow, green, blue, indigo, violet."
       },
       {
        "type": "WHY",
        "q": "What does a prism do to white light?",
        "a": "It splits it into the colours of the spectrum, because each colour bends by a different amount."
       },
       {
        "type": "IDENTIFY",
        "q": "What is white light made of?",
        "a": "A mixture of all the colours of the spectrum."
       },
       {
        "type": "COMPARE",
        "q": "Which colour bends most and which bends least?",
        "a": "Violet bends most. Red bends least."
       },
       {
        "type": "EXPLAIN",
        "q": "How is a rainbow made?",
        "a": "Sunlight is split into its colours by raindrops, in the same way as by a prism."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how a prism makes a spectrum from white light.",
       "requiredKeywords": [
        "white light",
        "mixture",
        "splits"
       ],
       "distractors": [
        "joins",
        "reflects"
       ],
       "fillSentence": [
        "White light is a",
        "___BLANK1___",
        "of colours. The prism",
        "___BLANK2___",
        "it into the spectrum."
       ],
       "blanks": [
        {
         "answer": "mixture",
         "choices": [
          "single colour",
          "mixture",
          "shadow"
         ]
        },
        {
         "answer": "splits",
         "choices": [
          "joins",
          "reflects",
          "splits"
         ]
        }
       ],
       "modelSentence": "White light is a mixture of colours. The prism splits it into the spectrum.",
       "scrambledWords": [
        "White light is a mixture of colours.",
        "The prism splits it into the spectrum."
       ],
       "modelAnswer": "White light is a mixture of colours. The prism splits it into the spectrum."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is dispersion?",
        "requiredKeywords": [
         "splitting",
         "white light",
         "colours"
        ],
        "distractors": [
         "joining",
         "sound"
        ],
        "fillSentence": [
         "Dispersion is the splitting of",
         "___BLANK1___",
         "light into",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "white",
          "choices": [
           "red",
           "laser",
           "white"
          ]
         },
         {
          "answer": "colours",
          "choices": [
           "sounds",
           "colours",
           "shadows"
          ]
         }
        ],
        "modelSentence": "Dispersion is the splitting of white light into colours.",
        "scrambledWords": [
         "Dispersion is the splitting of white light into colours."
        ],
        "modelAnswer": "Dispersion is the splitting of white light into colours."
       },
       {
        "command": "LIST",
        "text": "List the colours of the visible spectrum in order.",
        "requiredKeywords": [
         "red",
         "orange",
         "yellow",
         "green",
         "blue",
         "indigo",
         "violet"
        ],
        "distractors": [
         "pink",
         "brown"
        ],
        "fillSentence": [
         "Red, orange,",
         "___BLANK1___",
         ", green,",
         "___BLANK2___",
         ", indigo,",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "yellow",
          "choices": [
           "pink",
           "yellow",
           "brown"
          ]
         },
         {
          "answer": "blue",
          "choices": [
           "blue",
           "grey",
           "purple"
          ]
         },
         {
          "answer": "violet",
          "choices": [
           "violet",
           "black",
           "white"
          ]
         }
        ],
        "modelSentence": "Red, orange, yellow, green, blue, indigo, violet.",
        "scrambledWords": [
         "Red, orange, yellow, green, blue, indigo, violet."
        ],
        "modelAnswer": "Red, orange, yellow, green, blue, indigo, violet."
       }
      ]
     }
    }
   },
   "space": {
    "label": "Space",
    "concepts": {
     "phys-space": {
      "title": "Galaxies & Rocks in Space",
      "emoji": "🌌",
      "definition": "A galaxy is a huge system of stars, gas, dust and dark matter held together by gravity. Space also has rocky and icy bodies: asteroids, meteoroids and comets.",
      "sketchPrompt": "Draw a spiral galaxy, then three space objects: a large rock, a tiny fragment and an icy comet with a tail.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Galaxy",
         "x": 0.2,
         "y": 0.5
        },
        {
         "label": "Asteroid",
         "x": 0.7,
         "y": 0.2
        },
        {
         "label": "Meteoroid",
         "x": 0.7,
         "y": 0.5
        },
        {
         "label": "Comet + tail",
         "x": 0.7,
         "y": 0.8
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "galaxy",
       "asteroid",
       "meteoroid",
       "comet",
       "tail"
      ],
      "keywords": [
       "galaxy",
       "gravity",
       "asteroid",
       "meteoroid",
       "comet",
       "stars"
      ],
      "distractors": [
       "planets only",
       "magnetism"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a galaxy?",
        "a": "A huge system of stars, gas, dust and dark matter held together by gravity."
       },
       {
        "type": "KNOW",
        "q": "What is an asteroid?",
        "a": "A large rocky body in space."
       },
       {
        "type": "KNOW",
        "q": "What is a meteoroid?",
        "a": "A smaller fragment of rock or other space material."
       },
       {
        "type": "KNOW",
        "q": "What is a comet?",
        "a": "An icy body with a dust tail."
       },
       {
        "type": "WHY",
        "q": "What holds a galaxy together?",
        "a": "Gravity."
       },
       {
        "type": "COMPARE",
        "q": "Compare an asteroid and a comet.",
        "a": "An asteroid is rocky. A comet is icy and has a dust tail."
       }
      ],
      "question": {
       "command": "WHAT IS",
       "text": "What is a galaxy?",
       "requiredKeywords": [
        "stars",
        "gravity"
       ],
       "distractors": [
        "planets only",
        "magnetism"
       ],
       "fillSentence": [
        "A galaxy is a huge system of",
        "___BLANK1___",
        ", gas and dust held together by",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "stars",
         "choices": [
          "stars",
          "planets",
          "moons"
         ]
        },
        {
         "answer": "gravity",
         "choices": [
          "friction",
          "gravity",
          "magnetism"
         ]
        }
       ],
       "modelSentence": "A galaxy is a huge system of stars, gas and dust held together by gravity.",
       "scrambledWords": [
        "A galaxy is a huge system of stars,",
        "gas and dust held together by gravity."
       ],
       "modelAnswer": "A galaxy is a huge system of stars, gas and dust held together by gravity."
      },
      "extraQuestions": [
       {
        "command": "COMPARE",
        "text": "Compare an asteroid and a comet.",
        "requiredKeywords": [
         "rocky",
         "icy",
         "tail"
        ],
        "distractors": [
         "gassy",
         "hot"
        ],
        "fillSentence": [
         "An asteroid is",
         "___BLANK1___",
         "but a comet is",
         "___BLANK2___",
         "and has a dust",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "rocky",
          "choices": [
           "gassy",
           "rocky",
           "liquid"
          ]
         },
         {
          "answer": "icy",
          "choices": [
           "icy",
           "metal",
           "hot"
          ]
         },
         {
          "answer": "tail",
          "choices": [
           "ring",
           "crater",
           "tail"
          ]
         }
        ],
        "modelSentence": "An asteroid is rocky but a comet is icy and has a dust tail.",
        "scrambledWords": [
         "An asteroid is rocky but a comet is icy and has a dust tail."
        ],
        "modelAnswer": "An asteroid is rocky but a comet is icy and has a dust tail."
       },
       {
        "command": "NAME",
        "text": "A small fragment of rock in space is found. What is it called?",
        "requiredKeywords": [
         "meteoroid"
        ],
        "distractors": [
         "asteroid",
         "comet"
        ],
        "fillSentence": [
         "A small fragment of rock in space is called a",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "meteoroid",
          "choices": [
           "comet",
           "meteoroid",
           "asteroid"
          ]
         }
        ],
        "modelSentence": "A small fragment of rock in space is called a meteoroid.",
        "scrambledWords": [
         "A small fragment of rock in space is called a meteoroid."
        ],
        "modelAnswer": "A small fragment of rock in space is called a meteoroid."
       }
      ]
     },
     "phys-tunguska": {
      "title": "The Tunguska Event",
      "emoji": "☄️",
      "definition": "In 1908 a huge explosion happened in the atmosphere above Siberia, caused by an incoming space body. It sent out shockwaves and heat.",
      "sketchPrompt": "Draw a space body entering the atmosphere above Siberia, the explosion, shockwave arrows and flattened trees.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Space body",
         "x": 0.2,
         "y": 0.15
        },
        {
         "label": "Explosion",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Shockwave",
         "x": 0.8,
         "y": 0.5
        },
        {
         "label": "Flattened trees",
         "x": 0.5,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "space body",
       "explosion",
       "shockwave arrows",
       "flattened trees",
       "Siberia"
      ],
      "keywords": [
       "Tunguska",
       "1908",
       "Siberia",
       "explosion",
       "shockwave",
       "space body"
      ],
      "distractors": [
       "volcano",
       "earthquake"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "When and where did the Tunguska event happen?",
        "a": "In 1908 over Siberia."
       },
       {
        "type": "KNOW",
        "q": "What caused the Tunguska event?",
        "a": "An incoming space body that exploded in the atmosphere."
       },
       {
        "type": "WHY",
        "q": "Why were so many trees flattened?",
        "a": "The shockwave (pressure wave) from the explosion pushed them over."
       },
       {
        "type": "KNOW",
        "q": "Name two effects of the explosion.",
        "a": "A shockwave (pressure wave) and heat (thermal) damage."
       },
       {
        "type": "IDENTIFY",
        "q": "Where did the explosion happen: on the ground or in the atmosphere?",
        "a": "In the atmosphere, above the ground."
       },
       {
        "type": "EXPLAIN",
        "q": "Why is the Tunguska event studied?",
        "a": "It shows what an incoming space body can do: shockwaves, pressure waves and heat."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain what caused the Tunguska event.",
       "requiredKeywords": [
        "space body",
        "atmosphere",
        "explosion"
       ],
       "distractors": [
        "volcano",
        "earthquake"
       ],
       "fillSentence": [
        "An incoming",
        "___BLANK1___",
        "___BLANK2___",
        "exploded in the",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "space",
         "choices": [
          "sea",
          "earth",
          "space"
         ]
        },
        {
         "answer": "body",
         "choices": [
          "storm",
          "volcano",
          "body"
         ]
        },
        {
         "answer": "atmosphere",
         "choices": [
          "atmosphere",
          "crust",
          "ocean"
         ]
        }
       ],
       "modelSentence": "An incoming space body exploded in the atmosphere.",
       "scrambledWords": [
        "An incoming space body exploded in the atmosphere."
       ],
       "modelAnswer": "An incoming space body exploded in the atmosphere."
      },
      "extraQuestions": [
       {
        "command": "DESCRIBE",
        "text": "Describe two effects of the Tunguska explosion.",
        "requiredKeywords": [
         "shockwave",
         "heat"
        ],
        "distractors": [
         "tide",
         "earthquake"
        ],
        "fillSentence": [
         "The explosion caused a",
         "___BLANK1___",
         "that flattened trees and",
         "___BLANK2___",
         "damage."
        ],
        "blanks": [
         {
          "answer": "shockwave",
          "choices": [
           "earthquake",
           "shockwave",
           "tide"
          ]
         },
         {
          "answer": "heat",
          "choices": [
           "sound",
           "cold",
           "heat"
          ]
         }
        ],
        "modelSentence": "The explosion caused a shockwave that flattened trees and heat damage.",
        "scrambledWords": [
         "The explosion caused a shockwave that flattened trees and heat damage."
        ],
        "modelAnswer": "The explosion caused a shockwave that flattened trees and heat damage."
       },
       {
        "command": "STATE",
        "text": "When and where did the Tunguska event take place?",
        "requiredKeywords": [
         "1908",
         "Siberia"
        ],
        "distractors": [
         "1980",
         "Africa"
        ],
        "fillSentence": [
         "The Tunguska event happened in",
         "___BLANK1___",
         "over",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "1908",
          "choices": [
           "1908",
           "1809",
           "1980"
          ]
         },
         {
          "answer": "Siberia",
          "choices": [
           "Africa",
           "Canada",
           "Siberia"
          ]
         }
        ],
        "modelSentence": "The Tunguska event happened in 1908 over Siberia.",
        "scrambledWords": [
         "The Tunguska event happened in 1908 over Siberia."
        ],
        "modelAnswer": "The Tunguska event happened in 1908 over Siberia."
       }
      ]
     }
    }
   }
  }
 },
 "ict": {
  "label": "Computer / ICT",
  "emoji": "💻",
  "topics": {
   "networks-data": {
    "label": "Networks & Data",
    "concepts": {
     "ict-networks": {
      "title": "Types of Network: PAN, LAN, WAN",
      "emoji": "🌐",
      "definition": "A network is a group of devices connected to share data. A PAN is around one person, a LAN covers one site such as a school, and a WAN covers a large area.",
      "sketchPrompt": "Draw three rings, small to large: a PAN (phone + earbuds), a LAN (school computers + switch) and a WAN (LANs joined across cities).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "PAN",
         "x": 0.2,
         "y": 0.5
        },
        {
         "label": "LAN",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "WAN",
         "x": 0.82,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "PAN (smallest)",
       "LAN (one site)",
       "WAN (largest)",
       "devices",
       "links between networks"
      ],
      "keywords": [
       "network",
       "PAN",
       "LAN",
       "WAN",
       "area"
      ],
      "distractors": [
       "Large",
       "Wide"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What does PAN stand for?",
        "a": "Personal Area Network."
       },
       {
        "type": "KNOW",
        "q": "What does LAN stand for?",
        "a": "Local Area Network."
       },
       {
        "type": "KNOW",
        "q": "What does WAN stand for?",
        "a": "Wide Area Network."
       },
       {
        "type": "IDENTIFY",
        "q": "The computers in one school computer room are connected. Which type of network?",
        "a": "A LAN."
       },
       {
        "type": "COMPARE",
        "q": "Compare a PAN and a LAN.",
        "a": "A PAN covers a few metres around one person. A LAN covers a whole building or site."
       },
       {
        "type": "WHY",
        "q": "Why is the Internet called a WAN?",
        "a": "It joins many networks over a very large area."
       }
      ],
      "question": {
       "command": "STATE",
       "text": "What do the letters LAN stand for?",
       "requiredKeywords": [
        "Local",
        "Area",
        "Network"
       ],
       "distractors": [
        "Large",
        "Wide"
       ],
       "fillSentence": [
        "LAN stands for",
        "___BLANK1___",
        "___BLANK2___",
        "Network."
       ],
       "blanks": [
        {
         "answer": "Local",
         "choices": [
          "Large",
          "Local",
          "Long"
         ]
        },
        {
         "answer": "Area",
         "choices": [
          "Area",
          "Active",
          "Wide"
         ]
        }
       ],
       "modelSentence": "LAN stands for Local Area Network.",
       "scrambledWords": [
        "LAN stands for Local Area Network."
       ],
       "modelAnswer": "LAN stands for Local Area Network."
      },
      "extraQuestions": [
       {
        "command": "COMPARE",
        "text": "Compare a LAN and a WAN.",
        "requiredKeywords": [
         "small area",
         "large area"
        ],
        "distractors": [
         "one device",
         "one person"
        ],
        "fillSentence": [
         "A LAN covers a",
         "___BLANK1___",
         "area such as a school, but a WAN covers a",
         "___BLANK2___",
         "area."
        ],
        "blanks": [
         {
          "answer": "small",
          "choices": [
           "small",
           "wide",
           "global"
          ]
         },
         {
          "answer": "large",
          "choices": [
           "large",
           "small",
           "tiny"
          ]
         }
        ],
        "modelSentence": "A LAN covers a small area such as a school, but a WAN covers a large area.",
        "scrambledWords": [
         "A LAN covers a small area such as a school,",
         "but a WAN covers a large area."
        ],
        "modelAnswer": "A LAN covers a small area such as a school, but a WAN covers a large area."
       },
       {
        "command": "IDENTIFY",
        "text": "A phone connects to wireless earbuds. Which type of network is this?",
        "requiredKeywords": [
         "PAN",
         "one person"
        ],
        "distractors": [
         "WAN",
         "LAN"
        ],
        "fillSentence": [
         "This is a",
         "___BLANK1___",
         "because the devices are around one",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "PAN",
          "choices": [
           "WAN",
           "LAN",
           "PAN"
          ]
         },
         {
          "answer": "person",
          "choices": [
           "school",
           "city",
           "person"
          ]
         }
        ],
        "modelSentence": "This is a PAN because the devices are around one person.",
        "scrambledWords": [
         "This is a PAN because the devices are around one person."
        ],
        "modelAnswer": "This is a PAN because the devices are around one person."
       }
      ]
     },
     "ict-cables": {
      "title": "Copper & Fibre Optic Cables",
      "emoji": "🔌",
      "definition": "Copper cables send data as electrical signals. Fibre optic cables send data as pulses of light, which is faster and works over longer distances.",
      "sketchPrompt": "Draw two cables side by side: a copper cable with electrical signal arrows and a fibre optic cable with light pulses bouncing inside.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Copper",
         "x": 0.2,
         "y": 0.25
        },
        {
         "label": "Electrical signal",
         "x": 0.2,
         "y": 0.75
        },
        {
         "label": "Fibre optic",
         "x": 0.8,
         "y": 0.25
        },
        {
         "label": "Light pulses",
         "x": 0.8,
         "y": 0.75
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "copper cable",
       "electrical signal",
       "fibre optic cable",
       "pulses of light"
      ],
      "keywords": [
       "copper",
       "fibre optic",
       "electrical signal",
       "light",
       "interference",
       "speed"
      ],
      "distractors": [
       "electrical signals",
       "radio waves"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "How does a copper cable send data?",
        "a": "As electrical signals."
       },
       {
        "type": "KNOW",
        "q": "How does a fibre optic cable send data?",
        "a": "As pulses of light."
       },
       {
        "type": "COMPARE",
        "q": "Which cable is faster, copper or fibre?",
        "a": "Fibre optic."
       },
       {
        "type": "WHY",
        "q": "Why is fibre good for long distances?",
        "a": "Light signals travel a long way and are not affected by electrical interference."
       },
       {
        "type": "COMPARE",
        "q": "Which cable is usually cheaper?",
        "a": "Copper."
       },
       {
        "type": "EXPLAIN",
        "q": "Two cities need a very fast link. Which cable?",
        "a": "Fibre optic."
       }
      ],
      "question": {
       "command": "STATE",
       "text": "How does a fibre optic cable send data?",
       "requiredKeywords": [
        "pulses of light"
       ],
       "distractors": [
        "electrical signals",
        "radio waves"
       ],
       "fillSentence": [
        "A fibre optic cable sends data as",
        "___BLANK1___",
        "of",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "pulses",
         "choices": [
          "bits",
          "pulses",
          "waves"
         ]
        },
        {
         "answer": "light",
         "choices": [
          "sound",
          "heat",
          "light"
         ]
        }
       ],
       "modelSentence": "A fibre optic cable sends data as pulses of light.",
       "scrambledWords": [
        "A fibre optic cable sends data as pulses of light."
       ],
       "modelAnswer": "A fibre optic cable sends data as pulses of light."
      },
      "extraQuestions": [
       {
        "command": "COMPARE",
        "text": "Compare copper and fibre optic cables.",
        "requiredKeywords": [
         "electrical",
         "light",
         "faster"
        ],
        "distractors": [
         "radio",
         "slower"
        ],
        "fillSentence": [
         "Copper sends",
         "___BLANK1___",
         "signals, but fibre sends",
         "___BLANK2___",
         ", which is",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "electrical",
          "choices": [
           "radio",
           "sound",
           "electrical"
          ]
         },
         {
          "answer": "light",
          "choices": [
           "sound",
           "heat",
           "light"
          ]
         },
         {
          "answer": "faster",
          "choices": [
           "slower",
           "faster",
           "cheaper"
          ]
         }
        ],
        "modelSentence": "Copper sends electrical signals, but fibre sends light, which is faster.",
        "scrambledWords": [
         "Copper sends electrical signals, but fibre sends light, which is faster."
        ],
        "modelAnswer": "Copper sends electrical signals, but fibre sends light, which is faster."
       },
       {
        "command": "SUGGEST",
        "text": "A company needs a very fast link between two cities. Which cable should it use and why?",
        "requiredKeywords": [
         "fibre optic",
         "faster",
         "longer distances"
        ],
        "distractors": [
         "copper",
         "slower"
        ],
        "fillSentence": [
         "It should use",
         "___BLANK1___",
         "cable because it is",
         "___BLANK2___",
         "and works over longer",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "fibre optic",
          "choices": [
           "copper",
           "fibre optic",
           "wireless"
          ]
         },
         {
          "answer": "faster",
          "choices": [
           "slower",
           "faster",
           "cheaper"
          ]
         },
         {
          "answer": "distances",
          "choices": [
           "distances",
           "wires",
           "signals"
          ]
         }
        ],
        "modelSentence": "It should use fibre optic cable because it is faster and works over longer distances.",
        "scrambledWords": [
         "It should use fibre optic cable because it is faster and works over longer distances."
        ],
        "modelAnswer": "It should use fibre optic cable because it is faster and works over longer distances."
       }
      ]
     },
     "ict-wired-wireless": {
      "title": "Wired vs Wireless Networks",
      "emoji": "📶",
      "definition": "Wired networks use cables. They are faster and more secure but limit movement. Wireless networks use signals. They allow movement and are easy to set up but can be slower and easier to intercept.",
      "sketchPrompt": "Draw a wired network (computers joined by cables to a switch, then a firewall) and a wireless network (devices with signal arcs to a wireless access point, then a firewall).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Wired",
         "x": 0.18,
         "y": 0.2
        },
        {
         "label": "Switch",
         "x": 0.18,
         "y": 0.55
        },
        {
         "label": "Wireless",
         "x": 0.82,
         "y": 0.2
        },
        {
         "label": "Access point",
         "x": 0.82,
         "y": 0.55
        },
        {
         "label": "Firewall",
         "x": 0.5,
         "y": 0.88
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         2,
         3
        ],
        [
         1,
         4
        ],
        [
         3,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "computers / nodes",
       "Ethernet cables",
       "switch",
       "wireless access point",
       "signal waves",
       "firewall"
      ],
      "keywords": [
       "wired",
       "wireless",
       "Ethernet",
       "Wi-Fi",
       "mobility",
       "interference",
       "security",
       "speed"
      ],
      "distractors": [
       "cables",
       "faster"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Give two advantages of a wired network.",
        "a": "Faster speeds and more secure (high physical security)."
       },
       {
        "type": "KNOW",
        "q": "Give one drawback of a wired network.",
        "a": "It limits movement and needs cabling."
       },
       {
        "type": "KNOW",
        "q": "Give two advantages of a wireless network.",
        "a": "Users can move around and it is easy to set up."
       },
       {
        "type": "WHY",
        "q": "Why is a wireless network less secure?",
        "a": "Its signals travel through the air and can be intercepted."
       },
       {
        "type": "COMPARE",
        "q": "Which is usually faster, wired or wireless?",
        "a": "Wired."
       },
       {
        "type": "EXPLAIN",
        "q": "A school wants students to use tablets anywhere in the building. Which network?",
        "a": "Wireless, for mobility."
       },
       {
        "type": "KNOW",
        "q": "Which wireless method links a phone to a smartwatch over a short range?",
        "a": "Bluetooth (a PAN)."
       },
       {
        "type": "COMPARE",
        "q": "Which is faster, 3G or 5G?",
        "a": "5G. Each new mobile generation is faster."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why a wireless network is less secure than a wired one.",
       "requiredKeywords": [
        "signals",
        "intercepted",
        "air"
       ],
       "distractors": [
        "cables",
        "faster"
       ],
       "fillSentence": [
        "Wireless",
        "___BLANK1___",
        "travel through the",
        "___BLANK2___",
        "and can be",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "signals",
         "choices": [
          "cables",
          "wires",
          "signals"
         ]
        },
        {
         "answer": "air",
         "choices": [
          "air",
          "ground",
          "wall"
         ]
        },
        {
         "answer": "intercepted",
         "choices": [
          "charged",
          "blocked",
          "intercepted"
         ]
        }
       ],
       "modelSentence": "Wireless signals travel through the air and can be intercepted.",
       "scrambledWords": [
        "Wireless signals travel through the air and can be intercepted."
       ],
       "modelAnswer": "Wireless signals travel through the air and can be intercepted."
      },
      "extraQuestions": [
       {
        "command": "GIVE",
        "text": "Give two advantages of a wired network.",
        "requiredKeywords": [
         "faster",
         "secure"
        ],
        "distractors": [
         "mobility",
         "easy to set up"
        ],
        "fillSentence": [
         "A wired network is",
         "___BLANK1___",
         "and more",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "faster",
          "choices": [
           "slower",
           "faster",
           "cheaper"
          ]
         },
         {
          "answer": "secure",
          "choices": [
           "mobile",
           "secure",
           "noisy"
          ]
         }
        ],
        "modelSentence": "A wired network is faster and more secure.",
        "scrambledWords": [
         "A wired network is faster and more secure."
        ],
        "modelAnswer": "A wired network is faster and more secure."
       },
       {
        "command": "CHOOSE",
        "text": "A school wants tablets to work anywhere in the building. Which type of network should it use and what is one drawback?",
        "requiredKeywords": [
         "wireless",
         "interference"
        ],
        "distractors": [
         "wired",
         "cables"
        ],
        "fillSentence": [
         "It should use a",
         "___BLANK1___",
         "network because of",
         "___BLANK2___",
         ". A drawback is signal",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "wireless",
          "choices": [
           "fibre",
           "wireless",
           "wired"
          ]
         },
         {
          "answer": "mobility",
          "choices": [
           "cables",
           "speed",
           "mobility"
          ]
         },
         {
          "answer": "interference",
          "choices": [
           "speed",
           "interference",
           "security"
          ]
         }
        ],
        "modelSentence": "It should use a wireless network because of mobility. A drawback is signal interference.",
        "scrambledWords": [
         "It should use a wireless network because of mobility.",
         "A drawback is signal interference."
        ],
        "modelAnswer": "It should use a wireless network because of mobility. A drawback is signal interference."
       }
      ]
     },
     "ict-echo": {
      "title": "Echo Checks",
      "emoji": "🔁",
      "definition": "An echo check finds errors in transmission. The receiver sends a copy of the data back to the sender, who compares it with the original.",
      "sketchPrompt": "Draw a Sender and a Receiver. Add arrow 1 (data goes), arrow 2 (copy comes back), a compare box, and the two outcomes.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Sender",
         "x": 0.15,
         "y": 0.25
        },
        {
         "label": "Receiver",
         "x": 0.85,
         "y": 0.25
        },
        {
         "label": "Compare",
         "x": 0.15,
         "y": 0.72
        },
        {
         "label": "OK / re-transmit",
         "x": 0.7,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "sender device",
       "receiver device",
       "1. transmit data",
       "2. echo back copy",
       "3. compare",
       "matches → OK",
       "mismatch → re-transmit"
      ],
      "keywords": [
       "echo check",
       "sender",
       "receiver",
       "compare",
       "error",
       "re-transmit"
      ],
      "distractors": [
       "deletes",
       "encrypts"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is an echo check used for?",
        "a": "To detect errors in transmission."
       },
       {
        "type": "KNOW",
        "q": "What does the receiver do in an echo check?",
        "a": "It sends a copy of the data back to the sender."
       },
       {
        "type": "KNOW",
        "q": "What does the sender do with the copy?",
        "a": "It compares the copy with the original data."
       },
       {
        "type": "WHY",
        "q": "What happens if the copy does not match the original?",
        "a": "The data is re-transmitted."
       },
       {
        "type": "COMPARE",
        "q": "What does a match show, and what does a mismatch show?",
        "a": "A match shows the transmission was OK. A mismatch shows an error."
       },
       {
        "type": "EXPLAIN",
        "q": "Put the steps in order: compare, echo back, transmit.",
        "a": "Transmit, echo back, compare."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe how an echo check detects errors in transmission.",
       "requiredKeywords": [
        "sends back",
        "compares",
        "original"
       ],
       "distractors": [
        "deletes",
        "encrypts"
       ],
       "fillSentence": [
        "The receiver",
        "___BLANK1___",
        "a copy of the data to the sender, who",
        "___BLANK2___",
        "it with the",
        "___BLANK3___",
        "data."
       ],
       "blanks": [
        {
         "answer": "sends back",
         "choices": [
          "deletes",
          "sends back",
          "hides"
         ]
        },
        {
         "answer": "compares",
         "choices": [
          "mixes",
          "compares",
          "encrypts"
         ]
        },
        {
         "answer": "original",
         "choices": [
          "new",
          "original",
          "blank"
         ]
        }
       ],
       "modelSentence": "The receiver sends back a copy of the data to the sender, who compares it with the original data.",
       "scrambledWords": [
        "The receiver sends back a copy of the data to the sender,",
        "who compares it with the original data."
       ],
       "modelAnswer": "The receiver sends back a copy of the data to the sender, who compares it with the original data."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State what happens if the echoed data does not match the original.",
        "requiredKeywords": [
         "transmitted again"
        ],
        "distractors": [
         "delete",
         "ignore"
        ],
        "fillSentence": [
         "If the data does not match, it is",
         "___BLANK1___",
         "again."
        ],
        "blanks": [
         {
          "answer": "transmitted",
          "choices": [
           "transmitted",
           "saved",
           "deleted"
          ]
         }
        ],
        "modelSentence": "If the data does not match, it is transmitted again.",
        "scrambledWords": [
         "If the data does not match, it is transmitted again."
        ],
        "modelAnswer": "If the data does not match, it is transmitted again."
       },
       {
        "command": "ORDER",
        "text": "Put the echo check steps in order.",
        "requiredKeywords": [
         "transmit",
         "echo",
         "compare"
        ],
        "distractors": [
         "encrypt",
         "delete"
        ],
        "fillSentence": [
         "First the sender",
         "___BLANK1___",
         "the data, then the receiver",
         "___BLANK2___",
         "it back, then the sender",
         "___BLANK3___",
         "the copy."
        ],
        "blanks": [
         {
          "answer": "transmits",
          "choices": [
           "deletes",
           "hides",
           "transmits"
          ]
         },
         {
          "answer": "echoes",
          "choices": [
           "echoes",
           "scans",
           "encrypts"
          ]
         },
         {
          "answer": "compares",
          "choices": [
           "deletes",
           "hides",
           "compares"
          ]
         }
        ],
        "modelSentence": "First the sender transmits the data, then the receiver echoes it back, then the sender compares the copy.",
        "scrambledWords": [
         "First the sender transmits the data,",
         "then the receiver echoes it back,",
         "then the sender compares the copy."
        ],
        "modelAnswer": "First the sender transmits the data, then the receiver echoes it back, then the sender compares the copy."
       }
      ]
     },
     "ict-hardware": {
      "title": "Network Hardware: Server, Switch, WAP, Router",
      "emoji": "🗄️",
      "definition": "Network hardware joins devices together. A server serves data, a switch links wired devices, a WAP lets Wi-Fi devices join, and a router connects the network to the Internet.",
      "sketchPrompt": "Build the gaming-station network: 5 PCs and a printer joined to a switch by SOLID lines, laptops joined to a WAP by DASHED lines, a router linking the network to the Internet, and a phone with a smartwatch. Use simple boxes. Label LAN, PAN and WAN.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "PCs + printer",
         "x": 0.15,
         "y": 0.2
        },
        {
         "label": "Switch",
         "x": 0.45,
         "y": 0.2
        },
        {
         "label": "Router",
         "x": 0.75,
         "y": 0.2
        },
        {
         "label": "Internet (WAN)",
         "x": 0.85,
         "y": 0.65
        },
        {
         "label": "WAP + laptops",
         "x": 0.45,
         "y": 0.65
        },
        {
         "label": "Phone + watch (PAN)",
         "x": 0.15,
         "y": 0.7
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ],
        [
         1,
         4
        ],
        [
         4,
         5
        ]
       ]
      },
      "sketchChecklist": [
       "solid lines for wired (Ethernet) links",
       "dashed lines for wireless links",
       "switch joining the PCs and printer",
       "WAP for the laptops",
       "router to the Internet",
       "LAN labelled",
       "PAN labelled (phone and smartwatch)",
       "WAN labelled (the Internet)"
      ],
      "keywords": [
       "server",
       "switch",
       "WAP",
       "router",
       "MAC address",
       "Internet",
       "Ethernet",
       "Wi-Fi"
      ],
      "distractors": [
       "deletes",
       "prints"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a server?",
        "a": "A powerful computer connected to a network that serves other devices."
       },
       {
        "type": "KNOW",
        "q": "What does a switch do?",
        "a": "It connects multiple devices on a network and stores the MAC address of each one."
       },
       {
        "type": "IDENTIFY",
        "q": "Which device lets Wi-Fi devices connect to a network?",
        "a": "A WAP (wireless access point)."
       },
       {
        "type": "KNOW",
        "q": "Which hardware connects a local network to the Internet?",
        "a": "A router (with a modem)."
       },
       {
        "type": "COMPARE",
        "q": "Compare a switch and a WAP.",
        "a": "A switch connects devices with cables (wired). A WAP lets devices connect with Wi-Fi (wireless)."
       },
       {
        "type": "WHY",
        "q": "Why does a switch store MAC addresses?",
        "a": "So it can send data only to the correct device."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe what a switch does.",
       "requiredKeywords": [
        "connects",
        "devices",
        "MAC address"
       ],
       "distractors": [
        "deletes",
        "prints"
       ],
       "fillSentence": [
        "A switch",
        "___BLANK1___",
        "multiple",
        "___BLANK2___",
        "on a network and stores the",
        "___BLANK3___",
        "of each one."
       ],
       "blanks": [
        {
         "answer": "connects",
         "choices": [
          "deletes",
          "connects",
          "prints"
         ]
        },
        {
         "answer": "devices",
         "choices": [
          "games",
          "wires",
          "devices"
         ]
        },
        {
         "answer": "MAC address",
         "choices": [
          "password",
          "MAC address",
          "colour"
         ]
        }
       ],
       "modelSentence": "A switch connects multiple devices on a network and stores the MAC address of each one.",
       "scrambledWords": [
        "A switch connects multiple devices on a network and stores the MAC address of each one."
       ],
       "modelAnswer": "A switch connects multiple devices on a network and stores the MAC address of each one."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "Which device allows devices to connect to a network using Wi-Fi?",
        "requiredKeywords": [
         "WAP",
         "Wi-Fi"
        ],
        "distractors": [
         "switch",
         "server"
        ],
        "fillSentence": [
         "A",
         "___BLANK1___",
         "(wireless access point) lets devices join a network using",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "WAP",
          "choices": [
           "WAN",
           "PAN",
           "WAP"
          ]
         },
         {
          "answer": "Wi-Fi",
          "choices": [
           "copper",
           "Wi-Fi",
           "Ethernet"
          ]
         }
        ],
        "modelSentence": "A WAP (wireless access point) lets devices join a network using Wi-Fi.",
        "scrambledWords": [
         "A WAP (wireless access point) lets devices join a network using Wi-Fi."
        ],
        "modelAnswer": "A WAP (wireless access point) lets devices join a network using Wi-Fi."
       },
       {
        "command": "SUGGEST",
        "text": "A gaming station needs to reach the Internet. Which hardware should be added and why?",
        "requiredKeywords": [
         "router",
         "Internet"
        ],
        "distractors": [
         "printer",
         "hub"
        ],
        "fillSentence": [
         "A",
         "___BLANK1___",
         "connects the local network to the",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "router",
          "choices": [
           "monitor",
           "printer",
           "router"
          ]
         },
         {
          "answer": "Internet",
          "choices": [
           "Internet",
           "keyboard",
           "switch"
          ]
         }
        ],
        "modelSentence": "A router connects the local network to the Internet.",
        "scrambledWords": [
         "A router connects the local network to the Internet."
        ],
        "modelAnswer": "A router connects the local network to the Internet."
       }
      ]
     },
     "ict-arq": {
      "title": "ARQ: Automatic Repeat reQuest",
      "emoji": "📨",
      "definition": "ARQ checks that data was sent accurately. The receiver sends back an acknowledgement. If it is positive the data is correct; if it is negative, or no acknowledgement arrives before the timeout, the sender sends the data again.",
      "sketchPrompt": "Draw a sender and a receiver. Show the data going across, and an acknowledgement coming back. Show the second case: a negative acknowledgement and the data being sent again.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Sender",
         "x": 0.15,
         "y": 0.3
        },
        {
         "label": "Receiver",
         "x": 0.85,
         "y": 0.3
        },
        {
         "label": "Positive acknowledgement",
         "x": 0.85,
         "y": 0.7
        },
        {
         "label": "Negative ack: send again",
         "x": 0.15,
         "y": 0.7
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         1,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "sender",
       "receiver",
       "data sent",
       "positive acknowledgement",
       "negative acknowledgement",
       "data sent again",
       "timeout"
      ],
      "keywords": [
       "ARQ",
       "acknowledgement",
       "positive",
       "negative",
       "timeout",
       "resend",
       "error check"
      ],
      "distractors": [
       "copy",
       "delete"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What does ARQ stand for?",
        "a": "Automatic Repeat reQuest."
       },
       {
        "type": "KNOW",
        "q": "What does a positive acknowledgement mean?",
        "a": "The data is correct and has passed the error check."
       },
       {
        "type": "KNOW",
        "q": "What does a negative acknowledgement mean?",
        "a": "The data failed the error check, so the sender must send it again."
       },
       {
        "type": "KNOW",
        "q": "What is the timeout in ARQ?",
        "a": "The amount of time allowed for the acknowledgement to arrive."
       },
       {
        "type": "WHY",
        "q": "Why does the sender keep sending the data if no acknowledgement arrives?",
        "a": "It cannot tell the data arrived correctly, so it repeats it until an acknowledgement is received."
       },
       {
        "type": "COMPARE",
        "q": "Compare an echo check and ARQ.",
        "a": "Echo check: the receiver sends a copy back and the sender compares it. ARQ: the receiver sends an acknowledgement and a timeout is used."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how ARQ makes sure data is sent accurately.",
       "requiredKeywords": [
        "acknowledgement",
        "positive",
        "negative"
       ],
       "distractors": [
        "copy",
        "delete"
       ],
       "fillSentence": [
        "The receiver sends back an",
        "___BLANK1___",
        ". If it is",
        "___BLANK2___",
        ", the data is correct. If it is",
        "___BLANK3___",
        ", the sender must send the data again."
       ],
       "blanks": [
        {
         "answer": "acknowledgement",
         "choices": [
          "acknowledgement",
          "echo",
          "address"
         ]
        },
        {
         "answer": "positive",
         "choices": [
          "negative",
          "positive",
          "late"
         ]
        },
        {
         "answer": "negative",
         "choices": [
          "negative",
          "early",
          "positive"
         ]
        }
       ],
       "modelSentence": "The receiver sends back an acknowledgement. If it is positive, the data is correct. If it is negative, the sender must send the data again.",
       "scrambledWords": [
        "The receiver sends back an acknowledgement.",
        "If it is positive, the data is correct.",
        "If it is negative, the sender must send the data again."
       ],
       "modelAnswer": "The receiver sends back an acknowledgement. If it is positive, the data is correct. If it is negative, the sender must send the data again."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "What happens if no acknowledgement arrives before the timeout?",
        "requiredKeywords": [
         "acknowledgement",
         "sends",
         "acknowledgement"
        ],
        "distractors": [
         "stops",
         "deletes"
        ],
        "fillSentence": [
         "The device keeps",
         "___BLANK1___",
         "the data until the",
         "___BLANK2___",
         "is received."
        ],
        "blanks": [
         {
          "answer": "sending",
          "choices": [
           "hiding",
           "deleting",
           "sending"
          ]
         },
         {
          "answer": "acknowledgement",
          "choices": [
           "copy",
           "timeout",
           "acknowledgement"
          ]
         }
        ],
        "modelSentence": "The device keeps sending the data until the acknowledgement is received.",
        "scrambledWords": [
         "The device keeps sending the data until the acknowledgement is received."
        ],
        "modelAnswer": "The device keeps sending the data until the acknowledgement is received."
       },
       {
        "command": "STATE",
        "text": "What do the letters ARQ stand for?",
        "requiredKeywords": [
         "Automatic",
         "Repeat",
         "reQuest"
        ],
        "distractors": [
         "Active",
         "Response"
        ],
        "fillSentence": [
         "ARQ stands for",
         "___BLANK1___",
         "Repeat",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "Automatic",
          "choices": [
           "Active",
           "Auto",
           "Automatic"
          ]
         },
         {
          "answer": "reQuest",
          "choices": [
           "Reply",
           "reQuest",
           "Response"
          ]
         }
        ],
        "modelSentence": "ARQ stands for Automatic Repeat reQuest.",
        "scrambledWords": [
         "ARQ stands for Automatic Repeat reQuest."
        ],
        "modelAnswer": "ARQ stands for Automatic Repeat reQuest."
       }
      ]
     }
    }
   },
   "security-systems": {
    "label": "Security & Systems",
    "concepts": {
     "ict-os": {
      "title": "Operating Systems",
      "emoji": "🖥️",
      "definition": "The operating system (OS) manages the computer's hardware, gives users a graphical interface, organises files and controls the software applications.",
      "sketchPrompt": "Draw the OS as a layer in the middle: the user and applications above it, and the hardware (CPU, RAM, storage) below it.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Apps",
         "x": 0.5,
         "y": 0.12
        },
        {
         "label": "Operating system",
         "x": 0.5,
         "y": 0.45
        },
        {
         "label": "CPU",
         "x": 0.2,
         "y": 0.85
        },
        {
         "label": "RAM",
         "x": 0.5,
         "y": 0.85
        },
        {
         "label": "Storage",
         "x": 0.8,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         1,
         3
        ],
        [
         1,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "user / applications",
       "operating system",
       "CPU",
       "RAM",
       "storage",
       "GUI"
      ],
      "keywords": [
       "operating system",
       "hardware",
       "CPU",
       "RAM",
       "storage",
       "GUI",
       "files",
       "applications"
      ],
      "distractors": [
       "deletes",
       "prints"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is the purpose of an operating system?",
        "a": "To manage the computer's hardware and software and let users work with it."
       },
       {
        "type": "KNOW",
        "q": "Which hardware resources does the OS manage?",
        "a": "The CPU, RAM and storage."
       },
       {
        "type": "KNOW",
        "q": "What does GUI stand for?",
        "a": "Graphical User Interface."
       },
       {
        "type": "KNOW",
        "q": "Name two other jobs of the OS.",
        "a": "Managing file organisation and controlling software applications."
       },
       {
        "type": "WHY",
        "q": "Why does a computer need an OS?",
        "a": "Without it, users and apps could not use the hardware."
       },
       {
        "type": "EXPLAIN",
        "q": "You save a file into a folder. Which part of the computer organises this?",
        "a": "The operating system (file management)."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe the purpose of an operating system.",
       "requiredKeywords": [
        "manages",
        "hardware",
        "software"
       ],
       "distractors": [
        "deletes",
        "prints"
       ],
       "fillSentence": [
        "An operating system",
        "___BLANK1___",
        "the computer's",
        "___BLANK2___",
        "and controls the",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "manages",
         "choices": [
          "manages",
          "deletes",
          "prints"
         ]
        },
        {
         "answer": "hardware",
         "choices": [
          "screen",
          "hardware",
          "paper"
         ]
        },
        {
         "answer": "software",
         "choices": [
          "games",
          "internet",
          "software"
         ]
        }
       ],
       "modelSentence": "An operating system manages the computer's hardware and controls the software.",
       "scrambledWords": [
        "An operating system manages the computer's hardware and controls the software."
       ],
       "modelAnswer": "An operating system manages the computer's hardware and controls the software."
      },
      "extraQuestions": [
       {
        "command": "LIST",
        "text": "List three hardware resources managed by an operating system.",
        "requiredKeywords": [
         "CPU",
         "RAM",
         "storage"
        ],
        "distractors": [
         "monitor",
         "mouse"
        ],
        "fillSentence": [
         "The OS manages the",
         "___BLANK1___",
         ", the",
         "___BLANK2___",
         "and the",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "CPU",
          "choices": [
           "screen",
           "CPU",
           "mouse"
          ]
         },
         {
          "answer": "RAM",
          "choices": [
           "keyboard",
           "RAM",
           "fan"
          ]
         },
         {
          "answer": "storage",
          "choices": [
           "speaker",
           "printer",
           "storage"
          ]
         }
        ],
        "modelSentence": "The OS manages the CPU, the RAM and the storage.",
        "scrambledWords": [
         "The OS manages the CPU, the RAM and the storage."
        ],
        "modelAnswer": "The OS manages the CPU, the RAM and the storage."
       },
       {
        "command": "STATE",
        "text": "What does the GUI let a user do?",
        "requiredKeywords": [
         "picture-based",
         "interface"
        ],
        "distractors": [
         "delete",
         "print"
        ],
        "fillSentence": [
         "The",
         "___BLANK1___",
         "gives users a picture-based",
         "___BLANK2___",
         "to use the computer."
        ],
        "blanks": [
         {
          "answer": "GUI",
          "choices": [
           "CPU",
           "RAM",
           "GUI"
          ]
         },
         {
          "answer": "interface",
          "choices": [
           "cable",
           "interface",
           "wire"
          ]
         }
        ],
        "modelSentence": "The GUI gives users a picture-based interface to use the computer.",
        "scrambledWords": [
         "The GUI gives users a picture-based interface to use the computer."
        ],
        "modelAnswer": "The GUI gives users a picture-based interface to use the computer."
       }
      ]
     },
     "ict-firewall": {
      "title": "Firewalls",
      "emoji": "🧱",
      "definition": "A firewall is a security checkpoint. It inspects incoming and outgoing data packets against rules and blocks unauthorised traffic.",
      "sketchPrompt": "Draw a network (computers and a switch), a firewall box at the edge, and the Internet. Show some packets passing and one blocked.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Network",
         "x": 0.15,
         "y": 0.5
        },
        {
         "label": "Firewall",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Internet",
         "x": 0.85,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "network",
       "firewall",
       "Internet",
       "allowed packet",
       "blocked packet"
      ],
      "keywords": [
       "firewall",
       "data packets",
       "rules",
       "unauthorised",
       "block",
       "filter"
      ],
      "distractors": [
       "faster",
       "cheaper"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a firewall?",
        "a": "A security checkpoint that filters data packets going into and out of a network."
       },
       {
        "type": "KNOW",
        "q": "What does a firewall check data against?",
        "a": "Predefined rules."
       },
       {
        "type": "KNOW",
        "q": "What does a firewall do with unauthorised traffic?",
        "a": "It blocks it."
       },
       {
        "type": "WHY",
        "q": "Why is a firewall important on a network?",
        "a": "It stops unauthorised users and traffic getting in."
       },
       {
        "type": "COMPARE",
        "q": "Does a firewall check incoming data only, or incoming and outgoing?",
        "a": "Incoming and outgoing."
       },
       {
        "type": "EXPLAIN",
        "q": "Where is a firewall placed?",
        "a": "Between the network (switch) and the Internet gateway."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why a firewall is important.",
       "requiredKeywords": [
        "unauthorised",
        "rules",
        "security"
       ],
       "distractors": [
        "faster",
        "cheaper"
       ],
       "fillSentence": [
        "It uses",
        "___BLANK1___",
        "to stop",
        "___BLANK2___",
        "traffic, which keeps the network",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "rules",
         "choices": [
          "cables",
          "rules",
          "colours"
         ]
        },
        {
         "answer": "unauthorised",
         "choices": [
          "unauthorised",
          "authorised",
          "fast"
         ]
        },
        {
         "answer": "secure",
         "choices": [
          "busy",
          "slow",
          "secure"
         ]
        }
       ],
       "modelSentence": "It uses rules to stop unauthorised traffic, which keeps the network secure.",
       "scrambledWords": [
        "It uses rules to stop unauthorised traffic,",
        "which keeps the network secure."
       ],
       "modelAnswer": "It uses rules to stop unauthorised traffic, which keeps the network secure."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain the role of a firewall in a network.",
        "requiredKeywords": [
         "checks",
         "data packets",
         "blocks"
        ],
        "distractors": [
         "deletes",
         "prints"
        ],
        "fillSentence": [
         "A firewall",
         "___BLANK1___",
         "the",
         "___BLANK2___",
         "going in and out and",
         "___BLANK3___",
         "unauthorised traffic."
        ],
        "blanks": [
         {
          "answer": "checks",
          "choices": [
           "deletes",
           "checks",
           "prints"
          ]
         },
         {
          "answer": "data packets",
          "choices": [
           "data packets",
           "files",
           "emails"
          ]
         },
         {
          "answer": "blocks",
          "choices": [
           "allows",
           "blocks",
           "copies"
          ]
         }
        ],
        "modelSentence": "A firewall checks the data packets going in and out and blocks unauthorised traffic.",
        "scrambledWords": [
         "A firewall checks the data packets going in and out and blocks unauthorised traffic."
        ],
        "modelAnswer": "A firewall checks the data packets going in and out and blocks unauthorised traffic."
       },
       {
        "command": "STATE",
        "text": "A packet breaks the firewall's rules. What happens to it?",
        "requiredKeywords": [
         "blocked"
        ],
        "distractors": [
         "allowed",
         "saved"
        ],
        "fillSentence": [
         "The firewall",
         "___BLANK1___",
         "the packet."
        ],
        "blanks": [
         {
          "answer": "blocks",
          "choices": [
           "allows",
           "saves",
           "blocks"
          ]
         }
        ],
        "modelSentence": "The firewall blocks the packet.",
        "scrambledWords": [
         "The firewall blocks the packet."
        ],
        "modelAnswer": "The firewall blocks the packet."
       }
      ]
     },
     "ict-antivirus": {
      "title": "Antivirus & Anti-spyware",
      "emoji": "🛡️",
      "definition": "Antivirus and anti-spyware software continuously scans, detects, isolates and removes malicious software such as malware, spyware and trojans, to keep data secure.",
      "sketchPrompt": "Draw a computer with a magnifying-glass scan. Show a bad file being detected, isolated in a box, then removed.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Scan",
         "x": 0.15,
         "y": 0.3
        },
        {
         "label": "Detect",
         "x": 0.5,
         "y": 0.3
        },
        {
         "label": "Isolate",
         "x": 0.85,
         "y": 0.3
        },
        {
         "label": "Remove",
         "x": 0.5,
         "y": 0.78
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "computer",
       "scan",
       "malware detected",
       "isolated",
       "removed"
      ],
      "keywords": [
       "antivirus",
       "anti-spyware",
       "malware",
       "spyware",
       "trojan",
       "scan",
       "remove"
      ],
      "distractors": [
       "prints",
       "deletes data"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What does antivirus software do?",
        "a": "It scans for, detects, isolates and removes malicious software."
       },
       {
        "type": "KNOW",
        "q": "Name three kinds of malicious software.",
        "a": "Malware, spyware and trojans."
       },
       {
        "type": "WHY",
        "q": "Why do networks need antivirus and anti-spyware?",
        "a": "To keep data secure from malicious software."
       },
       {
        "type": "COMPARE",
        "q": "Compare a firewall and antivirus.",
        "a": "A firewall filters data packets. Antivirus scans for and removes malicious software."
       },
       {
        "type": "IDENTIFY",
        "q": "Which software would remove spyware?",
        "a": "Anti-spyware."
       },
       {
        "type": "EXPLAIN",
        "q": "A scan finds a trojan. What does the antivirus do?",
        "a": "It isolates and removes it."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain the use of antivirus software on a network.",
       "requiredKeywords": [
        "scans",
        "malicious software",
        "removes"
       ],
       "distractors": [
        "prints",
        "deletes data"
       ],
       "fillSentence": [
        "Antivirus",
        "___BLANK1___",
        "for",
        "___BLANK2___",
        "software and",
        "___BLANK3___",
        "it to keep data secure."
       ],
       "blanks": [
        {
         "answer": "scans",
         "choices": [
          "scans",
          "copies",
          "prints"
         ]
        },
        {
         "answer": "malicious",
         "choices": [
          "malicious",
          "slow",
          "useful"
         ]
        },
        {
         "answer": "removes",
         "choices": [
          "sends",
          "shares",
          "removes"
         ]
        }
       ],
       "modelSentence": "Antivirus scans for malicious software and removes it to keep data secure.",
       "scrambledWords": [
        "Antivirus scans for malicious software and removes it to keep data secure."
       ],
       "modelAnswer": "Antivirus scans for malicious software and removes it to keep data secure."
      },
      "extraQuestions": [
       {
        "command": "COMPARE",
        "text": "Compare a firewall and antivirus software.",
        "requiredKeywords": [
         "packets",
         "malicious software"
        ],
        "distractors": [
         "files",
         "games"
        ],
        "fillSentence": [
         "A firewall filters data",
         "___BLANK1___",
         ", but antivirus removes",
         "___BLANK2___",
         "software."
        ],
        "blanks": [
         {
          "answer": "packets",
          "choices": [
           "games",
           "files",
           "packets"
          ]
         },
         {
          "answer": "malicious",
          "choices": [
           "free",
           "malicious",
           "useful"
          ]
         }
        ],
        "modelSentence": "A firewall filters data packets, but antivirus removes malicious software.",
        "scrambledWords": [
         "A firewall filters data packets, but antivirus removes malicious software."
        ],
        "modelAnswer": "A firewall filters data packets, but antivirus removes malicious software."
       },
       {
        "command": "NAME",
        "text": "Name three kinds of malicious software.",
        "requiredKeywords": [
         "malware",
         "spyware",
         "trojans"
        ],
        "distractors": [
         "firewall",
         "router"
        ],
        "fillSentence": [
         "Three kinds are",
         "___BLANK1___",
         ",",
         "___BLANK2___",
         "and",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "malware",
          "choices": [
           "cables",
           "malware",
           "routers"
          ]
         },
         {
          "answer": "spyware",
          "choices": [
           "files",
           "spyware",
           "firewalls"
          ]
         },
         {
          "answer": "trojans",
          "choices": [
           "trojans",
           "switches",
           "folders"
          ]
         }
        ],
        "modelSentence": "Three kinds are malware, spyware and trojans.",
        "scrambledWords": [
         "Three kinds are malware, spyware and trojans."
        ],
        "modelAnswer": "Three kinds are malware, spyware and trojans."
       }
      ]
     },
     "ict-flowcharts": {
      "title": "Flowchart Symbols",
      "emoji": "🔀",
      "definition": "A flowchart shows the steps of a process using standard shapes joined by arrows. A rectangle is an action, a diamond is a decision and arrows show the flow.",
      "sketchPrompt": "Draw a small flowchart: start, an action box, a diamond asking 'Data matches?', and two arrows leading to 'OK' and 'Re-transmit'.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Start",
         "x": 0.5,
         "y": 0.1
        },
        {
         "label": "Action",
         "x": 0.5,
         "y": 0.35
        },
        {
         "label": "Decision",
         "x": 0.5,
         "y": 0.6
        },
        {
         "label": "Yes / No",
         "x": 0.18,
         "y": 0.85
        },
        {
         "label": "Yes / No ",
         "x": 0.82,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ],
        [
         2,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "start (oval)",
       "action (rectangle)",
       "decision (diamond)",
       "arrows",
       "yes branch",
       "no branch"
      ],
      "keywords": [
       "flowchart",
       "rectangle",
       "diamond",
       "arrow",
       "decision",
       "process"
      ],
      "distractors": [
       "rectangle only",
       "oval"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What does a rectangle mean in a flowchart?",
        "a": "An action or processing step."
       },
       {
        "type": "KNOW",
        "q": "What does a diamond mean?",
        "a": "A decision point."
       },
       {
        "type": "KNOW",
        "q": "What do the arrows show?",
        "a": "The direction the process flows."
       },
       {
        "type": "KNOW",
        "q": "What does an oval show?",
        "a": "The start or end of the process."
       },
       {
        "type": "IDENTIFY",
        "q": "Which shape would you use for 'Data matches?'",
        "a": "A diamond (a decision)."
       },
       {
        "type": "EXPLAIN",
        "q": "Which shape would you use for 'Re-transmit the data'?",
        "a": "A rectangle (an action)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how a flowchart shows the choice in an echo check.",
       "requiredKeywords": [
        "diamond",
        "match",
        "re-transmit"
       ],
       "distractors": [
        "rectangle only",
        "oval"
       ],
       "fillSentence": [
        "A",
        "___BLANK1___",
        "asks if the data",
        "___BLANK2___",
        ". If not, the flow goes to",
        "___BLANK3___",
        "the data."
       ],
       "blanks": [
        {
         "answer": "diamond",
         "choices": [
          "diamond",
          "oval",
          "rectangle"
         ]
        },
        {
         "answer": "matches",
         "choices": [
          "matches",
          "ends",
          "moves"
         ]
        },
        {
         "answer": "re-transmit",
         "choices": [
          "re-transmit",
          "hide",
          "delete"
         ]
        }
       ],
       "modelSentence": "A diamond asks if the data matches. If not, the flow goes to re-transmit the data.",
       "scrambledWords": [
        "A diamond asks if the data matches.",
        "If not, the flow goes to re-transmit the data."
       ],
       "modelAnswer": "A diamond asks if the data matches. If not, the flow goes to re-transmit the data."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "What does a diamond show in a flowchart?",
        "requiredKeywords": [
         "decision"
        ],
        "distractors": [
         "action",
         "start"
        ],
        "fillSentence": [
         "A diamond shows a",
         "___BLANK1___",
         "point."
        ],
        "blanks": [
         {
          "answer": "decision",
          "choices": [
           "action",
           "decision",
           "start"
          ]
         }
        ],
        "modelSentence": "A diamond shows a decision point.",
        "scrambledWords": [
         "A diamond shows a decision point."
        ],
        "modelAnswer": "A diamond shows a decision point."
       },
       {
        "command": "CHOOSE",
        "text": "Which flowchart shape is used for an action step such as 'Compare the copy'?",
        "requiredKeywords": [
         "rectangle"
        ],
        "distractors": [
         "diamond",
         "arrow"
        ],
        "fillSentence": [
         "An action step uses a",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "rectangle",
          "choices": [
           "diamond",
           "rectangle",
           "arrow"
          ]
         }
        ],
        "modelSentence": "An action step uses a rectangle.",
        "scrambledWords": [
         "An action step uses a rectangle."
        ],
        "modelAnswer": "An action step uses a rectangle."
       }
      ]
     },
     "ict-algorithms": {
      "title": "Algorithms: Pseudocode & Flowcharts",
      "emoji": "🔺",
      "definition": "An algorithm is a set of steps, in order, that solves a problem. Pseudocode writes the steps in plain English, one line at a time. A flowchart draws the same steps with shapes joined by arrows: rounded oval = START / STOP, parallelogram = INPUT / OUTPUT, rectangle = process (a calculation), diamond = decision. Example, perimeter of a triangle: P = a + b + c. Pseudocode: START, a = INPUT, b = INPUT, c = INPUT, P = a + b + c, OUTPUT = P, STOP.",
      "sketchPrompt": "Draw the triangle perimeter flowchart: an oval START, parallelograms for the inputs, a rectangle for P = a + b + c, a parallelogram for OUTPUT, then an oval STOP. Join every shape with an arrow.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "START (oval)",
         "x": 0.2,
         "y": 0.12
        },
        {
         "label": "INPUT a, b, c (parallelogram)",
         "x": 0.25,
         "y": 0.4
        },
        {
         "label": "P = a + b + c (rectangle)",
         "x": 0.25,
         "y": 0.7
        },
        {
         "label": "OUTPUT = P (parallelogram)",
         "x": 0.75,
         "y": 0.7
        },
        {
         "label": "STOP (oval)",
         "x": 0.8,
         "y": 0.4
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ],
        [
         3,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "START and STOP in ovals",
       "INPUT and OUTPUT in parallelograms",
       "calculation in a rectangle",
       "arrows join every shape",
       "inputs come before the calculation",
       "pseudocode and flowchart in the same order"
      ],
      "keywords": [
       "algorithm",
       "pseudocode",
       "flowchart",
       "input",
       "output",
       "process",
       "oval",
       "parallelogram"
      ],
      "distractors": [
       "router",
       "firewall"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is an algorithm?",
        "a": "A set of steps, in order, that solves a problem."
       },
       {
        "type": "KNOW",
        "q": "What is pseudocode?",
        "a": "The steps of an algorithm written in plain English, one line at a time, before a flowchart or program is made."
       },
       {
        "type": "KNOW",
        "q": "Which flowchart shape is used for START and STOP?",
        "a": "A rounded oval."
       },
       {
        "type": "KNOW",
        "q": "Which flowchart shape is used for INPUT and OUTPUT?",
        "a": "A parallelogram."
       },
       {
        "type": "KNOW",
        "q": "Which flowchart shape is used for a calculation (a process)?",
        "a": "A rectangle."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the pseudocode for the perimeter of a triangle with sides a, b and c.",
        "a": "START · a = INPUT · b = INPUT · c = INPUT · P = a + b + c · OUTPUT = P · STOP."
       },
       {
        "type": "IDENTIFY",
        "q": "Describe the flowchart for the triangle perimeter.",
        "a": "Oval START → parallelogram a = INPUT → parallelogram b = INPUT → parallelogram c = INPUT → rectangle P = a + b + c → parallelogram OUTPUT = P → oval STOP, all joined by arrows."
       },
       {
        "type": "IDENTIFY",
        "q": "Which flowchart shape holds P = a + b + c?",
        "a": "A rectangle, because it is a calculation (a process)."
       },
       {
        "type": "WHY",
        "q": "Why must the inputs come before the calculation?",
        "a": "The computer needs the values of a, b and c before it can add them."
       },
       {
        "type": "WHY",
        "q": "Why do we write pseudocode before a flowchart or program?",
        "a": "It plans the steps in the right order in plain words, so they are easy to check and turn into a flowchart."
       },
       {
        "type": "COMPARE",
        "q": "Compare pseudocode and a flowchart.",
        "a": "Both show the same steps in the same order. Pseudocode uses words, one line per step. A flowchart uses shapes joined by arrows."
       }
      ],
      "question": {
       "command": "WRITE",
       "text": "Write the pseudocode for an algorithm that finds the perimeter of a triangle with sides a, b and c.",
       "requiredKeywords": [
        "START",
        "INPUT",
        "OUTPUT",
        "STOP"
       ],
       "distractors": [
        "decision",
        "rectangle"
       ],
       "fillSentence": [
        "START. a =",
        "___BLANK1___",
        ". b =",
        "___BLANK2___",
        ". c =",
        "___BLANK3___",
        ". P = a + b + c.",
        "___BLANK4___",
        "= P. STOP."
       ],
       "blanks": [
        {
         "answer": "INPUT",
         "choices": [
          "INPUT",
          "OUTPUT",
          "STOP"
         ]
        },
        {
         "answer": "INPUT",
         "choices": [
          "INPUT",
          "OUTPUT",
          "STOP"
         ]
        },
        {
         "answer": "INPUT",
         "choices": [
          "INPUT",
          "OUTPUT",
          "STOP"
         ]
        },
        {
         "answer": "OUTPUT",
         "choices": [
          "OUTPUT",
          "INPUT",
          "START"
         ]
        }
       ],
       "modelSentence": "START. a = INPUT. b = INPUT. c = INPUT. P = a + b + c. OUTPUT = P. STOP.",
       "scrambledWords": [
        "START.",
        "a = INPUT.",
        "b = INPUT.",
        "c = INPUT.",
        "P = a + b + c.",
        "OUTPUT = P.",
        "STOP."
       ],
       "modelAnswer": "START. a = INPUT. b = INPUT. c = INPUT. P = a + b + c. OUTPUT = P. STOP."
      },
      "extraQuestions": [
       {
        "command": "IDENTIFY",
        "text": "Which shape is used for INPUT and OUTPUT in a flowchart?",
        "requiredKeywords": [
         "parallelogram"
        ],
        "distractors": [
         "rectangle",
         "oval"
        ],
        "fillSentence": [
         "INPUT and OUTPUT are drawn in a",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "parallelogram",
          "choices": [
           "parallelogram",
           "rectangle",
           "oval"
          ]
         }
        ],
        "modelSentence": "INPUT and OUTPUT are drawn in a parallelogram.",
        "scrambledWords": [
         "INPUT and OUTPUT are drawn in a parallelogram."
        ],
        "modelAnswer": "INPUT and OUTPUT are drawn in a parallelogram."
       },
       {
        "command": "NAME",
        "text": "Name the shape used for START and STOP, and the shape used for a calculation.",
        "requiredKeywords": [
         "oval",
         "rectangle"
        ],
        "distractors": [
         "diamond",
         "parallelogram"
        ],
        "fillSentence": [
         "START and STOP use a rounded",
         "___BLANK1___",
         ". A calculation uses a",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "oval",
          "choices": [
           "oval",
           "diamond",
           "parallelogram"
          ]
         },
         {
          "answer": "rectangle",
          "choices": [
           "rectangle",
           "diamond",
           "parallelogram"
          ]
         }
        ],
        "modelSentence": "START and STOP use a rounded oval. A calculation uses a rectangle.",
        "scrambledWords": [
         "START and STOP use a rounded oval.",
         "A calculation uses a rectangle."
        ],
        "modelAnswer": "START and STOP use a rounded oval. A calculation uses a rectangle."
       },
       {
        "command": "DESCRIBE",
        "text": "Describe the flowchart for the perimeter of a triangle.",
        "requiredKeywords": [
         "oval",
         "parallelogram",
         "rectangle"
        ],
        "distractors": [
         "diamond",
         "arrow"
        ],
        "fillSentence": [
         "START and STOP are ovals. The three inputs and the output are each a",
         "___BLANK1___",
         ". P = a + b + c is in a",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "parallelogram",
          "choices": [
           "parallelogram",
           "rectangle",
           "diamond"
          ]
         },
         {
          "answer": "rectangle",
          "choices": [
           "rectangle",
           "parallelogram",
           "oval"
          ]
         }
        ],
        "modelSentence": "START and STOP are ovals. The three inputs and the output are each a parallelogram. P = a + b + c is in a rectangle.",
        "scrambledWords": [
         "START and STOP are ovals.",
         "The three inputs and the output are each a parallelogram.",
         "P = a + b + c is in a rectangle."
        ],
        "modelAnswer": "START and STOP are ovals. The three inputs and the output are each a parallelogram. P = a + b + c is in a rectangle."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why the calculation must come after the inputs.",
        "requiredKeywords": [
         "values",
         "before",
         "add"
        ],
        "distractors": [
         "shape",
         "arrow"
        ],
        "fillSentence": [
         "The computer needs the",
         "___BLANK1___",
         "of a, b and c",
         "___BLANK2___",
         "it can add them."
        ],
        "blanks": [
         {
          "answer": "values",
          "choices": [
           "values",
           "shapes",
           "names"
          ]
         },
         {
          "answer": "before",
          "choices": [
           "before",
           "after",
           "instead of"
          ]
         }
        ],
        "modelSentence": "The computer needs the values of a, b and c before it can add them.",
        "scrambledWords": [
         "The computer needs the values of a, b and c before it can add them."
        ],
        "modelAnswer": "The computer needs the values of a, b and c before it can add them."
       }
      ]
     },
     "ict-utility-ui": {
      "title": "Utility Software & User Interfaces",
      "emoji": "🧰",
      "definition": "Utility software helps to look after, protect and manage a computer. A user interface is how the user controls the computer: a GUI uses pictures, a CLI uses typed commands, and natural language uses speech or ordinary sentences.",
      "sketchPrompt": "Draw three boxes side by side: a GUI (icons and a pointer), a CLI (a black screen with typed text) and natural language (a speech bubble). Add a box for utility software.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Utility software",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "GUI",
         "x": 0.2,
         "y": 0.6
        },
        {
         "label": "CLI",
         "x": 0.5,
         "y": 0.6
        },
        {
         "label": "Natural language",
         "x": 0.82,
         "y": 0.6
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ],
        [
         0,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "GUI",
       "icons and pointer",
       "CLI",
       "typed commands",
       "natural language / speech",
       "utility software"
      ],
      "keywords": [
       "utility software",
       "GUI",
       "CLI",
       "natural language",
       "commands",
       "icons"
      ],
      "distractors": [
       "games",
       "hardware"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is utility software?",
        "a": "Software that helps to maintain, protect and manage a computer."
       },
       {
        "type": "KNOW",
        "q": "Give two examples of utility software.",
        "a": "Antivirus, backup, file compression or disk clean-up."
       },
       {
        "type": "IDENTIFY",
        "q": "Which type of user interface processes commands the user types in?",
        "a": "A CLI (Command Line Interface)."
       },
       {
        "type": "KNOW",
        "q": "What does a GUI use to let the user control the computer?",
        "a": "Icons, windows, menus and a pointer."
       },
       {
        "type": "KNOW",
        "q": "What is a natural language interface?",
        "a": "The user speaks or types ordinary sentences to control the computer."
       },
       {
        "type": "COMPARE",
        "q": "Compare a GUI and a CLI.",
        "a": "A GUI uses pictures and a pointer. A CLI needs typed commands."
       }
      ],
      "question": {
       "command": "STATE",
       "text": "What is utility software?",
       "requiredKeywords": [
        "software",
        "maintain",
        "manage"
       ],
       "distractors": [
        "games",
        "hardware"
       ],
       "fillSentence": [
        "Utility software is",
        "___BLANK1___",
        "that helps to",
        "___BLANK2___",
        "and",
        "___BLANK3___",
        "a computer."
       ],
       "blanks": [
        {
         "answer": "software",
         "choices": [
          "a cable",
          "hardware",
          "software"
         ]
        },
        {
         "answer": "maintain",
         "choices": [
          "draw",
          "delete",
          "maintain"
         ]
        },
        {
         "answer": "manage",
         "choices": [
          "break",
          "manage",
          "paint"
         ]
        }
       ],
       "modelSentence": "Utility software is software that helps to maintain and manage a computer.",
       "scrambledWords": [
        "Utility software is software that helps to maintain and manage a computer."
       ],
       "modelAnswer": "Utility software is software that helps to maintain and manage a computer."
      },
      "extraQuestions": [
       {
        "command": "IDENTIFY",
        "text": "Which type of user interface processes commands that the user types in?",
        "requiredKeywords": [
         "CLI",
         "commands"
        ],
        "distractors": [
         "GUI",
         "speech"
        ],
        "fillSentence": [
         "A",
         "___BLANK1___",
         "lets the user type",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "CLI",
          "choices": [
           "CLI",
           "UI",
           "GUI"
          ]
         },
         {
          "answer": "commands",
          "choices": [
           "icons",
           "pictures",
           "commands"
          ]
         }
        ],
        "modelSentence": "A CLI lets the user type commands.",
        "scrambledWords": [
         "A CLI lets the user type commands."
        ],
        "modelAnswer": "A CLI lets the user type commands."
       },
       {
        "command": "COMPARE",
        "text": "Compare a GUI and a CLI.",
        "requiredKeywords": [
         "icons",
         "pointer",
         "typed commands"
        ],
        "distractors": [
         "speech",
         "cable"
        ],
        "fillSentence": [
         "A GUI uses",
         "___BLANK1___",
         "and a",
         "___BLANK2___",
         ", but a CLI uses",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "icons",
          "choices": [
           "keys",
           "icons",
           "wires"
          ]
         },
         {
          "answer": "pointer",
          "choices": [
           "pointer",
           "cable",
           "speaker"
          ]
         },
         {
          "answer": "typed commands",
          "choices": [
           "pictures",
           "speech",
           "typed commands"
          ]
         }
        ],
        "modelSentence": "A GUI uses icons and a pointer, but a CLI uses typed commands.",
        "scrambledWords": [
         "A GUI uses icons and a pointer,",
         "but a CLI uses typed commands."
        ],
        "modelAnswer": "A GUI uses icons and a pointer, but a CLI uses typed commands."
       }
      ]
     }
    }
   }
  }
 },
 "health": {
  "label": "Health & PE",
  "emoji": "🩺",
  "topics": {
   "ch1-nervous-endocrine": {
    "label": "Chapter 1: Nervous & Endocrine Systems",
    "concepts": {
     "hpe-nervous": {
      "title": "The Nervous System",
      "emoji": "🧠",
      "definition": "The nervous system controls the body quickly. The brain and spinal cord are the central nervous system, and the nerves carry electrical signals (impulses) between the brain and the body. Sense organs detect a stimulus, the brain decides, and muscles or glands respond.",
      "sketchPrompt": "Draw the brain, spinal cord and nerves reaching the hand and foot. Add an arrow from a sense organ to the brain and back to a muscle.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Brain",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "Spinal cord",
         "x": 0.5,
         "y": 0.45
        },
        {
         "label": "Nerves",
         "x": 0.2,
         "y": 0.7
        },
        {
         "label": "Muscle responds",
         "x": 0.8,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         1,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "brain",
       "spinal cord",
       "nerves",
       "arrows for signals"
      ],
      "keywords": [
       "nervous system",
       "brain",
       "spinal cord",
       "nerves",
       "impulse",
       "stimulus",
       "response"
      ],
      "distractors": [
       "hormone",
       "gland"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is the job of the nervous system?",
        "a": "To control the body quickly using electrical signals (impulses)."
       },
       {
        "type": "KNOW",
        "q": "What are the two parts of the central nervous system?",
        "a": "The brain and the spinal cord."
       },
       {
        "type": "IDENTIFY",
        "q": "What do nerves do?",
        "a": "They carry impulses between the brain and the body."
       },
       {
        "type": "EXPLAIN",
        "q": "Describe what happens when you touch something hot.",
        "a": "A sense organ detects the heat, an impulse goes to the brain or spinal cord, and a muscle pulls your hand away."
       },
       {
        "type": "WHY",
        "q": "Why is the nervous system called a fast control system?",
        "a": "Electrical impulses travel very quickly along the nerves."
       },
       {
        "type": "IDENTIFY",
        "q": "Name three jobs the brain controls.",
        "a": "Thinking, memory and movement (also balance and breathing)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how the nervous system helps you respond to a stimulus.",
       "requiredKeywords": [
        "sense organ",
        "impulse",
        "brain",
        "muscle"
       ],
       "distractors": [
        "hormone",
        "blood"
       ],
       "fillSentence": [
        "A",
        "___BLANK1___",
        "detects the stimulus and sends an",
        "___BLANK2___",
        "to the",
        "___BLANK3___",
        ", which tells a",
        "___BLANK4___",
        "to respond."
       ],
       "blanks": [
        {
         "answer": "sense organ",
         "choices": [
          "gland",
          "sense organ",
          "bone"
         ]
        },
        {
         "answer": "impulse",
         "choices": [
          "hormone",
          "nutrient",
          "impulse"
         ]
        },
        {
         "answer": "brain",
         "choices": [
          "brain",
          "heart",
          "skin"
         ]
        },
        {
         "answer": "muscle",
         "choices": [
          "gland",
          "muscle",
          "bone"
         ]
        }
       ],
       "modelSentence": "A sense organ detects the stimulus and sends an impulse along the nerves to the brain. The brain sends an impulse to a muscle, which responds.",
       "scrambledWords": [
        "A sense organ detects the stimulus and sends an impulse along the nerves to the brain.",
        "The brain sends an impulse to a muscle, which responds."
       ],
       "modelAnswer": "A sense organ detects the stimulus and sends an impulse along the nerves to the brain. The brain sends an impulse to a muscle, which responds."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State what the central nervous system is made of.",
        "requiredKeywords": [
         "brain",
         "spinal cord"
        ],
        "distractors": [
         "nerves only",
         "glands"
        ],
        "fillSentence": [
         "The central nervous system is the",
         "___BLANK1___",
         "and the",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "brain",
          "choices": [
           "heart",
           "brain",
           "stomach"
          ]
         },
         {
          "answer": "spinal cord",
          "choices": [
           "bones",
           "glands",
           "spinal cord"
          ]
         }
        ],
        "modelSentence": "The central nervous system is made of the brain and the spinal cord.",
        "scrambledWords": [
         "The central nervous system is made of the brain and the spinal cord."
        ],
        "modelAnswer": "The central nervous system is made of the brain and the spinal cord."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why nerve signals are fast.",
        "requiredKeywords": [
         "electrical",
         "impulse",
         "nerves"
        ],
        "distractors": [
         "hormone",
         "blood"
        ],
        "fillSentence": [
         "Nerves carry",
         "___BLANK1___",
         "impulses very",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "electrical",
          "choices": [
           "chemical",
           "electrical",
           "slow"
          ]
         },
         {
          "answer": "fast",
          "choices": [
           "slowly",
           "rarely",
           "fast"
          ]
         }
        ],
        "modelSentence": "Nerves carry electrical impulses, which travel very quickly.",
        "scrambledWords": [
         "Nerves carry electrical impulses, which travel very quickly."
        ],
        "modelAnswer": "Nerves carry electrical impulses, which travel very quickly."
       }
      ]
     },
     "hpe-endocrine": {
      "title": "The Endocrine System",
      "emoji": "🧪",
      "definition": "The endocrine system is made of glands that release hormones into the blood. Hormones are chemical messengers that travel in the blood to target organs. Examples: the pituitary gland (growth hormone), thyroid, adrenal glands (adrenaline), pancreas (insulin), ovaries and testes (sex hormones).",
      "sketchPrompt": "Draw a body outline with six glands marked and labelled with their hormones. Add an arrow showing a hormone travelling in the blood.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Pituitary",
         "x": 0.5,
         "y": 0.1
        },
        {
         "label": "Thyroid",
         "x": 0.5,
         "y": 0.25
        },
        {
         "label": "Adrenal",
         "x": 0.3,
         "y": 0.5
        },
        {
         "label": "Pancreas",
         "x": 0.7,
         "y": 0.5
        },
        {
         "label": "Ovary / testis",
         "x": 0.5,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "body outline",
       "glands labelled",
       "hormone names",
       "arrow in the blood"
      ],
      "keywords": [
       "endocrine system",
       "gland",
       "hormone",
       "blood",
       "target organ",
       "pituitary",
       "adrenaline"
      ],
      "distractors": [
       "impulse",
       "nerve"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a hormone?",
        "a": "A chemical messenger released by a gland into the blood."
       },
       {
        "type": "KNOW",
        "q": "What is a gland?",
        "a": "An organ that makes and releases a substance such as a hormone."
       },
       {
        "type": "IDENTIFY",
        "q": "Name the gland that makes insulin and the gland that makes adrenaline.",
        "a": "The pancreas makes insulin. The adrenal glands make adrenaline."
       },
       {
        "type": "IDENTIFY",
        "q": "Which gland is called the master gland?",
        "a": "The pituitary gland."
       },
       {
        "type": "COMPARE",
        "q": "Compare the endocrine system with the nervous system.",
        "a": "Endocrine: hormones in the blood, slower, effects last longer. Nervous: electrical impulses, fast, short effects."
       },
       {
        "type": "WHY",
        "q": "Why do hormones only affect some organs?",
        "a": "They only affect their target organs."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how the endocrine system sends messages.",
       "requiredKeywords": [
        "glands",
        "hormones",
        "blood",
        "target organs"
       ],
       "distractors": [
        "nerves",
        "impulse"
       ],
       "fillSentence": [
        "___BLANK1___",
        "release",
        "___BLANK2___",
        "into the",
        "___BLANK3___",
        ", which carry the message to",
        "___BLANK4___",
        "."
       ],
       "blanks": [
        {
         "answer": "Glands",
         "choices": [
          "Nerves",
          "Glands",
          "Bones"
         ]
        },
        {
         "answer": "hormones",
         "choices": [
          "impulses",
          "nutrients",
          "hormones"
         ]
        },
        {
         "answer": "blood",
         "choices": [
          "blood",
          "brain",
          "stomach"
         ]
        },
        {
         "answer": "target organs",
         "choices": [
          "every nerve",
          "target organs",
          "the skin"
         ]
        }
       ],
       "modelSentence": "Glands release hormones into the blood. The blood carries the hormones to the target organs, which respond.",
       "scrambledWords": [
        "Glands release hormones into the blood.",
        "The blood carries the hormones to the target organs, which respond."
       ],
       "modelAnswer": "Glands release hormones into the blood. The blood carries the hormones to the target organs, which respond."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State what a hormone is.",
        "requiredKeywords": [
         "chemical messenger",
         "blood"
        ],
        "distractors": [
         "impulse",
         "nerve"
        ],
        "fillSentence": [
         "A hormone is a",
         "___BLANK1___",
         "messenger carried in the",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "chemical",
          "choices": [
           "electrical",
           "chemical",
           "physical"
          ]
         },
         {
          "answer": "blood",
          "choices": [
           "nerve",
           "bone",
           "blood"
          ]
         }
        ],
        "modelSentence": "A hormone is a chemical messenger released by a gland and carried in the blood.",
        "scrambledWords": [
         "A hormone is a chemical messenger released by a gland and carried in the blood."
        ],
        "modelAnswer": "A hormone is a chemical messenger released by a gland and carried in the blood."
       },
       {
        "command": "COMPARE",
        "text": "Compare how fast the endocrine and nervous systems work.",
        "requiredKeywords": [
         "slower",
         "longer",
         "slower"
        ],
        "distractors": [
         "same speed",
         "shorter"
        ],
        "fillSentence": [
         "The endocrine system is",
         "___BLANK1___",
         "but its effects last",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "slower",
          "choices": [
           "faster",
           "slower",
           "identical"
          ]
         },
         {
          "answer": "longer",
          "choices": [
           "shorter",
           "no time",
           "longer"
          ]
         }
        ],
        "modelSentence": "The endocrine system is slower than the nervous system, but its effects last longer.",
        "scrambledWords": [
         "The endocrine system is slower than the nervous system,",
         "but its effects last longer."
        ],
        "modelAnswer": "The endocrine system is slower than the nervous system, but its effects last longer."
       }
      ]
     },
     "hpe-care-systems": {
      "title": "Taking Care of the Nervous & Endocrine Systems",
      "emoji": "🛡️",
      "definition": "To keep these systems healthy: get enough sleep, eat a balanced diet, exercise regularly, manage stress, avoid alcohol, smoking and drugs, protect your head (for example with a helmet), and have regular check-ups.",
      "sketchPrompt": "Draw a person with five healthy habits around them (sleep, food, exercise, helmet, relax) and one crossed-out risk (alcohol or drugs).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Sleep",
         "x": 0.15,
         "y": 0.2
        },
        {
         "label": "Balanced diet",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "Exercise",
         "x": 0.85,
         "y": 0.2
        },
        {
         "label": "Helmet",
         "x": 0.2,
         "y": 0.8
        },
        {
         "label": "Relax",
         "x": 0.8,
         "y": 0.8
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "person in the middle",
       "five habits",
       "one risk crossed out"
      ],
      "keywords": [
       "sleep",
       "balanced diet",
       "exercise",
       "stress",
       "helmet",
       "alcohol",
       "check-up"
      ],
      "distractors": [
       "hormone",
       "gland"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Name three ways to look after your nervous system.",
        "a": "Sleep enough, protect your head, avoid alcohol and drugs."
       },
       {
        "type": "WHY",
        "q": "Why should you wear a helmet when cycling?",
        "a": "To protect the brain and head from injury."
       },
       {
        "type": "WHY",
        "q": "Why is sleep important for the brain?",
        "a": "The brain rests and recovers, which helps memory and concentration."
       },
       {
        "type": "WHY",
        "q": "Why should you avoid alcohol and drugs?",
        "a": "They can damage the brain and nerves and upset the body."
       },
       {
        "type": "EXPLAIN",
        "q": "How does a balanced diet help the endocrine system?",
        "a": "It gives the nutrients glands need to make hormones."
       },
       {
        "type": "EXPLAIN",
        "q": "How can you reduce stress?",
        "a": "Exercise, relax, talk to someone and get enough sleep."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain three ways to take care of your nervous and endocrine systems.",
       "requiredKeywords": [
        "sleep",
        "balanced diet",
        "exercise"
       ],
       "distractors": [
        "alcohol",
        "drugs"
       ],
       "fillSentence": [
        "Get enough",
        "___BLANK1___",
        ", eat a",
        "___BLANK2___",
        "diet and",
        "___BLANK3___",
        "regularly."
       ],
       "blanks": [
        {
         "answer": "sleep",
         "choices": [
          "alcohol",
          "sleep",
          "stress"
         ]
        },
        {
         "answer": "balanced",
         "choices": [
          "sweet",
          "fried",
          "balanced"
         ]
        },
        {
         "answer": "exercise",
         "choices": [
          "exercise",
          "sit",
          "worry"
         ]
        }
       ],
       "modelSentence": "Get enough sleep, eat a balanced diet and exercise regularly. Avoid alcohol and drugs and protect your head.",
       "scrambledWords": [
        "Get enough sleep, eat a balanced diet and exercise regularly.",
        "Avoid alcohol and drugs and protect your head."
       ],
       "modelAnswer": "Get enough sleep, eat a balanced diet and exercise regularly. Avoid alcohol and drugs and protect your head."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain why you should protect your head.",
        "requiredKeywords": [
         "brain",
         "injury"
        ],
        "distractors": [
         "gland",
         "hormone"
        ],
        "fillSentence": [
         "The",
         "___BLANK1___",
         "is inside the head and an",
         "___BLANK2___",
         "can damage it."
        ],
        "blanks": [
         {
          "answer": "brain",
          "choices": [
           "stomach",
           "brain",
           "skin"
          ]
         },
         {
          "answer": "injury",
          "choices": [
           "exam",
           "meal",
           "injury"
          ]
         }
        ],
        "modelSentence": "The brain is inside the head, so a head injury can damage the nervous system.",
        "scrambledWords": [
         "The brain is inside the head,",
         "so a head injury can damage the nervous system."
        ],
        "modelAnswer": "The brain is inside the head, so a head injury can damage the nervous system."
       },
       {
        "command": "STATE",
        "text": "State two risks to the nervous system.",
        "requiredKeywords": [
         "alcohol",
         "drugs"
        ],
        "distractors": [
         "sleep",
         "exercise"
        ],
        "fillSentence": [
         "___BLANK1___",
         "and",
         "___BLANK2___",
         "can damage the nervous system."
        ],
        "blanks": [
         {
          "answer": "Alcohol",
          "choices": [
           "Sleep",
           "Alcohol",
           "Water"
          ]
         },
         {
          "answer": "drugs",
          "choices": [
           "exercise",
           "fruit",
           "drugs"
          ]
         }
        ],
        "modelSentence": "Alcohol and drugs can damage the brain and nerves.",
        "scrambledWords": [
         "Alcohol and drugs can damage the brain and nerves."
        ],
        "modelAnswer": "Alcohol and drugs can damage the brain and nerves."
       }
      ]
     },
     "hpe-both-systems": {
      "title": "Both Systems Working Together",
      "emoji": "🤝",
      "definition": "The nervous and endocrine systems work together. In a danger situation the nervous system detects it and the brain signals the adrenal glands, which release adrenaline into the blood. The heart beats faster and more energy reaches the muscles. The nervous system is fast with short effects; the endocrine system is slower with longer effects.",
      "sketchPrompt": "Draw a flow: danger → brain → nerve impulse → adrenal gland → adrenaline in the blood → faster heart and more energy.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Danger",
         "x": 0.1,
         "y": 0.5
        },
        {
         "label": "Brain",
         "x": 0.3,
         "y": 0.5
        },
        {
         "label": "Adrenal gland",
         "x": 0.55,
         "y": 0.5
        },
        {
         "label": "Adrenaline",
         "x": 0.78,
         "y": 0.5
        },
        {
         "label": "Fast heart",
         "x": 0.92,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ],
        [
         3,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "five boxes",
       "arrows in order",
       "nerve or blood labelled"
      ],
      "keywords": [
       "nervous system",
       "endocrine system",
       "adrenaline",
       "brain",
       "faster heart",
       "impulse",
       "blood"
      ],
      "distractors": [
       "insulin",
       "growth"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Which hormone is released in a danger situation?",
        "a": "Adrenaline."
       },
       {
        "type": "EXPLAIN",
        "q": "Describe how both systems respond to danger.",
        "a": "The nervous system detects danger and tells the adrenal glands. They release adrenaline into the blood and the heart beats faster."
       },
       {
        "type": "COMPARE",
        "q": "Compare the speed of the two systems.",
        "a": "Nervous: fast. Endocrine: slower but longer lasting."
       },
       {
        "type": "COMPARE",
        "q": "Compare how each system sends messages.",
        "a": "Nervous: electrical impulses along nerves. Endocrine: hormones in the blood."
       },
       {
        "type": "WHY",
        "q": "Why does adrenaline make the heart beat faster?",
        "a": "So more oxygen and energy reach the muscles quickly."
       },
       {
        "type": "IDENTIFY",
        "q": "Name a body process that both systems help to control.",
        "a": "Growth (also heart rate and stress responses)."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how the nervous and endocrine systems work together in a frightening situation.",
       "requiredKeywords": [
        "brain",
        "adrenaline",
        "blood",
        "heart"
       ],
       "distractors": [
        "insulin",
        "digestion"
       ],
       "fillSentence": [
        "The",
        "___BLANK1___",
        "signals the glands to release",
        "___BLANK2___",
        "into the",
        "___BLANK3___",
        ", so the",
        "___BLANK4___",
        "beats faster."
       ],
       "blanks": [
        {
         "answer": "brain",
         "choices": [
          "skin",
          "brain",
          "bone"
         ]
        },
        {
         "answer": "adrenaline",
         "choices": [
          "insulin",
          "glucose",
          "adrenaline"
         ]
        },
        {
         "answer": "blood",
         "choices": [
          "blood",
          "stomach",
          "brain"
         ]
        },
        {
         "answer": "heart",
         "choices": [
          "liver",
          "heart",
          "hair"
         ]
        }
       ],
       "modelSentence": "The brain detects the danger and signals the adrenal glands. They release adrenaline into the blood, so the heart beats faster.",
       "scrambledWords": [
        "The brain detects the danger and signals the adrenal glands.",
        "They release adrenaline into the blood, so the heart beats faster."
       ],
       "modelAnswer": "The brain detects the danger and signals the adrenal glands. They release adrenaline into the blood, so the heart beats faster."
      },
      "extraQuestions": [
       {
        "command": "COMPARE",
        "text": "Compare the nervous and endocrine systems.",
        "requiredKeywords": [
         "impulses",
         "hormones",
         "faster"
        ],
        "distractors": [
         "same",
         "insulin"
        ],
        "fillSentence": [
         "The nervous system uses",
         "___BLANK1___",
         "and is",
         "___BLANK2___",
         ". The endocrine system uses",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "impulses",
          "choices": [
           "hormones",
           "impulses",
           "enzymes"
          ]
         },
         {
          "answer": "faster",
          "choices": [
           "slower",
           "identical",
           "faster"
          ]
         },
         {
          "answer": "hormones",
          "choices": [
           "hormones",
           "impulses",
           "nerves"
          ]
         }
        ],
        "modelSentence": "The nervous system uses electrical impulses and is faster. The endocrine system uses hormones in the blood and lasts longer.",
        "scrambledWords": [
         "The nervous system uses electrical impulses and is faster.",
         "The endocrine system uses hormones in the blood and lasts longer."
        ],
        "modelAnswer": "The nervous system uses electrical impulses and is faster. The endocrine system uses hormones in the blood and lasts longer."
       },
       {
        "command": "STATE",
        "text": "State what adrenaline does to the body.",
        "requiredKeywords": [
         "heart",
         "energy"
        ],
        "distractors": [
         "sleep",
         "digest"
        ],
        "fillSentence": [
         "Adrenaline makes the heart beat",
         "___BLANK1___",
         "and gives more",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "faster",
          "choices": [
           "slower",
           "faster",
           "never"
          ]
         },
         {
          "answer": "energy",
          "choices": [
           "sleep",
           "water",
           "energy"
          ]
         }
        ],
        "modelSentence": "Adrenaline makes the heart beat faster and gives the muscles more energy.",
        "scrambledWords": [
         "Adrenaline makes the heart beat faster and gives the muscles more energy."
        ],
        "modelAnswer": "Adrenaline makes the heart beat faster and gives the muscles more energy."
       }
      ]
     }
    }
   },
   "ch2-growth": {
    "label": "Chapter 2: Growth in Teenagers",
    "concepts": {
     "hpe-growth-factors": {
      "title": "Growth & Its Factors",
      "emoji": "📏",
      "definition": "Growth is an increase in size and mass. Teenagers have a growth spurt during puberty. Factors that affect growth: heredity (genes from parents), nutrition, exercise, sleep, hormones, health and illness, and the environment.",
      "sketchPrompt": "Draw a teenager with arrows pointing to the factors: genes, food, exercise, sleep, hormones, health.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Teenager growing",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Genes",
         "x": 0.15,
         "y": 0.15
        },
        {
         "label": "Nutrition",
         "x": 0.5,
         "y": 0.1
        },
        {
         "label": "Exercise",
         "x": 0.85,
         "y": 0.15
        },
        {
         "label": "Sleep",
         "x": 0.15,
         "y": 0.85
        },
        {
         "label": "Hormones",
         "x": 0.85,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ],
        [
         4,
         0
        ],
        [
         5,
         0
        ]
       ]
      },
      "sketchChecklist": [
       "teenager",
       "six factors",
       "arrows in"
      ],
      "keywords": [
       "growth",
       "heredity",
       "nutrition",
       "exercise",
       "sleep",
       "hormones",
       "growth spurt"
      ],
      "distractors": [
       "personality",
       "BMI"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is growth?",
        "a": "An increase in size and mass."
       },
       {
        "type": "IDENTIFY",
        "q": "Name four factors that affect growth.",
        "a": "Heredity, nutrition, exercise, sleep (also hormones and health)."
       },
       {
        "type": "WHY",
        "q": "Why does nutrition affect growth?",
        "a": "The body needs nutrients to build new cells and tissues."
       },
       {
        "type": "WHY",
        "q": "Why does sleep affect growth?",
        "a": "Growth hormone is released during sleep."
       },
       {
        "type": "KNOW",
        "q": "What is heredity?",
        "a": "Characteristics passed on from parents through genes."
       },
       {
        "type": "KNOW",
        "q": "What is a growth spurt?",
        "a": "A period of fast growth in height and mass during puberty."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain two factors that affect growth in teenagers.",
       "requiredKeywords": [
        "nutrition",
        "heredity",
        "genes"
       ],
       "distractors": [
        "personality",
        "stress only"
       ],
       "fillSentence": [
        "___BLANK1___",
        "gives nutrients to build cells, and",
        "___BLANK2___",
        "means",
        "___BLANK3___",
        "come from parents."
       ],
       "blanks": [
        {
         "answer": "Nutrition",
         "choices": [
          "Colour",
          "Nutrition",
          "Name"
         ]
        },
        {
         "answer": "heredity",
         "choices": [
          "luck",
          "fashion",
          "heredity"
         ]
        },
        {
         "answer": "genes",
         "choices": [
          "genes",
          "names",
          "schools"
         ]
        }
       ],
       "modelSentence": "Nutrition gives the body the nutrients it needs to build new cells. Heredity means genes from parents affect height and growth.",
       "scrambledWords": [
        "Nutrition gives the body the nutrients it needs to build new cells.",
        "Heredity means genes from parents affect height and growth."
       ],
       "modelAnswer": "Nutrition gives the body the nutrients it needs to build new cells. Heredity means genes from parents affect height and growth."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State what growth means.",
        "requiredKeywords": [
         "size",
         "mass"
        ],
        "distractors": [
         "personality",
         "colour"
        ],
        "fillSentence": [
         "Growth is an increase in",
         "___BLANK1___",
         "and",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "size",
          "choices": [
           "colour",
           "size",
           "age"
          ]
         },
         {
          "answer": "mass",
          "choices": [
           "name",
           "time",
           "mass"
          ]
         }
        ],
        "modelSentence": "Growth is an increase in size and mass.",
        "scrambledWords": [
         "Growth is an increase in size and mass."
        ],
        "modelAnswer": "Growth is an increase in size and mass."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why sleep is important for growth.",
        "requiredKeywords": [
         "hormone",
         "sleep"
        ],
        "distractors": [
         "personality",
         "colour"
        ],
        "fillSentence": [
         "Growth",
         "___BLANK1___",
         "is released during",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "hormone",
          "choices": [
           "water",
           "hormone",
           "light"
          ]
         },
         {
          "answer": "sleep",
          "choices": [
           "school",
           "exercise",
           "sleep"
          ]
         }
        ],
        "modelSentence": "Growth hormone is released during sleep, so enough sleep helps growth.",
        "scrambledWords": [
         "Growth hormone is released during sleep, so enough sleep helps growth."
        ],
        "modelAnswer": "Growth hormone is released during sleep, so enough sleep helps growth."
       }
      ]
     },
     "hpe-monitoring": {
      "title": "Monitoring Growth",
      "emoji": "📈",
      "definition": "Growth is monitored by measuring height and weight regularly and comparing them with a growth chart. BMI (body mass index) = weight in kg ÷ height in m². Sudden or unusual changes should be checked by a doctor.",
      "sketchPrompt": "Draw a growth chart: age along the bottom, height up the side, with a plotted line. Add the BMI formula beside it.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Growth chart",
         "x": 0.4,
         "y": 0.4
        },
        {
         "label": "Height & weight measured",
         "x": 0.8,
         "y": 0.2
        },
        {
         "label": "BMI = kg ÷ m²",
         "x": 0.8,
         "y": 0.7
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "axes labelled",
       "line plotted",
       "BMI formula"
      ],
      "keywords": [
       "monitor growth",
       "height",
       "weight",
       "growth chart",
       "BMI",
       "doctor",
       "compare"
      ],
      "distractors": [
       "personality",
       "hormone"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "How can growth be monitored?",
        "a": "Measure height and weight regularly and compare with a growth chart."
       },
       {
        "type": "KNOW",
        "q": "What does BMI stand for?",
        "a": "Body mass index."
       },
       {
        "type": "IDENTIFY",
        "q": "Write the formula for BMI.",
        "a": "BMI = weight (kg) ÷ height² (m²)."
       },
       {
        "type": "EXPLAIN",
        "q": "Calculate BMI for 50 kg and 1.6 m height.",
        "a": "1.6 × 1.6 = 2.56; 50 ÷ 2.56 ≈ 19.5."
       },
       {
        "type": "WHY",
        "q": "Why is it useful to monitor growth?",
        "a": "To check growth is healthy and spot problems early."
       },
       {
        "type": "WHY",
        "q": "Why see a doctor if growth changes suddenly?",
        "a": "It could show a health or nutrition problem."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how and why growth is monitored.",
       "requiredKeywords": [
        "height",
        "weight",
        "growth chart",
        "doctor"
       ],
       "distractors": [
        "personality",
        "hormone"
       ],
       "fillSentence": [
        "Measure",
        "___BLANK1___",
        "and",
        "___BLANK2___",
        "and compare them with a",
        "___BLANK3___",
        ". A",
        "___BLANK4___",
        "can check unusual changes."
       ],
       "blanks": [
        {
         "answer": "height",
         "choices": [
          "age",
          "height",
          "colour"
         ]
        },
        {
         "answer": "weight",
         "choices": [
          "name",
          "time",
          "weight"
         ]
        },
        {
         "answer": "growth chart",
         "choices": [
          "growth chart",
          "diary",
          "map"
         ]
        },
        {
         "answer": "doctor",
         "choices": [
          "friend",
          "doctor",
          "teacher"
         ]
        }
       ],
       "modelSentence": "Height and weight are measured regularly and compared with a growth chart. If there is a sudden or unusual change, a doctor checks it.",
       "scrambledWords": [
        "Height and weight are measured regularly and compared with a growth chart.",
        "If there is a sudden or unusual change, a doctor checks it."
       ],
       "modelAnswer": "Height and weight are measured regularly and compared with a growth chart. If there is a sudden or unusual change, a doctor checks it."
      },
      "extraQuestions": [
       {
        "command": "CALCULATE",
        "text": "Calculate the BMI of a student who weighs 60 kg and is 1.5 m tall.",
        "requiredKeywords": [
         "60",
         "2.25",
         "26.7"
        ],
        "distractors": [
         "1.5",
         "90"
        ],
        "fillSentence": [
         "BMI = weight ÷ height² = 60 ÷",
         "___BLANK1___",
         "=",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "2.25",
          "choices": [
           "1.5",
           "2.25",
           "3"
          ]
         },
         {
          "answer": "26.7",
          "choices": [
           "40",
           "90",
           "26.7"
          ]
         }
        ],
        "modelSentence": "BMI = 60 ÷ (1.5 × 1.5) = 60 ÷ 2.25 ≈ 26.7.",
        "scrambledWords": [
         "BMI = 60 ÷ (1.5 × 1.5) = 60 ÷ 2.25 ≈ 26.7."
        ],
        "modelAnswer": "BMI = 60 ÷ (1.5 × 1.5) = 60 ÷ 2.25 ≈ 26.7."
       },
       {
        "command": "STATE",
        "text": "State the formula for BMI.",
        "requiredKeywords": [
         "weight",
         "height"
        ],
        "distractors": [
         "age",
         "colour"
        ],
        "fillSentence": [
         "BMI =",
         "___BLANK1___",
         "in kg ÷",
         "___BLANK2___",
         "squared."
        ],
        "blanks": [
         {
          "answer": "weight",
          "choices": [
           "age",
           "weight",
           "colour"
          ]
         },
         {
          "answer": "height",
          "choices": [
           "age",
           "speed",
           "height"
          ]
         }
        ],
        "modelSentence": "BMI = weight in kg ÷ height in metres squared.",
        "scrambledWords": [
         "BMI = weight in kg ÷ height in metres squared."
        ],
        "modelAnswer": "BMI = weight in kg ÷ height in metres squared."
       }
      ]
     },
     "hpe-personality": {
      "title": "Personality in Development",
      "emoji": "🙂",
      "definition": "Personality is the pattern of thoughts, feelings and behaviour that makes each person different. It is shaped by heredity (genes) and the environment (family, friends, school, culture). It develops and changes during the teenage years, and self-awareness and self-esteem help.",
      "sketchPrompt": "Draw a person with two arrows in: genes (heredity) and environment (family, friends, school).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Personality",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Heredity (genes)",
         "x": 0.15,
         "y": 0.2
        },
        {
         "label": "Family & friends",
         "x": 0.85,
         "y": 0.2
        },
        {
         "label": "School & culture",
         "x": 0.5,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         1,
         0
        ],
        [
         2,
         0
        ],
        [
         3,
         0
        ]
       ]
      },
      "sketchChecklist": [
       "person",
       "heredity arrow",
       "environment arrows"
      ],
      "keywords": [
       "personality",
       "heredity",
       "environment",
       "self-esteem",
       "self-awareness",
       "behaviour",
       "develops"
      ],
      "distractors": [
       "BMI",
       "hormone"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is personality?",
        "a": "The pattern of thoughts, feelings and behaviour that makes each person different."
       },
       {
        "type": "IDENTIFY",
        "q": "Name two things that shape personality.",
        "a": "Heredity (genes) and the environment."
       },
       {
        "type": "IDENTIFY",
        "q": "Give two parts of the environment that shape personality.",
        "a": "Family and friends (also school and culture)."
       },
       {
        "type": "WHY",
        "q": "Why can personality change in the teenage years?",
        "a": "Teenagers have new experiences, relationships and responsibilities."
       },
       {
        "type": "KNOW",
        "q": "What is self-esteem?",
        "a": "How much you value and respect yourself."
       },
       {
        "type": "EXPLAIN",
        "q": "How can friends affect personality development?",
        "a": "Friends influence your attitudes and behaviour."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain what shapes a teenager's personality.",
       "requiredKeywords": [
        "heredity",
        "environment",
        "family"
       ],
       "distractors": [
        "BMI",
        "hormone"
       ],
       "fillSentence": [
        "Personality is shaped by",
        "___BLANK1___",
        "and the",
        "___BLANK2___",
        ", such as",
        "___BLANK3___",
        "and friends."
       ],
       "blanks": [
        {
         "answer": "heredity",
         "choices": [
          "height",
          "heredity",
          "weight"
         ]
        },
        {
         "answer": "environment",
         "choices": [
          "bones",
          "skin",
          "environment"
         ]
        },
        {
         "answer": "family",
         "choices": [
          "family",
          "age",
          "BMI"
         ]
        }
       ],
       "modelSentence": "Personality is shaped by heredity, which means genes from parents, and by the environment, such as family, friends and school.",
       "scrambledWords": [
        "Personality is shaped by heredity,",
        "which means genes from parents, and by the environment, such as family, friends and school."
       ],
       "modelAnswer": "Personality is shaped by heredity, which means genes from parents, and by the environment, such as family, friends and school."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State what personality means.",
        "requiredKeywords": [
         "thoughts",
         "feelings",
         "behaviour"
        ],
        "distractors": [
         "height",
         "weight"
        ],
        "fillSentence": [
         "Personality is the pattern of",
         "___BLANK1___",
         ", feelings and",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "thoughts",
          "choices": [
           "colours",
           "thoughts",
           "meals"
          ]
         },
         {
          "answer": "behaviour",
          "choices": [
           "height",
           "weight",
           "behaviour"
          ]
         }
        ],
        "modelSentence": "Personality is the pattern of thoughts, feelings and behaviour that makes a person unique.",
        "scrambledWords": [
         "Personality is the pattern of thoughts,",
         "feelings and behaviour that makes a person unique."
        ],
        "modelAnswer": "Personality is the pattern of thoughts, feelings and behaviour that makes a person unique."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why self-esteem matters.",
        "requiredKeywords": [
         "value",
         "confidence"
        ],
        "distractors": [
         "BMI",
         "hormone"
        ],
        "fillSentence": [
         "Self-esteem means you",
         "___BLANK1___",
         "yourself, which builds",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "value",
          "choices": [
           "ignore",
           "value",
           "hide"
          ]
         },
         {
          "answer": "confidence",
          "choices": [
           "height",
           "weight",
           "confidence"
          ]
         }
        ],
        "modelSentence": "Self-esteem means valuing yourself, which builds confidence in what you do.",
        "scrambledWords": [
         "Self-esteem means valuing yourself,",
         "which builds confidence in what you do."
        ],
        "modelAnswer": "Self-esteem means valuing yourself, which builds confidence in what you do."
       }
      ]
     },
     "hpe-promotion": {
      "title": "Health Promotion",
      "emoji": "🌟",
      "definition": "Health promotion means actions that help people improve and protect their health. Examples: healthy eating, exercise, enough sleep, good hygiene, looking after mental health, avoiding risk behaviours, health education, vaccination and regular check-ups. It works at the level of the individual, family, school and community.",
      "sketchPrompt": "Draw four circles: individual, family, school, community. Add one health promotion action in each.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Individual: sleep",
         "x": 0.2,
         "y": 0.25
        },
        {
         "label": "Family: meals",
         "x": 0.8,
         "y": 0.25
        },
        {
         "label": "School: PE",
         "x": 0.2,
         "y": 0.75
        },
        {
         "label": "Community: check-ups",
         "x": 0.8,
         "y": 0.75
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "four circles",
       "one action in each"
      ],
      "keywords": [
       "health promotion",
       "healthy eating",
       "exercise",
       "hygiene",
       "vaccination",
       "check-up",
       "community"
      ],
      "distractors": [
       "BMI",
       "heredity"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is health promotion?",
        "a": "Actions that help people improve and protect their health."
       },
       {
        "type": "IDENTIFY",
        "q": "Name three health promotion actions.",
        "a": "Healthy eating, exercise and enough sleep."
       },
       {
        "type": "IDENTIFY",
        "q": "Give a school-level example of health promotion.",
        "a": "PE lessons, health education or healthy canteen food."
       },
       {
        "type": "IDENTIFY",
        "q": "Give a community-level example.",
        "a": "Vaccination campaigns or health check-ups."
       },
       {
        "type": "WHY",
        "q": "Why is health education part of health promotion?",
        "a": "It teaches people how to make healthy choices."
       },
       {
        "type": "EXPLAIN",
        "q": "How does exercise promote health?",
        "a": "It strengthens muscles, heart and bones and helps mental health."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain what health promotion is and give two examples.",
       "requiredKeywords": [
        "actions",
        "improve",
        "protect",
        "exercise"
       ],
       "distractors": [
        "BMI",
        "heredity"
       ],
       "fillSentence": [
        "Health promotion means",
        "___BLANK1___",
        "that",
        "___BLANK2___",
        "and protect health, such as",
        "___BLANK3___",
        "and healthy eating."
       ],
       "blanks": [
        {
         "answer": "actions",
         "choices": [
          "illness",
          "actions",
          "rules"
         ]
        },
        {
         "answer": "improve",
         "choices": [
          "harm",
          "ignore",
          "improve"
         ]
        },
        {
         "answer": "exercise",
         "choices": [
          "exercise",
          "smoking",
          "junk food"
         ]
        }
       ],
       "modelSentence": "Health promotion means actions that improve and protect health, such as exercise, healthy eating, enough sleep and vaccination.",
       "scrambledWords": [
        "Health promotion means actions that improve and protect health,",
        "such as exercise, healthy eating, enough sleep and vaccination."
       ],
       "modelAnswer": "Health promotion means actions that improve and protect health, such as exercise, healthy eating, enough sleep and vaccination."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State two ways a school can promote health.",
        "requiredKeywords": [
         "PE",
         "health education"
        ],
        "distractors": [
         "BMI",
         "heredity"
        ],
        "fillSentence": [
         "A school can promote health with",
         "___BLANK1___",
         "lessons and",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "PE",
          "choices": [
           "exams",
           "PE",
           "bells"
          ]
         },
         {
          "answer": "health education",
          "choices": [
           "homework",
           "uniforms",
           "health education"
          ]
         }
        ],
        "modelSentence": "A school can promote health with PE lessons and health education.",
        "scrambledWords": [
         "A school can promote health with PE lessons and health education."
        ],
        "modelAnswer": "A school can promote health with PE lessons and health education."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain why regular check-ups help health.",
        "requiredKeywords": [
         "early",
         "problems"
        ],
        "distractors": [
         "BMI",
         "heredity"
        ],
        "fillSentence": [
         "Check-ups find",
         "___BLANK1___",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "problems",
          "choices": [
           "friends",
           "problems",
           "games"
          ]
         },
         {
          "answer": "early",
          "choices": [
           "never",
           "late",
           "early"
          ]
         }
        ],
        "modelSentence": "Regular check-ups find health problems early so they can be treated.",
        "scrambledWords": [
         "Regular check-ups find health problems early so they can be treated."
        ],
        "modelAnswer": "Regular check-ups find health problems early so they can be treated."
       }
      ]
     }
    }
   },
   "ch3-changes": {
    "label": "Chapter 3: Coping with Changes",
    "concepts": {
     "hpe-physical": {
      "title": "Physical Changes in Teenagers",
      "emoji": "📏",
      "definition": "During the teenage years the body changes quickly. Hormones trigger growth spurts in height and weight, the body matures, the voice changes and the muscles develop.",
      "sketchPrompt": "Draw a teenager outline with arrows showing: taller and heavier, voice changes, stronger muscles. Write 'hormones trigger the changes' beside it.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Growth spurt",
         "x": 0.2,
         "y": 0.25
        },
        {
         "label": "Voice changes",
         "x": 0.8,
         "y": 0.25
        },
        {
         "label": "Muscles",
         "x": 0.2,
         "y": 0.75
        },
        {
         "label": "Hormones",
         "x": 0.8,
         "y": 0.75
        }
       ],
       "arrows": [
        [
         3,
         0
        ],
        [
         3,
         1
        ],
        [
         3,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "growth spurt (height, weight)",
       "voice changes",
       "muscle development",
       "hormones trigger the changes"
      ],
      "keywords": [
       "growth spurt",
       "hormones",
       "height",
       "weight",
       "voice",
       "muscles",
       "physical changes"
      ],
      "distractors": [
       "food",
       "sleep"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Name two physical changes in teenagers.",
        "a": "Rapid height and weight growth (a growth spurt), voice changes and muscle development."
       },
       {
        "type": "KNOW",
        "q": "What triggers the physical changes in the teenage years?",
        "a": "Hormones."
       },
       {
        "type": "KNOW",
        "q": "What is a growth spurt?",
        "a": "A period of rapid growth in height and weight."
       },
       {
        "type": "WHY",
        "q": "Why do teenagers grow so quickly?",
        "a": "Hormones trigger rapid growth during the teenage years."
       },
       {
        "type": "COMPARE",
        "q": "Compare a physical change with a social change.",
        "a": "A physical change is about the body (height, voice, muscles). A social change is about relationships (friends, independence)."
       },
       {
        "type": "EXPLAIN",
        "q": "A teenager grows 8 cm in a year and his voice deepens. What type of change is this?",
        "a": "Physical changes."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain what triggers physical changes in teenagers.",
       "requiredKeywords": [
        "hormones",
        "trigger"
       ],
       "distractors": [
        "food",
        "sleep"
       ],
       "fillSentence": [
        "___BLANK1___",
        "are released and",
        "___BLANK2___",
        "the physical changes."
       ],
       "blanks": [
        {
         "answer": "Hormones",
         "choices": [
          "Hormones",
          "Vitamins",
          "Minerals"
         ]
        },
        {
         "answer": "trigger",
         "choices": [
          "trigger",
          "hide",
          "stop"
         ]
        }
       ],
       "modelSentence": "Hormones are released and trigger the physical changes.",
       "scrambledWords": [
        "Hormones are released and trigger the physical changes."
       ],
       "modelAnswer": "Hormones are released and trigger the physical changes."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State two physical changes that happen in teenagers.",
        "requiredKeywords": [
         "growth spurt",
         "voice",
         "voice"
        ],
        "distractors": [
         "friends",
         "mood"
        ],
        "fillSentence": [
         "Teenagers have a",
         "___BLANK1___",
         "spurt in height and weight, and their",
         "___BLANK2___",
         "changes."
        ],
        "blanks": [
         {
          "answer": "growth",
          "choices": [
           "growth",
           "sleep",
           "speed"
          ]
         },
         {
          "answer": "voice",
          "choices": [
           "shoes",
           "hair",
           "voice"
          ]
         }
        ],
        "modelSentence": "Teenagers have a growth spurt in height and weight, and their voice changes.",
        "scrambledWords": [
         "Teenagers have a growth spurt in height and weight,",
         "and their voice changes."
        ],
        "modelAnswer": "Teenagers have a growth spurt in height and weight, and their voice changes."
       },
       {
        "command": "CLASSIFY",
        "text": "A teenager grows taller and his muscles develop. Is this a physical, social or emotional change?",
        "requiredKeywords": [
         "physical"
        ],
        "distractors": [
         "social",
         "emotional"
        ],
        "fillSentence": [
         "These are",
         "___BLANK1___",
         "changes because they happen to the",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "physical",
          "choices": [
           "physical",
           "social",
           "emotional"
          ]
         },
         {
          "answer": "body",
          "choices": [
           "friends",
           "mind",
           "body"
          ]
         }
        ],
        "modelSentence": "These are physical changes because they happen to the body.",
        "scrambledWords": [
         "These are physical changes because they happen to the body."
        ],
        "modelAnswer": "These are physical changes because they happen to the body."
       }
      ]
     },
     "hpe-social-emotional": {
      "title": "Social & Emotional Changes",
      "emoji": "💭",
      "definition": "Teenagers also change socially and emotionally. Socially they want more independence and are more influenced by friends. Emotionally they have mood changes, form their identity and self-esteem, and become more aware of body image.",
      "sketchPrompt": "Draw two columns: SOCIAL (friends, independence, acceptance) and EMOTIONAL (mood, identity, self-esteem, body image). Add one example in each.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Social",
         "x": 0.25,
         "y": 0.2
        },
        {
         "label": "Emotional",
         "x": 0.75,
         "y": 0.2
        },
        {
         "label": "Friends, independence",
         "x": 0.25,
         "y": 0.75
        },
        {
         "label": "Mood, identity",
         "x": 0.75,
         "y": 0.75
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "social changes",
       "emotional changes",
       "peer group",
       "mood shifts",
       "self-esteem"
      ],
      "keywords": [
       "independence",
       "peer group",
       "acceptance",
       "mood",
       "identity",
       "self-esteem",
       "body image"
      ],
      "distractors": [
       "height",
       "muscles"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Name two social changes in teenagers.",
        "a": "More wish for independence, and more influence from friends (peer groups)."
       },
       {
        "type": "KNOW",
        "q": "Name two emotional changes in teenagers.",
        "a": "Mood swings, and forming self-identity and self-esteem."
       },
       {
        "type": "WHY",
        "q": "Why do teenagers care so much about acceptance by friends?",
        "a": "Peer groups have a greater influence and they want to belong."
       },
       {
        "type": "COMPARE",
        "q": "Compare social and emotional changes.",
        "a": "Social changes are about relationships with others. Emotional changes are about feelings and how you see yourself."
       },
       {
        "type": "IDENTIFY",
        "q": "Worrying about body image is which type of change?",
        "a": "An emotional change."
       },
       {
        "type": "EXPLAIN",
        "q": "A teenager wants more freedom and spends more time with friends. Which type of change?",
        "a": "Social change."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe two emotional changes in teenagers.",
       "requiredKeywords": [
        "mood",
        "identity",
        "self-esteem"
       ],
       "distractors": [
        "height",
        "muscles"
       ],
       "fillSentence": [
        "Teenagers have strong",
        "___BLANK1___",
        "shifts and form their",
        "___BLANK2___",
        "and self-esteem."
       ],
       "blanks": [
        {
         "answer": "mood",
         "choices": [
          "growth",
          "mood",
          "voice"
         ]
        },
        {
         "answer": "identity",
         "choices": [
          "height",
          "identity",
          "voice"
         ]
        }
       ],
       "modelSentence": "Teenagers have strong mood shifts and form their identity and self-esteem.",
       "scrambledWords": [
        "Teenagers have strong mood shifts and form their identity and self-esteem."
       ],
       "modelAnswer": "Teenagers have strong mood shifts and form their identity and self-esteem."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State two social changes in teenagers.",
        "requiredKeywords": [
         "independence",
         "peer"
        ],
        "distractors": [
         "height",
         "voice"
        ],
        "fillSentence": [
         "Teenagers want more",
         "___BLANK1___",
         "and are more influenced by their",
         "___BLANK2___",
         "group."
        ],
        "blanks": [
         {
          "answer": "independence",
          "choices": [
           "homework",
           "independence",
           "food"
          ]
         },
         {
          "answer": "peer",
          "choices": [
           "school",
           "family",
           "peer"
          ]
         }
        ],
        "modelSentence": "Teenagers want more independence and are more influenced by their peer group.",
        "scrambledWords": [
         "Teenagers want more independence and are more influenced by their peer group."
        ],
        "modelAnswer": "Teenagers want more independence and are more influenced by their peer group."
       },
       {
        "command": "CLASSIFY",
        "text": "A teenager feels moody and worries about body image. Is this a social or emotional change?",
        "requiredKeywords": [
         "emotional"
        ],
        "distractors": [
         "social",
         "physical"
        ],
        "fillSentence": [
         "This is an",
         "___BLANK1___",
         "change because it is about",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "emotional",
          "choices": [
           "physical",
           "social",
           "emotional"
          ]
         },
         {
          "answer": "feelings",
          "choices": [
           "friends",
           "muscles",
           "feelings"
          ]
         }
        ],
        "modelSentence": "This is an emotional change because it is about feelings.",
        "scrambledWords": [
         "This is an emotional change because it is about feelings."
        ],
        "modelAnswer": "This is an emotional change because it is about feelings."
       }
      ]
     },
     "hpe-coping": {
      "title": "Coping with Changes",
      "emoji": "🧘",
      "definition": "Teenagers can cope with change by talking to trusted adults, using healthy ways to manage stress, and building self-awareness.",
      "sketchPrompt": "Draw a 'coping toolkit' with three pockets: TALK (trusted adult), STRESS (exercise, hobbies, rest) and SELF-AWARENESS (notice triggers). Add one idea in each.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Talk to a trusted adult",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "Manage stress",
         "x": 0.2,
         "y": 0.7
        },
        {
         "label": "Self-awareness",
         "x": 0.8,
         "y": 0.7
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "talk to a trusted adult",
       "exercise",
       "creative hobby",
       "rest",
       "notice emotional triggers"
      ],
      "keywords": [
       "trusted adult",
       "stress",
       "exercise",
       "hobbies",
       "rest",
       "self-awareness",
       "self-regulation"
      ],
      "distractors": [
       "ignore",
       "fight"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Who can a teenager talk to about changes?",
        "a": "Trusted adults, counsellors and teachers."
       },
       {
        "type": "KNOW",
        "q": "Name two positive ways to manage stress.",
        "a": "Exercise, creative hobbies and getting enough rest."
       },
       {
        "type": "KNOW",
        "q": "What is self-awareness?",
        "a": "Noticing your own feelings and what triggers them."
       },
       {
        "type": "WHY",
        "q": "Why is talking openly with a trusted adult helpful?",
        "a": "They can give advice and support while you adjust to changes."
       },
       {
        "type": "COMPARE",
        "q": "Compare exercise and creative hobbies as stress management.",
        "a": "Both are healthy: exercise uses energy, a creative hobby gives a calm way to express feelings."
       },
       {
        "type": "EXPLAIN",
        "q": "A teenager feels overwhelmed. Name two healthy steps.",
        "a": "Talk to a trusted adult, and take a break to exercise or rest."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how a teenager can manage stress in a positive way.",
       "requiredKeywords": [
        "exercise",
        "hobbies",
        "rest"
       ],
       "distractors": [
        "ignore",
        "fight"
       ],
       "fillSentence": [
        "Positive ways include",
        "___BLANK1___",
        ", creative",
        "___BLANK2___",
        "and enough",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "exercise",
         "choices": [
          "hiding",
          "fighting",
          "exercise"
         ]
        },
        {
         "answer": "hobbies",
         "choices": [
          "arguments",
          "hobbies",
          "snacks"
         ]
        },
        {
         "answer": "rest",
         "choices": [
          "rest",
          "screens",
          "noise"
         ]
        }
       ],
       "modelSentence": "Positive ways include exercise, creative hobbies and enough rest.",
       "scrambledWords": [
        "Positive ways include exercise, creative hobbies and enough rest."
       ],
       "modelAnswer": "Positive ways include exercise, creative hobbies and enough rest."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State two ways a teenager can cope with changes.",
        "requiredKeywords": [
         "talk",
         "trusted adult",
         "exercise"
        ],
        "distractors": [
         "ignore",
         "hide"
        ],
        "fillSentence": [
         "A teenager can",
         "___BLANK1___",
         "to a trusted",
         "___BLANK2___",
         "and manage stress with exercise."
        ],
        "blanks": [
         {
          "answer": "talk",
          "choices": [
           "talk",
           "argue",
           "hide"
          ]
         },
         {
          "answer": "adult",
          "choices": [
           "stranger",
           "adult",
           "friend only"
          ]
         }
        ],
        "modelSentence": "A teenager can talk to a trusted adult and manage stress with exercise.",
        "scrambledWords": [
         "A teenager can talk to a trusted adult and manage stress with exercise."
        ],
        "modelAnswer": "A teenager can talk to a trusted adult and manage stress with exercise."
       },
       {
        "command": "SUGGEST",
        "text": "A teenager feels overwhelmed by changes. Suggest two healthy things to do.",
        "requiredKeywords": [
         "talk",
         "trusted adult",
         "rest"
        ],
        "distractors": [
         "hide",
         "ignore"
        ],
        "fillSentence": [
         "They could",
         "___BLANK1___",
         "to a trusted adult and get enough",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "talk",
          "choices": [
           "shout",
           "talk",
           "hide"
          ]
         },
         {
          "answer": "rest",
          "choices": [
           "rest",
           "snacks",
           "noise"
          ]
         }
        ],
        "modelSentence": "They could talk to a trusted adult and get enough rest.",
        "scrambledWords": [
         "They could talk to a trusted adult and get enough rest."
        ],
        "modelAnswer": "They could talk to a trusted adult and get enough rest."
       }
      ]
     }
    }
   },
   "ch4-harassment": {
    "label": "Chapter 4: Sexual Harassment",
    "concepts": {
     "hpe-harassment-what": {
      "title": "What Is Sexual Harassment?",
      "emoji": "🚫",
      "definition": "Sexual harassment is unwanted, unwelcome sexual behaviour: sexual advances, requests, or offensive physical or spoken conduct of a sexual nature. It is never the victim's fault.",
      "sketchPrompt": "Draw a stop sign. Around it write the definition in three words ('unwanted', 'unwelcome', 'sexual') and four root causes in boxes.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Unwanted",
         "x": 0.2,
         "y": 0.3
        },
        {
         "label": "Unwelcome",
         "x": 0.5,
         "y": 0.3
        },
        {
         "label": "Sexual conduct",
         "x": 0.8,
         "y": 0.3
        },
        {
         "label": "Causes",
         "x": 0.5,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         3
        ],
        [
         1,
         3
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "unwanted",
       "unwelcome",
       "power imbalance",
       "no respect for boundaries",
       "poor self-control",
       "gender stereotypes"
      ],
      "keywords": [
       "sexual harassment",
       "unwanted",
       "unwelcome",
       "power imbalance",
       "boundaries",
       "stereotypes"
      ],
      "distractors": [
       "friendship",
       "exercise"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is sexual harassment?",
        "a": "Unwanted, unwelcome sexual advances, requests or offensive conduct of a sexual nature."
       },
       {
        "type": "KNOW",
        "q": "Name two root causes of sexual harassment.",
        "a": "Abuse of power imbalances, lack of respect for boundaries, poor self-control, or gender stereotypes."
       },
       {
        "type": "WHY",
        "q": "Why is a polite or joking tone no excuse?",
        "a": "If the behaviour is unwanted and unwelcome, it is still harassment."
       },
       {
        "type": "COMPARE",
        "q": "Compare 'unwanted' and 'welcome' attention.",
        "a": "Welcome attention is wanted by both people. Unwanted attention is harassment."
       },
       {
        "type": "IDENTIFY",
        "q": "Is a person who is harassed to blame?",
        "a": "No. The responsibility belongs to the person who harasses."
       },
       {
        "type": "EXPLAIN",
        "q": "A classmate keeps making unwelcome sexual comments after being told to stop. Is it harassment?",
        "a": "Yes, because it is unwanted and unwelcome sexual conduct."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Give two root causes of sexual harassment.",
       "requiredKeywords": [
        "power",
        "boundaries",
        "self-control",
        "respect"
       ],
       "distractors": [
        "friendship",
        "exercise"
       ],
       "fillSentence": [
        "Causes include abuse of",
        "___BLANK1___",
        ", lack of respect for",
        "___BLANK2___",
        "and poor",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "power",
         "choices": [
          "fame",
          "power",
          "money"
         ]
        },
        {
         "answer": "boundaries",
         "choices": [
          "boundaries",
          "rules",
          "time"
         ]
        },
        {
         "answer": "self-control",
         "choices": [
          "timing",
          "luck",
          "self-control"
         ]
        }
       ],
       "modelSentence": "Causes include abuse of power, lack of respect for boundaries and poor self-control.",
       "scrambledWords": [
        "Causes include abuse of power,",
        "lack of respect for boundaries and poor self-control."
       ],
       "modelAnswer": "Causes include abuse of power, lack of respect for boundaries and poor self-control."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is sexual harassment?",
        "requiredKeywords": [
         "unwanted",
         "unwelcome",
         "sexual"
        ],
        "distractors": [
         "welcome",
         "polite"
        ],
        "fillSentence": [
         "Sexual harassment is",
         "___BLANK1___",
         "and",
         "___BLANK2___",
         "conduct of a",
         "___BLANK3___",
         "nature."
        ],
        "blanks": [
         {
          "answer": "unwanted",
          "choices": [
           "welcome",
           "polite",
           "unwanted"
          ]
         },
         {
          "answer": "unwelcome",
          "choices": [
           "wanted",
           "unwelcome",
           "friendly"
          ]
         },
         {
          "answer": "sexual",
          "choices": [
           "sexual",
           "funny",
           "social"
          ]
         }
        ],
        "modelSentence": "Sexual harassment is unwanted and unwelcome conduct of a sexual nature.",
        "scrambledWords": [
         "Sexual harassment is unwanted and unwelcome conduct of a sexual nature."
        ],
        "modelAnswer": "Sexual harassment is unwanted and unwelcome conduct of a sexual nature."
       },
       {
        "command": "DECIDE",
        "text": "A classmate keeps making unwelcome sexual comments after being told to stop. Is this harassment? Explain.",
        "requiredKeywords": [
         "yes",
         "unwanted",
         "unwelcome"
        ],
        "distractors": [
         "no",
         "joke"
        ],
        "fillSentence": [
         "Yes, because the behaviour is",
         "___BLANK1___",
         "and",
         "___BLANK2___",
         "even after being told to stop."
        ],
        "blanks": [
         {
          "answer": "unwanted",
          "choices": [
           "wanted",
           "unwanted",
           "friendly"
          ]
         },
         {
          "answer": "unwelcome",
          "choices": [
           "welcome",
           "unwelcome",
           "polite"
          ]
         }
        ],
        "modelSentence": "Yes, because the behaviour is unwanted and unwelcome even after being told to stop.",
        "scrambledWords": [
         "Yes,",
         "because the behaviour is unwanted and unwelcome even after being told to stop."
        ],
        "modelAnswer": "Yes, because the behaviour is unwanted and unwelcome even after being told to stop."
       }
      ]
     },
     "hpe-harassment-effects": {
      "title": "Effects of Sexual Harassment",
      "emoji": "⚠️",
      "definition": "Sexual harassment can seriously harm a person's mind, safety and schoolwork.",
      "sketchPrompt": "Draw a person with four arrows pointing to them: trauma, anxiety, unsafe feelings, falling behind at school.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Trauma",
         "x": 0.2,
         "y": 0.25
        },
        {
         "label": "Anxiety",
         "x": 0.8,
         "y": 0.25
        },
        {
         "label": "Safety",
         "x": 0.2,
         "y": 0.75
        },
        {
         "label": "Schoolwork",
         "x": 0.8,
         "y": 0.75
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "psychological trauma",
       "anxiety",
       "personal safety",
       "schoolwork"
      ],
      "keywords": [
       "trauma",
       "anxiety",
       "safety",
       "schoolwork",
       "effects"
      ],
      "distractors": [
       "more homework",
       "new friends"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Name two effects of sexual harassment.",
        "a": "Psychological trauma, anxiety, loss of personal safety, or disrupted schoolwork."
       },
       {
        "type": "KNOW",
        "q": "What is meant by 'compromised personal safety'?",
        "a": "The person no longer feels or is safe."
       },
       {
        "type": "WHY",
        "q": "Why can harassment affect a student's schoolwork?",
        "a": "Stress and fear make it hard to concentrate and attend school."
       },
       {
        "type": "COMPARE",
        "q": "Compare psychological effects and academic effects.",
        "a": "Psychological: trauma and anxiety. Academic: schoolwork and grades suffer."
       },
       {
        "type": "EXPLAIN",
        "q": "A student stops going to class after being harassed. Which effect is this?",
        "a": "Academic disruption."
       },
       {
        "type": "EXPLAIN",
        "q": "Why should harassment be taken seriously?",
        "a": "It can cause deep, lasting harm to a person's mind, safety and education."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how sexual harassment can disrupt a student's education.",
       "requiredKeywords": [
        "concentrate",
        "schoolwork",
        "stress"
       ],
       "distractors": [
        "more homework",
        "new friends"
       ],
       "fillSentence": [
        "Stress and fear make it hard to",
        "___BLANK1___",
        ", so",
        "___BLANK2___",
        "suffers."
       ],
       "blanks": [
        {
         "answer": "concentrate",
         "choices": [
          "sleep",
          "concentrate",
          "relax"
         ]
        },
        {
         "answer": "schoolwork",
         "choices": [
          "music",
          "schoolwork",
          "sport"
         ]
        }
       ],
       "modelSentence": "Stress and fear make it hard to concentrate, so schoolwork suffers.",
       "scrambledWords": [
        "Stress and fear make it hard to concentrate, so schoolwork suffers."
       ],
       "modelAnswer": "Stress and fear make it hard to concentrate, so schoolwork suffers."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State two effects of sexual harassment.",
        "requiredKeywords": [
         "trauma",
         "anxiety"
        ],
        "distractors": [
         "fitness",
         "growth"
        ],
        "fillSentence": [
         "Sexual harassment can cause",
         "___BLANK1___",
         "trauma and",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "psychological",
          "choices": [
           "physical",
           "social",
           "psychological"
          ]
         },
         {
          "answer": "anxiety",
          "choices": [
           "energy",
           "happiness",
           "anxiety"
          ]
         }
        ],
        "modelSentence": "Sexual harassment can cause psychological trauma and anxiety.",
        "scrambledWords": [
         "Sexual harassment can cause psychological trauma and anxiety."
        ],
        "modelAnswer": "Sexual harassment can cause psychological trauma and anxiety."
       },
       {
        "command": "NAME",
        "text": "Name the effect on a student who feels unsafe at school after being harassed.",
        "requiredKeywords": [
         "personal safety"
        ],
        "distractors": [
         "fitness",
         "growth"
        ],
        "fillSentence": [
         "It compromises the student's",
         "___BLANK1___",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "personal",
          "choices": [
           "school",
           "public",
           "personal"
          ]
         },
         {
          "answer": "safety",
          "choices": [
           "energy",
           "safety",
           "money"
          ]
         }
        ],
        "modelSentence": "It compromises the student's personal safety.",
        "scrambledWords": [
         "It compromises the student's personal safety."
        ],
        "modelAnswer": "It compromises the student's personal safety."
       }
      ]
     },
     "hpe-harassment-prevention": {
      "title": "Prevention & Refusal Skills",
      "emoji": "🛡️",
      "definition": "To protect yourself, refuse assertively, keep clear personal boundaries, and report what happens straight away to school authorities, parents or legal guardians.",
      "sketchPrompt": "Draw three steps: SAY NO (firm, clear), KEEP BOUNDARIES, TELL SOMEONE (school, parent, guardian). Add an arrow connecting them.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Say NO",
         "x": 0.2,
         "y": 0.3
        },
        {
         "label": "Set boundaries",
         "x": 0.5,
         "y": 0.3
        },
        {
         "label": "Report",
         "x": 0.8,
         "y": 0.3
        },
        {
         "label": "Trusted adult",
         "x": 0.5,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "say a firm, clear NO",
       "set boundaries",
       "report to school / parents / guardians",
       "trusted adult"
      ],
      "keywords": [
       "assertive",
       "refusal",
       "boundaries",
       "report",
       "school authorities",
       "parents",
       "trusted adult"
      ],
      "distractors": [
       "hide",
       "wait"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is assertive refusal?",
        "a": "Speaking up straight away with a firm, clear 'No'."
       },
       {
        "type": "KNOW",
        "q": "What is boundary setting?",
        "a": "Keeping clear personal and body boundaries."
       },
       {
        "type": "KNOW",
        "q": "Who should you report sexual harassment to?",
        "a": "School authorities, parents or legal guardians."
       },
       {
        "type": "WHY",
        "q": "Why should you report straight away?",
        "a": "So adults can protect you and stop it happening again."
       },
       {
        "type": "COMPARE",
        "q": "Compare refusing and reporting.",
        "a": "Refusing is saying no to the person. Reporting is telling a trusted adult or the school."
       },
       {
        "type": "EXPLAIN",
        "q": "Someone makes unwelcome sexual comments. Give three steps.",
        "a": "Say a firm 'No', keep your boundaries, and report it to a trusted adult or the school."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why a person who is harassed should report it straight away.",
       "requiredKeywords": [
        "report",
        "adults",
        "protect"
       ],
       "distractors": [
        "hide",
        "wait"
       ],
       "fillSentence": [
        "Reporting lets trusted",
        "___BLANK1___",
        "___BLANK2___",
        "you and stop it happening again."
       ],
       "blanks": [
        {
         "answer": "adults",
         "choices": [
          "friends",
          "adults",
          "pets"
         ]
        },
        {
         "answer": "protect",
         "choices": [
          "blame",
          "ignore",
          "protect"
         ]
        }
       ],
       "modelSentence": "Reporting lets trusted adults protect you and stop it happening again.",
       "scrambledWords": [
        "Reporting lets trusted adults protect you and stop it happening again."
       ],
       "modelAnswer": "Reporting lets trusted adults protect you and stop it happening again."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State three skills that help protect you from sexual harassment.",
        "requiredKeywords": [
         "assertive",
         "refusal",
         "boundaries",
         "report"
        ],
        "distractors": [
         "ignore",
         "hide"
        ],
        "fillSentence": [
         "Use an",
         "___BLANK1___",
         "refusal, set clear",
         "___BLANK2___",
         "and",
         "___BLANK3___",
         "it quickly."
        ],
        "blanks": [
         {
          "answer": "assertive",
          "choices": [
           "angry",
           "hidden",
           "assertive"
          ]
         },
         {
          "answer": "boundaries",
          "choices": [
           "boundaries",
           "jokes",
           "rules"
          ]
         },
         {
          "answer": "report",
          "choices": [
           "report",
           "hide",
           "forget"
          ]
         }
        ],
        "modelSentence": "Use an assertive refusal, set clear boundaries and report it quickly.",
        "scrambledWords": [
         "Use an assertive refusal, set clear boundaries and report it quickly."
        ],
        "modelAnswer": "Use an assertive refusal, set clear boundaries and report it quickly."
       },
       {
        "command": "SUGGEST",
        "text": "A student receives unwelcome sexual comments. Suggest what the student should do.",
        "requiredKeywords": [
         "No",
         "boundaries",
         "report"
        ],
        "distractors": [
         "laugh",
         "hide"
        ],
        "fillSentence": [
         "Say a firm",
         "___BLANK1___",
         ", keep your",
         "___BLANK2___",
         "and",
         "___BLANK3___",
         "it to a trusted adult."
        ],
        "blanks": [
         {
          "answer": "No",
          "choices": [
           "Maybe",
           "No",
           "Yes"
          ]
         },
         {
          "answer": "boundaries",
          "choices": [
           "boundaries",
           "secrets",
           "plans"
          ]
         },
         {
          "answer": "report",
          "choices": [
           "report",
           "hide",
           "delete"
          ]
         }
        ],
        "modelSentence": "Say a firm No, keep your boundaries and report it to a trusted adult.",
        "scrambledWords": [
         "Say a firm No,",
         "keep your boundaries and report it to a trusted adult."
        ],
        "modelAnswer": "Say a firm No, keep your boundaries and report it to a trusted adult."
       }
      ]
     }
    }
   },
   "ch5-nutrition": {
    "label": "Chapter 5: Nutrition for Teenagers",
    "concepts": {
     "hpe-dietary-guidelines": {
      "title": "Dietary Guidelines for Teenagers",
      "emoji": "🍽️",
      "definition": "Dietary guidelines are advice on what to eat. Teenagers should eat balanced meals from all the food groups to fuel their fast growth, choosing foods suitable for their age.",
      "sketchPrompt": "Draw a plate with all the food groups and write 'fuel for growth' above it.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "All food groups",
         "x": 0.2,
         "y": 0.4
        },
        {
         "label": "Balanced meal",
         "x": 0.5,
         "y": 0.4
        },
        {
         "label": "Fuel for growth",
         "x": 0.8,
         "y": 0.4
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "all food groups",
       "balanced meal",
       "fuel for growth"
      ],
      "keywords": [
       "dietary guidelines",
       "balanced meals",
       "food groups",
       "growth",
       "nutrients"
      ],
      "distractors": [
       "energy only",
       "weight"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What should teenagers eat according to dietary guidelines?",
        "a": "Balanced meals from all the food groups."
       },
       {
        "type": "KNOW",
        "q": "Why do teenagers need a lot of nutritious food?",
        "a": "To fuel their fast growth spurts."
       },
       {
        "type": "WHY",
        "q": "Why eat from all food groups?",
        "a": "Each group gives different nutrients the body needs."
       },
       {
        "type": "COMPARE",
        "q": "Compare a balanced meal and a meal with only one food group.",
        "a": "A balanced meal gives many nutrients. A one-group meal misses nutrients."
       },
       {
        "type": "EXPLAIN",
        "q": "What are food-based dietary guidelines?",
        "a": "Advice on which foods to eat for good health."
       },
       {
        "type": "EXPLAIN",
        "q": "A teenager only eats chips. Is this a balanced meal?",
        "a": "No. It does not include all the food groups."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why teenagers need balanced meals.",
       "requiredKeywords": [
        "growth",
        "nutrients",
        "fuel"
       ],
       "distractors": [
        "energy only",
        "weight"
       ],
       "fillSentence": [
        "Balanced meals give the",
        "___BLANK1___",
        "needed to",
        "___BLANK2___",
        "rapid growth."
       ],
       "blanks": [
        {
         "answer": "nutrients",
         "choices": [
          "sugar",
          "nutrients",
          "colours"
         ]
        },
        {
         "answer": "fuel",
         "choices": [
          "slow",
          "fuel",
          "stop"
         ]
        }
       ],
       "modelSentence": "Balanced meals give the nutrients needed to fuel rapid growth.",
       "scrambledWords": [
        "Balanced meals give the nutrients needed to fuel rapid growth."
       ],
       "modelAnswer": "Balanced meals give the nutrients needed to fuel rapid growth."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "What kind of meals should teenagers eat?",
        "requiredKeywords": [
         "balanced",
         "food groups"
        ],
        "distractors": [
         "fast food",
         "snacks"
        ],
        "fillSentence": [
         "Teenagers should eat",
         "___BLANK1___",
         "meals from all the",
         "___BLANK2___",
         "groups."
        ],
        "blanks": [
         {
          "answer": "balanced",
          "choices": [
           "sweet",
           "balanced",
           "salty"
          ]
         },
         {
          "answer": "food",
          "choices": [
           "age",
           "colour",
           "food"
          ]
         }
        ],
        "modelSentence": "Teenagers should eat balanced meals from all the food groups.",
        "scrambledWords": [
         "Teenagers should eat balanced meals from all the food groups."
        ],
        "modelAnswer": "Teenagers should eat balanced meals from all the food groups."
       },
       {
        "command": "DECIDE",
        "text": "A teenager eats only chips every day. Is the diet balanced? Explain.",
        "requiredKeywords": [
         "not balanced",
         "food groups"
        ],
        "distractors": [
         "balanced",
         "healthy"
        ],
        "fillSentence": [
         "It is",
         "___BLANK1___",
         "balanced because it does not include all the food",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "not",
          "choices": [
           "fully",
           "not",
           "very"
          ]
         },
         {
          "answer": "groups",
          "choices": [
           "tastes",
           "groups",
           "prices"
          ]
         }
        ],
        "modelSentence": "It is not balanced because it does not include all the food groups.",
        "scrambledWords": [
         "It is not balanced because it does not include all the food groups."
        ],
        "modelAnswer": "It is not balanced because it does not include all the food groups."
       }
      ]
     },
     "hpe-healthy-eating": {
      "title": "Healthy Eating Habits",
      "emoji": "💧",
      "definition": "Healthy eating habits for teenagers: eat fewer ultra-processed foods, keep regular mealtimes and drink enough water.",
      "sketchPrompt": "Draw a daily routine strip: breakfast, lunch, dinner at regular times, with a water bottle beside each, and a red cross over fast food and sweets.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Regular meals",
         "x": 0.2,
         "y": 0.4
        },
        {
         "label": "Water",
         "x": 0.5,
         "y": 0.4
        },
        {
         "label": "Fewer UPFs",
         "x": 0.8,
         "y": 0.4
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "regular meals",
       "water bottle",
       "fewer ultra-processed foods"
      ],
      "keywords": [
       "ultra-processed",
       "regular meals",
       "hydration",
       "water",
       "healthy eating"
      ],
      "distractors": [
       "more fibre",
       "healthy"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Name three healthy eating habits.",
        "a": "Eat fewer ultra-processed foods, keep regular mealtimes and stay hydrated."
       },
       {
        "type": "KNOW",
        "q": "What does 'hydrated' mean?",
        "a": "Having enough water in the body."
       },
       {
        "type": "WHY",
        "q": "Why limit ultra-processed foods?",
        "a": "They are low in fibre and linked to health problems."
       },
       {
        "type": "COMPARE",
        "q": "Compare regular meals with skipping meals.",
        "a": "Regular meals give steady energy. Skipping meals is not a healthy habit."
       },
       {
        "type": "EXPLAIN",
        "q": "A teenager drinks sugary drinks all day and no water. What should change?",
        "a": "Drink more water and cut down on sugary, processed foods."
       },
       {
        "type": "EXPLAIN",
        "q": "Why drink enough water?",
        "a": "The body needs water for chemical reactions and transport."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why teenagers should limit ultra-processed foods.",
       "requiredKeywords": [
        "low in fibre",
        "health problems"
       ],
       "distractors": [
        "more fibre",
        "healthy"
       ],
       "fillSentence": [
        "They are",
        "___BLANK1___",
        "in fibre and linked to",
        "___BLANK2___",
        "problems."
       ],
       "blanks": [
        {
         "answer": "low",
         "choices": [
          "high",
          "low",
          "rich"
         ]
        },
        {
         "answer": "health",
         "choices": [
          "school",
          "health",
          "money"
         ]
        }
       ],
       "modelSentence": "They are low in fibre and linked to health problems.",
       "scrambledWords": [
        "They are low in fibre and linked to health problems."
       ],
       "modelAnswer": "They are low in fibre and linked to health problems."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State three healthy eating habits.",
        "requiredKeywords": [
         "ultra-processed",
         "regular",
         "water"
        ],
        "distractors": [
         "skip meals",
         "sweets"
        ],
        "fillSentence": [
         "Eat fewer",
         "___BLANK1___",
         "foods, keep",
         "___BLANK2___",
         "meals and drink enough",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "ultra-processed",
          "choices": [
           "fresh",
           "natural",
           "ultra-processed"
          ]
         },
         {
          "answer": "regular",
          "choices": [
           "regular",
           "few",
           "late"
          ]
         },
         {
          "answer": "water",
          "choices": [
           "soda",
           "sugar",
           "water"
          ]
         }
        ],
        "modelSentence": "Eat fewer ultra-processed foods, keep regular meals and drink enough water.",
        "scrambledWords": [
         "Eat fewer ultra-processed foods, keep regular meals and drink enough water."
        ],
        "modelAnswer": "Eat fewer ultra-processed foods, keep regular meals and drink enough water."
       },
       {
        "command": "SUGGEST",
        "text": "A teenager skips breakfast and drinks only soda. Suggest two changes.",
        "requiredKeywords": [
         "regular meals",
         "water"
        ],
        "distractors": [
         "skip",
         "soda"
        ],
        "fillSentence": [
         "Eat",
         "___BLANK1___",
         "meals and drink",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "regular",
          "choices": [
           "regular",
           "fewer",
           "late"
          ]
         },
         {
          "answer": "water",
          "choices": [
           "soda",
           "water",
           "juice"
          ]
         }
        ],
        "modelSentence": "Eat regular meals and drink water.",
        "scrambledWords": [
         "Eat regular meals and drink water."
        ],
        "modelAnswer": "Eat regular meals and drink water."
       }
      ]
     },
     "hpe-nutrition-problems": {
      "title": "Nutrition-Related Health Problems",
      "emoji": "🩺",
      "definition": "Poor nutrition can cause problems for teenagers: malnutrition, iron-deficiency anaemia, adolescent obesity and eating disorders. Anyone worried about these should talk to a trusted adult or a doctor.",
      "sketchPrompt": "Draw four boxes, one for each problem, with a one-word clue in each (nutrients, iron, weight, help).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Malnutrition",
         "x": 0.2,
         "y": 0.25
        },
        {
         "label": "Anaemia",
         "x": 0.8,
         "y": 0.25
        },
        {
         "label": "Obesity",
         "x": 0.2,
         "y": 0.75
        },
        {
         "label": "Eating disorders",
         "x": 0.8,
         "y": 0.75
        }
       ],
       "arrows": []
      },
      "sketchChecklist": [
       "malnutrition",
       "iron-deficiency anaemia",
       "adolescent obesity",
       "eating disorders"
      ],
      "keywords": [
       "malnutrition",
       "iron-deficiency anaemia",
       "obesity",
       "eating disorders",
       "doctor",
       "trusted adult"
      ],
      "distractors": [
       "hide",
       "ignore"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Name four nutrition-related problems in teenagers.",
        "a": "Malnutrition, iron-deficiency anaemia, adolescent obesity and eating disorders."
       },
       {
        "type": "KNOW",
        "q": "What is malnutrition?",
        "a": "Not getting the right balance of nutrients."
       },
       {
        "type": "KNOW",
        "q": "What causes iron-deficiency anaemia?",
        "a": "Too little iron in the body."
       },
       {
        "type": "WHY",
        "q": "Why should a teenager talk to a doctor about nutrition worries?",
        "a": "A doctor can give safe, correct advice and treatment."
       },
       {
        "type": "COMPARE",
        "q": "Which problems come from missing nutrients and which relate to weight?",
        "a": "Malnutrition and anaemia: missing nutrients. Obesity: too much body fat. Eating disorders: an unhealthy relationship with food that needs professional help."
       },
       {
        "type": "EXPLAIN",
        "q": "A teenager is always tired and pale. Which nutrition problem might this be, and what should they do?",
        "a": "Possibly iron-deficiency anaemia. They should see a doctor."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain what to do if a teenager is worried about a nutrition problem.",
       "requiredKeywords": [
        "trusted adult",
        "doctor"
       ],
       "distractors": [
        "hide",
        "ignore"
       ],
       "fillSentence": [
        "They should talk to a",
        "___BLANK1___",
        "adult or a",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "trusted",
         "choices": [
          "stranger",
          "trusted",
          "random"
         ]
        },
        {
         "answer": "doctor",
         "choices": [
          "friend",
          "coach",
          "doctor"
         ]
        }
       ],
       "modelSentence": "They should talk to a trusted adult or a doctor.",
       "scrambledWords": [
        "They should talk to a trusted adult or a doctor."
       ],
       "modelAnswer": "They should talk to a trusted adult or a doctor."
      },
      "extraQuestions": [
       {
        "command": "NAME",
        "text": "Name four nutrition-related health problems in teenagers.",
        "requiredKeywords": [
         "malnutrition",
         "anaemia",
         "obesity",
         "eating disorders"
        ],
        "distractors": [
         "diabetes only",
         "cold"
        ],
        "fillSentence": [
         "They include",
         "___BLANK1___",
         ", iron-deficiency",
         "___BLANK2___",
         ", adolescent obesity and eating",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "malnutrition",
          "choices": [
           "malnutrition",
           "minerals",
           "vitamins"
          ]
         },
         {
          "answer": "anaemia",
          "choices": [
           "energy",
           "fitness",
           "anaemia"
          ]
         },
         {
          "answer": "disorders",
          "choices": [
           "habits",
           "disorders",
           "plans"
          ]
         }
        ],
        "modelSentence": "They include malnutrition, iron-deficiency anaemia, adolescent obesity and eating disorders.",
        "scrambledWords": [
         "They include malnutrition, iron-deficiency anaemia, adolescent obesity and eating disorders."
        ],
        "modelAnswer": "They include malnutrition, iron-deficiency anaemia, adolescent obesity and eating disorders."
       },
       {
        "command": "IDENTIFY",
        "text": "Which problem is caused by too little iron?",
        "requiredKeywords": [
         "iron-deficiency anaemia"
        ],
        "distractors": [
         "obesity",
         "malnutrition"
        ],
        "fillSentence": [
         "Too little iron causes",
         "___BLANK1___",
         "anaemia."
        ],
        "blanks": [
         {
          "answer": "iron-deficiency",
          "choices": [
           "vitamin-deficiency",
           "iron-deficiency",
           "calcium-deficiency"
          ]
         }
        ],
        "modelSentence": "Too little iron causes iron-deficiency anaemia.",
        "scrambledWords": [
         "Too little iron causes iron-deficiency anaemia."
        ],
        "modelAnswer": "Too little iron causes iron-deficiency anaemia."
       }
      ]
     }
    }
   }
  }
 },
 "english": {
  "label": "English",
  "emoji": "📝",
  "topics": {
   "ch3-city-conditionals": {
    "label": "Chapter 3.1 and 3.3: My City, Town or Country?",
    "concepts": {
     "eng-prepositions-end": {
      "title": "Prepositions at the End of a Clause",
      "emoji": "🔚",
      "definition": "In spoken English it sounds very formal to say 'There are benches on which you can sit.' It is more common to put the preposition (here, on) at the END of the clause: 'There are benches (that) you can sit on.' You could also say 'There are benches to sit on.' Timor uses this structure when he says 'There are restaurants with a wide range of food to choose from.' Examples to complete: someone I could play WITH, things for people to complain ABOUT, places to relax IN, someone she can talk TO.",
      "sketchPrompt": "Draw a bench. On one side write the formal sentence, on the other the spoken sentence. Circle the preposition 'on' in both and draw an arrow showing where it moves.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Formal: on which you can sit",
         "x": 0.25,
         "y": 0.2
        },
        {
         "label": "Spoken: you can sit on",
         "x": 0.75,
         "y": 0.2
        },
        {
         "label": "Bench",
         "x": 0.5,
         "y": 0.6
        },
        {
         "label": "Preposition moves to the end",
         "x": 0.5,
         "y": 0.88
        }
       ],
       "arrows": [
        [
         0,
         1
        ]
       ]
      },
      "sketchChecklist": [
       "bench drawn",
       "formal sentence",
       "spoken sentence",
       "preposition circled"
      ],
      "keywords": [
       "preposition",
       "clause",
       "formal",
       "spoken",
       "end",
       "sit on"
      ],
      "distractors": [
       "conditional",
       "poem"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Where do we often put the preposition in spoken English?",
        "a": "At the end of the clause: 'There are benches (that) you can sit on.'"
       },
       {
        "type": "COMPARE",
        "q": "Compare: 'benches on which you can sit' and 'benches you can sit on'.",
        "a": "The first is very formal. The second is more common in spoken English."
       },
       {
        "type": "IDENTIFY",
        "q": "Which word is the preposition in 'There are benches to sit on'?",
        "a": "'on'. It comes at the end of the clause."
       },
       {
        "type": "IDENTIFY",
        "q": "Complete: There was always someone I could play ___ .",
        "a": "with: There was always someone I could play with."
       },
       {
        "type": "IDENTIFY",
        "q": "Complete: There are plenty of things for people to complain ___ .",
        "a": "about: There are plenty of things for people to complain about."
       },
       {
        "type": "IDENTIFY",
        "q": "Complete: There's always someone she can talk ___ .",
        "a": "to: There's always someone she can talk to."
       }
      ],
      "question": {
       "command": "REWRITE",
       "text": "Rewrite the formal sentence in a more common spoken way: 'There are benches on which you can sit.'",
       "requiredKeywords": [
        "sit on"
       ],
       "distractors": [
        "conditional",
        "poem"
       ],
       "fillSentence": [
        "There are benches (that) you can sit",
        "___BLANK1___",
        "."
       ],
       "blanks": [
        {
         "answer": "on",
         "choices": [
          "which",
          "on",
          "at"
         ]
        }
       ],
       "modelSentence": "There are benches (that) you can sit on.",
       "scrambledWords": [
        "There are benches",
        "(that) you can sit on."
       ],
       "modelAnswer": "There are benches (that) you can sit on."
      },
      "extraQuestions": [
       {
        "command": "COMPLETE",
        "text": "Complete: There aren't enough parks and places to relax ___ .",
        "requiredKeywords": [
         "relax in"
        ],
        "distractors": [
         "conditional",
         "poem"
        ],
        "fillSentence": [
         "There aren't enough parks and places to relax",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "in",
          "choices": [
           "with",
           "in",
           "about"
          ]
         }
        ],
        "modelSentence": "There aren't enough parks and places to relax in.",
        "scrambledWords": [
         "There aren't enough parks and places to relax in."
        ],
        "modelAnswer": "There aren't enough parks and places to relax in."
       },
       {
        "command": "COMPLETE",
        "text": "Complete: There's always someone she can talk ___ .",
        "requiredKeywords": [
         "talk to"
        ],
        "distractors": [
         "conditional",
         "poem"
        ],
        "fillSentence": [
         "There's always someone she can talk",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "to",
          "choices": [
           "at",
           "about",
           "to"
          ]
         }
        ],
        "modelSentence": "There's always someone she can talk to.",
        "scrambledWords": [
         "There's always someone she can talk to."
        ],
        "modelAnswer": "There's always someone she can talk to."
       },
       {
        "command": "COMPLETE",
        "text": "Complete: There was always someone I could play ___ .",
        "requiredKeywords": [
         "play with"
        ],
        "distractors": [
         "conditional",
         "poem"
        ],
        "fillSentence": [
         "There was always someone I could play",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "with",
          "choices": [
           "with",
           "in",
           "on"
          ]
         }
        ],
        "modelSentence": "There was always someone I could play with.",
        "scrambledWords": [
         "There was always someone I could play with."
        ],
        "modelAnswer": "There was always someone I could play with."
       }
      ]
     },
     "eng-vocab-city": {
      "title": "Describing My Town or City",
      "emoji": "🏙️",
      "definition": "To describe your own town or city, say what is good about it and what could be improved. Good things: 'There are restaurants with a wide range of food to choose from.' 'There are shops and things you need.' Useful phrases: plenty of (a lot), a wide range of (many kinds), not enough (too little). Problems of a big city from the lesson: more traffic, more pollution, more noise and more crime. 'There aren't enough parks and places to relax in.' Nisha says a city with lots of parks and green spaces, like Singapore, gives 'the best of both worlds'.",
      "sketchPrompt": "Draw a map of a town with two sides: 'Good' (restaurants, parks) and 'Could be improved' (traffic, noise). Label one problem and one good thing.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Good: restaurants, parks",
         "x": 0.25,
         "y": 0.25
        },
        {
         "label": "Could improve: traffic, noise",
         "x": 0.75,
         "y": 0.25
        },
        {
         "label": "My town",
         "x": 0.5,
         "y": 0.6
        },
        {
         "label": "plenty of / not enough",
         "x": 0.5,
         "y": 0.88
        }
       ],
       "arrows": [
        [
         2,
         0
        ],
        [
         2,
         1
        ]
       ]
      },
      "sketchChecklist": [
       "a good thing labelled",
       "a problem labelled",
       "phrase plenty of or not enough"
      ],
      "keywords": [
       "plenty of",
       "a wide range of",
       "not enough",
       "traffic",
       "pollution",
       "noise",
       "crime",
       "green spaces"
      ],
      "distractors": [
       "stanza",
       "metaphor"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Name four problems of a big city from the lesson.",
        "a": "More traffic, more pollution, more noise and more crime."
       },
       {
        "type": "KNOW",
        "q": "What does 'a wide range of food' mean?",
        "a": "Many different kinds of food."
       },
       {
        "type": "IDENTIFY",
        "q": "Which phrase says there is too little of something?",
        "a": "'There aren't enough ...', for example: There aren't enough parks."
       },
       {
        "type": "IDENTIFY",
        "q": "Which phrase says there is a lot of something?",
        "a": "'plenty of', for example: plenty of restaurants."
       },
       {
        "type": "EXPLAIN",
        "q": "What two things do you talk about when you describe your own town?",
        "a": "What is good about it and what could be improved."
       },
       {
        "type": "KNOW",
        "q": "What gives Nisha 'the best of both worlds'?",
        "a": "A city with lots of parks and green spaces, like Singapore."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe one good thing and one thing that could be improved in a town or city.",
       "requiredKeywords": [
        "good",
        "improved"
       ],
       "distractors": [
        "conditional",
        "poem"
       ],
       "fillSentence": [
        "One good thing is that there are",
        "___BLANK1___",
        "of restaurants, but the town could be improved because there aren't",
        "___BLANK2___",
        "parks."
       ],
       "blanks": [
        {
         "answer": "plenty",
         "choices": [
          "enough",
          "plenty",
          "little"
         ]
        },
        {
         "answer": "enough",
         "choices": [
          "plenty",
          "range",
          "enough"
         ]
        }
       ],
       "modelSentence": "One good thing is that there are plenty of restaurants, but the town could be improved because there aren't enough parks.",
       "scrambledWords": [
        "One good thing is that there are plenty of restaurants,",
        "but the town could be improved because there aren't enough parks."
       ],
       "modelAnswer": "One good thing is that there are plenty of restaurants, but the town could be improved because there aren't enough parks."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State two problems of living in a big city.",
        "requiredKeywords": [
         "traffic",
         "pollution"
        ],
        "distractors": [
         "conditional",
         "poem"
        ],
        "fillSentence": [
         "Two problems are more",
         "___BLANK1___",
         "and more",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "traffic",
          "choices": [
           "freedom",
           "traffic",
           "lakes"
          ]
         },
         {
          "answer": "pollution",
          "choices": [
           "picnics",
           "buses",
           "pollution"
          ]
         }
        ],
        "modelSentence": "Two problems are more traffic and more pollution.",
        "scrambledWords": [
         "Two problems are more traffic and more pollution."
        ],
        "modelAnswer": "Two problems are more traffic and more pollution."
       },
       {
        "command": "COMPLETE",
        "text": "Complete: There are restaurants with a wide ___ of food to choose from.",
        "requiredKeywords": [
         "range"
        ],
        "distractors": [
         "conditional",
         "poem"
        ],
        "fillSentence": [
         "There are restaurants with a wide",
         "___BLANK1___",
         "of food to choose from."
        ],
        "blanks": [
         {
          "answer": "range",
          "choices": [
           "rate",
           "range",
           "road"
          ]
         }
        ],
        "modelSentence": "There are restaurants with a wide range of food to choose from.",
        "scrambledWords": [
         "There are restaurants with a wide range of food to choose from."
        ],
        "modelAnswer": "There are restaurants with a wide range of food to choose from."
       }
      ]
     },
     "eng-opinions": {
      "title": "Country or City? Opinions",
      "emoji": "🌾",
      "definition": "In lesson 3.3 six students give opinions. COUNTRY: Tasha loves the freedom (bike rides, swimming in the lake, picnics) but there aren't many buses. Mansur lives on a farm, loves the outdoor life and helping his parents, but lives far from his friends. CITY: Emine prefers the city because there is nothing to do for people her age in the country. Kaher says the city is busy (traffic, pollution, noise, crime) but liked the small village better. BOTH: Adil likes the shops and buses in the city and the peace and quiet of the countryside for holidays. Nisha is 'in two minds': she would like the quiet but there is nothing to do. Useful phrases: 'a fish out of water' (uncomfortable in a strange place), 'in two minds' (cannot decide), 'the best of both worlds'.",
      "sketchPrompt": "Draw two columns, Country and City. In each, write one advantage and one disadvantage.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Country +: freedom, bikes",
         "x": 0.25,
         "y": 0.25
        },
        {
         "label": "Country -: few buses",
         "x": 0.25,
         "y": 0.75
        },
        {
         "label": "City +: shops, buses",
         "x": 0.75,
         "y": 0.25
        },
        {
         "label": "City -: traffic, noise",
         "x": 0.75,
         "y": 0.75
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "country advantage",
       "country disadvantage",
       "city advantage",
       "city disadvantage"
      ],
      "keywords": [
       "advantage",
       "disadvantage",
       "freedom",
       "traffic",
       "pollution",
       "in two minds",
       "best of both worlds"
      ],
      "distractors": [
       "stanza",
       "metaphor"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What does Tasha love about the country, and what is her problem?",
        "a": "She loves the freedom (bike rides, swimming in the lake, picnics). The problem is there aren't many buses."
       },
       {
        "type": "KNOW",
        "q": "Why does Emine prefer the city?",
        "a": "There is nothing to do for people her age in the country. It is quite boring."
       },
       {
        "type": "KNOW",
        "q": "Why does Mansur like living on the farm?",
        "a": "He loves the outdoor life and enjoys giving his parents a hand on the farm. But he lives far from his friends."
       },
       {
        "type": "EXPLAIN",
        "q": "What does Nisha mean by 'I'm in two minds'?",
        "a": "She cannot decide. She would like the quiet of the country but there is nothing to do."
       },
       {
        "type": "EXPLAIN",
        "q": "What does 'like a fish out of water' mean?",
        "a": "Feeling uncomfortable because you are in a place that feels strange to you."
       },
       {
        "type": "WHY",
        "q": "Why would Adil not want to live in the countryside all the time?",
        "a": "His parents' jobs are in the city, so it would not be good for them."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain one advantage and one disadvantage of living in the country.",
       "requiredKeywords": [
        "advantage",
        "disadvantage"
       ],
       "distractors": [
        "conditional",
        "poem"
       ],
       "fillSentence": [
        "One advantage of living in the country is the",
        "___BLANK1___",
        ", for example you can go on bike rides. One disadvantage is that there aren't many",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "freedom",
         "choices": [
          "traffic",
          "freedom",
          "pollution"
         ]
        },
        {
         "answer": "buses",
         "choices": [
          "pollution",
          "traffic",
          "buses"
         ]
        }
       ],
       "modelSentence": "One advantage of living in the country is the freedom, for example you can go on bike rides. One disadvantage is that there aren't many buses.",
       "scrambledWords": [
        "One advantage of living in the country is the freedom,",
        "for example you can go on bike rides.",
        "One disadvantage is that there aren't many buses."
       ],
       "modelAnswer": "One advantage of living in the country is the freedom, for example you can go on bike rides. One disadvantage is that there aren't many buses."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain why Emine would prefer to live in a city.",
        "requiredKeywords": [
         "nothing",
         "boring"
        ],
        "distractors": [
         "conditional",
         "poem"
        ],
        "fillSentence": [
         "In the country there is",
         "___BLANK1___",
         "to do for people her age, so it is",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "nothing",
          "choices": [
           "plenty",
           "nothing",
           "enough"
          ]
         },
         {
          "answer": "boring",
          "choices": [
           "quiet",
           "boring",
           "crowded"
          ]
         }
        ],
        "modelSentence": "In the country there is nothing to do for people her age, so it is boring.",
        "scrambledWords": [
         "In the country there is nothing to do for people her age, so it is boring."
        ],
        "modelAnswer": "In the country there is nothing to do for people her age, so it is boring."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain what 'in two minds' means.",
        "requiredKeywords": [
         "decide"
        ],
        "distractors": [
         "conditional",
         "poem"
        ],
        "fillSentence": [
         "If you are in two minds, you cannot",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "decide",
          "choices": [
           "decide",
           "sleep",
           "remember"
          ]
         }
        ],
        "modelSentence": "If you are in two minds, you cannot decide.",
        "scrambledWords": [
         "If you are in two minds, you cannot decide."
        ],
        "modelAnswer": "If you are in two minds, you cannot decide."
       }
      ]
     },
     "eng-second-conditional": {
      "title": "The Second Conditional",
      "emoji": "🤔",
      "definition": "We use the second conditional for imaginary or unlikely situations. Form: If + past simple, would (or could) + base verb. Examples from the lessons: 'If I lived in the city, I'd be like a fish out of water.' 'If we had solar panels, we would have more energy-efficient buildings.' 'If we had a basketball court and a football pitch, we could do more outdoor sports.' The if-clause can come second: 'I'd prefer to live in the city if I had the choice.'",
      "sketchPrompt": "Draw two boxes: IF + past simple, and WOULD + base verb. Add an arrow between them and the solar panel example under the boxes.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "If + past simple",
         "x": 0.25,
         "y": 0.3
        },
        {
         "label": "would + base verb",
         "x": 0.75,
         "y": 0.3
        },
        {
         "label": "If we had solar panels, we would...",
         "x": 0.5,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         1
        ]
       ]
      },
      "sketchChecklist": [
       "two boxes",
       "arrow",
       "example sentence"
      ],
      "keywords": [
       "second conditional",
       "if",
       "past simple",
       "would",
       "base verb",
       "imaginary"
      ],
      "distractors": [
       "past perfect",
       "future"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is the form of the second conditional?",
        "a": "If + past simple, would + base verb."
       },
       {
        "type": "KNOW",
        "q": "When do we use the second conditional?",
        "a": "For imaginary or unlikely situations."
       },
       {
        "type": "IDENTIFY",
        "q": "Which verb form follows 'if' in 'If we had solar panels, we would have more energy-efficient buildings'?",
        "a": "The past simple: had."
       },
       {
        "type": "EXPLAIN",
        "q": "Complete: If I (live) in the city, I (be) like a fish out of water.",
        "a": "If I lived in the city, I would be like a fish out of water."
       },
       {
        "type": "COMPARE",
        "q": "Must the if-clause come first?",
        "a": "No. 'I'd prefer to live in the city if I had the choice' has the if-clause second."
       },
       {
        "type": "EXPLAIN",
        "q": "Complete: If we (have) a basketball court, we (can) do more outdoor sports.",
        "a": "If we had a basketball court, we could do more outdoor sports."
       }
      ],
      "question": {
       "command": "COMPLETE",
       "text": "Complete the second conditional: If we ___ (have) a basketball court, we ___ (play) more basketball.",
       "requiredKeywords": [
        "had",
        "would"
       ],
       "distractors": [
        "past perfect",
        "future"
       ],
       "fillSentence": [
        "If we",
        "___BLANK1___",
        "a basketball court, we",
        "___BLANK2___",
        "play more basketball."
       ],
       "blanks": [
        {
         "answer": "had",
         "choices": [
          "have",
          "had",
          "would have"
         ]
        },
        {
         "answer": "would",
         "choices": [
          "will",
          "would",
          "had"
         ]
        }
       ],
       "modelSentence": "If we had a basketball court, we would play more basketball.",
       "scrambledWords": [
        "If we had a basketball court,",
        "we would play more basketball."
       ],
       "modelAnswer": "If we had a basketball court, we would play more basketball."
      },
      "extraQuestions": [
       {
        "command": "COMPLETE",
        "text": "Complete: I ___ (prefer) to live in the city if I ___ (have) the choice.",
        "requiredKeywords": [
         "would prefer",
         "had"
        ],
        "distractors": [
         "past perfect",
         "future"
        ],
        "fillSentence": [
         "I",
         "___BLANK1___",
         "prefer to live in the city if I",
         "___BLANK2___",
         "the choice."
        ],
        "blanks": [
         {
          "answer": "would",
          "choices": [
           "will",
           "would",
           "had"
          ]
         },
         {
          "answer": "had",
          "choices": [
           "have",
           "had",
           "would have"
          ]
         }
        ],
        "modelSentence": "I would prefer to live in the city if I had the choice.",
        "scrambledWords": [
         "I would prefer to live in the city if I had the choice."
        ],
        "modelAnswer": "I would prefer to live in the city if I had the choice."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain when we use the second conditional.",
        "requiredKeywords": [
         "imaginary"
        ],
        "distractors": [
         "past perfect",
         "future"
        ],
        "fillSentence": [
         "We use the second conditional for",
         "___BLANK1___",
         "or unlikely situations."
        ],
        "blanks": [
         {
          "answer": "imaginary",
          "choices": [
           "real",
           "imaginary",
           "past"
          ]
         }
        ],
        "modelSentence": "We use the second conditional for imaginary or unlikely situations.",
        "scrambledWords": [
         "We use the second conditional for imaginary or unlikely situations."
        ],
        "modelAnswer": "We use the second conditional for imaginary or unlikely situations."
       }
      ]
     },
     "eng-unless": {
      "title": "Unless in Conditionals",
      "emoji": "🚫",
      "definition": "'Unless' means 'if ... not'. From lesson 3.3: 'Perhaps I wouldn't stay here unless I had a car.' (= I wouldn't stay if I didn't have a car.) 'I wouldn't want to live in a city, unless it was somewhere like Singapore.' Pattern: would(n't) + base verb, unless + past simple. Unless already means 'if not', so the verb after unless is positive: unless I had a car, NOT unless I didn't have a car.",
      "sketchPrompt": "Draw a car. Write 'I wouldn't stay here' on one side and 'unless I had a car' on the other, with 'unless = if ... not' in the middle.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "unless = if ... not",
         "x": 0.5,
         "y": 0.2
        },
        {
         "label": "I wouldn't stay here",
         "x": 0.25,
         "y": 0.6
        },
        {
         "label": "unless I had a car",
         "x": 0.75,
         "y": 0.6
        }
       ],
       "arrows": [
        [
         1,
         2
        ],
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "car drawn",
       "both parts of the sentence",
       "unless = if not"
      ],
      "keywords": [
       "unless",
       "if not",
       "would",
       "past simple",
       "wouldn't"
      ],
      "distractors": [
       "past perfect",
       "future"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What does 'unless' mean?",
        "a": "'If ... not'."
       },
       {
        "type": "EXPLAIN",
        "q": "Say in other words: I wouldn't stay here unless I had a car.",
        "a": "I wouldn't stay here if I didn't have a car."
       },
       {
        "type": "IDENTIFY",
        "q": "Which verb form follows 'unless' in the second conditional?",
        "a": "The past simple: unless I had a car."
       },
       {
        "type": "IDENTIFY",
        "q": "Which is correct: 'unless I had a car' or 'unless I would have a car'?",
        "a": "'unless I had a car'."
       },
       {
        "type": "WHY",
        "q": "Why is 'unless I didn't have a car' wrong?",
        "a": "Unless already means 'if not', so the verb after it is positive."
       },
       {
        "type": "EXPLAIN",
        "q": "Complete: I wouldn't want to live in a city unless it (be) somewhere like Singapore.",
        "a": "was: unless it was somewhere like Singapore."
       }
      ],
      "question": {
       "command": "REWRITE",
       "text": "Rewrite with 'unless': I wouldn't stay here if I didn't have a car.",
       "requiredKeywords": [
        "unless",
        "had"
       ],
       "distractors": [
        "past perfect",
        "future"
       ],
       "fillSentence": [
        "I wouldn't stay here",
        "___BLANK1___",
        "I",
        "___BLANK2___",
        "a car."
       ],
       "blanks": [
        {
         "answer": "unless",
         "choices": [
          "if",
          "unless",
          "because"
         ]
        },
        {
         "answer": "had",
         "choices": [
          "didn't have",
          "have",
          "had"
         ]
        }
       ],
       "modelSentence": "I wouldn't stay here unless I had a car.",
       "scrambledWords": [
        "I wouldn't stay here",
        "unless I had a car."
       ],
       "modelAnswer": "I wouldn't stay here unless I had a car."
      },
      "extraQuestions": [
       {
        "command": "COMPLETE",
        "text": "Complete: I wouldn't want to live in a city, ___ it was somewhere like Singapore.",
        "requiredKeywords": [
         "unless"
        ],
        "distractors": [
         "past perfect",
         "future"
        ],
        "fillSentence": [
         "I wouldn't want to live in a city,",
         "___BLANK1___",
         "it was somewhere like Singapore."
        ],
        "blanks": [
         {
          "answer": "unless",
          "choices": [
           "because",
           "unless",
           "so"
          ]
         }
        ],
        "modelSentence": "I wouldn't want to live in a city, unless it was somewhere like Singapore.",
        "scrambledWords": [
         "I wouldn't want to live in a city, unless it was somewhere like Singapore."
        ],
        "modelAnswer": "I wouldn't want to live in a city, unless it was somewhere like Singapore."
       },
       {
        "command": "EXPLAIN",
        "text": "Explain what 'unless' means.",
        "requiredKeywords": [
         "if not"
        ],
        "distractors": [
         "past perfect",
         "future"
        ],
        "fillSentence": [
         "Unless means",
         "___BLANK1___",
         "not."
        ],
        "blanks": [
         {
          "answer": "if",
          "choices": [
           "because",
           "if",
           "so"
          ]
         }
        ],
        "modelSentence": "Unless means if not.",
        "scrambledWords": [
         "Unless means if not."
        ],
        "modelAnswer": "Unless means if not."
       }
      ]
     },
     "eng-wish-if-only": {
      "title": "I wish ... and If only ...",
      "emoji": "🌠",
      "definition": "We use 'I wish' and 'If only' for things we would like to be different NOW. The verb is in the PAST SIMPLE, like the second conditional. Examples from lesson 3.3: 'I wish we lived there all the time.' 'I wish I lived in the country, so that I could ride my bike to school.' 'If only I lived in a city like Ankara or Istanbul!' 'If only I didn't live so far from my friends.' Watch out: after wish / if only about now we say 'I lived', not 'I'd lived' (I had lived).",
      "sketchPrompt": "Draw a person with a thought bubble. In the person write what is true now; in the bubble write the wish. Label the verb form: past simple.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Now: I live far from friends",
         "x": 0.25,
         "y": 0.3
        },
        {
         "label": "If only I didn't live so far",
         "x": 0.75,
         "y": 0.3
        },
        {
         "label": "wish / if only + past simple",
         "x": 0.5,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         1
        ]
       ]
      },
      "sketchChecklist": [
       "person drawn",
       "thought bubble with a wish",
       "past simple labelled"
      ],
      "keywords": [
       "wish",
       "if only",
       "past simple",
       "unreal",
       "present"
      ],
      "distractors": [
       "past perfect",
       "future"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "When do we use 'I wish' and 'If only'?",
        "a": "To talk about things we would like to be different now."
       },
       {
        "type": "KNOW",
        "q": "Which verb form follows 'I wish' / 'If only' about now?",
        "a": "The past simple."
       },
       {
        "type": "IDENTIFY",
        "q": "Complete: I wish I (live) in the country.",
        "a": "I wish I lived in the country."
       },
       {
        "type": "IDENTIFY",
        "q": "Complete: If only I (not live) so far from my friends.",
        "a": "If only I didn't live so far from my friends."
       },
       {
        "type": "IDENTIFY",
        "q": "Which is right for a wish about now: 'I wish I lived' or 'I wish I'd lived'?",
        "a": "'I wish I lived' (past simple). 'I'd lived' is the past perfect, which is wrong here."
       },
       {
        "type": "EXPLAIN",
        "q": "Why does Kaher wish she lived in the country?",
        "a": "So that she could ride her bike to school."
       }
      ],
      "question": {
       "command": "COMPLETE",
       "text": "Complete: I wish we ___ (live) there all the time.",
       "requiredKeywords": [
        "lived"
       ],
       "distractors": [
        "past perfect",
        "future"
       ],
       "fillSentence": [
        "I wish we",
        "___BLANK1___",
        "there all the time."
       ],
       "blanks": [
        {
         "answer": "lived",
         "choices": [
          "live",
          "had lived",
          "lived"
         ]
        }
       ],
       "modelSentence": "I wish we lived there all the time.",
       "scrambledWords": [
        "I wish we",
        "lived there all the time."
       ],
       "modelAnswer": "I wish we lived there all the time."
      },
      "extraQuestions": [
       {
        "command": "COMPLETE",
        "text": "Complete: If only I ___ (live) in a city like Ankara or Istanbul!",
        "requiredKeywords": [
         "lived"
        ],
        "distractors": [
         "past perfect",
         "future"
        ],
        "fillSentence": [
         "If only I",
         "___BLANK1___",
         "in a city like Ankara or Istanbul!"
        ],
        "blanks": [
         {
          "answer": "lived",
          "choices": [
           "would live",
           "lived",
           "live"
          ]
         }
        ],
        "modelSentence": "If only I lived in a city like Ankara or Istanbul!",
        "scrambledWords": [
         "If only I lived in a city like Ankara or Istanbul!"
        ],
        "modelAnswer": "If only I lived in a city like Ankara or Istanbul!"
       },
       {
        "command": "COMPLETE",
        "text": "Complete: If only I ___ (not live) so far from my friends.",
        "requiredKeywords": [
         "live",
         "friends"
        ],
        "distractors": [
         "past perfect",
         "future"
        ],
        "fillSentence": [
         "If only I",
         "___BLANK1___",
         "so far from my friends."
        ],
        "blanks": [
         {
          "answer": "didn't live",
          "choices": [
           "hadn't lived",
           "didn't live",
           "don't live"
          ]
         }
        ],
        "modelSentence": "If only I didn't live so far from my friends.",
        "scrambledWords": [
         "If only I didn't live so far from my friends."
        ],
        "modelAnswer": "If only I didn't live so far from my friends."
       }
      ]
     },
     "eng-conditional-errors": {
      "title": "Spotting Errors in Conditionals",
      "emoji": "🔍",
      "definition": "Checklist: 1 the if-clause uses the past simple. 2 the main clause uses would (or could) + base verb. 3 after I wish / If only (about now) use the past simple. 4 after unless use a positive verb. Common errors: would in the if-clause (If I would live ...), will in the main clause (If we had solar panels, we will have ...), I'd lived (past perfect) instead of I lived after wish / if only, and 'unless I didn't have'.",
      "sketchPrompt": "Draw a checklist with four boxes. Add one wrong sentence crossed out and its correction: I wish I'd lived -> I wish I lived.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "1 if-clause: past simple",
         "x": 0.25,
         "y": 0.2
        },
        {
         "label": "2 main: would + base verb",
         "x": 0.75,
         "y": 0.2
        },
        {
         "label": "Wrong: I wish I'd lived",
         "x": 0.25,
         "y": 0.75
        },
        {
         "label": "Right: I wish I lived",
         "x": 0.75,
         "y": 0.75
        }
       ],
       "arrows": [
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "checklist",
       "wrong sentence",
       "corrected sentence"
      ],
      "keywords": [
       "error",
       "if-clause",
       "would",
       "past simple",
       "correct",
       "wish",
       "unless"
      ],
      "distractors": [
       "past perfect",
       "future"
      ],
      "flashcards": [
       {
        "type": "IDENTIFY",
        "q": "Find the error: If I would live in the city, I would be bored.",
        "a": "Would should not be in the if-clause: If I lived in the city, I would be bored."
       },
       {
        "type": "IDENTIFY",
        "q": "Find the error: If we had solar panels, we will have more energy-efficient buildings.",
        "a": "Will should be would: we would have more energy-efficient buildings."
       },
       {
        "type": "IDENTIFY",
        "q": "Find the error: I wish I'd lived in the country (a wish about now).",
        "a": "I'd lived is the past perfect. Use the past simple: I wish I lived in the country."
       },
       {
        "type": "IDENTIFY",
        "q": "Find the error: If only I hadn't lived so far from my friends (a wish about now).",
        "a": "Use the past simple: If only I didn't live so far from my friends."
       },
       {
        "type": "IDENTIFY",
        "q": "Find the error: I wouldn't stay here unless I didn't have a car.",
        "a": "Unless already means if not: I wouldn't stay here unless I had a car."
       },
       {
        "type": "KNOW",
        "q": "What is the check for the if-clause?",
        "a": "It uses the past simple."
       }
      ],
      "question": {
       "command": "CORRECT",
       "text": "Correct the error: I wish I'd lived in the country.",
       "requiredKeywords": [
        "lived"
       ],
       "distractors": [
        "past perfect",
        "future"
       ],
       "fillSentence": [
        "I wish I",
        "___BLANK1___",
        "in the country."
       ],
       "blanks": [
        {
         "answer": "lived",
         "choices": [
          "had lived",
          "would live",
          "lived"
         ]
        }
       ],
       "modelSentence": "I wish I lived in the country.",
       "scrambledWords": [
        "I wish I lived",
        "in the country."
       ],
       "modelAnswer": "I wish I lived in the country. After wish we use the past simple."
      },
      "extraQuestions": [
       {
        "command": "CORRECT",
        "text": "Correct the error: If I would live in the city, I would be like a fish out of water.",
        "requiredKeywords": [
         "lived"
        ],
        "distractors": [
         "past perfect",
         "future"
        ],
        "fillSentence": [
         "If I",
         "___BLANK1___",
         "in the city, I would be like a fish out of water."
        ],
        "blanks": [
         {
          "answer": "lived",
          "choices": [
           "would live",
           "will live",
           "lived"
          ]
         }
        ],
        "modelSentence": "If I lived in the city, I would be like a fish out of water.",
        "scrambledWords": [
         "If I lived in the city, I would be like a fish out of water."
        ],
        "modelAnswer": "If I lived in the city, I would be like a fish out of water."
       },
       {
        "command": "CORRECT",
        "text": "Correct the error: If we had solar panels, we will have more energy-efficient buildings.",
        "requiredKeywords": [
         "would"
        ],
        "distractors": [
         "past perfect",
         "future"
        ],
        "fillSentence": [
         "If we had solar panels, we",
         "___BLANK1___",
         "have more energy-efficient buildings."
        ],
        "blanks": [
         {
          "answer": "would",
          "choices": [
           "will",
           "had",
           "would"
          ]
         }
        ],
        "modelSentence": "If we had solar panels, we would have more energy-efficient buildings.",
        "scrambledWords": [
         "If we had solar panels, we would have more energy-efficient buildings."
        ],
        "modelAnswer": "If we had solar panels, we would have more energy-efficient buildings."
       }
      ]
     }
    }
   },
   "ch3-poetry": {
    "label": "Chapter 3.9: Poetry",
    "concepts": {
     "eng-poetry-meaning": {
      "title": "The Doves of Damascus",
      "emoji": "🕊️",
      "definition": "'The Doves of Damascus' is by Ftoun Abou Kerech (14). She lost her country and everything she had before. CANNOT remember for sure: the soft of the snow in her country, the feel of the damp air in summer. THINKS she remembers (Sometimes I think I remember): the smell of jasmine as she walked down the street, and autumn with its orange and scarlet leaves flying in the high Damascus sky. SURE she remembers (And I am sure I remember): her grandmother's roof-garden with its vines and sweet red grapes, the mint she grew in crates for tea, the birds, the doves of Damascus, how they scattered and trying to catch them. Senses: touch (soft snow, damp air), smell (jasmine, mint), sight (leaves, grapes, doves), taste (sweet grapes, mint tea).",
      "sketchPrompt": "Draw three zones: Cannot remember, Thinks she remembers, Sure she remembers. Put one or two things from the poem in each zone.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "The Doves of Damascus",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "Cannot remember: snow",
         "x": 0.2,
         "y": 0.6
        },
        {
         "label": "Thinks: jasmine, leaves",
         "x": 0.5,
         "y": 0.85
        },
        {
         "label": "Sure: roof-garden, doves",
         "x": 0.8,
         "y": 0.6
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ],
        [
         0,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "three zones",
       "one thing in each zone",
       "the poem title"
      ],
      "keywords": [
       "memory",
       "cannot remember",
       "think I remember",
       "sure",
       "senses",
       "jasmine",
       "doves"
      ],
      "distractors": [
       "conditional",
       "report"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Who wrote 'The Doves of Damascus', and how old was she?",
        "a": "Ftoun Abou Kerech, aged 14."
       },
       {
        "type": "KNOW",
        "q": "What can't Ftoun remember for sure?",
        "a": "The soft of the snow in her country and the feel of the damp air in summer."
       },
       {
        "type": "KNOW",
        "q": "What does she think she remembers?",
        "a": "The smell of jasmine in the street, and autumn leaves, orange and scarlet, in the high Damascus sky."
       },
       {
        "type": "KNOW",
        "q": "What is she sure she remembers?",
        "a": "Her grandmother's roof-garden (vines, sweet red grapes, mint for tea) and the doves of Damascus, how they scattered and trying to catch them."
       },
       {
        "type": "IDENTIFY",
        "q": "Which senses feature in Ftoun's memories?",
        "a": "Touch (soft snow, damp air), smell (jasmine, mint), sight (leaves, grapes, doves) and taste (sweet grapes, mint tea)."
       },
       {
        "type": "WHY",
        "q": "Why might some memories be stronger than others?",
        "a": "Possible answer: the strongest are special personal moments, like her grandmother's garden and the doves. She says 'I am sure I remember'."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain the difference between what Ftoun cannot remember and what she is sure she remembers.",
       "requiredKeywords": [
        "snow",
        "garden",
        "doves"
       ],
       "distractors": [
        "conditional",
        "report"
       ],
       "fillSentence": [
        "Ftoun cannot remember the",
        "___BLANK1___",
        "for sure, but she is sure she remembers her grandmother's roof-garden and the",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "snow",
         "choices": [
          "doves",
          "snow",
          "roof-garden"
         ]
        },
        {
         "answer": "doves",
         "choices": [
          "fans",
          "snow",
          "doves"
         ]
        }
       ],
       "modelSentence": "Ftoun cannot remember the snow for sure, but she is sure she remembers her grandmother's roof-garden and the doves.",
       "scrambledWords": [
        "Ftoun cannot remember the snow for sure,",
        "but she is sure she remembers",
        "her grandmother's roof-garden and the doves."
       ],
       "modelAnswer": "Ftoun cannot remember the snow for sure, but she is sure she remembers her grandmother's roof-garden and the doves."
      },
      "extraQuestions": [
       {
        "command": "IDENTIFY",
        "text": "Which senses are used in 'the smell of jasmine' and 'the feel of the damp air'?",
        "requiredKeywords": [
         "smell",
         "touch"
        ],
        "distractors": [
         "conditional",
         "report"
        ],
        "fillSentence": [
         "The smell of jasmine uses the sense of",
         "___BLANK1___",
         ", and the feel of the damp air uses",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "smell",
          "choices": [
           "smell",
           "sight",
           "taste"
          ]
         },
         {
          "answer": "touch",
          "choices": [
           "hearing",
           "touch",
           "taste"
          ]
         }
        ],
        "modelSentence": "The smell of jasmine uses the sense of smell, and the feel of the damp air uses touch.",
        "scrambledWords": [
         "The smell of jasmine uses the sense of smell, and the feel of the damp air uses touch."
        ],
        "modelAnswer": "The smell of jasmine uses the sense of smell, and the feel of the damp air uses touch."
       },
       {
        "command": "STATE",
        "text": "State two things Ftoun is sure she remembers.",
        "requiredKeywords": [
         "garden",
         "doves"
        ],
        "distractors": [
         "conditional",
         "report"
        ],
        "fillSentence": [
         "She is sure she remembers her grandmother's",
         "___BLANK1___",
         "and the doves of",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "roof-garden",
          "choices": [
           "snow",
           "roof-garden",
           "jasmine"
          ]
         },
         {
          "answer": "Damascus",
          "choices": [
           "Oxford",
           "Singapore",
           "Damascus"
          ]
         }
        ],
        "modelSentence": "She is sure she remembers her grandmother's roof-garden and the doves of Damascus.",
        "scrambledWords": [
         "She is sure she remembers her grandmother's roof-garden and the doves of Damascus."
        ],
        "modelAnswer": "She is sure she remembers her grandmother's roof-garden and the doves of Damascus."
       }
      ]
     },
     "eng-poetry-themes": {
      "title": "The Return",
      "emoji": "🔑",
      "definition": "'The Return' is by Maah-Noor Ali (15). The poem lists what is MISSING 'here': no smell of fruit and marble floors, no swirling noises of fans, no animals, no clear water or springs, no fresh fruit high off the trees, no huge balconies on top of even higher houses. The word 'No' occurs six times, which stresses what is missing: there is 'nothing of the sort, here'. This is the contrast between two places: the home she remembers and the place where she is now. At the end: 'The first noise back was the key in the lock. The start of my updated life.' 'Updated' is a word from business and digital contexts, like a software update: a new version of her life. Senses: smell, sound, taste, sight. Check the title ('The Return') and the 'updated' answers against your teacher's notes.",
      "sketchPrompt": "Draw two places: 'There' (fruit, fans, balconies) and 'Here' (nothing of the sort). Add a key in a lock and write 'updated life' next to it.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "There: fruit, fans, water",
         "x": 0.25,
         "y": 0.25
        },
        {
         "label": "Here: nothing of the sort",
         "x": 0.75,
         "y": 0.25
        },
        {
         "label": "No x 6",
         "x": 0.5,
         "y": 0.6
        },
        {
         "label": "Key in the lock: updated life",
         "x": 0.5,
         "y": 0.88
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         2,
         1
        ]
       ]
      },
      "sketchChecklist": [
       "two places",
       "the word No",
       "key in the lock"
      ],
      "keywords": [
       "contrast",
       "missing",
       "here",
       "home",
       "updated",
       "senses",
       "new life"
      ],
      "distractors": [
       "conditional",
       "report"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Who wrote 'The Return', and how old was she?",
        "a": "Maah-Noor Ali, aged 15."
       },
       {
        "type": "IDENTIFY",
        "q": "Which word occurs six times in the poem?",
        "a": "'No'."
       },
       {
        "type": "WHY",
        "q": "Why does she repeat the word 'No'?",
        "a": "To stress everything that is missing in the new place compared with her old home."
       },
       {
        "type": "IDENTIFY",
        "q": "Which senses feature in the poem?",
        "a": "Smell (fruit), sound (fans, the key in the lock), taste (fresh fruit) and sight (balconies, houses)."
       },
       {
        "type": "EXPLAIN",
        "q": "What is the contrast between the two places?",
        "a": "The home she remembers (fruit, marble floors, fans, balconies) and 'here', where there is nothing of the sort."
       },
       {
        "type": "EXPLAIN",
        "q": "Why does she call it her 'updated' life?",
        "a": "Like a software update: a new version of her life begins."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why Maah-Noor repeats the word 'No' six times in the poem.",
       "requiredKeywords": [
        "missing",
        "home"
       ],
       "distractors": [
        "conditional",
        "report"
       ],
       "fillSentence": [
        "She repeats the word No to",
        "___BLANK1___",
        "everything that is",
        "___BLANK2___",
        "in her new place compared with her old home."
       ],
       "blanks": [
        {
         "answer": "emphasise",
         "choices": [
          "hide",
          "emphasise",
          "forget"
         ]
        },
        {
         "answer": "missing",
         "choices": [
          "growing",
          "updated",
          "missing"
         ]
        }
       ],
       "modelSentence": "She repeats the word No to emphasise everything that is missing in her new place compared with her old home.",
       "scrambledWords": [
        "She repeats the word No",
        "to emphasise everything that is missing",
        "in her new place compared with her old home."
       ],
       "modelAnswer": "She repeats the word No to emphasise everything that is missing in her new place compared with her old home."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "What does the word 'updated' suggest about her new life?",
        "requiredKeywords": [
         "new",
         "life"
        ],
        "distractors": [
         "conditional",
         "report"
        ],
        "fillSentence": [
         "The word updated suggests a",
         "___BLANK1___",
         "version of her",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "new",
          "choices": [
           "old",
           "new",
           "broken"
          ]
         },
         {
          "answer": "life",
          "choices": [
           "phone",
           "school",
           "life"
          ]
         }
        ],
        "modelSentence": "The word updated suggests a new version of her life.",
        "scrambledWords": [
         "The word updated suggests a new version of her life."
        ],
        "modelAnswer": "The word updated suggests a new version of her life."
       },
       {
        "command": "IDENTIFY",
        "text": "What is the first noise she hears back?",
        "requiredKeywords": [
         "key",
         "lock"
        ],
        "distractors": [
         "conditional",
         "report"
        ],
        "fillSentence": [
         "The first noise back is the",
         "___BLANK1___",
         "in the",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "key",
          "choices": [
           "fan",
           "key",
           "bird"
          ]
         },
         {
          "answer": "lock",
          "choices": [
           "door",
           "street",
           "lock"
          ]
         }
        ],
        "modelSentence": "The first noise back is the key in the lock.",
        "scrambledWords": [
         "The first noise back is the key in the lock."
        ],
        "modelAnswer": "The first noise back is the key in the lock."
       }
      ]
     },
     "eng-poetry-compare": {
      "title": "Comparing the Two Poems",
      "emoji": "⚖️",
      "definition": "The Doves of Damascus (Ftoun Abou Kerech, 14) and The Return (Maah-Noor Ali, 15) were written by students whose first language is not English, at the same school in Oxford. They were encouraged to express themselves in poetry and the poems were published in a book. IN COMMON: both are about memories of a home far away, and both use the senses. NATURAL images: doves, snow, jasmine, autumn leaves, grapes, mint (Doves); fruit, water, springs, trees (Return). MANUFACTURED images: the street, the roof-garden, crates (Doves); marble floors, fans, balconies, houses, the key in the lock (Return). We know the poet has left her country: 'I lost my country' (line 1 of Doves); 'nothing of the sort, here' and 'my updated life' (Return). Memories: some are uncertain and some strong. Use compare words: both, whereas, similarly.",
      "sketchPrompt": "Draw two columns, one for each poem, with 'Both' in the middle. Add one natural image and one manufactured image for each poem.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "The Doves of Damascus",
         "x": 0.2,
         "y": 0.2
        },
        {
         "label": "The Return",
         "x": 0.8,
         "y": 0.2
        },
        {
         "label": "Both: memories of home",
         "x": 0.5,
         "y": 0.55
        },
        {
         "label": "Natural: doves, fruit",
         "x": 0.25,
         "y": 0.85
        },
        {
         "label": "Made: balconies, fans",
         "x": 0.75,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "two columns",
       "both: memories",
       "natural image",
       "manufactured image"
      ],
      "keywords": [
       "both",
       "whereas",
       "natural",
       "manufactured",
       "memories",
       "senses",
       "compare"
      ],
      "distractors": [
       "conditional",
       "report"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Why did the poets write their poems?",
        "a": "They were students whose first language is not English, encouraged to express themselves in poetry. The poems were published in a book."
       },
       {
        "type": "KNOW",
        "q": "Name one thing the two poems have in common.",
        "a": "Both are about memories of a home far away, and both use the senses."
       },
       {
        "type": "IDENTIFY",
        "q": "Name natural images in the poems.",
        "a": "Doves: doves, snow, jasmine, autumn leaves, grapes, mint. Return: fruit, water, springs, trees."
       },
       {
        "type": "IDENTIFY",
        "q": "Name manufactured images in the poems.",
        "a": "The Return: marble floors, fans, balconies, houses, the key in the lock. Doves: the street, the roof-garden, crates."
       },
       {
        "type": "EXPLAIN",
        "q": "Where do we know each poet has left her country?",
        "a": "Doves: line 1, 'I lost my country'. Return: 'nothing of the sort, here' and 'my updated life'."
       },
       {
        "type": "COMPARE",
        "q": "How is the way the poems treat memories different?",
        "a": "Doves says what she remembers and does not remember. The Return lists what is missing in the new place."
       }
      ],
      "question": {
       "command": "COMPARE",
       "text": "State one similarity and one difference between the two poems.",
       "requiredKeywords": [
        "both",
        "whereas"
       ],
       "distractors": [
        "conditional",
        "report"
       ],
       "fillSentence": [
        "Both poems are about",
        "___BLANK1___",
        "of a home far away,",
        "___BLANK2___",
        "The Doves of Damascus describes what Ftoun remembers and The Return describes what is missing in the new place."
       ],
       "blanks": [
        {
         "answer": "memories",
         "choices": [
          "recipes",
          "memories",
          "maps"
         ]
        },
        {
         "answer": "whereas",
         "choices": [
          "because",
          "unless",
          "whereas"
         ]
        }
       ],
       "modelSentence": "Both poems are about memories of a home far away, whereas The Doves of Damascus describes what Ftoun remembers and The Return describes what is missing in the new place.",
       "scrambledWords": [
        "Both poems are about memories of a home far away,",
        "whereas The Doves of Damascus describes what Ftoun remembers",
        "and The Return describes what is missing in the new place."
       ],
       "modelAnswer": "Both poems are about memories of a home far away, whereas The Doves of Damascus describes what Ftoun remembers and The Return describes what is missing in the new place."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain why the poets wrote their poems.",
        "requiredKeywords": [
         "express",
         "poetry"
        ],
        "distractors": [
         "conditional",
         "report"
        ],
        "fillSentence": [
         "The students were encouraged to",
         "___BLANK1___",
         "themselves in poetry."
        ],
        "blanks": [
         {
          "answer": "express",
          "choices": [
           "hide",
           "sell",
           "express"
          ]
         }
        ],
        "modelSentence": "The students were encouraged to express themselves in poetry.",
        "scrambledWords": [
         "The students were encouraged to express themselves in poetry."
        ],
        "modelAnswer": "The students were encouraged to express themselves in poetry."
       },
       {
        "command": "IDENTIFY",
        "text": "Name one natural image and one manufactured image in The Return.",
        "requiredKeywords": [
         "natural",
         "manufactured"
        ],
        "distractors": [
         "conditional",
         "report"
        ],
        "fillSentence": [
         "Fresh fruit is from the",
         "___BLANK1___",
         "world and marble floors are from the",
         "___BLANK2___",
         "world."
        ],
        "blanks": [
         {
          "answer": "natural",
          "choices": [
           "digital",
           "natural",
           "ancient"
          ]
         },
         {
          "answer": "manufactured",
          "choices": [
           "natural",
           "poetic",
           "manufactured"
          ]
         }
        ],
        "modelSentence": "Fresh fruit is from the natural world and marble floors are from the manufactured world.",
        "scrambledWords": [
         "Fresh fruit is from the natural world and marble floors are from the manufactured world."
        ],
        "modelAnswer": "Fresh fruit is from the natural world and marble floors are from the manufactured world."
       }
      ]
     }
    }
   },
   "ch2-writing": {
    "label": "Chapter 2.7: Improve Your Writing",
    "concepts": {
     "eng-report-writing": {
      "title": "Writing a Report",
      "emoji": "📋",
      "definition": "Lesson 2.7: your headteacher wants to know what improvements students would like to see to the buildings and facilities at your school. Your English teacher asks you to present your ideas in a report. Step 1: write a draft with four paragraphs: Paragraph 1 the buildings, Paragraph 2 outdoor areas, Paragraph 3 facilities, Paragraph 4 other ideas. Step 2: check your draft. Have you included linking expressions such as Firstly, Secondly, Finally, With regard to, For example, also? Have you checked the grammar and the spelling? Step 3: write the final version.",
      "sketchPrompt": "Draw a report page with four labelled paragraphs. Add three arrows for the steps: Draft, Check, Final.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "P1: the buildings",
         "x": 0.25,
         "y": 0.2
        },
        {
         "label": "P2: outdoor areas",
         "x": 0.75,
         "y": 0.2
        },
        {
         "label": "P3: facilities",
         "x": 0.25,
         "y": 0.55
        },
        {
         "label": "P4: other ideas",
         "x": 0.75,
         "y": 0.55
        },
        {
         "label": "Draft, Check, Final",
         "x": 0.5,
         "y": 0.88
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "four paragraphs labelled",
       "three steps",
       "linking expressions"
      ],
      "keywords": [
       "report",
       "draft",
       "paragraphs",
       "Firstly",
       "Secondly",
       "Finally",
       "check"
      ],
      "distractors": [
       "stanza",
       "unless"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Who wants to know the improvements, and what is the report about?",
        "a": "The headteacher wants to know what improvements students would like to see to the school buildings and facilities."
       },
       {
        "type": "KNOW",
        "q": "What are the four paragraphs of the report?",
        "a": "1 the buildings, 2 outdoor areas, 3 facilities, 4 other ideas."
       },
       {
        "type": "KNOW",
        "q": "What are the three steps for writing the report?",
        "a": "Write a draft, check your draft, write the final version."
       },
       {
        "type": "IDENTIFY",
        "q": "Name three linking expressions to include.",
        "a": "Firstly, Secondly, Finally (also With regard to, For example, also)."
       },
       {
        "type": "EXPLAIN",
        "q": "What do you check in your draft?",
        "a": "Linking expressions, grammar and spelling."
       },
       {
        "type": "IDENTIFY",
        "q": "Which step comes after writing the draft?",
        "a": "Check your draft."
       }
      ],
      "question": {
       "command": "DESCRIBE",
       "text": "Describe how to organise a report on school improvements.",
       "requiredKeywords": [
        "draft",
        "paragraph",
        "final"
       ],
       "distractors": [
        "stanza",
        "unless"
       ],
       "fillSentence": [
        "Write a",
        "___BLANK1___",
        "with four",
        "___BLANK2___",
        ", then check it and write the final version."
       ],
       "blanks": [
        {
         "answer": "draft",
         "choices": [
          "poem",
          "draft",
          "map"
         ]
        },
        {
         "answer": "paragraphs",
         "choices": [
          "stanzas",
          "verses",
          "paragraphs"
         ]
        }
       ],
       "modelSentence": "Write a draft with four paragraphs, then check it and write the final version.",
       "scrambledWords": [
        "Write a draft with four paragraphs,",
        "then check it and write the final version."
       ],
       "modelAnswer": "Write a draft with four paragraphs, then check it and write the final version."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "State the four paragraphs of the report.",
        "requiredKeywords": [
         "buildings",
         "outdoor",
         "facilities"
        ],
        "distractors": [
         "stanza",
         "unless"
        ],
        "fillSentence": [
         "Paragraph 1 is the",
         "___BLANK1___",
         ", paragraph 2 is",
         "___BLANK2___",
         "areas, paragraph 3 is facilities and paragraph 4 is other ideas."
        ],
        "blanks": [
         {
          "answer": "buildings",
          "choices": [
           "poems",
           "buildings",
           "tests"
          ]
         },
         {
          "answer": "outdoor",
          "choices": [
           "indoor",
           "formal",
           "outdoor"
          ]
         }
        ],
        "modelSentence": "Paragraph 1 is the buildings, paragraph 2 is outdoor areas, paragraph 3 is facilities and paragraph 4 is other ideas.",
        "scrambledWords": [
         "Paragraph 1 is the buildings, paragraph 2 is outdoor areas, paragraph 3 is facilities and paragraph 4 is other ideas."
        ],
        "modelAnswer": "Paragraph 1 is the buildings, paragraph 2 is outdoor areas, paragraph 3 is facilities and paragraph 4 is other ideas."
       },
       {
        "command": "COMPLETE",
        "text": "Complete the linking expressions: Firstly, Secondly, ___ .",
        "requiredKeywords": [
         "finally"
        ],
        "distractors": [
         "stanza",
         "unless"
        ],
        "fillSentence": [
         "Firstly, Secondly,",
         "___BLANK1___",
         "."
        ],
        "blanks": [
         {
          "answer": "Finally",
          "choices": [
           "Because",
           "Finally",
           "Unless"
          ]
         }
        ],
        "modelSentence": "Firstly, Secondly, Finally.",
        "scrambledWords": [
         "Firstly, Secondly, Finally."
        ],
        "modelAnswer": "Firstly, Secondly, Finally."
       }
      ]
     },
     "eng-suggestions": {
      "title": "Making Suggestions in a Group",
      "emoji": "💡",
      "definition": "In the group discussion (lesson 2.7) use these phrases. Ask for ideas: 'What do you think should be done?' Suggest: 'We should consider having ...' and 'We could suggest having ...'. Say what matters most: 'To me the most important thing would be to ...'. Add an idea: 'I think it would also be good to ...'. Agree: 'I think that's a good idea.' Ideas from the book: 'I'd like a locker in which I could store my books and personal belongings.' (The spoken way: a locker I could store my books in.) 'If we had solar panels, we would have more energy-efficient buildings.' 'If we had a basketball court and a football pitch, we could do more outdoor sports.'",
      "sketchPrompt": "Draw speech bubbles: one asking for ideas, two making suggestions, and one agreeing. Add the solar panel idea in a thought bubble.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "What should be done?",
         "x": 0.2,
         "y": 0.2
        },
        {
         "label": "We should consider having...",
         "x": 0.8,
         "y": 0.2
        },
        {
         "label": "That's a good idea.",
         "x": 0.5,
         "y": 0.55
        },
        {
         "label": "If we had solar panels, we would...",
         "x": 0.5,
         "y": 0.88
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "speech bubbles",
       "a suggestion phrase",
       "an agree phrase"
      ],
      "keywords": [
       "suggest",
       "consider",
       "should",
       "would",
       "could",
       "good idea"
      ],
      "distractors": [
       "stanza",
       "unless"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Which phrase asks for ideas?",
        "a": "'What do you think should be done?'"
       },
       {
        "type": "KNOW",
        "q": "Give two phrases for making a suggestion.",
        "a": "'We should consider having ...' and 'We could suggest having ...'."
       },
       {
        "type": "KNOW",
        "q": "Which phrase adds another idea?",
        "a": "'I think it would also be good to ...'"
       },
       {
        "type": "KNOW",
        "q": "Which phrase shows the most important idea?",
        "a": "'To me the most important thing would be to ...'"
       },
       {
        "type": "IDENTIFY",
        "q": "Which phrase agrees with an idea?",
        "a": "'I think that's a good idea.'"
       },
       {
        "type": "EXPLAIN",
        "q": "Say it in a more spoken way: 'I'd like a locker in which I could store my books.'",
        "a": "'I'd like a locker I could store my books in.' The preposition goes at the end."
       }
      ],
      "question": {
       "command": "SUGGEST",
       "text": "Suggest an improvement for a school using 'If we had ..., we would ...'.",
       "requiredKeywords": [
        "if",
        "would"
       ],
       "distractors": [
        "stanza",
        "unless"
       ],
       "fillSentence": [
        "If we",
        "___BLANK1___",
        "solar panels, we",
        "___BLANK2___",
        "have more energy-efficient buildings."
       ],
       "blanks": [
        {
         "answer": "had",
         "choices": [
          "have",
          "had",
          "would have"
         ]
        },
        {
         "answer": "would",
         "choices": [
          "will",
          "had",
          "would"
         ]
        }
       ],
       "modelSentence": "If we had solar panels, we would have more energy-efficient buildings.",
       "scrambledWords": [
        "If we had solar panels,",
        "we would have more energy-efficient buildings."
       ],
       "modelAnswer": "If we had solar panels, we would have more energy-efficient buildings."
      },
      "extraQuestions": [
       {
        "command": "SUGGEST",
        "text": "Use 'We should consider having ...' to suggest something for the school.",
        "requiredKeywords": [
         "should",
         "consider"
        ],
        "distractors": [
         "stanza",
         "unless"
        ],
        "fillSentence": [
         "We",
         "___BLANK1___",
         "consider having lockers for our books."
        ],
        "blanks": [
         {
          "answer": "should",
          "choices": [
           "would",
           "should",
           "unless"
          ]
         }
        ],
        "modelSentence": "We should consider having lockers for our books.",
        "scrambledWords": [
         "We should consider having lockers for our books."
        ],
        "modelAnswer": "We should consider having lockers for our books."
       },
       {
        "command": "COMPLETE",
        "text": "Complete: If we had a basketball court and a football pitch, we ___ do more outdoor sports.",
        "requiredKeywords": [
         "could"
        ],
        "distractors": [
         "stanza",
         "unless"
        ],
        "fillSentence": [
         "If we had a basketball court and a football pitch, we",
         "___BLANK1___",
         "do more outdoor sports."
        ],
        "blanks": [
         {
          "answer": "could",
          "choices": [
           "will",
           "could",
           "had"
          ]
         }
        ],
        "modelSentence": "If we had a basketball court and a football pitch, we could do more outdoor sports.",
        "scrambledWords": [
         "If we had a basketball court and a football pitch, we could do more outdoor sports."
        ],
        "modelAnswer": "If we had a basketball court and a football pitch, we could do more outdoor sports."
       }
      ]
     }
    }
   }
  }
 },
 "socialStudies": {
  "label": "Social Studies",
  "emoji": "🌏",
  "topics": {
   "evaluating-info": {
    "label": "Evaluating Information",
    "concepts": {
     "gp-eval-vs-analysis": {
      "title": "Analysis vs Evaluation",
      "emoji": "⚖️",
      "definition": "Analysis means breaking a text or issue down and explaining it. Evaluation means judging it: how reliable, convincing or effective it is, by giving its strengths and weaknesses.",
      "sketchPrompt": "Draw a two-column chart: ANALYSE (what, how, why) and EVALUATE (how good, reliable, convincing). Write one example sentence in each column.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Analyse",
         "x": 0.2,
         "y": 0.3
        },
        {
         "label": "Evaluate",
         "x": 0.8,
         "y": 0.3
        },
        {
         "label": "Explain / break down",
         "x": 0.2,
         "y": 0.78
        },
        {
         "label": "Judge: strengths + weaknesses",
         "x": 0.8,
         "y": 0.78
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "analyse: explain, break down",
       "evaluate: judge, strengths and weaknesses",
       "example sentence in each column"
      ],
      "keywords": [
       "analysis",
       "evaluation",
       "strengths",
       "weaknesses",
       "judge",
       "cite",
       "evidence"
      ],
      "distractors": [
       "one-sided",
       "bias"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What does it mean to evaluate a source?",
        "a": "To judge it by giving its strengths and weaknesses."
       },
       {
        "type": "KNOW",
        "q": "What does 'to cite' something mean?",
        "a": "To refer to a text, book or author as evidence to support an argument."
       },
       {
        "type": "COMPARE",
        "q": "Compare analysis and evaluation.",
        "a": "Analysis explains or breaks something down. Evaluation judges how good, reliable or convincing it is."
       },
       {
        "type": "IDENTIFY",
        "q": "'The article is biased because the author works for the company.' Analysis or evaluation?",
        "a": "Evaluation: it judges a weakness of the article."
       },
       {
        "type": "WHY",
        "q": "Why is 'This is due to advances in technology' not an evaluation?",
        "a": "It explains a cause. It does not judge the quality of the source."
       },
       {
        "type": "EXPLAIN",
        "q": "What two things must you give when you evaluate a source?",
        "a": "Its strengths and its weaknesses."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Which is not an evaluation: 'It is a bit one-sided' or 'This is due to advances in technology'? Explain.",
       "requiredKeywords": [
        "advances in technology",
        "cause",
        "does not judge"
       ],
       "distractors": [
        "one-sided",
        "bias"
       ],
       "fillSentence": [
        "'This is due to advances in technology' only explains a",
        "___BLANK1___",
        ", so it does not",
        "___BLANK2___",
        "the source."
       ],
       "blanks": [
        {
         "answer": "cause",
         "choices": [
          "cause",
          "colour",
          "title"
         ]
        },
        {
         "answer": "judge",
         "choices": [
          "copy",
          "judge",
          "print"
         ]
        }
       ],
       "modelSentence": "'This is due to advances in technology' only explains a cause, so it does not judge the source.",
       "scrambledWords": [
        "'This is due to advances in technology' only explains a cause,",
        "so it does not judge the source."
       ],
       "modelAnswer": "'This is due to advances in technology' only explains a cause, so it does not judge the source."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What does it mean to evaluate a source?",
        "requiredKeywords": [
         "judge",
         "strengths",
         "weaknesses"
        ],
        "distractors": [
         "describe",
         "copy"
        ],
        "fillSentence": [
         "To evaluate a source you",
         "___BLANK1___",
         "it by giving its",
         "___BLANK2___",
         "and",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "judge",
          "choices": [
           "copy",
           "judge",
           "describe"
          ]
         },
         {
          "answer": "strengths",
          "choices": [
           "authors",
           "titles",
           "strengths"
          ]
         },
         {
          "answer": "weaknesses",
          "choices": [
           "pictures",
           "dates",
           "weaknesses"
          ]
         }
        ],
        "modelSentence": "To evaluate a source you judge it by giving its strengths and weaknesses.",
        "scrambledWords": [
         "To evaluate a source you judge it by giving its strengths and weaknesses."
        ],
        "modelAnswer": "To evaluate a source you judge it by giving its strengths and weaknesses."
       },
       {
        "command": "COMPARE",
        "text": "Compare analysis and evaluation.",
        "requiredKeywords": [
         "explain",
         "judge",
         "reliable"
        ],
        "distractors": [
         "copy",
         "list"
        ],
        "fillSentence": [
         "Analysis",
         "___BLANK1___",
         "a text, but evaluation",
         "___BLANK2___",
         "how reliable or convincing it is."
        ],
        "blanks": [
         {
          "answer": "explains",
          "choices": [
           "copies",
           "explains",
           "hides"
          ]
         },
         {
          "answer": "judges",
          "choices": [
           "repeats",
           "lists",
           "judges"
          ]
         }
        ],
        "modelSentence": "Analysis explains a text, but evaluation judges how reliable or convincing it is.",
        "scrambledWords": [
         "Analysis explains a text,",
         "but evaluation judges how reliable or convincing it is."
        ],
        "modelAnswer": "Analysis explains a text, but evaluation judges how reliable or convincing it is."
       }
      ]
     },
     "gp-fake-news": {
      "title": "Fake News",
      "emoji": "📰",
      "definition": "Fake news is false information made to look like real news. It is created to mislead or manipulate people, and it matters because people may believe it and act on it. It can include made-up stories, photos and videos.",
      "sketchPrompt": "Draw a news headline and a magnifying glass. Around it write three reasons fake news is made, and three places it can appear (text, photo, video).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Fake news",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "Manipulation",
         "x": 0.2,
         "y": 0.6
        },
        {
         "label": "Propaganda",
         "x": 0.5,
         "y": 0.6
        },
        {
         "label": "Fiction",
         "x": 0.8,
         "y": 0.6
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ],
        [
         0,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "headline",
       "manipulation",
       "propaganda",
       "fiction",
       "photos",
       "videos"
      ],
      "keywords": [
       "fake news",
       "manipulation",
       "propaganda",
       "fiction",
       "misleading",
       "real",
       "fake"
      ],
      "distractors": [
       "entertain",
       "teach"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is fake news?",
        "a": "False information made to look like real news."
       },
       {
        "type": "KNOW",
        "q": "Give two reasons why fake news is created.",
        "a": "To manipulate people and to spread propaganda (or to tell made-up stories)."
       },
       {
        "type": "WHY",
        "q": "Why does fake news matter?",
        "a": "People may believe it and act on it."
       },
       {
        "type": "IDENTIFY",
        "q": "Can photos and videos be fake news too?",
        "a": "Yes. Fake news can be text, photos or videos."
       },
       {
        "type": "COMPARE",
        "q": "Compare fake news and real news.",
        "a": "Real news is true, checked and reported by reliable sources. Fake news is false and made to mislead."
       },
       {
        "type": "EXPLAIN",
        "q": "You see a shocking headline. What should you do first?",
        "a": "Check whether it is reported in more than one reliable source."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why fake news is created.",
       "requiredKeywords": [
        "manipulate",
        "propaganda"
       ],
       "distractors": [
        "entertain",
        "teach"
       ],
       "fillSentence": [
        "Fake news is created to",
        "___BLANK1___",
        "people or to spread",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "manipulate",
         "choices": [
          "manipulate",
          "teach",
          "help"
         ]
        },
        {
         "answer": "propaganda",
         "choices": [
          "music",
          "jokes",
          "propaganda"
         ]
        }
       ],
       "modelSentence": "Fake news is created to manipulate people or to spread propaganda.",
       "scrambledWords": [
        "Fake news is created to manipulate people or to spread propaganda."
       ],
       "modelAnswer": "Fake news is created to manipulate people or to spread propaganda."
      },
      "extraQuestions": [
       {
        "command": "EXPLAIN",
        "text": "Explain why fake news matters.",
        "requiredKeywords": [
         "believe",
         "act",
         "misleading"
        ],
        "distractors": [
         "harmless",
         "funny"
        ],
        "fillSentence": [
         "People may",
         "___BLANK1___",
         "fake news and",
         "___BLANK2___",
         "on it, which can be",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "believe",
          "choices": [
           "believe",
           "delete",
           "ignore"
          ]
         },
         {
          "answer": "act",
          "choices": [
           "sleep",
           "laugh",
           "act"
          ]
         },
         {
          "answer": "misleading",
          "choices": [
           "funny",
           "helpful",
           "misleading"
          ]
         }
        ],
        "modelSentence": "People may believe fake news and act on it, which can be misleading.",
        "scrambledWords": [
         "People may believe fake news and act on it,",
         "which can be misleading."
        ],
        "modelAnswer": "People may believe fake news and act on it, which can be misleading."
       },
       {
        "command": "WHAT IS",
        "text": "What is fake news?",
        "requiredKeywords": [
         "false",
         "real news"
        ],
        "distractors": [
         "true",
         "checked"
        ],
        "fillSentence": [
         "Fake news is",
         "___BLANK1___",
         "information made to look like",
         "___BLANK2___",
         "news."
        ],
        "blanks": [
         {
          "answer": "false",
          "choices": [
           "true",
           "useful",
           "false"
          ]
         },
         {
          "answer": "real",
          "choices": [
           "old",
           "real",
           "funny"
          ]
         }
        ],
        "modelSentence": "Fake news is false information made to look like real news.",
        "scrambledWords": [
         "Fake news is false information made to look like real news."
        ],
        "modelAnswer": "Fake news is false information made to look like real news."
       }
      ]
     },
     "gp-facts": {
      "title": "Checking Facts",
      "emoji": "🔎",
      "definition": "A fact is something known to be true or proven to be true. To check a supposed fact, look for it in more than one information source and find the original source.",
      "sketchPrompt": "Draw a fact-check path: a supposed fact → three different sources → the original source → a verdict (real or fake).",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Supposed fact",
         "x": 0.15,
         "y": 0.5
        },
        {
         "label": "Other sources",
         "x": 0.5,
         "y": 0.25
        },
        {
         "label": "Original source",
         "x": 0.5,
         "y": 0.75
        },
        {
         "label": "Verdict",
         "x": 0.85,
         "y": 0.5
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ],
        [
         1,
         3
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "supposed fact",
       "source 1",
       "source 2",
       "original source",
       "real or fake?"
      ],
      "keywords": [
       "fact",
       "proven",
       "source",
       "original source",
       "purpose",
       "more than one source"
      ],
      "distractors": [
       "one",
       "guess"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a fact?",
        "a": "Something that is known to be true or has been proven to be true."
       },
       {
        "type": "KNOW",
        "q": "Must a fact be a statistic?",
        "a": "No. A fact can be a statement."
       },
       {
        "type": "WHY",
        "q": "Why search for a supposed fact in more than one source?",
        "a": "If it is real, it should appear in other reliable sources."
       },
       {
        "type": "EXPLAIN",
        "q": "A 'fact' appears only on one website you have never heard of. What should you do?",
        "a": "Be suspicious, search for it in other sources and try to find the original source."
       },
       {
        "type": "EXPLAIN",
        "q": "What does 'purpose of a supposed fact' mean?",
        "a": "Why it is being shared: for example to inform, persuade or mislead."
       },
       {
        "type": "COMPARE",
        "q": "Compare a fact found in many sources with one found in only one.",
        "a": "The first is more likely to be true. The second might be fake."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how you can check whether a supposed fact is true.",
       "requiredKeywords": [
        "more than one",
        "source",
        "original"
       ],
       "distractors": [
        "one",
        "guess"
       ],
       "fillSentence": [
        "Search for it in",
        "___BLANK1___",
        "than one information",
        "___BLANK2___",
        "and try to find the",
        "___BLANK3___",
        "source."
       ],
       "blanks": [
        {
         "answer": "more",
         "choices": [
          "less",
          "fewer",
          "more"
         ]
        },
        {
         "answer": "source",
         "choices": [
          "source",
          "title",
          "picture"
         ]
        },
        {
         "answer": "original",
         "choices": [
          "funniest",
          "newest",
          "original"
         ]
        }
       ],
       "modelSentence": "Search for it in more than one information source and try to find the original source.",
       "scrambledWords": [
        "Search for it in more than one information source and try to find the original source."
       ],
       "modelAnswer": "Search for it in more than one information source and try to find the original source."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is a fact?",
        "requiredKeywords": [
         "known to be true",
         "proven"
        ],
        "distractors": [
         "opinion",
         "guess"
        ],
        "fillSentence": [
         "A fact is something that is known to be",
         "___BLANK1___",
         "or has been",
         "___BLANK2___",
         "to be true."
        ],
        "blanks": [
         {
          "answer": "true",
          "choices": [
           "funny",
           "true",
           "false"
          ]
         },
         {
          "answer": "proven",
          "choices": [
           "said",
           "guessed",
           "proven"
          ]
         }
        ],
        "modelSentence": "A fact is something that is known to be true or has been proven to be true.",
        "scrambledWords": [
         "A fact is something that is known to be true or has been proven to be true."
        ],
        "modelAnswer": "A fact is something that is known to be true or has been proven to be true."
       },
       {
        "command": "DECIDE",
        "text": "A 'fact' appears on only one website. Is it safe to trust it? Explain.",
        "requiredKeywords": [
         "only one",
         "check",
         "other sources"
        ],
        "distractors": [
         "trust",
         "safe"
        ],
        "fillSentence": [
         "It is not safe because it is in",
         "___BLANK1___",
         "one source, so I should",
         "___BLANK2___",
         "other sources."
        ],
        "blanks": [
         {
          "answer": "only",
          "choices": [
           "many",
           "every",
           "only"
          ]
         },
         {
          "answer": "check",
          "choices": [
           "delete",
           "check",
           "ignore"
          ]
         }
        ],
        "modelSentence": "It is not safe because it is in only one source, so I should check other sources.",
        "scrambledWords": [
         "It is not safe because it is in only one source,",
         "so I should check other sources."
        ],
        "modelAnswer": "It is not safe because it is in only one source, so I should check other sources."
       }
      ]
     },
     "gp-credibility": {
      "title": "Is the Source Reliable?",
      "emoji": "✅",
      "definition": "A reliable source can be trusted to be true. An unreliable source cannot. A ten-question checklist helps judge whether a story is credible.",
      "sketchPrompt": "Draw a checklist of ten boxes. Write a short version of each question beside a tick box.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Story",
         "x": 0.5,
         "y": 0.12
        },
        {
         "label": "Reported elsewhere?",
         "x": 0.2,
         "y": 0.5
        },
        {
         "label": "Real author?",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Bias? Evidence?",
         "x": 0.8,
         "y": 0.5
        },
        {
         "label": "Reliable or not?",
         "x": 0.5,
         "y": 0.88
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ],
        [
         0,
         3
        ],
        [
         1,
         4
        ],
        [
         2,
         4
        ],
        [
         3,
         4
        ]
       ]
      },
      "sketchChecklist": [
       "reported elsewhere",
       "clear purpose",
       "known organisation",
       "believable",
       "logical argument",
       "spelling/grammar",
       "real author",
       "odd date",
       "bias",
       "other evidence"
      ],
      "keywords": [
       "reliable",
       "unreliable",
       "credible",
       "bias",
       "evidence",
       "author",
       "date"
      ],
      "distractors": [
       "colour",
       "length"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a reliable source?",
        "a": "A source that can be trusted to be true."
       },
       {
        "type": "KNOW",
        "q": "What is an unreliable source?",
        "a": "A source that cannot be trusted to be true."
       },
       {
        "type": "KNOW",
        "q": "Name three checklist questions for judging a story.",
        "a": "For example: Has it been reported anywhere else? Is the author a real person? Does it contain bias?"
       },
       {
        "type": "WHY",
        "q": "Why ask whether the story has been reported anywhere else?",
        "a": "A true story is usually reported by other sources too."
       },
       {
        "type": "WHY",
        "q": "Why does a spelling or grammar error matter (in text)?",
        "a": "It can be a warning that the source is careless or unreliable."
       },
       {
        "type": "EXPLAIN",
        "q": "The author is unknown, the date is odd and no other site reports it. Reliable?",
        "a": "Probably not: several checklist questions are answered with a warning."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain two questions you could ask to judge if a news story is credible.",
       "requiredKeywords": [
        "reported elsewhere",
        "author",
        "real person"
       ],
       "distractors": [
        "colour",
        "length"
       ],
       "fillSentence": [
        "Ask whether it has been",
        "___BLANK1___",
        "anywhere else, and whether the",
        "___BLANK2___",
        "is a real person."
       ],
       "blanks": [
        {
         "answer": "reported",
         "choices": [
          "reported",
          "deleted",
          "drawn"
         ]
        },
        {
         "answer": "author",
         "choices": [
          "author",
          "page",
          "title"
         ]
        }
       ],
       "modelSentence": "Ask whether it has been reported anywhere else, and whether the author is a real person.",
       "scrambledWords": [
        "Ask whether it has been reported anywhere else,",
        "and whether the author is a real person."
       ],
       "modelAnswer": "Ask whether it has been reported anywhere else, and whether the author is a real person."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is a reliable source?",
        "requiredKeywords": [
         "trusted",
         "true"
        ],
        "distractors": [
         "popular",
         "new"
        ],
        "fillSentence": [
         "A reliable source is one that can be",
         "___BLANK1___",
         "to be",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "trusted",
          "choices": [
           "seen",
           "copied",
           "trusted"
          ]
         },
         {
          "answer": "true",
          "choices": [
           "true",
           "long",
           "short"
          ]
         }
        ],
        "modelSentence": "A reliable source is one that can be trusted to be true.",
        "scrambledWords": [
         "A reliable source is one that can be trusted to be true."
        ],
        "modelAnswer": "A reliable source is one that can be trusted to be true."
       },
       {
        "command": "DECIDE",
        "text": "A story is on one website only, the author is unknown and the date looks odd. Is it reliable? Explain.",
        "requiredKeywords": [
         "not reliable",
         "only",
         "unknown"
        ],
        "distractors": [
         "reliable",
         "true"
        ],
        "fillSentence": [
         "It is probably",
         "___BLANK1___",
         "reliable because it is on",
         "___BLANK2___",
         "one site and the author is",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "not",
          "choices": [
           "not",
           "highly",
           "very"
          ]
         },
         {
          "answer": "only",
          "choices": [
           "many",
           "every",
           "only"
          ]
         },
         {
          "answer": "unknown",
          "choices": [
           "real",
           "famous",
           "unknown"
          ]
         }
        ],
        "modelSentence": "It is probably not reliable because it is on only one site and the author is unknown.",
        "scrambledWords": [
         "It is probably not reliable because it is on only one site and the author is unknown."
        ],
        "modelAnswer": "It is probably not reliable because it is on only one site and the author is unknown."
       }
      ]
     }
    }
   },
   "arguments-perspectives": {
    "label": "Arguments & Perspectives",
    "concepts": {
     "gp-argument": {
      "title": "Claim, Reason & Evidence",
      "emoji": "🧱",
      "definition": "An argument is a reason or set of reasons to justify a claim, perspective or action, usually supported by evidence. A claim says what I think. A reason says why. Evidence shows how I know.",
      "sketchPrompt": "Draw a three-step ladder: CLAIM at the top, REASON in the middle, EVIDENCE at the bottom. Write one example on each rung.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Claim: what I think",
         "x": 0.5,
         "y": 0.15
        },
        {
         "label": "Reason: why",
         "x": 0.5,
         "y": 0.5
        },
        {
         "label": "Evidence: how I know",
         "x": 0.5,
         "y": 0.85
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "claim (what I think)",
       "reason (why)",
       "evidence (how I know)"
      ],
      "keywords": [
       "claim",
       "reason",
       "evidence",
       "argument",
       "perspective",
       "justify"
      ],
      "distractors": [
       "fact",
       "opinion"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a claim?",
        "a": "A statement that something is true, usually without proof."
       },
       {
        "type": "KNOW",
        "q": "Which question does a reason answer?",
        "a": "Why do I think this?"
       },
       {
        "type": "KNOW",
        "q": "Which question does evidence answer?",
        "a": "How do I know this?"
       },
       {
        "type": "KNOW",
        "q": "What is an argument made up of?",
        "a": "A claim, reasons and evidence."
       },
       {
        "type": "COMPARE",
        "q": "Compare a reason and evidence.",
        "a": "A reason explains why. Evidence is something that backs it up, such as a study, a report or a quotation."
       },
       {
        "type": "EXPLAIN",
        "q": "'A report in The Telegraph suggests everyone should live abroad at least once.' Claim, reason or evidence?",
        "a": "Evidence."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain what an argument is made up of.",
       "requiredKeywords": [
        "claim",
        "reasons",
        "evidence"
       ],
       "distractors": [
        "fact",
        "opinion"
       ],
       "fillSentence": [
        "An argument is made up of a",
        "___BLANK1___",
        ",",
        "___BLANK2___",
        "and",
        "___BLANK3___",
        "."
       ],
       "blanks": [
        {
         "answer": "claim",
         "choices": [
          "claim",
          "date",
          "title"
         ]
        },
        {
         "answer": "reasons",
         "choices": [
          "reasons",
          "names",
          "dates"
         ]
        },
        {
         "answer": "evidence",
         "choices": [
          "pictures",
          "evidence",
          "jokes"
         ]
        }
       ],
       "modelSentence": "An argument is made up of a claim, reasons and evidence.",
       "scrambledWords": [
        "An argument is made up of a claim, reasons and evidence."
       ],
       "modelAnswer": "An argument is made up of a claim, reasons and evidence."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is a claim?",
        "requiredKeywords": [
         "statement",
         "true"
        ],
        "distractors": [
         "proof",
         "evidence"
        ],
        "fillSentence": [
         "A claim is a",
         "___BLANK1___",
         "that something is",
         "___BLANK2___",
         ", usually without proof."
        ],
        "blanks": [
         {
          "answer": "statement",
          "choices": [
           "statement",
           "question",
           "picture"
          ]
         },
         {
          "answer": "true",
          "choices": [
           "funny",
           "true",
           "false"
          ]
         }
        ],
        "modelSentence": "A claim is a statement that something is true, usually without proof.",
        "scrambledWords": [
         "A claim is a statement that something is true,",
         "usually without proof."
        ],
        "modelAnswer": "A claim is a statement that something is true, usually without proof."
       },
       {
        "command": "IDENTIFY",
        "text": "'Having different cultures in a city encourages tolerance among all people.' Is this a claim, reason or evidence? Explain.",
        "requiredKeywords": [
         "claim",
         "thinks"
        ],
        "distractors": [
         "reason",
         "evidence"
        ],
        "fillSentence": [
         "It is a",
         "___BLANK1___",
         "because it says what the author",
         "___BLANK2___",
         "."
        ],
        "blanks": [
         {
          "answer": "claim",
          "choices": [
           "claim",
           "reason",
           "proof"
          ]
         },
         {
          "answer": "thinks",
          "choices": [
           "knows",
           "sees",
           "thinks"
          ]
         }
        ],
        "modelSentence": "It is a claim because it says what the author thinks.",
        "scrambledWords": [
         "It is a claim because it says what the author thinks."
        ],
        "modelAnswer": "It is a claim because it says what the author thinks."
       }
      ]
     },
     "gp-judging-argument": {
      "title": "Finding & Judging an Argument",
      "emoji": "🕵️",
      "definition": "To find the parts of an argument ask: What does the author think (claim)? Why (reason)? How do they know (evidence)? Then judge it: does the reasoning justify the claim, and does the evidence support it?",
      "sketchPrompt": "Draw a text box. Underline the claim in one colour, the reason in another, the evidence in a third. Then add two tick boxes: Does the reasoning justify the claim? Does the evidence support it?",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Claim?",
         "x": 0.15,
         "y": 0.25
        },
        {
         "label": "Reason?",
         "x": 0.5,
         "y": 0.25
        },
        {
         "label": "Evidence?",
         "x": 0.85,
         "y": 0.25
        },
        {
         "label": "Justify? Support?",
         "x": 0.5,
         "y": 0.8
        }
       ],
       "arrows": [
        [
         0,
         3
        ],
        [
         1,
         3
        ],
        [
         2,
         3
        ]
       ]
      },
      "sketchChecklist": [
       "claim (underlined)",
       "reason (underlined)",
       "evidence (underlined)",
       "reasoning justifies claim?",
       "evidence supports claim?"
      ],
      "keywords": [
       "claim",
       "reason",
       "evidence",
       "justify",
       "support",
       "headline"
      ],
      "distractors": [
       "colour",
       "length"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "Which question helps you identify a claim?",
        "a": "What does the author think?"
       },
       {
        "type": "KNOW",
        "q": "Which question helps you identify evidence?",
        "a": "How does the author know this?"
       },
       {
        "type": "KNOW",
        "q": "Give two examples of evidence.",
        "a": "A scientific study report, or a quotation from someone."
       },
       {
        "type": "WHY",
        "q": "Why must a reason justify a claim?",
        "a": "If the reason does not fit the claim, the argument is weak."
       },
       {
        "type": "COMPARE",
        "q": "Compare 'Does the reasoning justify the claim?' and 'Does the evidence support the claim?'",
        "a": "The first checks the reason fits the claim. The second checks the evidence backs the claim up."
       },
       {
        "type": "EXPLAIN",
        "q": "'Young people love living in a new country' because 'they miss family and friends.' Does the reason justify the claim?",
        "a": "No. Missing family and friends does not show they love living there."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain how to judge whether an argument is convincing.",
       "requiredKeywords": [
        "reasoning",
        "justify",
        "evidence",
        "support"
       ],
       "distractors": [
        "colour",
        "length"
       ],
       "fillSentence": [
        "Ask whether the",
        "___BLANK1___",
        "justifies the claim and whether the evidence",
        "___BLANK2___",
        "the claim."
       ],
       "blanks": [
        {
         "answer": "reasoning",
         "choices": [
          "author",
          "reasoning",
          "title"
         ]
        },
        {
         "answer": "supports",
         "choices": [
          "repeats",
          "hides",
          "supports"
         ]
        }
       ],
       "modelSentence": "Ask whether the reasoning justifies the claim and whether the evidence supports the claim.",
       "scrambledWords": [
        "Ask whether the reasoning justifies the claim and whether the evidence supports the claim."
       ],
       "modelAnswer": "Ask whether the reasoning justifies the claim and whether the evidence supports the claim."
      },
      "extraQuestions": [
       {
        "command": "STATE",
        "text": "Which question can you ask to identify the author's claim?",
        "requiredKeywords": [
         "What does the author think"
        ],
        "distractors": [
         "Why",
         "How"
        ],
        "fillSentence": [
         "Ask: '",
         "___BLANK1___",
         "does the author",
         "___BLANK2___",
         "?'"
        ],
        "blanks": [
         {
          "answer": "What",
          "choices": [
           "What",
           "Why",
           "How"
          ]
         },
         {
          "answer": "think",
          "choices": [
           "know",
           "say",
           "think"
          ]
         }
        ],
        "modelSentence": "Ask: 'What does the author think?'",
        "scrambledWords": [
         "Ask: 'What does the author think?'"
        ],
        "modelAnswer": "Ask: 'What does the author think?'"
       },
       {
        "command": "DECIDE",
        "text": "'Young people love living in a new country' because 'they miss their family and friends.' Is the reason a good one? Explain.",
        "requiredKeywords": [
         "does not justify",
         "missing"
        ],
        "distractors": [
         "justifies",
         "good reason"
        ],
        "fillSentence": [
         "No.",
         "___BLANK1___",
         "family and friends does",
         "___BLANK2___",
         "justify the claim."
        ],
        "blanks": [
         {
          "answer": "Missing",
          "choices": [
           "Loving",
           "Missing",
           "Meeting"
          ]
         },
         {
          "answer": "not",
          "choices": [
           "always",
           "not",
           "also"
          ]
         }
        ],
        "modelSentence": "No. Missing family and friends does not justify the claim.",
        "scrambledWords": [
         "No.",
         "Missing family and friends does not justify the claim."
        ],
        "modelAnswer": "No. Missing family and friends does not justify the claim."
       }
      ]
     },
     "gp-bias": {
      "title": "Bias",
      "emoji": "🧭",
      "definition": "Bias is a judgement based on a personal point of view. A biased author favours one side and may leave out other facts or other views.",
      "sketchPrompt": "Draw a set of scales tipped to one side. On the heavy side write 'one point of view'; on the light side write 'other views left out'.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "One side",
         "x": 0.2,
         "y": 0.3
        },
        {
         "label": "Other views left out",
         "x": 0.8,
         "y": 0.3
        },
        {
         "label": "Bias",
         "x": 0.5,
         "y": 0.82
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "scales tipped",
       "one point of view",
       "other views left out"
      ],
      "keywords": [
       "bias",
       "one-sided",
       "point of view",
       "favouring",
       "perspective",
       "facts"
      ],
      "distractors": [
       "more facts",
       "balanced"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is bias?",
        "a": "A judgement based on a personal point of view."
       },
       {
        "type": "KNOW",
        "q": "What does a biased person often refuse to do?",
        "a": "Take different perspectives or other people's opinions into account."
       },
       {
        "type": "WHY",
        "q": "Why is a biased source weaker?",
        "a": "It may not present all the facts or give a reasoned argument."
       },
       {
        "type": "IDENTIFY",
        "q": "'The article is biased because the author works for the company.' What kind of statement is this?",
        "a": "An evaluation that points out bias."
       },
       {
        "type": "COMPARE",
        "q": "Compare a balanced argument and a one-sided argument.",
        "a": "A balanced argument gives evidence for several sides. A one-sided argument gives only one side."
       },
       {
        "type": "EXPLAIN",
        "q": "A phone company writes an article praising its own phone. Is there likely to be bias?",
        "a": "Yes. The company wants to favour its own product."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why a biased source may be less reliable.",
       "requiredKeywords": [
        "one side",
        "facts",
        "favours"
       ],
       "distractors": [
        "more facts",
        "balanced"
       ],
       "fillSentence": [
        "A biased author favours",
        "___BLANK1___",
        "side and may not present all the",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "one",
         "choices": [
          "every",
          "one",
          "both"
         ]
        },
        {
         "answer": "facts",
         "choices": [
          "names",
          "dates",
          "facts"
         ]
        }
       ],
       "modelSentence": "A biased author favours one side and may not present all the facts.",
       "scrambledWords": [
        "A biased author favours one side and may not present all the facts."
       ],
       "modelAnswer": "A biased author favours one side and may not present all the facts."
      },
      "extraQuestions": [
       {
        "command": "WHAT IS",
        "text": "What is bias?",
        "requiredKeywords": [
         "judgement",
         "personal point of view"
        ],
        "distractors": [
         "fact",
         "proof"
        ],
        "fillSentence": [
         "Bias is a",
         "___BLANK1___",
         "based on a personal",
         "___BLANK2___",
         "of view."
        ],
        "blanks": [
         {
          "answer": "judgement",
          "choices": [
           "fact",
           "judgement",
           "proof"
          ]
         },
         {
          "answer": "point",
          "choices": [
           "map",
           "point",
           "title"
          ]
         }
        ],
        "modelSentence": "Bias is a judgement based on a personal point of view.",
        "scrambledWords": [
         "Bias is a judgement based on a personal point of view."
        ],
        "modelAnswer": "Bias is a judgement based on a personal point of view."
       },
       {
        "command": "DECIDE",
        "text": "A company writes an article praising its own product. Is there likely to be bias? Explain.",
        "requiredKeywords": [
         "favour",
         "favour",
         "company"
        ],
        "distractors": [
         "no bias",
         "neutral"
        ],
        "fillSentence": [
         "Yes, because the",
         "___BLANK1___",
         "wants to",
         "___BLANK2___",
         "its own product."
        ],
        "blanks": [
         {
          "answer": "company",
          "choices": [
           "school",
           "company",
           "reader"
          ]
         },
         {
          "answer": "favour",
          "choices": [
           "favour",
           "hide",
           "delete"
          ]
         }
        ],
        "modelSentence": "Yes, because the company wants to favour its own product.",
        "scrambledWords": [
         "Yes, because the company wants to favour its own product."
        ],
        "modelAnswer": "Yes, because the company wants to favour its own product."
       }
      ]
     },
     "gp-purpose-audience": {
      "title": "Purpose & Audience",
      "emoji": "🎯",
      "definition": "The purpose of a text is why it was written. The audience is the group of people it is written for. The title can give clues to both.",
      "sketchPrompt": "Draw three text covers (recipe book, tourist guide, joke book). Under each write its purpose and its audience.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Text",
         "x": 0.5,
         "y": 0.12
        },
        {
         "label": "Purpose: why",
         "x": 0.2,
         "y": 0.6
        },
        {
         "label": "Audience: who",
         "x": 0.8,
         "y": 0.6
        }
       ],
       "arrows": [
        [
         0,
         1
        ],
        [
         0,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "purpose",
       "audience",
       "recipe → instruct",
       "tourist guide → inform",
       "joke book → entertain"
      ],
      "keywords": [
       "purpose",
       "audience",
       "entertain",
       "persuade",
       "inform",
       "instruct",
       "title"
      ],
      "distractors": [
       "when",
       "where"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is the purpose of a text?",
        "a": "Why it was written."
       },
       {
        "type": "KNOW",
        "q": "What is the audience of a text?",
        "a": "The group of people it is written for."
       },
       {
        "type": "KNOW",
        "q": "Name four purposes a text can have.",
        "a": "To entertain, persuade, advise, argue, describe, inform or instruct."
       },
       {
        "type": "COMPARE",
        "q": "Compare purpose and audience.",
        "a": "Purpose is why it was written. Audience is who it is written for."
       },
       {
        "type": "EXPLAIN",
        "q": "What is the purpose of a recipe?",
        "a": "To instruct: it tells you how to make a meal."
       },
       {
        "type": "EXPLAIN",
        "q": "Who is a joke book aimed at?",
        "a": "People who want a laugh."
       }
      ],
      "question": {
       "command": "STATE",
       "text": "What is the difference between the purpose and the audience of a text?",
       "requiredKeywords": [
        "why",
        "who"
       ],
       "distractors": [
        "when",
        "where"
       ],
       "fillSentence": [
        "The purpose is",
        "___BLANK1___",
        "it was written. The audience is",
        "___BLANK2___",
        "it is written for."
       ],
       "blanks": [
        {
         "answer": "why",
         "choices": [
          "when",
          "where",
          "why"
         ]
        },
        {
         "answer": "who",
         "choices": [
          "who",
          "how",
          "when"
         ]
        }
       ],
       "modelSentence": "The purpose is why it was written. The audience is who it is written for.",
       "scrambledWords": [
        "The purpose is why it was written.",
        "The audience is who it is written for."
       ],
       "modelAnswer": "The purpose is why it was written. The audience is who it is written for."
      },
      "extraQuestions": [
       {
        "command": "LIST",
        "text": "List four purposes a text can have.",
        "requiredKeywords": [
         "entertain",
         "persuade",
         "inform",
         "instruct"
        ],
        "distractors": [
         "delete",
         "hide"
        ],
        "fillSentence": [
         "A text can",
         "___BLANK1___",
         ", persuade, advise, argue, describe,",
         "___BLANK2___",
         "or instruct."
        ],
        "blanks": [
         {
          "answer": "entertain",
          "choices": [
           "hide",
           "delete",
           "entertain"
          ]
         },
         {
          "answer": "inform",
          "choices": [
           "copy",
           "draw",
           "inform"
          ]
         }
        ],
        "modelSentence": "A text can entertain, persuade, advise, argue, describe, inform or instruct.",
        "scrambledWords": [
         "A text can entertain, persuade, advise, argue, describe, inform or instruct."
        ],
        "modelAnswer": "A text can entertain, persuade, advise, argue, describe, inform or instruct."
       },
       {
        "command": "IDENTIFY",
        "text": "A tourist guide to a town: what is its audience and purpose?",
        "requiredKeywords": [
         "people",
         "visiting",
         "inform"
        ],
        "distractors": [
         "students",
         "entertain"
        ],
        "fillSentence": [
         "Its audience is",
         "___BLANK1___",
         "who want to",
         "___BLANK2___",
         "the town, and its purpose is to",
         "___BLANK3___",
         "."
        ],
        "blanks": [
         {
          "answer": "people",
          "choices": [
           "people",
           "authors",
           "judges"
          ]
         },
         {
          "answer": "visit",
          "choices": [
           "build",
           "visit",
           "leave"
          ]
         },
         {
          "answer": "inform",
          "choices": [
           "argue",
           "hide",
           "inform"
          ]
         }
        ],
        "modelSentence": "Its audience is people who want to visit the town, and its purpose is to inform.",
        "scrambledWords": [
         "Its audience is people who want to visit the town,",
         "and its purpose is to inform."
        ],
        "modelAnswer": "Its audience is people who want to visit the town, and its purpose is to inform."
       }
      ]
     },
     "gp-fact-opinion": {
      "title": "Fact, Opinion & Perspective",
      "emoji": "💬",
      "definition": "A fact can be proven true. An opinion is what someone thinks and cannot be proven. Both can be used as evidence, but an opinion is weaker. A perspective is a certain view about an issue.",
      "sketchPrompt": "Draw two speech bubbles: one with a fact and one with an opinion about the same topic. Under each write 'can be proven' or 'cannot be proven'.",
      "sketchGuide": {
       "shapes": [
        {
         "label": "Fact: proven",
         "x": 0.2,
         "y": 0.35
        },
        {
         "label": "Opinion: not proven",
         "x": 0.8,
         "y": 0.35
        },
        {
         "label": "Perspective",
         "x": 0.5,
         "y": 0.82
        }
       ],
       "arrows": [
        [
         0,
         2
        ],
        [
         1,
         2
        ]
       ]
      },
      "sketchChecklist": [
       "fact: can be proven",
       "opinion: cannot be proven",
       "perspective: a view on an issue"
      ],
      "keywords": [
       "fact",
       "opinion",
       "perspective",
       "evidence",
       "proven",
       "weaker"
      ],
      "distractors": [
       "can be proven",
       "statistics"
      ],
      "flashcards": [
       {
        "type": "KNOW",
        "q": "What is a fact?",
        "a": "Something that can be proven to be true."
       },
       {
        "type": "KNOW",
        "q": "What is an opinion?",
        "a": "What someone thinks. It cannot be proven."
       },
       {
        "type": "KNOW",
        "q": "What is a perspective?",
        "a": "A certain view about or attitude towards an issue."
       },
       {
        "type": "WHY",
        "q": "Why is an opinion weaker evidence than a fact?",
        "a": "An opinion cannot be proven, so it may only show what one person thinks."
       },
       {
        "type": "COMPARE",
        "q": "Compare a fact and an opinion as evidence.",
        "a": "Both can be used as evidence. A fact is stronger because it can be proven."
       },
       {
        "type": "EXPLAIN",
        "q": "'Bangkok is the capital of Thailand.' Fact or opinion?",
        "a": "Fact: it can be proven true."
       }
      ],
      "question": {
       "command": "EXPLAIN",
       "text": "Explain why an opinion is weaker evidence than a fact.",
       "requiredKeywords": [
        "cannot be proven",
        "thinks"
       ],
       "distractors": [
        "can be proven",
        "statistics"
       ],
       "fillSentence": [
        "An opinion",
        "___BLANK1___",
        "be proven. It is only what one person",
        "___BLANK2___",
        "."
       ],
       "blanks": [
        {
         "answer": "cannot",
         "choices": [
          "cannot",
          "can",
          "must"
         ]
        },
        {
         "answer": "thinks",
         "choices": [
          "owns",
          "knows",
          "thinks"
         ]
        }
       ],
       "modelSentence": "An opinion cannot be proven. It is only what one person thinks.",
       "scrambledWords": [
        "An opinion cannot be proven.",
        "It is only what one person thinks."
       ],
       "modelAnswer": "An opinion cannot be proven. It is only what one person thinks."
      },
      "extraQuestions": [
       {
        "command": "DEFINE",
        "text": "Define 'fact' and 'opinion'.",
        "requiredKeywords": [
         "proven",
         "what someone thinks"
        ],
        "distractors": [
         "guess",
         "rumour"
        ],
        "fillSentence": [
         "A fact can be",
         "___BLANK1___",
         "to be true. An opinion is what someone",
         "___BLANK2___",
         "and cannot be proven."
        ],
        "blanks": [
         {
          "answer": "proven",
          "choices": [
           "heard",
           "guessed",
           "proven"
          ]
         },
         {
          "answer": "thinks",
          "choices": [
           "knows",
           "sees",
           "thinks"
          ]
         }
        ],
        "modelSentence": "A fact can be proven to be true. An opinion is what someone thinks and cannot be proven.",
        "scrambledWords": [
         "A fact can be proven to be true.",
         "An opinion is what someone thinks and cannot be proven."
        ],
        "modelAnswer": "A fact can be proven to be true. An opinion is what someone thinks and cannot be proven."
       },
       {
        "command": "CLASSIFY",
        "text": "'Cats are better pets than dogs.' Is this a fact or an opinion? Explain.",
        "requiredKeywords": [
         "opinion",
         "cannot be proven"
        ],
        "distractors": [
         "fact",
         "proven"
        ],
        "fillSentence": [
         "It is an",
         "___BLANK1___",
         "because it",
         "___BLANK2___",
         "be proven."
        ],
        "blanks": [
         {
          "answer": "opinion",
          "choices": [
           "answer",
           "fact",
           "opinion"
          ]
         },
         {
          "answer": "cannot",
          "choices": [
           "cannot",
           "can",
           "must"
          ]
         }
        ],
        "modelSentence": "It is an opinion because it cannot be proven.",
        "scrambledWords": [
         "It is an opinion because it cannot be proven."
        ],
        "modelAnswer": "It is an opinion because it cannot be proven."
       }
      ]
     }
    }
   }
  }
 }
};

const ELEMENTS = [{"s": "H", "n": "Hydrogen", "p": 1, "g": "I", "sh": [1]}, {"s": "He", "n": "Helium", "p": 1, "g": "VIII", "sh": [2]}, {"s": "Li", "n": "Lithium", "p": 2, "g": "I", "sh": [2, 1]}, {"s": "B", "n": "Boron", "p": 2, "g": "III", "sh": [2, 3]}, {"s": "C", "n": "Carbon", "p": 2, "g": "IV", "sh": [2, 4]}, {"s": "N", "n": "Nitrogen", "p": 2, "g": "V", "sh": [2, 5]}, {"s": "O", "n": "Oxygen", "p": 2, "g": "VI", "sh": [2, 6]}, {"s": "F", "n": "Fluorine", "p": 2, "g": "VII", "sh": [2, 7]}, {"s": "Ne", "n": "Neon", "p": 2, "g": "VIII", "sh": [2, 8]}, {"s": "Na", "n": "Sodium", "p": 3, "g": "I", "sh": [2, 8, 1]}, {"s": "Mg", "n": "Magnesium", "p": 3, "g": "II", "sh": [2, 8, 2]}, {"s": "Al", "n": "Aluminium", "p": 3, "g": "III", "sh": [2, 8, 3]}, {"s": "Si", "n": "Silicon", "p": 3, "g": "IV", "sh": [2, 8, 4]}, {"s": "P", "n": "Phosphorus", "p": 3, "g": "V", "sh": [2, 8, 5]}, {"s": "S", "n": "Sulfur", "p": 3, "g": "VI", "sh": [2, 8, 6]}, {"s": "Cl", "n": "Chlorine", "p": 3, "g": "VII", "sh": [2, 8, 7]}, {"s": "Ar", "n": "Argon", "p": 3, "g": "VIII", "sh": [2, 8, 8]}, {"s": "K", "n": "Potassium", "p": 4, "g": "I", "sh": [2, 8, 8, 1]}, {"s": "Ca", "n": "Calcium", "p": 4, "g": "II", "sh": [2, 8, 8, 2]}, {"s": "Ga", "n": "Gallium", "p": 4, "g": "III", "sh": [2, 8, 18, 3]}, {"s": "Ge", "n": "Germanium", "p": 4, "g": "IV", "sh": [2, 8, 18, 4]}, {"s": "Se", "n": "Selenium", "p": 4, "g": "VI", "sh": [2, 8, 18, 6]}, {"s": "Br", "n": "Bromine", "p": 4, "g": "VII", "sh": [2, 8, 18, 7]}, {"s": "Kr", "n": "Krypton", "p": 4, "g": "VIII", "sh": [2, 8, 18, 8]}, {"s": "Rb", "n": "Rubidium", "p": 5, "g": "I", "sh": [2, 8, 18, 8, 1]}, {"s": "In", "n": "Indium", "p": 5, "g": "III", "sh": [2, 8, 18, 18, 3]}, {"s": "Sn", "n": "Tin", "p": 5, "g": "IV", "sh": [2, 8, 18, 18, 4]}, {"s": "Sb", "n": "Antimony", "p": 5, "g": "V", "sh": [2, 8, 18, 18, 5]}, {"s": "Te", "n": "Tellurium", "p": 5, "g": "VI", "sh": [2, 8, 18, 18, 6]}, {"s": "I", "n": "Iodine", "p": 5, "g": "VII", "sh": [2, 8, 18, 18, 7]}, {"s": "Cs", "n": "Caesium", "p": 6, "g": "I", "sh": [2, 8, 18, 18, 8, 1]}, {"s": "Tl", "n": "Thallium", "p": 6, "g": "III", "sh": [2, 8, 18, 32, 18, 3]}, {"s": "Pb", "n": "Lead", "p": 6, "g": "IV", "sh": [2, 8, 18, 32, 18, 4]}, {"s": "Po", "n": "Polonium", "p": 6, "g": "VI", "sh": [2, 8, 18, 32, 18, 6]}, {"s": "At", "n": "Astatine", "p": 6, "g": "VII", "sh": [2, 8, 18, 32, 18, 7]}, {"s": "Rn", "n": "Radon", "p": 6, "g": "VIII", "sh": [2, 8, 18, 32, 18, 8]}, {"s": "Fr", "n": "Francium", "p": 7, "g": "I", "sh": [2, 8, 18, 32, 18, 8, 1]}, {"s": "Ra", "n": "Radium", "p": 7, "g": "II", "sh": [2, 8, 18, 32, 18, 8, 2]}];
const TEXT_DRILL = {"fo": {"label": "Fact or opinion", "options": ["Fact", "Opinion"], "items": [["Water boils at 100°C at sea level.", "Fact", "It can be proven true by measuring."], ["Cats are better pets than dogs.", "Opinion", "It is what someone thinks and cannot be proven."], ["Bangkok is the capital of Thailand.", "Fact", "It can be checked and proven true."], ["Summer is the best season.", "Opinion", "'Best' depends on what a person thinks."], ["The Earth orbits the Sun.", "Fact", "It has been proven by science."], ["Homework is boring.", "Opinion", "It is a personal feeling, not something that can be proven."], ["Humans need oxygen to breathe.", "Fact", "It can be proven true."], ["Everyone should learn to swim.", "Opinion", "'Should' shows what someone thinks."], ["Our school has two football fields.", "Fact", "It can be checked by counting."], ["Pizza is the tastiest food.", "Opinion", "Taste is personal."]]}, "cre": {"label": "Claim, reason or evidence", "options": ["Claim", "Reason", "Evidence"], "items": [["Schools should start later in the morning.", "Claim", "It says what the author thinks."], ["...because teenagers need more sleep to concentrate.", "Reason", "It answers: Why do I think this?"], ["A study of 500 students found that grades improved when school started later.", "Evidence", "It answers: How do I know this? It is a study."], ["Plastic bags should be banned.", "Claim", "It says what the author thinks."], ["...because they pollute the sea and harm animals.", "Reason", "It explains why the claim is made."], ["A government report shows that plastic waste fell after a ban was introduced.", "Evidence", "A report backs up the claim."], ["Young people love living in a new country.", "Claim", "It states what the author thinks is true."], ["...because they meet new friends and learn new things.", "Reason", "It explains why the claim is made."], ["A survey found most students who studied abroad said they were happy.", "Evidence", "A survey is evidence that supports the claim."], ["Everyone should live abroad at least once.", "Claim", "It says what the author thinks should happen."]]}, "ae": {"label": "Analysis or evaluation", "options": ["Analysis", "Evaluation"], "items": [["It is a bit outdated as it was written in 2010.", "Evaluation", "It judges a weakness of the source."], ["The argument cites expert views.", "Evaluation", "It judges a strength."], ["The article is biased because the author works for the company.", "Evaluation", "It judges the source as biased."], ["It is a bit one-sided.", "Evaluation", "It judges the argument."], ["This is due to advances in technology.", "Analysis", "It explains a cause. It does not judge the quality."], ["Factual evidence is lacking.", "Evaluation", "It judges a weakness."], ["It uses a lot of good examples.", "Evaluation", "It judges a strength."], ["The text has three main points: cost, safety and speed.", "Analysis", "It breaks the text down into parts."], ["The author compares two ways of travelling.", "Analysis", "It describes how the text is built."], ["The source is unreliable because the author is unknown.", "Evaluation", "It judges the source."]]}, "tf": {"label": "True or false", "options": ["True", "False"], "items": [["Teenagers go through a growth spurt in height and weight.", "True", "Rapid growth in height and weight is a physical change in the teenage years."], ["Peer groups have less influence on teenagers than on young children.", "False", "Peer groups have a greater influence on teenagers."], ["Mood changes are a normal part of the teenage years.", "True", "Intense mood shifts are an emotional change."], ["Talking to a trusted adult is a healthy way to cope with changes.", "True", "Open dialogue with trusted adults is a coping strategy."], ["Exercise, creative hobbies and rest help manage stress.", "True", "They are positive stress-management techniques."], ["Sexual harassment is acceptable if the person is polite.", "False", "It is unwanted and unwelcome behaviour, however polite."], ["Abuse of power is a root cause of sexual harassment.", "True", "Power imbalances, poor self-control and stereotypes are root causes."], ["Sexual harassment can disrupt a student's schoolwork.", "True", "Effects include trauma, anxiety, safety and academic disruption."], ["If someone harasses you, you should keep it a secret.", "False", "You should report it to school authorities, parents or guardians."], ["Saying a firm, clear 'No' is a way to refuse.", "True", "Assertive refusal means speaking up immediately."], ["Only girls can experience sexual harassment.", "False", "Anyone can be harassed. It is about unwanted behaviour."], ["Gender stereotypes can be a cause of sexual harassment.", "True", "Societal gender stereotypes are one root cause."], ["Teenagers should eat balanced meals from all food groups.", "True", "Balanced meals fuel rapid growth."], ["Skipping meals regularly is a healthy eating habit.", "False", "Regular mealtimes are a healthy habit."], ["Drinking enough water is part of healthy eating.", "True", "Staying hydrated is a healthy habit."], ["Ultra-processed foods should be minimised.", "True", "They are low in fibre and linked to health problems."], ["Iron-deficiency anaemia is caused by too little iron.", "True", "Its name says the cause: lack of iron."], ["Eating disorders do not need help from anyone.", "False", "They are serious conditions: talk to a trusted adult or a doctor."]]}};
const NET_DRILL = {"dev": {"label": "Which device?", "options": ["Server", "Switch", "WAP", "Router"], "items": [["A powerful computer connected to a network that serves other devices.", "Server", "A server is a powerful computer that serves other devices."], ["Connects multiple wired devices and stores the MAC address of each one.", "Switch", "A switch stores MAC addresses so data goes only to the right device."], ["Lets laptops connect to the network using Wi-Fi.", "WAP", "WAP = wireless access point."], ["Connects the gaming station's network to the Internet.", "Router", "A router (with a modem) connects a local network to the Internet."], ["The 5 PCs and the printer use Ethernet. What joins them into one network?", "Switch", "Wired devices join through a switch."], ["The 5 laptops use Wi-Fi. What do they connect through?", "WAP", "Wi-Fi devices connect through a wireless access point."], ["The exam says: add hardware so you can connect to the Internet.", "Router", "Add a router (and a modem) between your network and the Internet."], ["Stores the MAC address of every device that is connected to it.", "Switch", "MAC addresses are stored by the switch."], ["The short name for a wireless access point.", "WAP", "W-A-P: wireless access point."], ["Usually very powerful, and shares data or services across a network.", "Server", "That is a server (not 'sever')."]]}, "line": {"label": "Solid or dashed line?", "options": ["Solid line", "Dashed line"], "items": [["A PC connected by an Ethernet cable.", "Solid line", "Wired links are drawn with solid lines."], ["A laptop connected by Wi-Fi.", "Dashed line", "Wireless links are drawn with dashed lines."], ["A phone connected by 4G/5G.", "Dashed line", "Mobile data is wireless, so dashed."], ["A smartwatch connected to a phone by Bluetooth.", "Dashed line", "Bluetooth is wireless, so dashed."], ["A printer connected by Ethernet.", "Solid line", "Ethernet is a cable, so solid."], ["The switch connected to the router by a cable.", "Solid line", "A cable is wired, so solid."], ["A fibre optic cable.", "Solid line", "Cables are wired, so solid."], ["A tablet connected to a WAP.", "Dashed line", "WAP links are wireless, so dashed."]]}, "zone": {"label": "PAN, LAN or WAN?", "options": ["PAN", "LAN", "WAN"], "items": [["A phone and a smartwatch linked by Bluetooth.", "PAN", "A PAN is around one person."], ["5 PCs and a printer in one gaming station.", "LAN", "A LAN covers one site."], ["The Internet.", "WAN", "The Internet is the largest WAN."], ["Several LANs joined together over a large area.", "WAN", "A WAN joins many LANs over a large area."], ["The computers in one school computer room.", "LAN", "One site = LAN."], ["A phone and wireless earbuds.", "PAN", "Around one person = PAN."], ["Laptops on Wi-Fi inside the same gaming station.", "LAN", "Same site = LAN."]]}, "speed": {"label": "Faster or slower?", "options": ["Faster", "Slower"], "items": [["5G compared with 4G.", "Faster", "Each new mobile generation is faster."], ["2G compared with 3G.", "Slower", "2G is older and slower."], ["4G compared with 5G.", "Slower", "5G is the newer, faster generation."], ["3G compared with 2G.", "Faster", "3G is newer than 2G."], ["5G compared with 2G.", "Faster", "5G is much faster than 2G."], ["2G compared with 4G.", "Slower", "4G is newer and faster."]]}};
const EXAM_TRAPS = [{"subject": "Chemistry", "emoji": "⚛️", "items": ["Period = Hindu-Arabic (3). Group = Roman (II). Never 'Period III' or 'Group 2'.", "Number of shells = Period. Valence electrons = Group (helium has 2).", "O₂, Br₂ and F₂ are two-atom molecules: draw two overlapping outer shells with shared pairs.", "Always label the valence electrons on atomic models.", "Filtration residue = solid on the paper; filtrate = liquid through.", "Chromatography baseline in pencil, above the solvent level.", "When balancing, change coefficients, never subscripts.", "Ion charges: Group I +1, II +2, III +3 (metals lose electrons). Group V −3, VI −2, VII −1 (non-metals gain electrons).", "Ionic formula: charges from the Group, swap the numbers, simplify (MgO, not Mg₂O₂). Metal first.", "Naming: metal first and unchanged, non-metal ending becomes -ide (sulfur → sulfide). The numbers in the formula are not in the name.", "Dot-and-cross for ionic compounds: the metal TRANSFERS electrons (it does not share). Put each ion in square brackets with its charge.", "Acid = excess H⁺, turns blue litmus RED. Base = excess OH⁻, turns red litmus BLUE. pH below 7 acid, 7 neutral, above 7 base.", "One pH unit = TEN times. pH 1 is ten times more acidic than pH 2, not twice.", "Phenolphthalein is pink only in a base. Methyl orange is red-orange in acid and yellow in neutral and base. Universal indicator: red → green → purple.", "Neutralisation: acid + base → salt + water. The mixture is closer to neutral, not always exactly pH 7.", "Crystallisation: dissolve, heat to evaporate most of the solvent, cool, filter and dry. Evaporation drives ALL the solvent off.", "Simple distillation = very different boiling points. Fractional distillation = close boiling points and a fractionating column. Cold water goes in at the BOTTOM of the condenser.", "Single displacement: A + BC → AC + B. Double displacement: AB + CD → AD + CB. Combustion makes CO₂ + H₂O + heat.", "Transition metals need a Roman numeral: iron(III) chloride is FeCl₃. The numeral is the metal's charge, not the number of atoms.", "Polyatomic ion in brackets only if you need more than one: Mg(NO₃)₂ but CaCO₃ and CuSO₄. Never change the polyatomic name to -ide (sulfate, not sulfide).", "Covalent (non-metal + non-metal): prefixes give the subscripts, so do NOT criss-cross. Prefixes: mono 1, di 2, tri 3, tetra 4, penta 5. N₂O₄ = dinitrogen tetroxide.", "Decide the rule first: metal + non-metal = stem-ide; transition metal = Roman numeral; polyatomic ion = keep its name; non-metal + non-metal = Greek prefixes."]}, {"subject": "Physics", "emoji": "⚡", "items": ["Always write the unit: m/s, km/h, N, N·m, Pa.", "Speed = distance ÷ time (divide!). Check the time unit matches the distance unit.", "Moment = force × distance from the pivot, in N·m.", "Pressure = force ÷ area. Small area → HIGH pressure.", "Ray diagrams: ruler, dashed normal at 90°, arrows on every ray, angles from the normal.", "If the angle is given from the mirror surface, subtract it from 90° first.", "Air → glass or water: light bends towards the normal.", "Asteroid = rocky, meteoroid = small fragment, comet = icy with a tail.", "Mass is in kg and weight is in N. Weight = mass × g. Mass never changes; weight changes with gravity.", "Use the value of g the question gives (for example 10 N/kg). Write the unit N.", "Balanced forces = equal size AND opposite direction, so the resultant is 0 N. It does not mean 'no forces'.", "Same direction: add the forces. Opposite directions: subtract.", "Force arrows: draw from the object, point the right way, make bigger forces longer, and label every arrow.", "A resting object still has forces on it: weight down and contact force up.", "Distance = whole path. Displacement = straight line start to end. Distance is never less than displacement.", "Speed has no direction. Velocity does. Convert units first (km → m, min → s) before dividing.", "Distance–time graph: flat = stopped, straight diagonal = constant speed, curve up = accelerating, curve flattening = decelerating. Steeper = faster.", "Principle of moments: clockwise moment = anticlockwise moment. Write the equation first, then solve for the unknown. Keep the units the same (cm with cm, or m with m).", "Atmospheric pressure DROPS as altitude increases. About 100 000 Pa at sea level.", "Gas pressure goes up when more gas is added or the same gas is squashed into a smaller volume (more collisions with the walls).", "Force = pressure × area. Area = force ÷ pressure. Check which quantity the question wants before you divide or multiply.", "Distance–time graph: a straight line is 'constant speed', not 'slow', 'fast' or 'increasing speed'. A flat line is stationary. A line sloping down means moving back towards the start.", "Resultant force = the difference of opposite forces. 220 N forward and 160 N back gives 60 N forward. Do not write just one of the forces.", "The effect of a resultant force is to change the motion: speed up, slow down or change direction. In the direction of motion it makes the object speed up (accelerate). 'Momentum' is not an effect.", "Average speed for one part of a journey uses only that part's distance and time (18 m ÷ 1.2 s). Do not add all the distances unless the question asks for the whole journey.", "Speed is in m/s, not m. Check the unit on the answer line.", "Moments sense-check: the force further from the pivot is the smaller one. If your answer is bigger than the other force, check the decimal point (2.32 N, not 23 N).", "Keep the area unit the question uses: 12 N ÷ 25 cm² = 0.48 N/cm². For Pa, change cm² to m² first (divide by 10 000)."]}, {"subject": "Computer / ICT", "emoji": "💻", "items": ["PAN = smallest (one person), LAN = one site, WAN = largest area.", "Copper cables send electrical signals. Fibre optic cables send pulses of light.", "Wired = faster and more secure but limits movement. Wireless = mobile but easier to intercept.", "Echo check: the receiver sends a copy back and the SENDER compares it.", "A firewall filters data packets. Antivirus scans for and removes malicious software. Do not mix them up.", "The OS manages hardware (CPU, RAM, storage), files, applications and the GUI.", "Flowcharts: rectangle = action, diamond = decision, arrows show direction.", "Switch = wired, stores MAC addresses. WAP = Wi-Fi. Router = connects to the Internet. Server = powerful computer that serves others.", "CLI = the user TYPES commands. GUI = pictures and a pointer.", "ARQ: acknowledgement + timeout. Negative acknowledgement or no acknowledgement = send again.", "Network drawing: solid line = wired, dashed line = wireless. Label LAN, PAN and WAN, and add a router to reach the Internet.", "Draw devices as simple labelled boxes, not detailed pictures. Marks are for connections and labels.", "Read device names carefully: some exam options are misspelt (for example 'Sever' means Server).", "Flowchart shapes: oval = START / STOP, parallelogram = INPUT / OUTPUT, rectangle = process (a calculation), diamond = decision.", "Pseudocode order: START, the INPUTs, the calculation, OUTPUT, STOP. Inputs always come BEFORE the calculation."]}, {"subject": "Biology", "emoji": "🧬", "items": ["Vitamin C → scurvy, vitamin D → rickets, vitamin B → beri-beri.", "Growth = measurable (size, mass). Development = skills and complexity.", "Carbon monoxide binds haemoglobin, so less oxygen is carried. Tar coats the lungs and destroys cilia.", "Muscles only PULL. Bending: biceps contracts, triceps relaxes. Straightening: the opposite.", "Energy needs depend on age, sex, activity and growth, so there is no single 'right' amount for everyone.", "Fibre cannot be digested but helps the gut. UPFs are low in fibre and linked to diabetes.", "Use the full word and spelling: haemoglobin, carbohydrates, antagonistic.", "Monosaccharide = 1 sugar, disaccharide = 2 sugars, polysaccharide (starch) = hundreds to thousands. Glucose = C₆H₁₂O₆.", "Benedict's with a reducing sugar: blue → green → orange → brick-red. More sugar = redder. Iodine with starch: orange-brown → blue-black.", "Vitamin D is made in the skin by sunlight. Vitamin A is fat-soluble and stored in the liver. Too much from animal sources = hypervitaminosis A. Too much beta-carotene from plants only turns the skin orange."]}, {"subject": "Social Studies", "emoji": "🌏", "items": ["Evaluation means JUDGE (strengths and weaknesses). Analysis means explain or break down.", "Claim = what I think. Reason = why. Evidence = how I know.", "Check a supposed fact in MORE THAN ONE source and find the original source.", "An opinion can be evidence, but it is weaker than a fact because it cannot be proven.", "Purpose = why it was written. Audience = who it is written for.", "Bias = a one-sided judgement from a personal point of view, so other facts may be left out.", "When you evaluate, always give reasons: say WHY it is reliable or unreliable."]}, {"subject": "Health & PE", "emoji": "🩺", "items": ["Chapter 3: physical changes (body), social changes (friends, independence), emotional changes (feelings, identity, body image).", "Coping: talk to a trusted adult, manage stress (exercise, hobbies, rest) and build self-awareness.", "Sexual harassment is UNWANTED and UNWELCOME. It is never the victim's fault.", "Prevention: say a firm NO, set boundaries, and REPORT to school authorities, parents or guardians.", "Effects: psychological trauma, anxiety, personal safety and schoolwork.", "Healthy eating: fewer ultra-processed foods, regular meals and enough water.", "Four nutrition problems: malnutrition, iron-deficiency anaemia, adolescent obesity, eating disorders."]}, {"subject": "English", "emoji": "📝", "items": ["Preposition at the END in spoken English: 'benches you can sit on', not 'benches on which you can sit' (very formal).", "Second conditional: if + past simple, would + base verb. No 'would' in the if-clause.", "After I wish / If only (about now) use the PAST SIMPLE: I wish I lived, If only I didn't live. NOT 'I'd lived'.", "Unless = if not. The verb after unless is positive: unless I had a car.", "The Doves of Damascus: cannot remember (snow, damp air), thinks she remembers (jasmine, autumn leaves), is sure she remembers (roof-garden, doves).", "The Return: the word 'No' six times stresses what is missing. 'Updated' is like a software update: a new version of her life.", "Comparing poems: use both and whereas, and give an image from the poem as evidence.", "Report: four paragraphs (buildings, outdoor areas, facilities, other ideas). Draft, check, final version. Use Firstly, Secondly, Finally."]}];

/* ============ EXAM DAY SCHEDULE ============
   Maps the Y8 Final timetable to this app's subjects, so whatever
   flashcards/sketches he's finished automatically show up in the right slot. */
const EXAM_SCHEDULE = [
  {
    "day": 1,
    "dateLabel": "Monday 23 Nov 2026 · Final exam day 1",
    "slots": [
      {
        "time": "08:10–09:10",
        "subject": "Chinese",
        "teacher": "T. Yoanna",
        "subjectKey": null,
        "note": "Review in Chinese Kitchen",
        "link": "https://ybipmaththaikitchen.vercel.app/Chinese_Kitchen_Cuisine.html"
      },
      {
        "time": "09:30–10:30",
        "subject": "English",
        "teacher": "T. Gregory",
        "subjectKey": "english"
      },
      {
        "time": "10:50–11:50",
        "subject": "Maths",
        "teacher": "T. Keith",
        "subjectKey": null,
        "note": "Review in Math Kitchen Ninja",
        "link": "https://ybipmaththaikitchen.vercel.app/Math_Exam_Lab.html"
      },
      {
        "time": "11:50–12:50",
        "subject": "Lunch",
        "isBreak": true
      },
      {
        "time": "12:50–13:50",
        "subject": "Health & PE",
        "teacher": "T. Henry",
        "subjectKey": "health"
      },
      {
        "time": "14:10–15:10",
        "subject": "Chemistry",
        "teacher": "T. Marissa",
        "subjectKey": "chemistry"
      }
    ]
  },
  {
    "day": 2,
    "dateLabel": "Wednesday 25 Nov 2026 · Final exam day 2",
    "slots": [
      {
        "time": "08:10–09:10",
        "subject": "Physics",
        "teacher": "T. Angelica",
        "subjectKey": "physics"
      },
      {
        "time": "09:30–10:30",
        "subject": "ICT",
        "teacher": "T. Jezryl",
        "subjectKey": "ict"
      },
      {
        "time": "10:50–11:50",
        "subject": "Social Studies",
        "teacher": "T. Manash",
        "subjectKey": "socialStudies"
      },
      {
        "time": "11:50–12:50",
        "subject": "Lunch",
        "isBreak": true
      },
      {
        "time": "12:50–13:50",
        "subject": "Biology",
        "teacher": "T. Mark",
        "subjectKey": "biology"
      },
      {
        "time": "14:10–15:10",
        "subject": "Thai",
        "teacher": "T. Prapatsorn",
        "subjectKey": null,
        "note": "Review in the Thai apps",
        "link": "https://ybipmaththaikitchen.vercel.app/Thai_Exam_Survival_-_Index.html"
      }
    ]
  }
];
const TS_SUBJ = {all:["🎯","All subjects"],ch:["⚛️","Chemistry"],ph:["⚡","Physics"],ic:["💻","ICT"],bi:["🧬","Biology"],ss:["🌏","Social Studies"],hp:["🩺","Health & PE"],en:["📝","English"]};
/* [subject, visual (key or emoji), question, [correct, wrong, wrong], why] */
const TRAP_ITEMS = [
 ["ch","tbl","Sodium is in Period 3 and Group 1. How should you write it?",["Period 3, Group I","Period III, Group 1","Period I, Group 3"],"Period = ordinary number (3). Group = Roman numeral (I)."],
 ["ch","mol","You draw an O₂ molecule. What must the two atoms show?",["Outer shells overlapping, with shared pairs","Two separate atoms that do not touch","One big circle with four electrons"],"Two-atom molecules share electrons. Draw overlapping outer shells with shared pairs."],
 ["ch","🧪 → 🔻 → 💧","You filter sand out of water. What is the filtrate?",["The liquid that goes through","The solid left on the paper","The sand"],"Residue = solid on the paper. Filtrate = liquid that passes through."],
 ["ch","⚖️ H₂ + O₂ → H₂O","To balance an equation you may change…",["The coefficients (big numbers in front)","The subscripts (small numbers)","The product"],"Change coefficients only. Changing a subscript changes the substance."],
 ["ph","spd","A car travels 100 m in 20 s. Which answer gets full marks?",["5 m/s","5","2000 m/s"],"Speed = distance ÷ time = 100 ÷ 20 = 5, and always add the unit: m/s."],
 ["ph","mom","What is the unit of a moment?",["N·m","N","m/s"],"Moment = force × distance from the pivot, so the unit is N·m."],
 ["ph","prs","Why does a nail go into wood so easily?",["Small area gives HIGH pressure","Small area gives LOW pressure","Because it is heavy"],"Pressure = force ÷ area. The smaller the area, the higher the pressure."],
 ["ph","ray","A ray hits a mirror at 30° to the SURFACE. What is the angle of incidence?",["60°","30°","90°"],"Angles are measured from the normal. Subtract from 90°: 90° − 30° = 60°."],
 ["ph","📈","On a distance–time graph, a straight line sloping UP means…",["Constant speed","Increasing speed","Slow speed"],"A straight line is constant speed. Increasing speed would be a curve getting steeper. 'Slow' does not say what the graph shows."],
 ["ph","📉","On a distance–time graph, a straight line sloping DOWN means the object is…",["Moving back towards the start","Slowing down","Stopped"],"Its distance from the start is getting smaller, so it is moving back. A flat line is stopped."],
 ["ph","🚴","A cyclist is pushed forward by 220 N and held back by 160 N. The resultant force is…",["60 N forward","160 N","380 N"],"Opposite directions: subtract. 220 − 160 = 60 N in the direction of the bigger force."],
 ["ph","🚴 ➡️","A resultant force acts forwards on a moving cyclist. What is the effect?",["The cyclist speeds up (accelerates)","The cyclist gains momentum","The cyclist stops"],"A resultant force in the direction of motion makes the object speed up. Do not write 'momentum'."],
 ["ph","⚽ A → B → C","A ball travels 18 m (A to B) in 1.2 s, then 21 m (B to C). To find the speed A to B, use…",["18 m ÷ 1.2 s","39 m ÷ 1.2 s","21 m ÷ 1.2 s"],"Use only the distance and time for that part: 18 ÷ 1.2 = 15 m/s. Add the distances only if the question asks for the whole journey."],
 ["ph","⚖️","A beam balances. The block is further from the pivot than a 3.9 N cylinder. The block's weight must be…",["Smaller than 3.9 N","Bigger than 3.9 N","Exactly 3.9 N"],"Further from the pivot, a smaller force gives the same moment. Check the decimal point: 2.32 N, not 23 N."],
 ["ph","🍾","A bottle weighs 12 N and stands on 25 cm². The pressure is…",["0.48 N/cm²","2.08 N/cm²","300 N/cm²"],"P = F ÷ A = 12 ÷ 25 = 0.48 N/cm². Keep the area unit the question uses. For Pa, change cm² to m² first."],
 ["ic","net","A network inside one school building is a…",["LAN","PAN","WAN"],"PAN = one person. LAN = one site. WAN = a large area."],
 ["ic","wire","In a network drawing, a dashed line shows…",["A wireless connection","A wired connection","A power cable"],"Solid = wired. Dashed = wireless. Label LAN, PAN and WAN too."],
 ["ic","ui","The user TYPES commands. Which interface is this?",["CLI","GUI","WAP"],"CLI = typed commands. GUI = pictures and a pointer."],
 ["ic","echo","In an echo check, who compares the two copies of the data?",["The sender","The receiver","The router"],"The receiver sends a copy back and the SENDER compares it with the original."],
 ["bi","☀️ → 🦴","A lack of vitamin D causes…",["Rickets","Scurvy","Beri-beri"],"Vitamin D → rickets, vitamin C → scurvy, vitamin B → beri-beri."],
 ["bi","📏 vs 🧠","A baby learns to walk. This is…",["Development","Growth","Digestion"],"Growth can be measured (size, mass). Development is new skills and complexity."],
 ["bi","🚬 → 🩸","Carbon monoxide harms the body because it…",["Binds haemoglobin, so less oxygen is carried","Coats the lungs with tar","Destroys the cilia"],"Carbon monoxide binds haemoglobin. Tar is the one that coats the lungs and destroys cilia."],
 ["bi","💪","You bend your arm. Which muscle contracts?",["Biceps","Triceps","Both together"],"Muscles only pull. Bending: biceps contracts, triceps relaxes. Straightening is the opposite."],
 ["ss","⚖️","Evaluation means…",["Judge strengths and weaknesses","Break something down and explain it","Copy from the source"],"Evaluation = JUDGE, with reasons. Analysis = break down and explain."],
 ["ss","💬 → 🧩 → 🔎","Claim, reason, evidence: 'how I know' is the…",["Evidence","Claim","Reason"],"Claim = what I think. Reason = why. Evidence = how I know."],
 ["ss","📰 ❓","You read a surprising 'fact' online. What should you do?",["Check more than one source","Share it quickly","Trust the first site you see"],"Check in more than one source and find the original source."],
 ["ss","📜 → 👥","'Audience' asks…",["Who is it written for?","Why was it written?","How long is it?"],"Purpose = why it was written. Audience = who it is written for."],
 ["hp","🛑","Sexual harassment is…",["Unwanted and never the victim's fault","Fine if it is a joke","Only the victim's fault if they stayed quiet"],"It is unwanted and unwelcome. It is never the victim's fault."],
 ["hp","😟 → 🧑‍🏫","The best first step when you cannot cope with stress?",["Talk to a trusted adult","Keep it secret","Ignore it"],"Coping: talk to a trusted adult, manage stress and build self-awareness."],
 ["hp","🥗","Which one is a nutrition problem for teenagers?",["Iron-deficiency anaemia","Common cold","Sunburn"],"Four problems: malnutrition, iron-deficiency anaemia, adolescent obesity, eating disorders."],
 ["hp","🙅 → 📢","Someone harasses you. What is the prevention plan?",["Say a firm NO and report it","Stay quiet","Deal with it alone"],"Say NO, set boundaries, and REPORT to school authorities, parents or guardians."],
 ["en", "🔚", "Which sentence sounds natural in spoken English?", ["There are benches you can sit on.", "There are benches on which you can sit.", "There are benches sit on."], "Spoken English puts the preposition at the END of the clause. 'on which' is very formal."],
 ["en", "🤔", "If we ___ solar panels, we would have more energy-efficient buildings.", ["had", "have", "would have"], "Second conditional: if + past simple, would + base verb."],
 ["en", "🌠", "Complete: I wish I ___ in the country.", ["lived", "live", "had lived"], "After wish / if only (about now) use the past simple. Not 'I'd lived'."],
 ["en", "🚫", "'I wouldn't stay unless I had a car' means...", ["I would stay only if I had a car", "I would stay if I didn't have a car", "I would never stay"], "Unless means if not."],
 ["en", "No", "Which word occurs six times in 'The Return'?", ["No", "Here", "Fruit"], "'No' stresses everything that is missing."],
 ["en", "🕊️", "Which memory is Ftoun SURE about in The Doves of Damascus?", ["Her grandmother's roof-garden", "The soft of the snow", "The damp air in summer"], "Sure: roof-garden, doves. Cannot remember: snow, damp air. Thinks: jasmine, autumn leaves."],
 ["en", "⚖️", "The Doves of Damascus and The Return are both about...", ["Memories of a home far away", "A school trip", "A football match"], "Both poets write about a home they have left."],
 ["en", "📋", "What is the correct order of the report steps?", ["Draft, check, final version", "Final version, check, draft", "Check, draft, final version"], "Step 1 draft (four paragraphs), step 2 check, step 3 final version."],
 ["en", "1️⃣", "What are the four paragraphs of the report?", ["Buildings, outdoor areas, facilities, other ideas", "Introduction, body, conclusion, summary", "Past, present, future, wish"], "Lesson 2.7: buildings, outdoor areas, facilities, other ideas."],
 ["en", "🌾", "'In two minds' means...", ["Cannot decide", "Very clever", "Quite angry"], "Nisha cannot decide between the country and the city."]
];
/* [subject, visual, sentence with __, [answer], [wrong, wrong], why] */
const TRAP_FILL = [
 ["ch","tbl","Number of shells = __",["Period"],["Group","Valence"],"Shells = Period. Valence electrons = Group."],
 ["ch","✏️ 📏","Draw the chromatography baseline in __, above the solvent level.",["pencil"],["pen","marker"],"Ink would dissolve and run with the solvent."],
 ["ph","ref","Air → glass: light bends __ the normal.",["towards"],["away from","along"],"Going into a denser material, light bends towards the normal."],
 ["ph","spc","A __ is icy and has a tail.",["comet"],["asteroid","meteoroid"],"Asteroid = rocky. Meteoroid = small fragment. Comet = icy with a tail."],
 ["ph","m/s","The ball's speed is 15 __.",["m/s"],["m","s"],"Speed = distance ÷ time, so the unit is m/s. A plain 'm' is a distance."],
 ["ph","🚴","Resultant force = bigger force __ smaller force (opposite directions).",["minus"],["plus","times"],"Opposite directions: subtract. 220 − 160 = 60 N."],
 ["ph","📈 ➖","A flat line on a distance–time graph means the object is __.",["stationary"],["speeding up","moving back"],"Flat = time goes on but the distance does not change."],
 ["ph","🚴 ➡️","A forward resultant force on a moving cyclist makes the cyclist __.",["speed up"],["stop","gain momentum"],"A resultant force in the direction of motion makes the object speed up (accelerate)."],
 ["ic","🧱 🛡️","A __ filters data packets. Antivirus removes malware.",["firewall"],["switch","WAP"],"Do not mix them up: firewall filters, antivirus scans and removes."],
 ["ic","⚡ vs 💡","Fibre optic cables send pulses of __.",["light"],["electricity","sound"],"Copper sends electrical signals. Fibre sends pulses of light."],
 ["bi","🍊","Vitamin C prevents __.",["scurvy"],["rickets","beri-beri"],"Vitamin C → scurvy."],
 ["bi","💪","Muscles can only __.",["pull"],["push","twist"],"Muscles only pull, so they work in pairs."],
 ["ss","⚖️","Bias is a __ judgement from a personal point of view.",["one-sided"],["balanced","proven"],"Bias leaves out other facts."],
 ["ss","✍️","When you evaluate, always give __.",["reasons"],["opinions","quotes"],"Say WHY it is reliable or unreliable."],
 ["hp","🧍 🤝 💭","Chapter 3 changes are physical, social and __.",["emotional"],["financial","historical"],"Physical (body), social (friends, independence), emotional (feelings, identity)."],
 ["hp","🥤","Healthy eating: regular meals and enough __.",["water"],["sugar","salt"],"Fewer ultra-processed foods, regular meals and enough water."],
 ["en", "🔚", "There was always someone I could play __.", ["with"], ["on", "at"], "The preposition goes at the end of the clause."],
 ["en", "🔚", "There are plenty of things for people to complain __.", ["about"], ["with", "in"], "Complain about something."],
 ["en", "🌠", "If only I __ so far from my friends.", ["didn't live"], ["hadn't lived", "don't live"], "If only + past simple."],
 ["en", "🚫", "Unless means if __.", ["not"], ["so", "only"], "Unless = if not."],
 ["en", "🤔", "If I lived in the city, I __ be like a fish out of water.", ["would"], ["will", "had"], "If + past simple, would + base verb."],
 ["en", "📋", "Linking words: Firstly, Secondly, __.", ["Finally"], ["Because", "Unless"], "Firstly, Secondly, Finally."],
 ["en", "🕊️", "Ftoun is __ she remembers the doves of Damascus.", ["sure"], ["not sure", "never"], "'And I am sure I remember'."]
];
const ENG_DRILL = {"prep": {"label": "Which preposition?", "quote": true, "shuffle": true, "options": ["with", "about", "in", "to", "on", "from", "of"], "items": [["There was always someone I could play ___ .", "with", "The preposition goes at the end of the clause: someone I could play with."], ["There are plenty of things for people to complain ___ .", "about", "Complain about something. The preposition comes at the end."], ["There aren't enough parks and places to relax ___ .", "in", "Places to relax in. The preposition comes at the end."], ["There's always someone she can talk ___ .", "to", "Someone she can talk to. The preposition comes at the end."], ["There are restaurants with a wide range of food to choose ___ .", "from", "Timor says: food to choose from. The preposition comes at the end."], ["There are benches to sit ___ .", "on", "Benches to sit on. The preposition comes at the end."], ["I'd like a locker I could store my books ___ .", "in", "The spoken way of saying 'a locker in which I could store my books'."], ["He is the boy I played football ___ .", "with", "Played football with him. The preposition comes at the end."], ["That is the teacher I was talking ___ .", "to", "Talking to someone. The preposition comes at the end."]]}, "fs": {"label": "Formal or spoken?", "quote": true, "shuffle": false, "options": ["Formal", "Spoken"], "items": [["There are benches on which you can sit.", "Formal", "The preposition comes before 'which'. This sounds very formal."], ["There are benches you can sit on.", "Spoken", "The preposition is at the end of the clause. This is more common."], ["There are benches to sit on.", "Spoken", "to + verb + preposition at the end. Common in spoken English."], ["I'd like a locker in which I could store my books.", "Formal", "'in which' is the formal pattern."], ["I'd like a locker I could store my books in.", "Spoken", "The preposition is at the end."], ["There are restaurants in which you can eat.", "Formal", "'in which' is formal. Spoken: restaurants you can eat in."], ["There are restaurants you can eat in.", "Spoken", "The preposition is at the end."]]}, "cond": {"label": "Second conditional", "quote": true, "shuffle": true, "items": [["If we ___ solar panels, we would have more energy-efficient buildings.", "had", "If + past simple.", ["had", "have", "would have"]], ["If I lived in the city, I ___ like a fish out of water.", "would be", "would + base verb in the main clause.", ["would be", "will be", "am"]], ["If we had a basketball court, we ___ do more outdoor sports.", "could", "The result can use would or could + base verb.", ["could", "can", "had"]], ["I'd prefer to live in the city if I ___ the choice.", "had", "The if-clause can come second. Still the past simple.", ["had", "have", "would have"]], ["If she ___ in the country, she would ride her bike to school.", "lived", "If + past simple.", ["lived", "lives", "would live"]], ["We would play more sport if we ___ a football pitch.", "had", "If + past simple, even when the if-clause is second.", ["had", "have", "will have"]], ["What is the form of the second conditional?", "If + past simple, would + base verb", "Not 'will' and not 'would' in the if-clause.", ["If + past simple, would + base verb", "If + present simple, will + base verb", "If + would, past simple"]], ["The second conditional is used for...", "imaginary or unlikely situations", "Real situations use a different pattern.", ["imaginary or unlikely situations", "real, certain situations", "things that happened yesterday"]]]}, "wish": {"label": "Wish, if only, unless", "quote": true, "shuffle": true, "items": [["I wish I ___ in the country.", "lived", "After wish (about now) use the past simple. 'I'd lived' is the past perfect.", ["lived", "live", "had lived"]], ["I wish we ___ there all the time.", "lived", "Wish + past simple.", ["lived", "live", "had lived"]], ["If only I ___ in a city like Ankara or Istanbul!", "lived", "If only + past simple.", ["lived", "would live", "live"]], ["If only I ___ so far from my friends.", "didn't live", "A negative wish about now: if only + didn't + base verb.", ["didn't live", "hadn't lived", "don't live"]], ["I wouldn't stay here unless I ___ a car.", "had", "Unless = if not, so the verb after it is positive: unless I had a car.", ["had", "didn't have", "would have"]], ["I wouldn't want to live in a city, unless it ___ somewhere like Singapore.", "was", "Unless + past simple.", ["was", "is not", "would be"]], ["'Unless' means...", "if not", "I wouldn't stay unless I had a car = I wouldn't stay if I didn't have a car.", ["if not", "because", "so"]], ["Which verb form follows I wish / If only (about now)?", "Past simple", "Same as the if-clause of the second conditional.", ["Past simple", "Past perfect", "will + verb"]]]}, "fix": {"label": "Which is correct?", "quote": false, "shuffle": true, "items": [["Which sentence is correct?", "If I lived in the city, I would be bored.", "No 'would' in the if-clause.", ["If I lived in the city, I would be bored.", "If I would live in the city, I would be bored."]], ["Which sentence is correct?", "I wish I lived in the country.", "Wish (about now) + past simple.", ["I wish I lived in the country.", "I wish I'd lived in the country."]], ["Which sentence is correct?", "If we had solar panels, we would have more energy-efficient buildings.", "would, not will, in the main clause.", ["If we had solar panels, we would have more energy-efficient buildings.", "If we had solar panels, we will have more energy-efficient buildings."]], ["Which sentence is correct?", "If only I didn't live so far from my friends.", "Past simple after if only.", ["If only I didn't live so far from my friends.", "If only I hadn't lived so far from my friends."]], ["Which sentence is correct?", "I wouldn't stay unless I had a car.", "Unless already means if not.", ["I wouldn't stay unless I had a car.", "I wouldn't stay unless I didn't have a car."]], ["Which sentence is correct?", "If I had the choice, I would live in the city.", "If + past simple, would + base verb.", ["If I had the choice, I would live in the city.", "If I would have the choice, I would live in the city."]]]}, "who": {"label": "Who said it? (3.3)", "quote": false, "shuffle": true, "options": ["Tasha", "Adil", "Emine", "Kaher", "Nisha", "Mansur"], "items": [["Loves the freedom of the country: bike rides, swimming in the lake, picnics.", "Tasha", "Tasha lives in a village in the country."], ["Says the only problem is that there aren't many buses.", "Tasha", "Tasha lives in a village in the country."], ["Says living in the city would make her like a fish out of water.", "Tasha", "Tasha: 'a fish out of water'."], ["Likes the shops and buses in the city, but loves the countryside for holidays.", "Adil", "Adil likes both."], ["Wishes they lived in the countryside all the time, but their parents' jobs are in the city.", "Adil", "Adil: the parents' jobs are in the city."], ["Prefers the city because there is nothing to do for people their age in the country.", "Emine", "Emine finds the country boring."], ["Wishes they lived in a city like Ankara or Istanbul.", "Emine", "Emine: If only I lived in a city."], ["Used to live in a small village and liked it better. Now lives in a busy city.", "Kaher", "Kaher: more traffic, pollution, noise and crime."], ["Says the city has more traffic, more pollution, more noise and more crime.", "Kaher", "Kaher lives in a big city now."], ["Is 'in two minds' about living in the country.", "Nisha", "Nisha: I would and I wouldn't."], ["Would only live in a city like Singapore, with lots of parks and green spaces.", "Nisha", "Nisha: the best of both worlds."], ["Lives on a farm, 15 kilometres from the nearest town.", "Mansur", "Mansur lives on a farm."], ["Enjoys giving their parents a hand on the farm.", "Mansur", "Mansur loves the outdoor life."], ["Wishes they didn't live so far from their friends.", "Mansur", "Mansur: If only I didn't live so far from my friends."]]}, "doves": {"label": "The Doves of Damascus", "quote": false, "shuffle": false, "options": ["Cannot remember", "Thinks she remembers", "Sure she remembers"], "items": [["The soft of the snow in her country", "Cannot remember", "'I cannot remember for sure'."], ["The feel of the damp air in summer", "Cannot remember", "'I cannot remember for sure'."], ["The smell of jasmine as she walked down the street", "Thinks she remembers", "'Sometimes I think I remember'."], ["Autumn leaves, orange and scarlet, in the high Damascus sky", "Thinks she remembers", "'And sometimes autumn'. She is not sure."], ["Her grandmother's roof-garden", "Sure she remembers", "'And I am sure I remember'."], ["The sweet red grapes on the vines", "Sure she remembers", "Part of the roof-garden she is sure about."], ["The mint her grandmother grew in crates for tea", "Sure she remembers", "Part of the roof-garden she is sure about."], ["How the doves scattered", "Sure she remembers", "She repeats 'I remember' for the doves."], ["Trying to catch the doves", "Sure she remembers", "She repeats 'I remember' for the doves."]]}, "poem": {"label": "Which poem?", "quote": false, "shuffle": false, "options": ["The Doves of Damascus", "The Return", "Both"], "items": [["Lists what is missing, with the word 'No' six times", "The Return", "The Return stresses what is missing."], ["The smell of jasmine in the street", "The Doves of Damascus", "Jasmine is in The Doves of Damascus."], ["'I lost my country and everything I had before'", "The Doves of Damascus", "Line 1 of The Doves of Damascus."], ["'The first noise back was the key in the lock'", "The Return", "Near the end of The Return."], ["Written by Ftoun Abou Kerech, aged 14", "The Doves of Damascus", "Ftoun wrote The Doves of Damascus."], ["Written by Maah-Noor Ali, aged 15", "The Return", "Maah-Noor wrote The Return."], ["About memories of a home far away", "Both", "Both poems are about memories of a home the poet has left."], ["Uses the senses", "Both", "Both use smell, sight and other senses."], ["Written by a student whose first language is not English", "Both", "All the poems were written by such students at a school in Oxford."], ["Ends with 'my updated life'", "The Return", "The last line of The Return."], ["Trying to catch the doves", "The Doves of Damascus", "The doves are in The Doves of Damascus."], ["Marble floors and huge balconies", "The Return", "Manufactured images in The Return."]]}, "nat": {"label": "Natural or manufactured?", "quote": false, "shuffle": false, "options": ["Natural", "Manufactured"], "items": [["Doves", "Natural", "From the natural world."], ["Jasmine", "Natural", "A plant: natural."], ["Snow", "Natural", "Natural."], ["Autumn leaves", "Natural", "Natural."], ["Sweet red grapes", "Natural", "Fruit: natural."], ["Fresh fruit high off the trees", "Natural", "Natural."], ["Clear water and springs", "Natural", "Natural."], ["Marble floors", "Manufactured", "Made by people."], ["Fans", "Manufactured", "Made by people."], ["Huge balconies", "Manufactured", "Part of a building, made by people."], ["Houses", "Manufactured", "Made by people."], ["The key in the lock", "Manufactured", "Made by people."], ["Crates", "Manufactured", "Made by people."]]}, "phr": {"label": "Suggestion phrases", "quote": true, "shuffle": false, "options": ["Asks for ideas", "Makes a suggestion", "Adds an idea", "Agrees", "Shows what matters most"], "items": [["What do you think should be done?", "Asks for ideas", "Asks the group for ideas."], ["We should consider having ...", "Makes a suggestion", "A suggestion phrase."], ["We could suggest having ...", "Makes a suggestion", "A suggestion phrase."], ["I think it would also be good to ...", "Adds an idea", "'also' adds another idea."], ["I think that's a good idea.", "Agrees", "Agrees with someone's idea."], ["To me the most important thing would be to ...", "Shows what matters most", "Says which idea is most important."]]}, "rep": {"label": "Report steps", "quote": false, "shuffle": false, "items": [["Organise your ideas into four paragraphs.", "Step 1: Draft", "Step 1 is the draft with four paragraphs.", ["Step 1: Draft", "Step 2: Check", "Step 3: Final version"]], ["Look for Firstly, Secondly and Finally. Check grammar and spelling.", "Step 2: Check", "Step 2 is checking the draft.", ["Step 1: Draft", "Step 2: Check", "Step 3: Final version"]], ["Write the final version.", "Step 3: Final version", "Step 3 comes last.", ["Step 1: Draft", "Step 2: Check", "Step 3: Final version"]], ["Which paragraph is about the buildings?", "Paragraph 1", "P1 buildings, P2 outdoor areas, P3 facilities, P4 other ideas.", ["Paragraph 1", "Paragraph 2", "Paragraph 3", "Paragraph 4"]], ["Which paragraph is about outdoor areas?", "Paragraph 2", "P1 buildings, P2 outdoor areas, P3 facilities, P4 other ideas.", ["Paragraph 1", "Paragraph 2", "Paragraph 3", "Paragraph 4"]], ["Which paragraph is about facilities?", "Paragraph 3", "P1 buildings, P2 outdoor areas, P3 facilities, P4 other ideas.", ["Paragraph 1", "Paragraph 2", "Paragraph 3", "Paragraph 4"]], ["Which paragraph is about other ideas?", "Paragraph 4", "P1 buildings, P2 outdoor areas, P3 facilities, P4 other ideas.", ["Paragraph 1", "Paragraph 2", "Paragraph 3", "Paragraph 4"]]]}};

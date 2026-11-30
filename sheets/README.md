# YBIP helper sheets (print on A4)

Each sheet comes in three forms. Pick the one your teacher allows.

| Form | What it is | Use it when |
|---|---|---|
| 1-Summary | Complete: definition, keywords, picture, key facts | Printed notes are allowed |
| 2-Dot-to-dot | The picture is made of dots to join (numbered boxes), grey words to trace, then writing lines | He builds the picture and words by hand, so it becomes his own notes |
| 3-Fill-in | Key words blanked, picture labels blank, keyword and label banks, "in my own words" lines. Answers on the last page | The teacher wants his own handwriting |

Folders
- 0-Units-and-Formulas: for every exam (unit ladders, conversion facts, all 11 formulas with pictures, the rearranging triangle, the 4 lines).
- Final-T1 and Midterm-1: one PDF per subject per form (concept summaries from that exam's material).

Dot-to-dot: start at the pink number 1, join the dots, then trace the grey words. The numbers follow the arrows.

If an exam needs fully handwritten notes: do the Fill-in version, then copy his completed page onto his own paper in his own words.

Make Term 2 sheets later (no hand work)
1. npm i jsdom
2. node dump_content.js ybip-<new-exam>.html new-exam.json
3. Add ('Folder','Exam name','new-exam.json') to EXAMS in make_all.py
4. python3 make_all.py OUTPUT_FOLDER   (needs: pip install reportlab svglib)

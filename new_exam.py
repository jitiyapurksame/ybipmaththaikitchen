#!/usr/bin/env python3
"""Create the files for a new exam from the shared engine: shell page + exams/<id>/ (config, content, pack).
Usage:
  python3 new_exam.py --root DEPLOY_FOLDER --id y8-midterm-t2-2027 --year 8 --term 2 --kind midterm \
      --start 2027-03-08 --end 2027-03-10 [--subjects "chemistry:Chemistry:⚛️,physics:Physics:⚡"]
Then add one entry to exams/registry.js (the script prints it). Nothing else changes."""
import argparse, os, sys, re, json
DEFAULT_SUBJECTS = [("chemistry","Chemistry","⚛️"),("physics","Physics","⚡"),("health","Health & PE","🩺"),("biology","Biology","🧬"),
                    ("ict","ICT","💻"),("english","English","📝"),("socialStudies","Social Studies","🌏")]
ap=argparse.ArgumentParser()
ap.add_argument('--root',required=True); ap.add_argument('--id',required=True)
ap.add_argument('--year',type=int,required=True); ap.add_argument('--term',type=int,required=True)
ap.add_argument('--kind',choices=['midterm','final'],required=True)
ap.add_argument('--start',default=''); ap.add_argument('--end',default='')
ap.add_argument('--subjects',default='')
ap.add_argument('--version',default='20261130a')
a=ap.parse_args()
subs=DEFAULT_SUBJECTS
if a.subjects:
    subs=[tuple(x.split(':')) for x in a.subjects.split(',')]
kind_word='Midterm' if a.kind=='midterm' else 'Final Exam'
prefix='ybip_'+a.id.replace('-','')          # same rule the hub uses when no storageBase is given
exdir=os.path.join(a.root,'exams',a.id)
if os.path.exists(exdir): sys.exit('exams/%s already exists; refusing to overwrite'%a.id)
os.makedirs(exdir)
def months(d):
    import datetime
    if not d: return ''
    return datetime.date.fromisoformat(d)
label='Year %d %s, Term %d'%(a.year,kind_word,a.term)
if a.start and a.end:
    s=months(a.start); e=months(a.end)
    rng='%d\u2013%d %s %d'%(s.day,e.day,s.strftime('%b'),s.year) if s.month==e.month else '%d %s\u2013%d %s %d'%(s.day,s.strftime('%b'),e.day,e.strftime('%b'),e.year)
    tag='Year %d %s \u00B7 %s'%(a.year,kind_word.split()[0],rng.rsplit(' ',1)[0])
else:
    rng=''; tag=label
cfg='''/* Exam configuration for %(label)s.
   The storage prefix must never change once a student has saved progress under it. */
const EXAM_CONFIG = {
  id: %(id)s,
  title: "YBIP Exam Lab",
  prefix: %(prefix)s,
  tag: %(tag)s,
  label: %(full)s,
  start: %(start)s,
  end: %(end)s,
  // subject -> its drill (a key in the Practice Drills list) and its Exam Traps group. Leave a subject out to give it neither.
  prepMap: {
%(prep)s
  },
  // Flashcard recall drill: flips through the flashcards of these subjects.
  recallSubjects: %(rec)s,
  recallName: "Flashcard Recall Drill",
  recallSub: "All subjects: flip a card, rate yourself",
  // Drills shown in this exam, in order. Only add a drill once its data exists in content.js.
  drillOrder: ["recall"]
};
'''%dict(label=label,id=json.dumps(a.id),prefix=json.dumps(prefix),tag=json.dumps(tag),full=json.dumps(label+((' \u00B7 '+rng) if rng else '')),
         start=json.dumps(a.start),end=json.dumps(a.end),
         prep=',\n'.join('    %s: {drill:"recall", trap:null}'%k for k,_,_ in subs),rec=json.dumps([k for k,_,_ in subs]))
open(os.path.join(exdir,'config.js'),'w',encoding='utf-8').write(cfg)
content='/* Content for %s. Subjects with no concepts yet show as "under construction" and count as planned. */\nconst CONTENT = {\n'%label
content+=',\n'.join(' %s: {"label": %s, "emoji": %s, "topics": {}}'%(json.dumps(k),json.dumps(l),json.dumps(e)) for k,l,e in subs)
content+='''
};
// Data the shared drills read. Keep these empty until the exam has the material; the matching drill stays off in config.js.
const ELEMENTS = [];
const TEXT_DRILL = {};
const NET_DRILL = {};
const ENG_DRILL = {};
const EXAM_TRAPS = [];
const TS_SUBJ = {all:["\\u{1F3AF}","All subjects"]};
const TRAP_ITEMS = [];
const TRAP_FILL = [];
// Exam Day Review: {day, dateLabel, slots:[{time, subject, teacher, subjectKey, isBreak, note, link}]}
const EXAM_SCHEDULE = [];
'''
open(os.path.join(exdir,'content.js'),'w',encoding='utf-8').write(content)
open(os.path.join(exdir,'pack.js'),'w',encoding='utf-8').write('/* Exam-specific practice code for %s. Empty on purpose: add exam-only drills here and list their keys in config.js drillOrder. */\n'%label)
shell='''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>YBIP Exam Lab</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="ybip-engine.css?v=%(v)s">
</head>
<body>
<div class="spine"></div>
<div id="app"></div>
<div id="toastHost"></div>

<script src="exams/%(id)s/config.js?v=%(v)s"></script>
<script src="exams/%(id)s/content.js?v=%(v)s"></script>
<script src="ybip-engine.js?v=%(v)s"></script>
<script src="exams/%(id)s/pack.js?v=%(v)s"></script>
<script>bootExam();</script>
</body>
</html>
'''%dict(id=a.id,v=a.version)
fname='ybip-%s.html'%a.id
open(os.path.join(a.root,fname),'w',encoding='utf-8').write(shell)
print('Created',fname,'and exams/%s/{config,content,pack}.js'%a.id)
print('Storage prefix:',prefix)
print('Registry entry to add in exams/registry.js:')
print('  {id:%s, year:%d, term:%d, kind:%s, dates:%s, examStart:%s, examEnd:%s, file:%s, totalConcepts:0, pendingConcepts:%d, status:"upcoming"},'%(json.dumps(a.id),a.year,a.term,json.dumps(a.kind),json.dumps(rng),json.dumps(a.start),json.dumps(a.end),json.dumps(fname),10*len(subs)))

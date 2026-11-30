/* YBIP Exam Lab engine: learning flow, sketch tool, XP, ranks, badges, drills, specials, home screens.
   Shared by every exam. Exam-specific data lives in exams/<id>/. */
/* ============ STATE / PERSISTENCE ============ */
const STORAGE_KEY = EXAM_CONFIG.prefix + "_progress_v1";
function loadProgress(){
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch(e){ return {}; }
}
function saveProgress(p){
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch(e){}
}
let progress = loadProgress();
function conceptProgress(id){
  if(!progress[id]) progress[id] = {flashcardsDone:false, sketchDone:false, answerLevel:0, missionComplete:false};
  return progress[id];
}
function markDone(id, field, value){
  const xpBefore = coreXP();
  try{ if(field==='flashcardsDone') logToday('fc'); else if(field==='sketchDone'){ logToday('sk'); prepUnskip(id); } else if(field==='answerLevel') logToday('ans'); }catch(e){}
  const cp = conceptProgress(id);
  const wasFlashDone = cp.flashcardsDone;
  const wasSketchDone = cp.sketchDone;
  const prevLevel = cp.answerLevel;
  const wasMissionComplete = cp.missionComplete;

  cp[field] = (field==='answerLevel') ? Math.max(cp.answerLevel||0, value) : (value===undefined? true : value);
  const found = findConcept(id);
  const concept = found ? found.concept : null;
  const hasSketch = !!(concept && concept.sketchPrompt);
  const hasAnswer = !!(concept && concept.question);
  cp.missionComplete = cp.flashcardsDone && (!hasSketch || cp.sketchDone) && (!hasAnswer || cp.answerLevel>=4);
  progress[id]=cp;
  saveProgress(progress);

  if(field==='flashcardsDone' && cp.flashcardsDone && !wasFlashDone) awardBadge("first-flashcards");
  if(field==='sketchDone' && cp.sketchDone && !wasSketchDone) awardBadge("first-sketch");
  // XP is always derived from saved progress (see coreXP), so the toast shows the real change
  const gained = coreXP() - xpBefore;
  if(gained > 0){
    let why = field==='flashcardsDone' ? "Flashcards reviewed" : field==='sketchDone' ? "Sketch saved" : `Answer Builder Level ${cp.answerLevel}`;
    if(cp.missionComplete && !wasMissionComplete) why += " \u00B7 Concept mastered!";
    showToast(`+${gained} XP \u00B7 ${why}`);
    const rB = rankFor(xpBefore).current, rA = rankFor(xpBefore + gained).current;
    if(rA.title !== rB.title) setTimeout(()=> showToast(`${rA.emoji} Rank up: ${rA.title}!`, true), 350);
  }
  checkMasteryBadges();
  try{ publishExamMeta(Math.max(1, maxPossibleXP())); }catch(e){}
}

/* ---- Personal "My Answers" flashcard deck (own answer if complete, model if not) ---- */
const ANSWERS_KEY = EXAM_CONFIG.prefix + "_saved_answers_v1";
function loadSavedAnswers(){
  try { return JSON.parse(localStorage.getItem(ANSWERS_KEY)) || []; }
  catch(e){ return []; }
}
function saveSavedAnswers(arr){
  try { localStorage.setItem(ANSWERS_KEY, JSON.stringify(arr)); } catch(e){}
}
function addSavedAnswer(entry){
  const arr = loadSavedAnswers();
  const withoutOld = arr.filter(a => !(a.conceptId===entry.conceptId && a.question===entry.question));
  withoutOld.push(entry);
  saveSavedAnswers(withoutOld);
}
function csvEscape(s){
  return '"' + String(s).replace(/"/g,'""').replace(/\n/g,' ') + '"';
}
function downloadCSV(filename, rows){
  const blob = new Blob([rows.join("\n")], {type:"text/csv"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 2000);
}
// His own saved answers (question, answer) - all subjects, or one subject
function exportAnswersCSV(subjectFilter){
  const arr = loadSavedAnswers().filter(a => !subjectFilter || a.subject===subjectFilter);
  downloadCSV((subjectFilter||"ybip") + "-my-answers.csv", arr.map(a => csvEscape(a.question) + "," + csvEscape(a.answer)));
}
// The built-in concept flashcards (question, answer), one file per subject
function exportBuiltInCSV(subjectKey){
  downloadCSV(subjectKey + "-flashcards.csv", allFlashcardsForSubject(subjectKey).map(f => csvEscape(f.q) + "," + csvEscape(f.a)));
}
function addBuiltInCsvSection(){
  const h = document.createElement('h3');
  h.style.marginTop = "22px";
  h.textContent = "\u2B07\uFE0F Built-in flashcards \u2014 one CSV per subject";
  app.appendChild(h);
  for(const sKey in CONTENT){
    const n = subjectFlashcardCount(sKey);
    if(n === 0) continue;
    const row = document.createElement('div');
    row.className = "topic-tile";
    row.style.marginBottom = "10px";
    row.innerHTML = `<span class="name">${CONTENT[sKey].emoji} ${CONTENT[sKey].label}</span><span class="status">${n} cards \u00B7 \u2B07\uFE0F CSV</span>`;
    row.onclick = ()=> exportBuiltInCSV(sKey);
    app.appendChild(row);
  }
}
/* Loose match so word forms like diffuse/diffusion, wall/walls both count */
function textHasKeyword(text, keyword){
  /* forgiving match: ignores case, punctuation and plural/verb endings ("need 2 more" matches "needs 2 more") */
  const norm = x => String(x).toLowerCase().replace(/[\u2212\u2013\u2014]/g,'-').replace(/[^a-z0-9\u2080-\u2089\u00b2\u00b3+\-\s]+/g,' ').replace(/\s+/g,' ').trim();
  const stem = w => (w.length > 4 ? w.replace(/(ations|ation|tion|sion|ings|ing|ies|es|ed|s|e)$/,'') : w);
  const t = norm(text), k = norm(keyword);
  if(!k) return false;
  if(t.includes(k)) return true;
  const tw = t.split(' ').map(stem), kw = k.split(' ').map(stem);
  if(kw.length === 1 && kw[0].length < 3) return false;
  return kw.every(w => tw.some(x => x === w || (w.length >= 4 && x.startsWith(w)) || (x.length >= 4 && w.startsWith(x))));
}

/* ---- Mini Sketchbook (gallery of finished drawings) ---- */
const GALLERY_KEY = EXAM_CONFIG.prefix + "_sketch_gallery_v1";
function loadGallery(){
  try { return JSON.parse(localStorage.getItem(GALLERY_KEY)) || []; }
  catch(e){ return []; }
}
function saveGallery(arr){
  try { localStorage.setItem(GALLERY_KEY, JSON.stringify(arr)); return true; } catch(e){ return false; }
}
function addToGallery(entry){
  let arr = loadGallery().filter(g => g.conceptId !== entry.conceptId);
  arr.push(entry);
  arr.sort((a,b)=> a.savedAt - b.savedAt);
  // thumbnails are small now, but if storage is still tight drop the oldest ones
  while(!saveGallery(arr) && arr.length > 1){ arr.shift(); }
}
/* ---- Storage safety: small thumbnails + automatic space recovery ---- */
function makeThumb(srcCanvas){
  const w = Math.min(480, srcCanvas.width);
  const h = Math.round(srcCanvas.height * (w / srcCanvas.width));
  const t = document.createElement('canvas'); t.width = w; t.height = h;
  const c = t.getContext('2d');
  c.fillStyle = '#ffffff'; c.fillRect(0,0,w,h);
  c.drawImage(srcCanvas, 0, 0, w, h);
  return t.toDataURL('image/jpeg', 0.6);
}
function freeStorage(keepKey){
  // remove the oldest full-size autosave of a sketch other than the current one
  // (its small thumbnail stays in My Sketchbook)
  let oldestKey = null, oldestTs = Infinity;
  for(let i=0;i<localStorage.length;i++){
    const k = localStorage.key(i);
    if(!k || k.indexOf('sketch_')!==0 || /_ts$/.test(k) || k===keepKey) continue;
    const ts = Number(localStorage.getItem(k+'_ts')) || 0;
    if(ts < oldestTs){ oldestTs = ts; oldestKey = k; }
  }
  if(!oldestKey) return false;
  localStorage.removeItem(oldestKey); localStorage.removeItem(oldestKey+'_ts');
  return true;
}
function safeSet(key, val){
  for(let tries=0; tries<60; tries++){
    try { localStorage.setItem(key, val); return true; }
    catch(e){ if(!freeStorage(key)) return false; }
  }
  return false;
}
function migrateGallery(){
  // shrink old full-size gallery images once
  try{
    const arr = loadGallery();
    const big = arr.filter(g => g.dataUrl && g.dataUrl.length > 60000);
    if(!big.length) return;
    let pending = big.length;
    big.forEach(g=>{
      const img = new Image();
      img.onload = ()=>{
        const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
        c.getContext('2d').drawImage(img,0,0);
        g.dataUrl = makeThumb(c);
        if(--pending===0) saveGallery(arr);
      };
      img.onerror = ()=>{ if(--pending===0) saveGallery(arr); };
      img.src = g.dataUrl;
    });
  }catch(e){}
}
migrateGallery();

/* ============ XP / RANK / BADGES ============ */
const XP_KEY = EXAM_CONFIG.prefix + "_xp_v1";
const BADGES_KEY = EXAM_CONFIG.prefix + "_badges_v1";

// RANK XP is computed from saved progress, never from a running counter. That means
// re-doing a concept, "undo sketch", or any repeat can't inflate it, and the top rank
// is reachable only by really finishing every concept. XP_KEY above is the old counter,
// kept only so nothing is deleted; it is no longer read.
// Per concept: flashcards 10 + sketch 10 + answer builder 20 (L2 5, L3 10, L4 20) + mastered 25 = 65.
const ANSWER_XP = [0, 0, 5, 10, 20];
function coreXP(){
  let xp = 0;
  for(const sKey in CONTENT){
    for(const tKey in CONTENT[sKey].topics){
      const concepts = CONTENT[sKey].topics[tKey].concepts;
      for(const cid in concepts){
        const cp = progress[cid]; if(!cp) continue;
        const c = concepts[cid];
        if(cp.flashcardsDone) xp += 10;
        if(cp.sketchDone && c.sketchPrompt) xp += 10;
        if(c.question) xp += ANSWER_XP[Math.max(0, Math.min(4, cp.answerLevel || 0))];
        if(cp.missionComplete) xp += 25;
      }
    }
  }
  return xp;
}
function loadXP(){ return coreXP(); }
// Daily Special rewards are BONUS XP: shown, but they never count toward rank or the ceiling.
const BONUS_KEY = EXAM_CONFIG.prefix + "_bonusxp_v1";
function loadBonusXP(){ return parseInt(localStorage.getItem(BONUS_KEY) || "0", 10) || 0; }

function loadBadges(){
  try { return JSON.parse(localStorage.getItem(BADGES_KEY)) || []; }
  catch(e){ return []; }
}
function saveBadges(arr){ localStorage.setItem(BADGES_KEY, JSON.stringify(arr)); }
function hasBadge(id){ return loadBadges().some(b => b.id === id); }

// Rank thresholds are defined as a PERCENTAGE of this exam's own maximum
// possible XP (computed from however many concepts/subjects it actually
// contains), not fixed numbers. That way the same 14-rank ladder auto-scales
// whether an exam has 47 concepts or 90 — no re-tuning min values by hand
// for every future exam file.
const RANK_TITLES = [
  {pct:0.00, emoji:"🧑‍🚀", title:"Space Cadet"},
  {pct:0.02, emoji:"🥽", title:"Lab Assistant"},
  {pct:0.05, emoji:"🧪", title:"Test-Tube Tech"},
  {pct:0.09, emoji:"⚛️", title:"Molecule Mapper"},
  {pct:0.14, emoji:"🛰️", title:"Orbit Officer"},
  {pct:0.20, emoji:"🚀", title:"Rocket Engineer"},
  {pct:0.27, emoji:"🛸", title:"Starship Pilot"},
  {pct:0.35, emoji:"⚗️", title:"Reaction Specialist"},
  {pct:0.44, emoji:"☄️", title:"Comet Chaser"},
  {pct:0.54, emoji:"🌌", title:"Nebula Navigator"},
  {pct:0.64, emoji:"🌠", title:"Quantum Commander"},
  {pct:0.75, emoji:"🪐", title:"Galaxy Captain"},
  {pct:0.87, emoji:"🔬", title:"Cosmic Chemist"},
  {pct:1.00, emoji:"👽", title:"UFO Commander"}
];

// The exact same per-action XP amounts markDone() awards below (10/10/20/25
// per concept) — kept in one place so the ceiling always matches reality.
function maxPossibleXP(){
  let total = 0;
  for(const sKey in CONTENT){
    for(const tKey in CONTENT[sKey].topics){
      const concepts = CONTENT[sKey].topics[tKey].concepts;
      for(const cid in concepts){
        const c = concepts[cid];
        total += 10;                  // flashcards reviewed
        if(c.sketchPrompt) total += 10;   // sketch saved
        if(c.question) total += ANSWER_XP[4];   // answer builder, up to Level 4 = 20
        total += 25;                  // concept mastered
      }
    }
  }
  // Subjects with no concepts yet (English) still count, so ranks are paced for the WHOLE exam.
  total += pendingConceptCount() * 65;
  return total;
}

// Planned size of any subject that has no concepts yet (English is still under
// construction). Counted in the XP ceiling so the top rank cannot be reached
// until those subjects exist AND are finished.
const PLANNED_PENDING_CONCEPTS = 10;
function pendingConceptCount(){
  let pending = 0;
  for(const sKey in CONTENT){
    const n = Object.values(CONTENT[sKey].topics).reduce((a,t)=> a + Object.keys(t.concepts).length, 0);
    if(n === 0) pending += PLANNED_PENDING_CONCEPTS;
  }
  return pending;
}
function builtConceptCount(){
  let n = 0;
  for(const sKey in CONTENT) for(const tKey in CONTENT[sKey].topics) n += Object.keys(CONTENT[sKey].topics[tKey].concepts).length;
  return n;
}
// The hub (index.html) reads this so its rank title and voyage bar always match
// this module, even when concepts are added later. No manual numbers to sync.
const META_KEY = EXAM_CONFIG.prefix + "_meta_v1";
function publishExamMeta(maxXP){
  try { localStorage.setItem(META_KEY, JSON.stringify({maxXP: maxXP, plannedConcepts: builtConceptCount() + pendingConceptCount(), coreXP: coreXP(), xpMode: "core"})); } catch(e){}
}

let _ranksCache = null;
function getRanks(){
  if(_ranksCache) return _ranksCache;
  const max = Math.max(1, maxPossibleXP());
  publishExamMeta(max);
  _ranksCache = RANK_TITLES.map(r => ({ min: Math.round(r.pct * max), emoji: r.emoji, title: r.title }));
  return _ranksCache;
}

try { getRanks(); } catch(e){}

function rankFor(xp){
  const RANKS = getRanks();
  let current = RANKS[0], next = RANKS[1];
  for(let i=0;i<RANKS.length;i++){
    if(xp >= RANKS[i].min){ current = RANKS[i]; next = RANKS[i+1] || null; }
  }
  return {current, next};
}

// Mission badges scale with the exam. "Planned" = every concept built + the placeholder
// size of any subject still empty (English), so the names ("Halfway Across", "Nearly Home")
// are true for the WHOLE exam, not just what is built today.
// PHASE 2 badge rework: every threshold is a share of THIS exam, so the same code
// works for 47 or 120 concepts. Badge ids are unchanged (earned badges stay earned);
// only the thresholds moved and a few new ids were added.
// Mission ladder: First Launch at 1 concept, then 12 equal steps (1/12 ... 12/12 of the
// planned concepts). 120 concepts -> 10, 20, 30 ... 120. 47 concepts -> 4, 8, 12 ... 47.
function plannedTotal(){ return builtConceptCount() + pendingConceptCount(); }
const MISSION_STEPS = [
  {id:"five-missions",         emoji:"🌙",  name:"Moon Hopper"},
  {id:"ten-missions",          emoji:"🛰️", name:"Orbit Achieved"},
  {id:"twenty-missions",       emoji:"🌌",  name:"Deep Space"},
  {id:"space-station-missions",emoji:"🏗️", name:"Space Station"},
  {id:"forty-missions",        emoji:"☄️", name:"Asteroid Belt"},
  {id:"thirty-missions",       emoji:"🪐",  name:"Halfway to Mars"},
  {id:"fifty-missions",        emoji:"🔭",  name:"Jupiter Flyby"},
  {id:"saturn-rings-missions", emoji:"🌀",  name:"Saturn Rings"},
  {id:"comet-tail-missions",   emoji:"💫",  name:"Comet Tail"},
  {id:"sixty-missions",        emoji:"🔥",  name:"Re-entry Burn"},
  {id:"sixty-five-missions",   emoji:"🔦",  name:"Landing Lights"},
  {id:"seventy-missions",      emoji:"🛬",  name:"Touchdown", desc:"Fully master every concept built so far"}
];
function missionN(k){            // k = 1..12
  if(k >= MISSION_STEPS.length) return builtConceptCount();   // Touchdown = everything built
  return Math.max(k, Math.round(plannedTotal() * k / MISSION_STEPS.length));
}
const MISSION_LADDER = [{id:"first-mission", emoji:"🚀", name:"First Launch", n:()=>1}].concat(
  MISSION_STEPS.map((m,i)=> Object.assign({}, m, {n:()=>missionN(i+1)}))
);

// Skill tracks: four tiers at 25 / 50 / 75 / 100% of what the exam contains.
function sketchableCount(){
  let n = 0;
  for(const sKey in CONTENT) for(const tKey in CONTENT[sKey].topics){
    const cs = CONTENT[sKey].topics[tKey].concepts;
    for(const cid in cs) if(cs[cid].sketchPrompt) n++;
  }
  return n;
}
function answerableCount(){
  let n = 0;
  for(const sKey in CONTENT) for(const tKey in CONTENT[sKey].topics){
    const cs = CONTENT[sKey].topics[tKey].concepts;
    for(const cid in cs) if(cs[cid].question) n++;
  }
  return n;
}
const SKILL_TIER_PCT = [0.25, 0.50, 0.75, 1.00];
const SKILL_TRACKS = [
  {stat:"flashcardsDone", total:()=>builtConceptCount(),
   ids:["flashcard-scholar","flashcard-master","flashcard-legend","flashcard-galaxy"],
   emoji:["📚","🗂️","🏆","🌟"],
   names:["Flashcard Scientist","Flashcard Professor","Flashcard Nobel","Flashcard Cosmologist"],
   desc:n=>`Finish flashcards for ${n} concepts`},
  {stat:"sketches", total:()=>sketchableCount(),
   ids:["sketch-artist","sketch-master","sketch-legend","sketch-galaxy"],
   emoji:["🖼️","🖌️","🎭","🎨"],
   names:["Lab Sketcher","Diagram Designer","Space Gallery Curator","Master of the Sketchbook"],
   desc:n=>`Save ${n} drawings in your sketchbook`},
  {stat:"level4", total:()=>answerableCount(),
   ids:["answer-architect","answer-captain","answer-admiral","answer-mission-control"],
   emoji:["✍️","🎯","🎖️","🛰️"],
   names:["Answer Engineer","Answer Commander","Answer Galaxy Master","Answer Mission Control"],
   desc:n=>`Write ${n} full independent answers`}
];
const SKILL_BADGES = [];
SKILL_TIER_PCT.forEach((pct, t) => SKILL_TRACKS.forEach(tr => {
  const n = Math.max(1, Math.round(tr.total() * pct));
  SKILL_BADGES.push({id:tr.ids[t], emoji:tr.emoji[t], name:tr.names[t], stat:tr.stat, n, desc:tr.desc(n)});
}));

// Subject badges are generated from the exam's own subject list (ids stay "subject-<key>").
const SUBJECT_BADGE_LEGACY = {
  biology:{emoji:"\u{1F9EC}", name:"Bio Lab Cleared"}, chemistry:{emoji:"\u{1F9EA}", name:"Chemistry Lab Cleared"},
  physics:{emoji:"\u26A1", name:"Physics Lab Cleared"}, ict:{emoji:"\u{1F4BB}", name:"ICT Lab Cleared"},
  english:{emoji:"\u{1F4DD}", name:"English Lab Cleared"}, health:{emoji:"\u{1FA7A}", name:"Health Lab Cleared"},
  socialStudies:{emoji:"\u{1F30F}", name:"Social Studies Lab Cleared"}
};
const SUBJECT_BADGES = Object.keys(CONTENT).map(k => {
  const L = SUBJECT_BADGE_LEGACY[k] || {}, c = CONTENT[k];
  return {id:"subject-"+k, emoji:L.emoji || c.emoji || "\u{1F52C}", name:L.name || `${c.label || k} Lab Cleared`, desc:`Master every ${c.label || k} concept`};
});

const BADGE_DEFS = [
  {id:"first-flashcards", emoji:"\u{1F9E0}", name:"First Data Deck",   desc:"Finish your first flashcard set"},
  {id:"first-sketch",     emoji:"\u{1F3A8}", name:"First Blueprint", desc:"Save your first drawing"}
].concat(
  MISSION_LADDER.map(m => ({id:m.id, emoji:m.emoji, name:m.name, n:m.n(), desc:m.desc || `Fully master ${m.n()} concepts`}))
                .sort((x,y)=> x.n - y.n)
).concat(SKILL_BADGES, SUBJECT_BADGES, [
  {id:"full-voyage",      emoji:"\u{1F451}",       name:"Galaxy Complete",   desc:"Master every concept in the whole exam"}
]);

function showToast(html, isBadge){
  const host = document.getElementById('toastHost');
  const t = document.createElement('div');
  t.className = "toast" + (isBadge ? " badge" : "");
  t.innerHTML = html;
  host.appendChild(t);
  setTimeout(()=> t.remove(), 2000);
}

function addBonusXP(amount, reason){
  try{ localStorage.setItem(BONUS_KEY, String(loadBonusXP() + amount)); }catch(e){}
  showToast(`+${amount} bonus XP \u00B7 ${reason}`);
}

function awardBadge(id){
  if(hasBadge(id)) return;
  const def = BADGE_DEFS.find(b=>b.id===id);
  if(!def) return;
  const arr = loadBadges();
  arr.push({id, earnedAt: new Date().toISOString()});
  saveBadges(arr);
  showToast(`${def.emoji} New Badge: ${def.name}!`, true);
}

/* Count how many concepts (with content) are fully mastered, overall and per subject */
function countMastery(){
  let total = 0, grandTotal = 0, bySubject = {};
  for(const sKey in CONTENT){
    bySubject[sKey] = {done:0, of:0};
    for(const tKey in CONTENT[sKey].topics){
      for(const cid in CONTENT[sKey].topics[tKey].concepts){
        bySubject[sKey].of++;
        grandTotal++;
        if(conceptProgress(cid).missionComplete){ total++; bySubject[sKey].done++; }
      }
    }
  }
  return {total, grandTotal, bySubject};
}

/* Count cross-concept progress milestones that aren't tied to a single concept */
function countProgressStats(){
  let flashcardsDone = 0, level4 = 0;
  for(const id in progress){
    const cp = progress[id];
    if(cp.flashcardsDone) flashcardsDone++;
    if(cp.answerLevel >= 4) level4++;
  }
  // Gallery thumbnails can be freed on a full iPad, so also count sketches marked done in progress.
  let sketchDone = 0; for(const id in progress){ if(progress[id].sketchDone) sketchDone++; }
  return {flashcardsDone, level4, sketches: Math.max(loadGallery().length, sketchDone)};
}

function checkMasteryBadges(){
  const {total, grandTotal, bySubject} = countMastery();
  MISSION_LADDER.forEach(m => { const n = m.n(); if(n > 0 && total >= n) awardBadge(m.id); });
  if(grandTotal > 0 && total >= grandTotal && Object.keys(bySubject).every(k=> bySubject[k].of > 0)) awardBadge("full-voyage");
  for(const sKey in bySubject){
    const s = bySubject[sKey];
    if(s.of > 0 && s.done === s.of) awardBadge("subject-" + sKey);
  }
  const stats = countProgressStats();
  SKILL_BADGES.forEach(b => { if(stats[b.stat] >= b.n) awardBadge(b.id); });
}

/* ============ ROUTER ============ */
let route = {screen:"home"};
let lastTab = "home";
function nav(next){ if(next && TAB_SCREENS.indexOf(next.screen) >= 0) lastTab = next.screen; else if(next && next.screen === "subject") lastTab = "subjects"; route = next; render(); window.scrollTo(0,0); }


function findConcept(id){
  for(const sKey in CONTENT){
    for(const tKey in CONTENT[sKey].topics){
      const c = CONTENT[sKey].topics[tKey].concepts[id];
      if(c) return {concept:c, subjectKey:sKey, topicKey:tKey, conceptId:id};
    }
  }
  return null;
}

/* Pick which concept today's mission card should point at.
   Priority: a concept already in progress but not yet mastered,
   then any concept not yet started, then (everything mastered)
   the concept that's gone longest without a review. */
function pickTodaysMission(){
  const all = [];
  for(const sKey in CONTENT){
    for(const tKey in CONTENT[sKey].topics){
      for(const cid in CONTENT[sKey].topics[tKey].concepts){
        const concept = CONTENT[sKey].topics[tKey].concepts[cid];
        all.push({id:cid, concept, cp:conceptProgress(cid)});
      }
    }
  }
  if(all.length === 0) return null;
  let pick = all.find(x => !x.cp.missionComplete && (x.cp.flashcardsDone || x.cp.sketchDone || x.cp.answerLevel > 0));
  if(pick) return pick;
  pick = all.find(x => !x.cp.missionComplete);
  if(pick) return pick;
  return all[0]; // everything mastered — offer the first concept for review
}

/* ============ PRACTICE DRILLS GROUP + DAILY PRACTICE ============ */
const DAILY_KEY = EXAM_CONFIG.prefix + "_daily_v1";
const DAILY_GOAL = 5;   // questions to answer to tick the daily practice off
function dRand(a){ return a[Math.floor(Math.random()*a.length)]; }
const DRILL_LIST = [
  {key:"el",    emoji:"\u{1F3AF}", name:"Element Drill",      sub:"Chemistry paper practice",
   open(){ drillState.mode=null; nav({screen:"drill"}); },
   go(){ drillState = {mode:dRand(["name","pg","shells"]),score:0,total:0,streak:0,best:0,q:null,answered:false}; nav({screen:"drill"}); },
   count(){ return drillState.mode ? drillState.total : 0; }},
  {key:"calc",  emoji:"\u{1F9EE}", name:"Calculation Drill",  sub:"Physics: speed, weight, moments, pressure",
   open(){ calcState.mode=null; nav({screen:"calc"}); },
   go(){ calcState = {mode:"mixed",score:0,total:0,streak:0,q:null,answered:false}; nav({screen:"calc"}); },
   count(){ return calcState.mode ? calcState.total : 0; }},
  {key:"text",  emoji:"\u{1F9E0}", name:"Text Skills Drill",  sub:"Social Studies: fact, claim, evaluation",
   open(){ tdState.mode=null; nav({screen:"textdrill"}); },
   go(){ tdState = {mode:"mixed",score:0,total:0,streak:0,q:null,answered:false}; nav({screen:"textdrill"}); },
   count(){ return (tdState.mode && tdState.mode!=="tf") ? tdState.total : 0; }},
  {key:"tf",    emoji:"\u2705",     name:"True or False Drill", sub:"Health & PE statements",
   open(){ tdState = {mode:"tf",score:0,total:0,streak:0,q:null,answered:false}; nav({screen:"textdrill"}); },
   go(){ tdState = {mode:"tf",score:0,total:0,streak:0,q:null,answered:false}; nav({screen:"textdrill"}); },
   count(){ return tdState.mode==="tf" ? tdState.total : 0; }},
  {key:"net",   emoji:"\u{1F4E1}", name:"Network Drill",      sub:"ICT: devices, lines, PAN / LAN / WAN",
   open(){ ndState = {mode:null,score:0,total:0,streak:0,q:null,answered:false}; nav({screen:"netdrill"}); },
   go(){ ndState = {mode:"mixed",score:0,total:0,streak:0,q:null,answered:false}; nav({screen:"netdrill"}); },
   count(){ return ndState.mode ? ndState.total : 0; }},
  {key:"traps", emoji:"\u26A0\uFE0F", name:"Exam Traps",      sub:"Spot it, fill it, flip it",
   open(){ nav({screen:"traps"}); },
   go(){ ts.subj="all"; route={screen:"traps"}; trapStart(dRand(["mc","fill"])); window.scrollTo(0,0); },
   count(){ return (ts.mode && ts.mode!=="read") ? ts.i : 0; }}
];
function dDay(d){ d = d || new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function dLoad(){ try{ return JSON.parse(localStorage.getItem(DAILY_KEY)) || {}; }catch(e){ return {}; } }
function dSave(s){ try{ localStorage.setItem(DAILY_KEY, JSON.stringify(s)); }catch(e){} }
function dEntry(key){ return DRILL_LIST.find(x=>x.key===key) || DRILL_LIST[0]; }
/* Today's drill: random, fixed for the day, not one of the last two days' drills. */
function dailyState(){
  let s = dLoad();
  const today = dDay();
  if(s.day !== today){
    const recent = (s.recent||[]).slice(-2);
    const pool = DRILL_LIST.map(x=>x.key).filter(k=>!recent.includes(k));
    s = {day:today, pick:dRand(pool.length?pool:DRILL_LIST.map(x=>x.key)), done:false, active:false,
         recent:(s.recent||[]).slice(-6), doneDays:(s.doneDays||[]).slice(-60)};
    s.recent.push(s.pick);
    dSave(s);
  }
  return s;
}
function dailyStreak(s){
  const days = new Set(s.doneDays||[]);
  const d = new Date();
  if(!days.has(dDay(d))) d.setDate(d.getDate()-1);   // today not done yet: count up to yesterday
  let n = 0;
  while(days.has(dDay(d))){ n++; d.setDate(d.getDate()-1); }
  return n;
}
/* Tick the daily practice off once the drill started from the card has DAILY_GOAL answers. */
function dailyCheck(){
  const s = dailyState();
  if(s.active && !s.done && dEntry(s.pick).count() >= DAILY_GOAL){
    s.done = true; s.active = false;
    s.doneDays = (s.doneDays||[]).filter(x=>x!==s.day); s.doneDays.push(s.day);
    dSave(s);
  }
}
function dailyCard(){
  const s = dailyState();
  const e = dEntry(s.pick);
  const streak = dailyStreak(s);
  const card = document.createElement('div');
  card.className = "mission-card";
  card.style.marginTop = "14px";
  card.innerHTML = `
    <span class="tag">\u{1F3B2} Daily practice${s.done ? ' \u00B7 done today \u2713' : ''}</span>
    <h2>${e.emoji} ${e.name}</h2>
    <p style="margin:4px 0 10px;color:var(--ink-light);font-size:14px;">${e.sub}. Answer ${DAILY_GOAL} questions to finish it.${streak>0 ? ' \u{1F525} '+streak+(streak===1?' day':' days')+' in a row' : ''}</p>
    <div class="btn-row">
      <button class="btn" id="dailyGo">${s.done ? 'Practise more' : 'Start practice'}</button>
      <button class="btn secondary" id="dailyShuffle">${s.done ? 'Another drill' : 'Shuffle'}</button>
    </div>`;
  card.querySelector('#dailyGo').onclick = ()=>{ s.active = !s.done; dSave(s); e.go(); };
  card.querySelector('#dailyShuffle').onclick = ()=>{
    const others = DRILL_LIST.map(x=>x.key).filter(k=>k!==s.pick);
    s.pick = dRand(others);
    if(s.done) s.done = false;           // "Another drill" gives a bonus round
    s.active = false;
    s.recent = (s.recent||[]).slice(-6); s.recent.push(s.pick);
    dSave(s); render();
  };
  return card;
}
function renderDrills(){
  app.innerHTML = "";
  topBar("\u{1F3B2} Practice Drills", ()=> nav({screen:lastTab}));
  const panel = document.createElement('div');
  panel.className = "panel";
  panel.innerHTML = `<p class="prompt">Pick a drill, or let the app choose one for you.</p>
    <div class="btn-row"><button class="btn" id="surprise">\u{1F3B2} Surprise me</button></div>`;
  app.appendChild(panel);
  panel.querySelector('#surprise').onclick = ()=> dRand(DRILL_LIST).go();
  DRILL_LIST.forEach(e=>{
    const tile = document.createElement('div');
    tile.className = "topic-tile";
    tile.innerHTML = `<span class="name">${e.emoji} ${e.name}</span><span class="status">${e.sub}</span>`;
    tile.onclick = ()=> e.open();
    app.appendChild(tile);
  });
}

/* ============ PREP LAYER: status dots, Sketch Catch-up, Exam Checklist, Today strip ============
   Added for the Final exam push. Uses its own storage key, so nothing already saved is touched. */
const PREP_KEY = EXAM_CONFIG.prefix + "_prep_v1";
const PREP_GOAL = 5;   // answers needed to tick a drill / traps row
// Which drill and which Exam Traps group belong to each subject: set in the exam's config.js (prepMap).
const PREP_MAP = EXAM_CONFIG.prepMap || {};
// Subjects shown in the Exam Checklist: the config's order first, then any other subject that has concepts.
function checklistSubjects(){
  const has = k => CONTENT[k] && Object.values(CONTENT[k].topics).some(t=>Object.keys(t.concepts).length);
  return Object.keys(PREP_MAP).filter(has).concat(Object.keys(CONTENT).filter(k=>!PREP_MAP[k] && has(k)));
}
function prepBlank(){ return {skipped:{}, drills:{}, traps:{}, flipped:{}, today:{}}; }
function prepLoad(){ try{ return Object.assign(prepBlank(), JSON.parse(localStorage.getItem(PREP_KEY)) || {}); }catch(e){ return prepBlank(); } }
function prepSave(p){ try{ localStorage.setItem(PREP_KEY, JSON.stringify(p)); }catch(e){} }
let _pc = null;
function prepGet(){ if(!_pc){ _pc = prepLoad(); setTimeout(()=>{ _pc = null; }, 0); } return _pc; }
function prepEdit(fn){ const p = prepLoad(); fn(p); prepSave(p); _pc = null; }
function prepToday(p){ const d = dDay(); if(!p.today || p.today.day !== d) p.today = {day:d, fc:0, sk:0, ans:0, dr:0}; return p.today; }
function logToday(kind){ prepEdit(p=>{ const t = prepToday(p); t[kind] = (t[kind]||0) + 1; }); }
function logDrill(key){ prepEdit(p=>{ p.drills[key] = (p.drills[key]||0) + 1; const t = prepToday(p); t.dr = (t.dr||0) + 1; }); }
function logTrap(sk){ prepEdit(p=>{ p.traps[sk] = (p.traps[sk]||0) + 1; const t = prepToday(p); t.dr = (t.dr||0) + 1; }); }
function prepSkip(id){ prepEdit(p=>{ p.skipped[id] = 1; }); }
function prepUnskip(id){ prepEdit(p=>{ delete p.skipped[id]; }); }
function markFlip(sk){ prepEdit(p=>{ p.flipped[sk] = 1; }); }
function prepUndoSketch(id){ const cp = conceptProgress(id); cp.sketchDone = false; cp.missionComplete = false; progress[id] = cp; saveProgress(progress); }

let _gc = null;
function galSet(){
  if(!_gc){ let a = []; try{ a = loadGallery(); }catch(e){} _gc = new Set(a.map(g=>g.conceptId)); setTimeout(()=>{ _gc = null; }, 0); }
  return _gc;
}

/* grey = not started · yellow = come back · blue = in progress · green = done */
function cStates(id){
  const cp = conceptProgress(id);
  const fc = cp.flashcardsDone ? "green" : "grey";
  let sk;
  if(cp.sketchDone || galSet().has(id)) sk = "green";
  else if(prepGet().skipped[id] || cp.flashcardsDone || cp.answerLevel > 0) sk = "yellow";
  else sk = "grey";
  const an = cp.answerLevel >= 4 ? "green" : (cp.answerLevel > 0 ? "blue" : "grey");
  return {fc, sk, an};
}
function dtHTML(state, emoji, title){ return `<span class="dt ${state}" title="${title}" aria-label="${title}: ${state}">${emoji}</span>`; }
function dotsHTML(id){
  const s = cStates(id);
  return `<span class="dots">${dtHTML(s.fc,"\u{1F9E0}","Flashcards")}${dtHTML(s.sk,"\u{1F3A8}","Sketch")}${dtHTML(s.an,"\u270F\uFE0F","Answer")}</span>`;
}
function hubDots(id){
  const s = cStates(id);
  const lab = {green:"done", yellow:"come back", blue:"in progress", grey:"not yet"};
  const one = (st,e,n)=>`<span style="display:inline-flex;align-items:center;gap:5px;margin-right:12px;font-size:13px;color:var(--ink-light);">${dtHTML(st,e,n)}${n}: ${lab[st]}</span>`;
  return `<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px 0;">${one(s.fc,"\u{1F9E0}","Cards")}${one(s.sk,"\u{1F3A8}","Sketch")}${one(s.an,"\u270F\uFE0F","Answer")}</div>`;
}
function prepLegend(){
  const d = document.createElement('p');
  d.className = "dot-legend";
  d.innerHTML = `${dtHTML("grey","","not started")} not started &nbsp; ${dtHTML("yellow","","come back")} come back &nbsp; ${dtHTML("blue","","in progress")} in progress &nbsp; ${dtHTML("green","","done")} done`;
  return d;
}
function eachConcept(fn){
  for(const sKey in CONTENT) for(const tKey in CONTENT[sKey].topics){
    const t = CONTENT[sKey].topics[tKey];
    for(const cid in t.concepts) fn(sKey, cid, t.concepts[cid], t);
  }
}
function yellowSketches(){
  const out = [];
  eachConcept((sKey,cid,c)=>{ if(c.sketchPrompt && cStates(cid).sk === "yellow") out.push({subjectKey:sKey, id:cid, c}); });
  return out;
}
function subjectStats(sk){
  const r = {n:0, fc:0, sk:0, an:0, yellow:0, firstFc:null, firstSk:null, firstAn:null};
  eachConcept((sKey,cid,c)=>{
    if(sKey !== sk) return;
    const s = cStates(cid);
    r.n++;
    if(s.fc === "green") r.fc++; else if(!r.firstFc) r.firstFc = cid;
    if(s.sk === "green") r.sk++; else { if(!r.firstSk) r.firstSk = cid; if(s.sk === "yellow") r.yellow++; }
    if(s.an === "green") r.an++; else if(!r.firstAn) r.firstAn = cid;
  });
  return r;
}
function stepState(n, total){ return total === 0 ? "grey" : (n >= total ? "green" : (n > 0 ? "blue" : "grey")); }
function checklistRows(sk){
  const a = subjectStats(sk), p = prepGet(), m = PREP_MAP[sk] || {};
  const dn = p.drills[m.drill] || 0, tn = p.traps[m.trap] || 0;
  const dEnt = DRILL_LIST.find(x=>x.key === m.drill);
  let slotIdx = -1, slotDay = 1; EXAM_SCHEDULE.forEach(dd=>{ const ix = dd.slots.findIndex(x=>x.subjectKey === sk); if(ix >= 0 && slotIdx < 0){ slotIdx = ix; slotDay = dd.day; } });
  const skState = a.sk >= a.n ? "green" : ((a.sk > 0 || a.yellow > 0) ? "yellow" : "grey");
  return [
    {e:"\u{1F9E0}", label:"All flashcards", detail:`${a.fc} / ${a.n} concepts`, state:stepState(a.fc,a.n),
      go:()=>{ if(a.firstFc) nav({screen:"flashcards", conceptId:a.firstFc}); }},
    {e:"\u{1F3A8}", label:"All sketches", detail:`${a.sk} / ${a.n} saved` + (a.yellow ? ` \u00B7 ${a.yellow} to come back to` : ""), state:skState,
      go:()=>{ if(a.firstSk) nav({screen:"sketch", conceptId:a.firstSk}); }},
    {e:"\u270F\uFE0F", label:"All answers (Level 4)", detail:`${a.an} / ${a.n} concepts`, state:stepState(a.an,a.n),
      go:()=>{ if(a.firstAn) nav({screen:"answer", conceptId:a.firstAn, level:1}); }},
    ...(m.drill && dEnt ? [{e:"\u{1F3AF}", label:dEnt ? dEnt.name : "Drill", detail:`${Math.min(dn,PREP_GOAL)} / ${PREP_GOAL} answers`, state:stepState(Math.min(dn,PREP_GOAL),PREP_GOAL),
      go:()=>{ if(dEnt) dEnt.open(); }}] : []),
    ...(m.trap ? [{e:"\u26A0\uFE0F", label:"Exam Traps", detail:`${Math.min(tn,PREP_GOAL)} / ${PREP_GOAL} answers`, state:stepState(Math.min(tn,PREP_GOAL),PREP_GOAL),
      go:()=>{ ts.subj = m.trap; ts.mode = null; nav({screen:"traps"}); }}] : []),
    {e:"\u{1F4C5}", label:"Flip-through before the exam", detail:p.flipped[sk] ? "Done" : "Open Exam Day Review, flip all cards", state:p.flipped[sk] ? "green" : "grey",
      go:()=>{ if(slotIdx >= 0) nav({screen:"examdayReview", day:slotDay, slotIndex:slotIdx}); else nav({screen:"examday", day:1}); }}
  ];
}
function checklistTotals(){
  let done = 0, total = 0;
  checklistSubjects().forEach(sk=>{ checklistRows(sk).forEach(r=>{ total++; if(r.state === "green") done++; }); });
  return {done, total};
}

/* ---- Today strip (home) ---- */
function todayStrip(){
  const p = prepGet(), t = (p.today && p.today.day === dDay()) ? p.today : {fc:0, sk:0, ans:0, dr:0};
  const cell = (n, e, label)=>`<div class="today-cell">${dtHTML(n>0 ? "green" : "grey", e, label)}<div class="today-n">${n}</div><div class="today-l">${label}</div></div>`;
  const total = (t.fc||0) + (t.sk||0) + (t.ans||0) + (t.dr||0);
  const box = document.createElement('div');
  box.className = "panel today-strip";
  box.innerHTML = `<div class="today-head"><span class="tag">\u2600\uFE0F Today</span><span class="today-msg">${total > 0 ? "\u2705 " + total + " things done today" : "Nothing yet \u2014 pick one small thing"}</span></div>
    <div class="today-row">${cell(t.fc||0,"\u{1F9E0}","Cards")}${cell(t.sk||0,"\u{1F3A8}","Sketches")}${cell(t.ans||0,"\u270F\uFE0F","Answers")}${cell(t.dr||0,"\u{1F3AF}","Drill Qs")}</div>`;
  return box;
}

/* ---- Home tiles ---- */
function prepTiles(){
  const frag = document.createDocumentFragment();
  const tot = checklistTotals(), left = yellowSketches().length;
  const t1 = document.createElement('div');
  t1.className = "topic-tile"; t1.style.marginBottom = "18px";
  t1.innerHTML = `<span class="name">\u2705 Exam Checklist</span><span class="status">${tot.done} / ${tot.total} ticks</span>`;
  t1.onclick = ()=> nav({screen:"checklist"});
  const t2 = document.createElement('div');
  t2.className = "topic-tile" + (left ? " needs-sketch" : ""); t2.style.marginBottom = "18px";
  t2.innerHTML = `<span class="name">\u{1F7E1} Sketch Catch-up</span><span class="status">${left ? left + " to finish" : "All done \u2713"}</span>`;
  t2.onclick = ()=> nav({screen:"catchup"});
  frag.appendChild(t1); frag.appendChild(t2);
  return frag;
}

/* ---- Sketch Catch-up page ---- */
function renderCatchup(){
  topBar("\u{1F7E1} Sketch Catch-up", ()=>nav({screen:lastTab}));
  const list = yellowSketches();
  let totalSk = 0, doneSk = 0;
  eachConcept((s,cid,c)=>{ if(c.sketchPrompt){ totalSk++; if(cStates(cid).sk === "green") doneSk++; } });
  const pct = totalSk ? Math.round(doneSk/totalSk*100) : 0;
  const head = document.createElement('div');
  head.className = "panel";
  head.innerHTML = `<p class="prompt">${list.length ? "<strong>" + list.length + " sketch" + (list.length===1?"":"es") + "</strong> to come back to." : "\u{1F7E2} Every sketch you have started is done. Well done!"}</p>
    <div class="tbar"><i style="width:${pct}%"></i></div>
    <p style="margin:6px 0 0;font-size:13px;color:var(--ink-light);">${doneSk} of ${totalSk} sketches saved</p>
    ${list.length ? `<div class="btn-row"><button class="btn" id="ccFirst">Start with the first one</button></div>` : ""}`;
  app.appendChild(head);
  if(list.length) head.querySelector('#ccFirst').onclick = ()=> nav({screen:"sketch", conceptId:list[0].id});
  app.appendChild(prepLegend());
  let last = null;
  list.forEach(it=>{
    if(it.subjectKey !== last){
      last = it.subjectKey;
      const h = document.createElement('div');
      h.className = "topic-label";
      h.textContent = CONTENT[it.subjectKey].emoji + " " + CONTENT[it.subjectKey].label;
      app.appendChild(h);
    }
    const tile = document.createElement('div');
    tile.className = "topic-tile";
    tile.innerHTML = `<span class="name">${it.c.emoji} ${it.c.title}</span>${dotsHTML(it.id)}`;
    tile.onclick = ()=> nav({screen:"sketch", conceptId:it.id});
    app.appendChild(tile);
  });
}

/* ---- Exam Checklist page ---- */
function renderChecklist(){
  topBar("\u2705 Exam Checklist", ()=>nav({screen:lastTab}));
  const tot = checklistTotals();
  const head = document.createElement('div');
  head.className = "panel";
  head.innerHTML = `<p class="prompt"><strong>${tot.done} of ${tot.total}</strong> ticks done. Tap any row to jump straight to it.</p>
    <div class="tbar"><i style="width:${tot.total ? Math.round(tot.done/tot.total*100) : 0}%"></i></div>`;
  app.appendChild(head);
  app.appendChild(prepLegend());
  checklistSubjects().forEach(sk=>{
    const rows = checklistRows(sk);
    const done = rows.filter(r=>r.state === "green").length;
    const card = document.createElement('div');
    card.className = "panel";
    card.innerHTML = `<h3 style="margin:0 0 4px;display:flex;justify-content:space-between;align-items:center;"><span>${CONTENT[sk].emoji} ${CONTENT[sk].label}</span><span class="tag">${done} / ${rows.length}</span></h3>`;
    rows.forEach(r=>{
      const row = document.createElement('div');
      row.className = "ck-row";
      row.innerHTML = `${dtHTML(r.state, r.e, r.label)}<div class="ck-main"><div class="ck-label">${r.label}</div><div class="ck-detail">${r.detail}</div></div><span class="slot-arrow">\u2192</span>`;
      row.onclick = r.go;
      card.appendChild(row);
    });
    app.appendChild(card);
  });
  Object.keys(CONTENT).forEach(k=>{
    if(Object.values(CONTENT[k].topics).some(t=>Object.keys(t.concepts).length)) return;
    const en = document.createElement('div');
    en.className = "panel";
    en.innerHTML = `<h3 style="margin:0 0 4px;">${CONTENT[k].emoji} ${CONTENT[k].label}</h3><p style="margin:0;color:var(--ink-light);font-size:14px;">Under construction \u2014 added once the teacher confirms what is in the exam.</p>`;
    app.appendChild(en);
  });
}

/* ---- Biology Recall Drill (flip a Biology flashcard, rate yourself) ---- */
let rdState = {q:null, revealed:false, total:0, score:0};
// Recall drill: which subjects' flashcards it flips through, and what it is called, come from the exam config.
const RECALL_SUBJECTS = EXAM_CONFIG.recallSubjects || ["biology"];
const RECALL_NAME = EXAM_CONFIG.recallName || "Biology Recall Drill";
const RECALL_SUB = EXAM_CONFIG.recallSub || "Biology: flip a card, rate yourself";
function renderRecallDrill(){
  topBar("\u{1F9EC} " + RECALL_NAME, ()=>nav({screen:lastTab}));
  const cards = RECALL_SUBJECTS.reduce((a, k) => a.concat(allFlashcardsForSubject(k)), []);
  const st = rdState;
  const panel = document.createElement('div');
  panel.className = "panel";
  if(!cards.length){ panel.innerHTML = `<p class="prompt">No flashcards yet.</p>`; app.appendChild(panel); return; }
  if(!st.q) st.q = cards[Math.floor(Math.random()*cards.length)];
  const q = st.q;
  panel.innerHTML = `<div class="fc-progress">${st.total} answered \u00B7 ${st.score} known</div>
    <div class="fc-card"><div class="fc-type">${q.conceptEmoji} ${q.conceptTitle} \u00B7 ${q.type}</div><div class="fc-q">${q.q}</div>
    ${st.revealed ? `<div class="fc-a">${q.a}</div>` : `<button class="btn" id="rdShow">Reveal answer</button>`}</div>
    ${st.revealed ? `<div class="rate-row"><button class="rate-btn again" data-r="0">\u274C Again</button><button class="rate-btn almost" data-r="1">\u{1F7E1} Almost</button><button class="rate-btn know" data-r="2">\u{1F7E2} Know it</button></div>` : ``}`;
  app.appendChild(panel);
  if(!st.revealed){ panel.querySelector('#rdShow').onclick = ()=>{ st.revealed = true; render(); }; }
  else panel.querySelectorAll('.rate-btn').forEach(b=>{
    b.onclick = ()=>{ st.total++; if(b.dataset.r === "2") st.score++; logDrill("recall"); st.q = null; st.revealed = false; render(); };
  });
}
DRILL_LIST.push({key:"recall", emoji:"\u{1F9EC}", name:RECALL_NAME, sub:RECALL_SUB,
  open(){ rdState = {q:null, revealed:false, total:0, score:0}; nav({screen:"recalldrill"}); },
  go(){ rdState = {q:null, revealed:false, total:0, score:0}; nav({screen:"recalldrill"}); },
  count(){ return rdState.total; }});

/* ============ DAILY SPECIALS: 3 short sets a day (5 questions each), new drill every time, stamp + XP reward ============ */
const SP_KEY = EXAM_CONFIG.prefix + "_specials_v1";
const SP_SETS = 3;   // stamps available per day
const SP_Q = 5;      // questions per special
const SP_GAP_MIN = 120;   // minutes before the next stamp special unlocks
let spTimer = null;
function spWaitMs(s){
  const n = s.sets.length, last = s.sets[n-1];
  if(n < 1 || n >= SP_SETS || !last) return 0;
  return Math.max(0, last.at + SP_GAP_MIN*60000 - Date.now());
}
function spUnlockText(s){
  const ms = spWaitMs(s), last = s.sets[s.sets.length-1];
  const t = new Date(last.at + SP_GAP_MIN*60000).toLocaleTimeString([], {hour:"numeric", minute:"2-digit"});
  const m = Math.ceil(ms/60000), h = Math.floor(m/60);
  return {at:t, left:(h ? h + " h " : "") + (m%60) + " min"};
}
let spActive = null;
function spSave(s){ try{ localStorage.setItem(SP_KEY, JSON.stringify(s)); }catch(e){} }
function spPick(s, avoid){
  const recent = (s.recent || []).slice(-3);
  let pool = DRILL_LIST.map(x=>x.key).filter(k=>!recent.includes(k) && k !== avoid);
  if(!pool.length) pool = DRILL_LIST.map(x=>x.key).filter(k=>k !== avoid);
  return dRand(pool);
}
function spLoad(){
  let s = {};
  try{ s = JSON.parse(localStorage.getItem(SP_KEY)) || {}; }catch(e){}
  if(s.day !== dDay()){
    s = {day:dDay(), sets:[], pick:null, bonus:false, recent:(s.recent||[]).slice(-8), doneDays:(s.doneDays||[]).slice(-60)};
  }
  if(!s.pick || !DRILL_LIST.some(x=>x.key === s.pick)){ s.pick = spPick(s); spSave(s); }
  return s;
}
function spStreak(s){
  const days = new Set(s.doneDays || []);
  const d = new Date();
  if(!days.has(dDay(d))) d.setDate(d.getDate()-1);
  let n = 0;
  while(days.has(dDay(d))){ n++; d.setDate(d.getDate()-1); }
  return n;
}
function spScore(key){
  if(key === "el") return drillState.score;
  if(key === "calc") return calcState.score;
  if(key === "text" || key === "tf") return tdState.score;
  if(key === "net") return ndState.score;
  if(key === "eng") return edState.score;
  if(key === "traps") return ts.score;
  if(key === "recall") return rdState.score;
  if(key === "ftest" || key === "stest" || key === "ctest") return ftState.score;
  return 0;
}
function spStamps(n){ let h = ""; for(let i=0;i<SP_SETS;i++) h += `<span class="sp-star ${i<n?"on":""}">${i<n?"\u2B50":"\u2606"}</span>`; return h; }
function specialsCard(){
  const s = spLoad(), e = dEntry(s.pick), n = s.sets.length, streak = spStreak(s);
  const card = document.createElement('div');
  card.className = "mission-card";
  card.style.marginTop = "14px";
  const allDone = n >= SP_SETS;
  const wait = spWaitMs(s), locked = wait > 0;
  const lk = locked ? spUnlockText(s) : null;
  clearTimeout(spTimer);
  if(locked) spTimer = setTimeout(()=>{ if(route.screen === "home" || route.screen === "practice") render(); }, Math.min(wait + 500, 60000));
  card.innerHTML = `
    <span class="tag">\u{1F381} Daily Specials \u00B7 ${Math.min(n,SP_SETS)} / ${SP_SETS} stamps</span>
    <div class="sp-stars">${spStamps(n)}${streak>0 ? `<span class="sp-streak">\u{1F525} ${streak} ${streak===1?"day":"days"} in a row</span>` : ""}</div>
    <h2>${e.emoji} ${e.name}</h2>
    <p style="margin:4px 0 10px;color:var(--ink-light);font-size:14px;">${e.sub}. Just ${SP_Q} questions.${allDone ? " All 3 stamps collected today \u2014 this one is a free bonus round." : (n===0 ? " Come back 2\u20133 times today to collect all 3 stamps." : (locked ? " \u{1F512} Next special unlocks at " + lk.at + " (in " + lk.left + ")." : " Your next special is ready!"))}</p>
    <div class="btn-row">
      <button class="btn" id="spGo" ${locked ? "disabled" : ""}>${locked ? "\u{1F512} Unlocks at " + lk.at : (allDone ? "Bonus round" : "Start special " + (n+1))}</button>
      <button class="btn secondary" id="spShuffle" ${locked ? "disabled" : ""}>Shuffle</button>
    </div>`;
  card.querySelector('#spGo').onclick = ()=>{ spActive = {key:s.pick}; e.go(); };
  card.querySelector('#spShuffle').onclick = ()=>{ s.pick = spPick(s, s.pick); spSave(s); render(); };
  return card;
}
function spComplete(){
  const key = spActive.key, score = spScore(key);
  spActive = null;
  const s = spLoad();
  s.sets.push({key, score, at:Date.now()});
  s.recent = (s.recent || []).concat([key]).slice(-8);
  const n = s.sets.length;
  let xp = 0, bonusMsg = "";
  if(n <= SP_SETS){
    xp = 10 + (score === SP_Q ? 5 : 0);
    if(n === SP_SETS && !s.bonus){ s.bonus = true; xp += 20; bonusMsg = "\u{1F389} All 3 stamps today \u2014 extra +20 bonus XP!"; }
  }
  if(!(s.doneDays||[]).includes(s.day)) (s.doneDays = s.doneDays || []).push(s.day);
  s.pick = spPick(s, key);
  spSave(s);
  if(xp) addBonusXP(xp, "Daily Special " + n);
  const next = dEntry(s.pick);
  app.innerHTML = "";
  topBar("\u{1F381} Daily Special", ()=>nav({screen:lastTab}));
  const p = document.createElement('div');
  p.className = "panel";
  p.innerHTML = `<h3 style="margin-top:0">${n <= SP_SETS ? "\u2B50 Stamp collected!" : "\u2705 Bonus round done"}</h3>
    <div class="sp-stars" style="font-size:30px;">${spStamps(n)}</div>
    <p class="prompt"><strong>${score} / ${SP_Q}</strong> correct${score===SP_Q ? " \u2014 perfect! (+5 bonus XP)" : ""}${xp ? " \u00B7 +" + xp + " bonus XP" : ""}</p>
    ${bonusMsg ? `<p class="prompt">${bonusMsg}</p>` : ""}
    <p style="color:var(--ink-light);font-size:14px;">${n < SP_SETS ? "\u{1F512} Your next special unlocks at " + spUnlockText(s).at + ". Spacing it out helps you remember." : "That is all the stamps for today. Extra rounds are free practice. See you tomorrow!"}</p>
    <div class="btn-row"><button class="btn" id="spHome">Back to home</button>${n >= SP_SETS ? `<button class="btn secondary" id="spAgain">${next.emoji} Another 5 now</button>` : ""}</div>`;
  app.appendChild(p);
  p.querySelector('#spHome').onclick = ()=> nav({screen:lastTab});
  if(p.querySelector('#spAgain')) p.querySelector('#spAgain').onclick = ()=>{ spActive = {key:s.pick}; next.go(); };
}
function spGate(){
  if(spActive && dEntry(spActive.key).count() >= SP_Q){ spComplete(); return true; }
  return false;
}
["renderDrill_","renderCalc","renderTextDrill","renderNetDrill","renderTraps","renderRecallDrill"].forEach(n=>{
  const o = window[n];
  window[n] = function(){ if(spGate()) return; return o.apply(this, arguments); };
});
["renderHome","renderDrills"].forEach(n=>{
  const o = window[n];
  window[n] = function(){ spActive = null; return o.apply(this, arguments); };
});

/* ============ RENDER ============ */
const app = document.getElementById('app');
if(location.hash === "#special") route = {screen:"practice"};
function render(){
  app.innerHTML = "";
  if(route.screen==="home") return renderHome();
  if(route.screen==="subjects") return renderSubjects();
  if(route.screen==="subject") return renderSubject(route.subject, route.topic);
  if(route.screen==="practice") return renderPractice();
  if(route.screen==="me") return renderMe();
  if(route.screen==="hub") return renderHub(route.conceptId);
  if(route.screen==="flashcards") return renderFlashcards(route.conceptId);
  if(route.screen==="sketch") return renderSketch(route.conceptId);
  if(route.screen==="explain") return renderExplain(route.conceptId);
  if(route.screen==="answer") return renderAnswerBuilder(route.conceptId, route.level||1);
  if(route.screen==="myAnswers") return renderMyAnswers(route.subject);
  if(route.screen==="gallery") return renderGallery();
  if(route.screen==="badges") return renderBadges();
  if(route.screen==="drill") return renderDrill();
  if(route.screen==="traps") return renderTraps();
  if(route.screen==="calc") return renderCalc();
  if(route.screen==="textdrill") return renderTextDrill();
  if(route.screen==="engdrill") return renderEnglishDrill();
  if(route.screen==="netdrill") return renderNetDrill();
  if(route.screen==="drills") return renderDrills();
  if(route.screen==="examday") return renderExamDay(route.day||1);
  if(route.screen==="examdayReview") return renderExamDayReview(route.day, route.slotIndex);
  if(route.screen==="catchup") return renderCatchup();
  if(route.screen==="checklist") return renderChecklist();
  if(route.screen==="recalldrill") return renderRecallDrill();
  if(route.screen==="ftest") return renderFTest();
}

function topBar(title, onBack){
  const header = document.createElement('header');
  header.className = "top";
  header.innerHTML = `<div class="title">${onBack? `` : ''}<span class="hand">${title}</span></div>`;
  if(onBack){
    const b = document.createElement('button');
    b.className="back-btn"; b.textContent="\u2190 Back";
    b.onclick = onBack;
    header.prepend(b);
  }
  app.appendChild(header);
}

/* ---- HOME (Exam Dock, simplified) ---- */
function renderHomeOld(){
  topBar("YBIP Exam Sketchbook \u26F4\uFE0F");

  const hubLink = document.createElement('a');
  hubLink.href = "index.html";
  hubLink.className = "back-btn";
  hubLink.style.display = "inline-block";
  hubLink.style.marginTop = "-8px";
  hubLink.style.marginBottom = "8px";
  hubLink.textContent = "\u2190 All Exams";
  app.appendChild(hubLink);

  const xp = loadXP();
  const {current, next} = rankFor(xp);
  const span = next ? next.min - current.min : 1;
  const into = next ? xp - current.min : span;
  const pct = Math.min(100, Math.round((into/span)*100));
  const rankBar = document.createElement('div');
  rankBar.className = "rank-bar";
  rankBar.innerHTML = `
    <span class="emoji">${current.emoji}</span>
    <div class="info">
      <div class="title">${current.title}</div>
      <div class="xp">${xp} XP${next ? ` \u00B7 ${next.min - xp} to ${next.title}` : ' \u00B7 Top rank!'}${loadBonusXP() ? ` \u00B7 \u2B50 ${loadBonusXP()} bonus` : ''}</div>
      <div class="track"><div class="fill" style="width:${pct}%;"></div></div>
    </div>
  `;
  app.appendChild(rankBar);
  app.appendChild(todayStrip());

  const missionPick = pickTodaysMission();
  const mission = document.createElement('div');
  mission.className = "mission-card";
  if(missionPick){
    const { id: missionId, concept: mc, cp: gx } = missionPick;
    const hasSketch = !!mc.sketchPrompt;
    const hasAnswer = !!mc.question;
    const steps = [
      {done: gx.flashcardsDone, label: "Review flashcards"}
    ];
    if(hasSketch) steps.push({done: gx.sketchDone, label: "Draw the process"});
    if(hasAnswer) steps.push({done: gx.answerLevel>=4, label: "Build a full answer"});
    mission.innerHTML = `
      <span class="tag">\u{1F6A8} ${EXAM_CONFIG.tag}</span>
      <h2>${mc.emoji||'\u{1F32B}\uFE0F'} Today's mission: ${mc.title}</h2>
      <ul class="mission-list">
        ${steps.map(s => `<li class="${s.done?'done':''}"><span class="dot">${s.done?'\u2713':''}</span><span class="label">${s.label}</span></li>`).join('')}
      </ul>
      <button class="btn" id="startMission">${gx.missionComplete? 'Review again' : 'Start mission'}</button>
    `;
    app.appendChild(mission);
    mission.querySelector('#startMission').onclick = ()=> nav({screen:"hub", conceptId:missionId});
  } else {
    mission.innerHTML = `
      <span class="tag">\u{1F6A8} ${EXAM_CONFIG.tag}</span>
      <h2>\u{1F3C6} No concepts yet</h2>
      <p style="margin:6px 0 0;color:var(--ink-light);font-size:14px;">Content will appear here once topics are added.</p>
    `;
    app.appendChild(mission);
  }

  dailyCheck();
  app.appendChild(specialsCard());
  app.appendChild(prepTiles());

  const examDayTile = document.createElement('div');
  examDayTile.className = "topic-tile";
  examDayTile.style.marginBottom = "18px";
  examDayTile.innerHTML = `<span class="name">\u{1F4C5} Exam Day Review</span><span class="status">By timetable</span>`;
  examDayTile.onclick = ()=> nav({screen:"examday", day:1});
  app.appendChild(examDayTile);

  const drillsTile = document.createElement('div');
  drillsTile.className = "topic-tile";
  drillsTile.style.marginBottom = "18px";
  drillsTile.innerHTML = `<span class="name">\u{1F3B2} Practice Drills</span><span class="status">${DRILL_LIST.length} drills \u00B7 all subjects</span>`;
  drillsTile.onclick = ()=> nav({screen:"drills"});
  app.appendChild(drillsTile);

  const savedCount = loadSavedAnswers().length;
  const myCards = document.createElement('div');
  myCards.className = "topic-tile";
  myCards.style.marginBottom = "18px";
  myCards.innerHTML = `<span class="name">\u{1F4DA} My Flashcards</span><span class="status">${savedCount} saved</span>`;
  myCards.onclick = ()=> nav({screen:"myAnswers"});
  app.appendChild(myCards);

  const galleryCount = loadGallery().length;
  const gallery = document.createElement('div');
  gallery.className = "topic-tile";
  gallery.style.marginBottom = "18px";
  gallery.innerHTML = `<span class="name">\u{1F5BC}\uFE0F My Sketchbook</span><span class="status">${galleryCount} drawings</span>`;
  gallery.onclick = ()=> nav({screen:"gallery"});
  app.appendChild(gallery);

  const badgeCount = loadBadges().length;
  const badgesTile = document.createElement('div');
  badgesTile.className = "topic-tile";
  badgesTile.style.marginBottom = "18px";
  badgesTile.innerHTML = `<span class="name">\u{1F3C5} My Badges</span><span class="status">${badgeCount} / ${BADGE_DEFS.length} earned</span>`;
  badgesTile.onclick = ()=> nav({screen:"badges"});
  app.appendChild(badgesTile);

  app.appendChild(prepLegend());
  for(const sKey in CONTENT){
    const subject = CONTENT[sKey];
    const section = document.createElement('div');
    section.className = "subject-section";
    section.innerHTML = `<h3>${subject.emoji} ${subject.label}</h3>`;
    for(const tKey in subject.topics){
      const topic = subject.topics[tKey];
      const conceptIds = Object.keys(topic.concepts);
      if(conceptIds.length===0){
        const tile = document.createElement('div');
        tile.className = "topic-tile locked";
        tile.innerHTML = `<span class="name">${topic.label}</span><span class="status"><span class="chip notstarted"></span>${topic.note||"Coming soon"}</span>`;
        section.appendChild(tile);
      } else {
        const topicLabel = document.createElement('div');
        topicLabel.className = "topic-label";
        topicLabel.textContent = topic.label;
        section.appendChild(topicLabel);
        conceptIds.forEach(cid=>{
          const c = topic.concepts[cid];
          const cp = conceptProgress(cid);
          const statusLabel = cp.missionComplete? "Ready" : (cp.answerLevel>0? "Practising" : "Learning");
          const statusClass = cp.missionComplete? "ready" : (cp.answerLevel>0? "practicing" : "learning");
          const tile = document.createElement('div');
          tile.className = "topic-tile";
          tile.innerHTML = `<span class="name">${c.emoji} ${c.title}</span>${dotsHTML(cid)}`;
          tile.onclick = ()=> nav({screen:"hub", conceptId:cid});
          section.appendChild(tile);
        });
      }
    }
    app.appendChild(section);
  }
}

/* ============ PHASE 1: HOME REDESIGN (Today / Subjects / Practice / Me) ============ */
const PREVIEW_MODE = false;   // set to false when deploying
const PLAN_KEY = EXAM_CONFIG.prefix + "_plan_v1";
const EXAM_INFO = {label:EXAM_CONFIG.label, start:EXAM_CONFIG.start, end:EXAM_CONFIG.end};
const TAB_SCREENS = ["home","subjects","practice","me"];
function isMastered(cid){ return !!conceptProgress(cid).missionComplete; }
function subjPct(sk){ let n=0, m=0; eachConcept((s,cid)=>{ if(s!==sk) return; n++; if(isMastered(cid)) m++; }); return {n, m, pct: n ? Math.round(m/n*100) : 0}; }
function examPct(){ let n=0, m=0; eachConcept((s,cid)=>{ n++; if(isMastered(cid)) m++; }); return {n, m, pct: n ? Math.round(m/n*100) : 0}; }
function mbar(pct){ return `<div class="mbar"><div style="width:${pct}%"></div></div>`; }
function ringHTML(n, total){
  const r=30, c=2*Math.PI*r, off=c*(1-n/total);
  return `<svg width="76" height="76" viewBox="0 0 76 76" aria-label="${n} of ${total} done today"><circle cx="38" cy="38" r="${r}" fill="none" stroke="#C3D8E4" stroke-width="9"/><circle cx="38" cy="38" r="${r}" fill="none" stroke="#E94C93" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 38 38)"/><text x="38" y="44" text-anchor="middle" font-size="19" font-weight="700" fill="#0B2A45">${n}/${total}</text></svg>`;
}
function nextStepOf(cid){
  const f = findConcept(cid), c = f.concept, cp = conceptProgress(cid);
  if(!cp.flashcardsDone && c.flashcards && c.flashcards.length) return {screen:"flashcards", label:"Flashcards", emoji:"\u{1F9E0}"};
  if(c.sketchPrompt && !cp.sketchDone) return {screen:"sketch", label:"Sketch", emoji:"\u{1F3A8}"};
  if(c.question && cp.answerLevel < 4) return {screen:"answer", label:"Answer", emoji:"\u270F\uFE0F"};
  return {screen:"hub", label:"Review", emoji:"\u{1F501}"};
}
/* Today's concept: fixed for the day, from the subject with the least progress, never the same subject as yesterday. */
function planConcept(){
  let s = {}; try{ s = JSON.parse(localStorage.getItem(PLAN_KEY)) || {}; }catch(e){}
  if(s.day === dDay() && s.cid && findConcept(s.cid)) return s.cid;
  const cands = [];
  for(const sk in CONTENT){ const st = subjPct(sk); if(st.n > 0 && st.m < st.n) cands.push({sk, pct:st.pct}); }
  let pool = cands.filter(x=>x.sk !== s.sk); if(!pool.length) pool = cands;
  pool.sort((a,b)=>a.pct-b.pct);
  let cid = null, sk = null;
  if(pool.length){
    sk = pool[0].sk; let first = null, prog = null;
    eachConcept((sKey,id)=>{ if(sKey!==sk || isMastered(id)) return; if(!first) first = id; const cp = conceptProgress(id); if(!prog && (cp.flashcardsDone || cp.sketchDone || cp.answerLevel>0)) prog = id; });
    cid = prog || first;
  } else { eachConcept((sKey,id)=>{ if(!cid){ cid = id; sk = sKey; } }); }
  try{ localStorage.setItem(PLAN_KEY, JSON.stringify({day:dDay(), cid, sk})); }catch(e){}
  return cid;
}

/* ---- After the exam: Daily Special comes from Formula Lab (the hub decides and saves its choice) ---- */
function examOver(){ return new Date() > new Date(EXAM_INFO.end + "T23:59:59"); }
function dailyTargetKind(){
  if(!examOver()) return "exam";
  try{
    const t = JSON.parse(localStorage.getItem("ybip_daily_target_v1"));
    if(t && t.day === new Date().toISOString().slice(0,10) && t.kind === "exam") return "other-exam";
  }catch(e){}
  return "formula";
}
function formulaStampsToday(){
  try{
    const d = JSON.parse(localStorage.getItem("ybip_formulalab_v1")), n = new Date();
    const key = n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");
    return (d && d.dly && d.dly.d === key) ? d.dly.st.length : 0;
  }catch(e){ return 0; }
}
function formulaSpecialStep(){
  return {done: formulaStampsToday() >= 1, emoji:"\u{1F9EA}", title:"Formula Lab Special", sub:"Daily Special \u00B7 units and formulas", go:()=>{ location.href = "ybip-formula-lab.html#daily"; }};
}
function todaySteps(){
  const cid = planConcept(), f = cid ? findConcept(cid) : null, nx = f ? nextStepOf(cid) : null;
  const p = prepGet(), t = (p.today && p.today.day === dDay()) ? p.today : {};
  const dl = dailyState(), e = dEntry(dl.pick), sp = spLoad(), se = dEntry(sp.pick);
  const third = dailyTargetKind() === "formula" ? formulaSpecialStep() : null;
  return [
    f ? {done:((t.fc||0)+(t.sk||0)+(t.ans||0)) > 0, emoji:f.concept.emoji||nx.emoji, title:f.concept.title, sub:`Learn \u00B7 next: ${nx.label}`,
      go:()=>nav({screen:nx.screen, conceptId:cid, level:1})}
      : {done:false, emoji:"\u{1F6E0}\uFE0F", title:"Concepts coming soon", sub:"Learn \u00B7 added before the exam", go:()=>{}},
    {done:!!dl.done, emoji:e.emoji, title:e.name, sub:`Daily practice \u00B7 ${DAILY_GOAL} questions`,
      go:()=>{ dl.active = !dl.done; dSave(dl); e.go(); }},
    third || {done:sp.sets.length >= 1, emoji:se.emoji, title:se.name, sub:`Daily Special \u00B7 ${SP_Q} questions`,
      go:()=>{ spActive = {key:sp.pick}; se.go(); }}
  ];
}
function examLine(){
  const now = new Date(), s = new Date(EXAM_INFO.start+"T00:00:00"), e = new Date(EXAM_INFO.end+"T23:59:59");
  if(now > e) return "Exam finished \u2713";
  if(now >= s) return "Exam days \u2014 launch time!";
  const d = Math.ceil((s-now)/864e5); return d + (d===1 ? " day" : " days") + " to launch";
}
function mkTile(name, status, fn, cls){
  const el = document.createElement('div'); el.className = "topic-tile" + (cls ? " "+cls : ""); el.style.marginBottom = "12px";
  el.innerHTML = `<span class="name">${name}</span><span class="status">${status}</span>`; el.onclick = fn; return el;
}
function tabBar(active){
  const b = document.createElement('nav'); b.className = "tabbar";
  [["home","\u{1F680}","Mission"],["subjects","\u{1F9EA}","Labs"],["practice","\u{1F6F0}\uFE0F","Training"],["me","\u{1F9D1}\u200D\u{1F680}","Me"]].forEach(a=>{
    const x = document.createElement('button'); x.className = a[0]===active ? "on" : ""; x.innerHTML = `<span>${a[1]}</span>${a[2]}`;
    x.onclick = ()=>nav({screen:a[0]}); b.appendChild(x);
  });
  app.appendChild(b);
}
function previewTools(){
  if(!PREVIEW_MODE) return;
  const d = document.createElement('div'); d.className = "panel"; d.style.marginTop = "18px";
  d.innerHTML = `<p style="margin:0 0 8px;font-size:13px;color:var(--ink-light);">Preview only (not in the deployed app)</p><div class="btn-row"><button class="btn secondary" id="pvSample">Add sample progress</button><button class="btn ghost" id="pvReset">Reset preview</button></div>`;
  d.querySelector('#pvSample').onclick = ()=>{
    const p = {}; let i = 0;
    eachConcept((sk,cid,c)=>{ i++; if(i%3===0) return; const full = i%7 !== 1; p[cid] = {flashcardsDone:true, sketchDone:!!c.sketchPrompt && full, answerLevel: full ? 4 : (i%2 ? 2 : 0), missionComplete: full}; });
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); }catch(e){} location.reload();
  };
  d.querySelector('#pvReset').onclick = ()=>{
    Object.keys(localStorage).filter(k=>k.indexOf(EXAM_CONFIG.prefix)===0).forEach(k=>localStorage.removeItem(k)); location.reload();
  };
  app.appendChild(d);
}

/* ---- THEME: YBIP Exam Lab hero banner (the school's UFO tower, 9th floor lit) ---- */
function heroBanner(){
  const cx=450, top=56, bot=128, hw0=92, hw1=46, N=12, HI=9, h=(bot-top)/N;
  const hw = y => hw1 + (hw0-hw1)*(bot-y)/(bot-top);
  let stars = "";
  for(let i=0;i<26;i++){ const x=(i*97+23)%330, y=(i*53+11)%110; stars += `<circle cx="${x}" cy="${y}" r="${i%4===0?1.8:1.1}" fill="#fff" opacity="${i%3===0?0.95:0.55}"/>`; }
  let floors = "", glowY = 0;
  for(let k=1;k<=N;k++){
    const yb = bot-(k-1)*h, ya = bot-k*h, ym = (ya+yb)/2, hi = (k===HI);
    const pts = `${cx-hw(ya)},${ya} ${cx+hw(ya)},${ya} ${cx+hw(yb)},${yb} ${cx-hw(yb)},${yb}`;
    floors += `<polygon points="${pts}" fill="${hi ? "#FF7DB4" : (k%2 ? "#27489A" : "#1F3C86")}"/><line x1="${cx-hw(ym)+7}" y1="${ym}" x2="${cx+hw(ym)-7}" y2="${ym}" stroke="${hi ? "#fff" : "#CFE0FF"}" stroke-width="3" stroke-dasharray="7 5" opacity="${hi ? 1 : 0.8}"/>`;
    if(hi) glowY = ym;
  }
  const hx = cx + hw(glowY) + 2;
  const svg = `<svg viewBox="0 0 640 150" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The school's UFO-shaped tower with the 9th floor lit up">
<defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#081433"/><stop offset="1" stop-color="#1B2C6E"/></linearGradient></defs>
<rect width="640" height="150" fill="url(#hg)"/>${stars}
<rect x="${cx+18}" y="98" width="${640-cx-18}" height="38" fill="#2A4A92"/><line x1="${cx+30}" y1="108" x2="640" y2="108" stroke="#9DB8E8" stroke-width="3" stroke-dasharray="6 5"/><line x1="${cx+30}" y1="121" x2="640" y2="121" stroke="#9DB8E8" stroke-width="3" stroke-dasharray="6 5"/>
<g fill="#3FA66B"><circle cx="${cx+70}" cy="96" r="6"/><circle cx="${cx+92}" cy="95" r="7"/><circle cx="${cx+118}" cy="96" r="6"/><circle cx="${cx+142}" cy="95" r="7"/></g>
<rect x="${cx-130}" y="112" width="70" height="24" fill="#2A4A92"/>
<ellipse cx="${cx}" cy="${top}" rx="${hw0}" ry="6" fill="#5E7FD0"/>${floors}
<path d="M${cx-48} ${top-2} A48 25 0 0 1 ${cx+48} ${top-2} Z" fill="#D79BE0"/><ellipse cx="${cx-14}" cy="${top-17}" rx="14" ry="5" fill="#fff" opacity="0.35"/>
<rect y="134" width="640" height="16" fill="#060E24"/><line x1="0" y1="143" x2="640" y2="143" stroke="#FF7DB4" stroke-width="2" stroke-dasharray="14 10" opacity="0.7"/>
<line x1="${hx}" y1="${glowY}" x2="${hx+14}" y2="${glowY}" stroke="#FF7DB4" stroke-width="2"/><rect x="${hx+14}" y="${glowY-13}" width="82" height="26" rx="13" fill="#FF7DB4"/><text x="${hx+55}" y="${glowY+5}" text-anchor="middle" fill="#0B1F4B" font-size="13" font-weight="700" font-family="'Space Grotesk',sans-serif">9th floor</text>
<text x="22" y="64" fill="#fff" font-size="30" font-weight="700" font-family="'Space Grotesk',sans-serif">YBIP Exam Lab</text>
<text x="22" y="92" fill="#FF9CC6" font-size="15" font-weight="700" font-family="'Space Grotesk',sans-serif">Floor 9 \u00B7 Mission Control</text></svg>`;
  const d = document.createElement('div'); d.className = "hero"; d.innerHTML = svg; return d;
}
/* ---- TODAY (home) ---- */
function renderHome(){
  dailyCheck();
  app.appendChild(heroBanner());
  const steps = todaySteps(), n = steps.filter(x=>x.done).length, streak = dailyStreak(dailyState());
  const card = document.createElement('div'); card.className = "panel today-card";
  card.innerHTML = `<div class="today-top">${ringHTML(n, steps.length)}<div><div class="tag">\u{1F680} Today's mission</div><div class="today-big">${n===steps.length ? "Mission complete \u2713" : "3 quick experiments"}</div><div class="today-small">${n===steps.length ? "Extra work is bonus data." : "About 15 minutes."}${streak>0 ? " \u{1F525} "+streak+(streak===1?" day":" days")+" in a row" : ""}</div></div></div>`;
  steps.forEach((s,i)=>{
    const r = document.createElement('div'); r.className = "plan-row" + (s.done ? " done" : "");
    r.innerHTML = `<span class="plan-check">${s.done ? "\u2713" : (i+1)}</span><span class="plan-emoji">${s.emoji}</span><span class="plan-text"><b>${s.title}</b><small>${s.sub}${s.done ? " \u00B7 done" : ""}</small></span><span class="plan-go">${s.done ? "Again" : "Launch"} \u203A</span>`;
    r.onclick = s.go; card.appendChild(r);
  });
  app.appendChild(card);

  const ex = examPct(), box = document.createElement('div'); box.className = "panel";
  box.innerHTML = `<div class="ex-head"><span class="tag">\u{1F6F8} ${EXAM_INFO.label}</span><span class="ex-count">${examLine()}</span></div><div class="ex-line"><b>${ex.m} of ${ex.n}</b> concepts ready (${ex.pct}%)</div>${mbar(ex.pct)}`;
  const grid = document.createElement('div'); grid.className = "chip-grid";
  for(const sk in CONTENT){
    const S = CONTENT[sk], st = subjPct(sk), y = yellowSketches().filter(x=>x.subjectKey===sk).length;
    const c = document.createElement('div'); c.className = "subj-chip";
    c.innerHTML = `<span class="sc-top"><span>${S.emoji} ${S.label}</span>${y ? '<span class="sc-warn" title="sketches to come back to">!</span>' : ''}</span><span class="sc-n">${st.m} / ${st.n}</span>${mbar(st.pct)}`;
    c.onclick = ()=>nav({screen:"subject", subject:sk});
    grid.appendChild(c);
  }
  box.appendChild(grid); app.appendChild(box);
  previewTools();
  tabBar("home");
}

/* ---- SUBJECTS ---- */
function renderSubjects(){
  topBar("Labs \u{1F9EA}");
  for(const sk in CONTENT){
    const S = CONTENT[sk], st = subjPct(sk), nTop = Object.keys(S.topics).length;
    const el = document.createElement('div'); el.className = "panel subj-card";
    el.innerHTML = `<div class="sc-top"><b>${S.emoji} ${S.label} Lab</b><span class="sc-n">${st.m} / ${st.n} ready</span></div>${mbar(st.pct)}<small>${nTop} topics</small>`;
    el.onclick = ()=>nav({screen:"subject", subject:sk}); app.appendChild(el);
  }
  tabBar("subjects");
}
function renderSubject(sk, openTopic){
  const S = CONTENT[sk]; if(!S) return renderSubjects();
  topBar(`${S.emoji} ${S.label} Lab`, ()=>nav({screen:"subjects"}));
  const st = subjPct(sk), head = document.createElement('div'); head.className = "panel";
  head.innerHTML = `<div class="ex-line"><b>${st.m} of ${st.n}</b> concepts ready</div>${mbar(st.pct)}`; app.appendChild(head);
  let open = openTopic;
  if(!open){ for(const tk in S.topics){ if(Object.keys(S.topics[tk].concepts).some(id=>!isMastered(id))){ open = tk; break; } } }
  for(const tk in S.topics){
    const T = S.topics[tk], ids = Object.keys(T.concepts);
    if(!ids.length){ app.appendChild(mkTile(T.label, T.note || "Coming soon", ()=>{}, "locked")); continue; }
    const m = ids.filter(isMastered).length, isOpen = (open === tk);
    const h = document.createElement('div'); h.className = "topic-head" + (isOpen ? " open" : "");
    h.innerHTML = `<span class="th-name">${isOpen ? "\u25BE" : "\u25B8"} ${T.label}</span><span class="th-n">${m} / ${ids.length}</span>${mbar(Math.round(m/ids.length*100))}`;
    h.onclick = ()=>nav({screen:"subject", subject:sk, topic: isOpen ? "-" : tk});
    app.appendChild(h);
    if(isOpen){
      const PG = 8, pages = Math.ceil(ids.length/PG);
      let pg = route.page;
      if(pg == null){ const fi = ids.findIndex(id=>!isMastered(id)); pg = Math.floor((fi < 0 ? 0 : fi)/PG); }
      ids.slice(pg*PG, pg*PG+PG).forEach(cid=>{
        const c = T.concepts[cid], t = document.createElement('div'); t.className = "topic-tile indent";
        t.innerHTML = `<span class="name">${c.emoji||""} ${c.title}</span>${dotsHTML(cid)}`;
        t.onclick = ()=>nav({screen:"hub", conceptId:cid}); app.appendChild(t);
      });
      if(pages > 1){
        const pr = document.createElement('div'); pr.className = "btn-row"; pr.style.marginLeft = "14px";
        pr.innerHTML = `<button class="btn secondary" ${pg===0?"disabled":""} id="pgPrev">\u2039 Earlier</button><span style="align-self:center;font-size:13px;color:var(--ink-light);">Page ${pg+1} of ${pages}</span><button class="btn secondary" ${pg>=pages-1?"disabled":""} id="pgNext">Next 8 \u203A</button>`;
        pr.querySelector('#pgPrev').onclick = ()=>nav({screen:"subject", subject:sk, topic:tk, page:pg-1});
        pr.querySelector('#pgNext').onclick = ()=>nav({screen:"subject", subject:sk, topic:tk, page:pg+1});
        app.appendChild(pr);
      }
    }
  }
  app.appendChild(prepLegend());
  tabBar("subjects");
}

/* ---- PRACTICE ---- */
function renderPractice(){
  dailyCheck();
  topBar("Training Bay \u{1F6F0}\uFE0F");
  if(dailyTargetKind() === "formula"){ app.appendChild(mkTile("\u{1F9EA} Formula Lab Daily Special", `${formulaStampsToday()} of 3 stamps today`, ()=>{ location.href = "ybip-formula-lab.html#daily"; })); }
  else app.appendChild(specialsCard());
  app.appendChild(dailyCard());
  const h = document.createElement('h3'); h.className = "sec-h"; h.textContent = "More training"; app.appendChild(h);
  app.appendChild(mkTile("\u{1F3B2} Practice Drills", `${DRILL_LIST.length} drills`, ()=>nav({screen:"drills"})));
  app.appendChild(prepTiles());
  app.appendChild(mkTile("\u{1F4C5} Exam Day Review", "By timetable", ()=>nav({screen:"examday", day:1})));
  tabBar("practice");
}

/* ---- ME ---- */
function renderMe(){
  topBar("My Cockpit \u{1F9D1}\u200D\u{1F680}");
  const xp = loadXP(), r = rankFor(xp), cur = r.current, next = r.next;
  const span = next ? next.min - cur.min : 1, into = next ? xp - cur.min : span, pct = Math.min(100, Math.round(into/span*100));
  const rb = document.createElement('div'); rb.className = "rank-bar";
  rb.innerHTML = `<span class="emoji">${cur.emoji}</span><div class="info"><div class="title">${cur.title}</div><div class="xp">${xp} XP${next ? ` \u00B7 ${next.min-xp} to ${next.title}` : " \u00B7 Top rank!"}${loadBonusXP() ? ` \u00B7 \u2B50 ${loadBonusXP()} bonus` : ""}</div><div class="track"><div class="fill" style="width:${pct}%;"></div></div></div>`;
  app.appendChild(rb);
  let n=0, fc=0, sk=0, an=0, sn=0;
  for(const k in CONTENT){ const a = subjectStats(k); n+=a.n; fc+=a.fc; sk+=a.sk; an+=a.an; }
  eachConcept((s,cid,c)=>{ if(c.sketchPrompt) sn++; });
  const sb = document.createElement('div'); sb.className = "panel";
  const line = (e,l,a,b)=>`<div class="skill-line"><span>${e} ${l}</span><span>${a} / ${b}</span></div>${mbar(b ? Math.round(a/b*100) : 0)}`;
  sb.innerHTML = `<div class="tag">Skills unlocked</div>${line("\u{1F9E0}","Flashcard sets",fc,n)}${line("\u{1F3A8}","Sketches",sk,sn)}${line("\u270F\uFE0F","Independent answers",an,n)}`;
  app.appendChild(sb);
  app.appendChild(mkTile("\u{1F3C5} My Badges", `${loadBadges().length} / ${BADGE_DEFS.length} earned`, ()=>nav({screen:"badges"})));
  app.appendChild(mkTile("\u{1F5BC}\uFE0F My Sketchbook", `${loadGallery().length} drawings`, ()=>nav({screen:"gallery"})));
  app.appendChild(mkTile("\u{1F4DA} My Flashcards", `${loadSavedAnswers().length} saved`, ()=>nav({screen:"myAnswers"})));
  const hl = document.createElement('a'); hl.href = "index.html"; hl.className = "back-btn"; hl.style.display = "inline-block"; hl.textContent = "\u2190 All Exams"; app.appendChild(hl);
  previewTools();
  tabBar("me");
}

/* ---- CONCEPT HUB ---- */
function renderHub(conceptId){
  const found = findConcept(conceptId);
  if(!found) return renderHome();
  const c = found.concept;
  topBar(`${c.emoji} ${c.title}`, ()=>nav(lastTab === "subjects" ? {screen:"subject", subject:found.subjectKey, topic:found.topicKey} : {screen:lastTab}));

  const panel = document.createElement('div');
  panel.className = "panel";
  panel.innerHTML = `<p class="prompt">${c.definition || ''}</p><p style="color:var(--ink-light); font-size:14px;">What do you want to practise?</p>${hubDots(conceptId)}`;
  app.appendChild(panel);

  const grid = document.createElement('div');
  grid.className = "hub-grid";
  const tiles = [
    {emoji:"\u{1F9E0}", name:"Flashcards", sub:"Review key facts", screen:"flashcards", has: !!(c.flashcards && c.flashcards.length)},
    {emoji:"\u{1F3A8}", name:"Sketch", sub:(cStates(conceptId).sk==="yellow" ? "⚠️ Still to do" : "Draw the concept"), screen:"sketch", has: !!c.sketchPrompt},
    {emoji:"\u{1F511}", name:"Explain", sub:"Pick the keywords", screen:"explain", has: !!(c.keywords && c.keywords.length && c.question)},
    {emoji:"\u270F\uFE0F", name:"Answer", sub:"Build an exam answer", screen:"answer", has: !!c.question}
  ].filter(t=>t.has);
  tiles.forEach(t=>{
    const el = document.createElement('div');
    el.className = "hub-tile";
    if(t.screen==="sketch" && cStates(conceptId).sk==="yellow") el.classList.add("needs-sketch");
    el.innerHTML = `<span class="emoji">${t.emoji}</span><span class="name">${t.name}</span><span class="sub">${t.sub}</span>`;
    el.onclick = ()=> nav({screen:t.screen, conceptId, level:1});
    grid.appendChild(el);
  });
  app.appendChild(grid);
}

/* ---- FLASHCARD LAB ---- */
function renderFlashcards(conceptId){
  const found = findConcept(conceptId);
  const c = found.concept;
  topBar("Flashcard Lab", ()=>nav({screen:"hub", conceptId}));

  let idx = 0;
  let revealed = false;

  function draw(){
    const old = document.getElementById('fcWrap');
    if(old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = "fcWrap";

    const cards = c.flashcards;
    const card = cards[idx];

    wrap.innerHTML = `
      <div class="fc-progress">${idx+1} / ${cards.length}</div>
      <div class="fc-card">
        <div class="fc-type">${card.type}</div>
        <div class="fc-q">${card.q}</div>
        ${revealed? `<div class="fc-a">${card.a}</div>` : `<button class="btn" id="thinkBtn">Reveal answer</button>`}
      </div>
      ${revealed? `<div class="rate-row">
        <button class="rate-btn again" data-r="again">\u274C Again</button>
        <button class="rate-btn almost" data-r="almost">\u{1F7E1} Almost</button>
        <button class="rate-btn know" data-r="know">\u{1F7E2} Know it</button>
      </div>` : ``}
    `;
    app.appendChild(wrap);

    if(!revealed){
      document.getElementById('thinkBtn').onclick = ()=>{ revealed=true; draw(); };
    } else {
      wrap.querySelectorAll('.rate-btn').forEach(btn=>{
        btn.onclick = ()=>{
          if(idx < cards.length-1){
            idx++; revealed=false; draw();
          } else {
            markDone(conceptId, 'flashcardsDone', true);
            nav({screen:"hub", conceptId});
          }
        };
      });
    }
  }
  draw();
}

/* ---- CONCEPT SKETCHBOOK ---- */
function renderSketch(conceptId){
  const found = findConcept(conceptId);
  const c = found.concept;
  topBar("Concept Sketch", ()=>nav({screen:"hub", conceptId}));

  const hasGuide = !!c.sketchGuide;
  const panel = document.createElement('div');
  panel.className = "panel";
  panel.innerHTML = `
    <p class="prompt">\u{1F3AF} ${c.sketchPrompt}</p>
    <div class="toolbar">
      <button class="tool-btn active" data-tool="pen" title="Pen">\u270F\uFE0F</button>
      <button class="tool-btn" data-tool="arrow" title="Arrow">\u27A1\uFE0F</button>
      <button class="tool-btn" data-tool="text" title="Label">\u{1F3F7}\uFE0F</button>
      <button class="tool-btn" data-tool="erase" title="Erase">\u{1F9F9}</button>
      <button class="tool-btn" id="undoBtn" title="Undo">\u21B6</button>
      <button class="tool-btn" id="clearBtn" title="Clear sketch & start over">\u{1F5D1}\uFE0F</button>
      ${hasGuide? `<button class="hint-toggle on" id="hintToggle">\u{1F4A1} Hide hint</button>` : ``}
    </div>
    <div class="color-row" id="colorRow">
      <span class="color-label">Color:</span>
    </div>
    <div class="sketch-canvas-wrap" id="sketchWrap">
      <canvas id="guideCvs"></canvas>
      <canvas id="cvs"></canvas>
      <div class="label-layer" id="labelLayer"></div>
    </div>
    ${hasGuide? `<p class="sketch-hint-note">The faint outline is a guide \u2014 draw over it, or hide it once you don't need it.</p>` : ``}
    ${c.sketchChecklist ? `<div class="self-check"><p class="insert-label">\u2705 Check your own drawing \u2014 tick what you included:</p>${c.sketchChecklist.map(l=>`<label class="chk"><input type="checkbox" class="sk-chk"> ${l}</label>`).join('')}<p class="place-status" id="chkStatus"></p></div>` : ``}
    ${c.keywords && c.keywords.length ? `
      <p class="insert-label">Tap a word, then tap the picture to drop it there. Drag it after to move it.</p>
      <div class="keyword-bank" id="insertBank"></div>
      <p class="place-status" id="placeStatus"></p>
    ` : ``}
    <div class="btn-row">
      <button class="btn" id="saveSketch">Save sketch</button>
      <button class="btn secondary" id="toExplain">Explain this \u2192</button>
      <button class="btn ghost" id="skipSketch">Skip for now 🟡</button>
    </div>
    <p class="saved-label" id="savedLabel"></p>
  `;
  app.appendChild(panel);

  const chkBoxes = [...document.querySelectorAll('.sk-chk')];
  chkBoxes.forEach(cb=> cb.onchange = ()=>{
    const n = chkBoxes.filter(x=>x.checked).length;
    document.getElementById('chkStatus').textContent = n===chkBoxes.length ? '\u{1F7E2} Everything is in your drawing \u2014 well done!' : n+' of '+chkBoxes.length+' included. Add the rest, then tick them.';
  });
  const wrap = document.getElementById('sketchWrap');
  const canvas = document.getElementById('cvs');
  const ctx = canvas.getContext('2d');
  const guideCvs = document.getElementById('guideCvs');
  const guideCtx = guideCvs.getContext('2d');
  const labelLayer = document.getElementById('labelLayer');
  const insertBank = document.getElementById('insertBank');
  const placeStatus = document.getElementById('placeStatus');
  let showHint = hasGuide;
  let pendingLabel = null;
  let placedLabels = []; // {id, word, x, y} x/y are 0-1 relative to the wrap

  function drawGuide(){
    const rect = guideCvs.getBoundingClientRect();
    guideCtx.clearRect(0,0,guideCvs.width, guideCvs.height);
    if(!showHint || !hasGuide) return;
    const w = rect.width, h = rect.height;
    const guide = c.sketchGuide;
    const pts = guide.shapes.map(s=>({x:s.x*w, y:s.y*h, label:s.label}));
    guideCtx.save();
    guideCtx.strokeStyle = 'rgba(11,42,69,0.32)';
    guideCtx.fillStyle = 'rgba(11,42,69,0.4)';
    guideCtx.setLineDash([6,5]);
    guideCtx.lineWidth = 2;
    guideCtx.font = '13px Atkinson Hyperlegible';
    guideCtx.textAlign = 'center';
    guide.arrows.forEach(([a,b])=>{
      const p1=pts[a], p2=pts[b];
      const angle = Math.atan2(p2.y-p1.y, p2.x-p1.x);
      const x1 = p1.x + Math.cos(angle)*36, y1 = p1.y + Math.sin(angle)*24;
      const x2 = p2.x - Math.cos(angle)*36, y2 = p2.y - Math.sin(angle)*24;
      guideCtx.beginPath(); guideCtx.moveTo(x1,y1); guideCtx.lineTo(x2,y2); guideCtx.stroke();
    });
    pts.forEach(p=>{
      guideCtx.beginPath(); guideCtx.ellipse(p.x,p.y,38,24,0,0,Math.PI*2); guideCtx.stroke();
      guideCtx.fillText(p.label, p.x, p.y+4);
    });
    guideCtx.restore();
  }

  function resizeCanvas(target, targetCtx){
    const rect = target.getBoundingClientRect();
    target.width = rect.width * 2; target.height = rect.height * 2;
    targetCtx.setTransform(1,0,0,1,0,0);
    targetCtx.scale(2,2);
    targetCtx.lineCap = 'round'; targetCtx.lineJoin='round';
  }
  function resize(){
    resizeCanvas(canvas, ctx);
    resizeCanvas(guideCvs, guideCtx);
    drawGuide();
    redrawFromSaved();
    updateSavedLabel();
  }

  const PALETTE = ['#0B2A45','#D32F2F','#E8792A','#E8B92A','#2E8B57','#2A6FE8','#8B3FE8','#5C4033'];
  let currentColor = PALETTE[0];
  const colorRow = document.getElementById('colorRow');
  PALETTE.forEach((col,i)=>{
    const sw = document.createElement('button');
    sw.className = 'color-swatch' + (i===0 ? ' active' : '');
    sw.style.background = col;
    sw.title = col;
    sw.onclick = ()=>{
      currentColor = col;
      colorRow.querySelectorAll('.color-swatch').forEach(b=>b.classList.remove('active'));
      sw.classList.add('active');
    };
    colorRow.appendChild(sw);
  });

  let tool = 'pen';
  let drawing = false;
  let startX=0, startY=0;
  let history = [];
  const savedKey = 'sketch_' + conceptId;

  function pushHistory(){
    history.push(canvas.toDataURL());
    if(history.length>15) history.shift();
  }
  function getPos(e){
    const rect = canvas.getBoundingClientRect();
    const t = e.touches? e.touches[0]: e;
    return { x: t.clientX-rect.left, y: t.clientY-rect.top };
  }

  function armPill(word, pillEl){
    if(pendingLabel === word){
      pendingLabel = null;
      insertBank.querySelectorAll('.kw').forEach(k=>k.classList.remove('selected'));
      placeStatus.textContent = '';
      return;
    }
    pendingLabel = word;
    insertBank.querySelectorAll('.kw').forEach(k=>k.classList.remove('selected'));
    pillEl.classList.add('selected');
    placeStatus.textContent = `Tap the picture to place "${word}".`;
  }

  function renderLabels(){
    labelLayer.innerHTML = '';
    placedLabels.forEach(lbl=>{
      const el = document.createElement('div');
      el.className = 'placed-label';
      el.style.left = (lbl.x*100)+'%';
      el.style.top = (lbl.y*100)+'%';
      el.innerHTML = `<span>${lbl.word}</span><span class="rm">\u2715</span>`;
      el.querySelector('.rm').onclick = (ev)=>{
        ev.stopPropagation();
        placedLabels = placedLabels.filter(l=>l.id!==lbl.id);
        renderLabels();
      };
      let dragging = false;
      el.addEventListener('pointerdown', ev=>{
        ev.stopPropagation();
        dragging = true;
        el.setPointerCapture(ev.pointerId);
        el.style.cursor = 'grabbing';
      });
      el.addEventListener('pointermove', ev=>{
        if(!dragging) return;
        const wrapRect = wrap.getBoundingClientRect();
        let relX = (ev.clientX - wrapRect.left)/wrapRect.width;
        let relY = (ev.clientY - wrapRect.top)/wrapRect.height;
        relX = Math.max(0.02, Math.min(0.98, relX));
        relY = Math.max(0.03, Math.min(0.97, relY));
        el.style.left = (relX*100)+'%';
        el.style.top = (relY*100)+'%';
        lbl.x = relX; lbl.y = relY;
      });
      el.addEventListener('pointerup', ev=>{
        dragging = false;
        el.style.cursor = 'grab';
      });
      labelLayer.appendChild(el);
    });
  }

  canvas.addEventListener('pointerdown', e=>{
    const p = getPos(e);
    if(pendingLabel){
      const rect = canvas.getBoundingClientRect();
      placedLabels.push({
        id: 'l'+Date.now()+Math.random().toString(36).slice(2),
        word: pendingLabel,
        x: p.x/rect.width,
        y: p.y/rect.height
      });
      renderLabels();
      pendingLabel = null;
      insertBank.querySelectorAll('.kw').forEach(k=>k.classList.remove('selected'));
      placeStatus.textContent = '';
      return;
    }
    drawing = true;
    pushHistory();
    startX=p.x; startY=p.y;
    if(tool==='pen'){
      ctx.globalCompositeOperation = 'source-over';
      ctx.beginPath(); ctx.moveTo(p.x,p.y);
    }
    if(tool==='erase'){
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath(); ctx.moveTo(p.x,p.y);
    }
    if(tool==='text'){
      const label = prompt('Label text:');
      if(label){
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = currentColor;
        ctx.font = 'bold 15px Atkinson Hyperlegible';
        ctx.fillText(label, p.x, p.y);
        persistCanvas();
      }
      drawing = false;
    }
  });
  canvas.addEventListener('pointermove', e=>{
    if(!drawing) return;
    const p = getPos(e);
    if(tool==='pen'){
      ctx.strokeStyle = currentColor; ctx.lineWidth=3;
      ctx.lineTo(p.x,p.y); ctx.stroke();
    } else if(tool==='erase'){
      ctx.strokeStyle = 'rgba(0,0,0,1)'; ctx.lineWidth=20;
      ctx.lineTo(p.x,p.y); ctx.stroke();
    }
  });
  window.addEventListener('pointerup', e=>{
    if(!drawing) return;
    ctx.globalCompositeOperation = 'source-over';
    if(tool==='arrow'){
      const p = getPos(e);
      drawArrow(ctx, startX, startY, p.x, p.y, currentColor);
    }
    drawing = false;
    persistCanvas();
  });
  function drawArrow(ctx,x1,y1,x2,y2,color){
    ctx.strokeStyle=color||'#0B2A45'; ctx.fillStyle=color||'#0B2A45'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
    const angle = Math.atan2(y2-y1,x2-x1);
    ctx.beginPath();
    ctx.moveTo(x2,y2);
    ctx.lineTo(x2-12*Math.cos(angle-0.4), y2-12*Math.sin(angle-0.4));
    ctx.lineTo(x2-12*Math.cos(angle+0.4), y2-12*Math.sin(angle+0.4));
    ctx.closePath(); ctx.fill();
  }
  function redrawFromSaved(){
    const saved = localStorage.getItem(savedKey);
    if(saved){
      const img = new Image();
      img.onload = ()=> ctx.drawImage(img,0,0, canvas.width/2, canvas.height/2);
      img.src = saved;
    }
  }
  const savedTsKey = savedKey + '_ts';
  function formatSavedTime(ts){
    const d = new Date(ts);
    const now = new Date();
    const time = d.toLocaleTimeString([], {hour:'numeric', minute:'2-digit'});
    const sameDay = d.toDateString() === now.toDateString();
    return sameDay ? `Last saved today at ${time}` : `Last saved ${d.toLocaleDateString([], {month:'short', day:'numeric'})} at ${time}`;
  }
  function updateSavedLabel(){
    const el = document.getElementById('savedLabel');
    if(!el) return;
    const ts = localStorage.getItem(savedTsKey);
    el.textContent = ts ? formatSavedTime(Number(ts)) : '';
  }
  function persistCanvas(){
    try{
      if(safeSet(savedKey, canvas.toDataURL())){
        safeSet(savedTsKey, String(Date.now()));
        updateSavedLabel();
      }
    }catch(e){}
  }
  panel.querySelectorAll('.tool-btn[data-tool]').forEach(btn=>{
    btn.onclick = ()=>{
      panel.querySelectorAll('.tool-btn[data-tool]').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      tool = btn.dataset.tool;
    };
  });
  document.getElementById('undoBtn').onclick = ()=>{
    const prev = history.pop();
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if(prev){
      const img = new Image();
      img.onload = ()=> { ctx.drawImage(img,0,0,canvas.width/2,canvas.height/2); persistCanvas(); };
      img.src = prev;
    } else {
      persistCanvas();
    }
  };
  document.getElementById('clearBtn').onclick = ()=>{
    if(!confirm('Clear this sketch and start over? This can\'t be undone.')) return;
    pushHistory();
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0,0,canvas.width,canvas.height);
    placedLabels = [];
    renderLabels();
    persistCanvas();
  };
  if(hasGuide){
    document.getElementById('hintToggle').onclick = (e)=>{
      showHint = !showHint;
      e.target.textContent = showHint ? "\u{1F4A1} Hide hint" : "\u{1F4A1} Show hint";
      e.target.classList.toggle('on', showHint);
      drawGuide();
    };
  }
  if(insertBank){
    c.keywords.forEach(word=>{
      const el = document.createElement('div');
      el.className = 'kw insert-kw';
      el.textContent = word;
      el.onclick = ()=> armPill(word, el);
      insertBank.appendChild(el);
    });
  }
  document.getElementById('saveSketch').onclick = ()=>{
    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = 'source-over';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    placedLabels.forEach(lbl=>{
      ctx.fillStyle = '#A8841C';
      ctx.font = 'bold 14px Atkinson Hyperlegible';
      ctx.fillText(lbl.word, lbl.x*rect.width, lbl.y*rect.height);
    });
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    placedLabels = [];
    renderLabels();

    // Flatten onto a white background and export as a compressed JPEG instead of PNG.
    // This cuts the saved size roughly 5-10x, which matters a lot on devices/browsers
    // with a tighter localStorage quota (e.g. an in-app browser opened from Google Keep).
    const exportCvs = document.createElement('canvas');
    exportCvs.width = canvas.width;
    exportCvs.height = canvas.height;
    const exportCtx = exportCvs.getContext('2d');
    exportCtx.fillStyle = '#ffffff';
    exportCtx.fillRect(0, 0, exportCvs.width, exportCvs.height);
    exportCtx.drawImage(canvas, 0, 0);
    const dataUrl = exportCvs.toDataURL('image/jpeg', 0.72);
    const thumbUrl = makeThumb(exportCvs);

    // Full-size copy lets him reopen and keep editing; thumbnail goes to the gallery.
    // If storage is tight, oldest other full-size copies are cleared automatically.
    let okFull = safeSet(savedKey, dataUrl);
    if(!okFull){
      // last resort: keep only the thumbnail so the sketch is never lost
      okFull = safeSet(savedKey, thumbUrl);
    }
    if(okFull) safeSet(savedTsKey, String(Date.now()));
    else {
      try{
        addToGallery({ conceptId, title: c.title, emoji: c.emoji, subject: found.subjectKey, dataUrl: thumbUrl, savedAt: Date.now() });
        showToast('\u{1F4BE} Saved to My Sketchbook!');
        markDone(conceptId, 'sketchDone', true);
        return;
      }catch(e2){}
      showToast('\u26A0\uFE0F Couldn\u2019t save \u2014 storage is full. Open My Sketchbook, remove a few old sketches, then try again.');
      return;
    }

    updateSavedLabel();
    showToast('\u{1F4BE} Saved!');
    markDone(conceptId, 'sketchDone', true);
    try {
      addToGallery({
        conceptId,
        title: c.title,
        emoji: c.emoji,
        subject: found.subjectKey,
        dataUrl: thumbUrl,
        savedAt: Date.now()
      });
    } catch(err3){
      // The sketch itself already saved successfully above; the gallery
      // thumbnail is best-effort and safe to skip if storage is tight.
    }
    document.getElementById('saveSketch').textContent = "Saved \u2713";
  };
  document.getElementById('toExplain').onclick = ()=> nav({screen:"explain", conceptId});
  document.getElementById('skipSketch').onclick = ()=>{ prepSkip(conceptId); nav({screen:"hub", conceptId}); };

  setTimeout(resize, 0);
  window.addEventListener('resize', resize);
}

/* ---- EXPLAINER (keyword picker) ---- */
function renderExplain(conceptId){
  const found = findConcept(conceptId);
  const c = found.concept;
  topBar("Explainer", ()=>nav({screen:"hub", conceptId}));

  const panel = document.createElement('div');
  panel.className = "panel";
  const q = c.question;
  const all = [...q.requiredKeywords, ...(q.distractors||c.distractors)].sort(()=>Math.random()-0.5);
  panel.innerHTML = `
    <p class="prompt">${c.emoji} ${q.text}</p>
    <p style="color:var(--ink-light); font-size:14px;">Tap the words that belong in your answer.</p>
    <div class="keyword-bank" id="kwBank"></div>
    <div class="btn-row">
      <button class="btn" id="buildAnswer" disabled>Build answer \u2192</button>
    </div>
  `;
  app.appendChild(panel);

  const bank = document.getElementById('kwBank');
  const selected = new Set();
  all.forEach(word=>{
    const el = document.createElement('div');
    el.className = 'kw';
    el.textContent = word;
    el.onclick = ()=>{
      if(selected.has(word)){ selected.delete(word); el.classList.remove('selected'); }
      else { selected.add(word); el.classList.add('selected'); }
      document.getElementById('buildAnswer').disabled = selected.size===0;
    };
    bank.appendChild(el);
  });
  document.getElementById('buildAnswer').onclick = ()=> nav({screen:"answer", conceptId, level:1});
}

/* ---- ANSWER BUILDER (4 levels) ---- */
function renderAnswerBuilder(conceptId, level){
  const found = findConcept(conceptId);
  const c = found.concept;
  const qi = (route && route.qi) || 0;
  const allQs = [c.question, ...(c.extraQuestions||[])];
  const q = allQs[qi] || c.question;
  topBar("Answer Builder", ()=>nav({screen:"hub", conceptId}));

  const track = document.createElement('div');
  track.className = "level-track";
  for(let i=1;i<=4;i++){
    const d = document.createElement('div');
    d.className = "level-dot" + (i<=level? " on": "");
    track.appendChild(d);
  }
  app.appendChild(track);

  const panel = document.createElement('div');
  panel.className = "panel";
  app.appendChild(panel);

  const questionLine = `<div class="tag" style="margin-bottom:10px;">${q.command}${allQs.length>1? " \u00B7 Question "+(qi+1)+" of "+allQs.length : ""}</div><p class="prompt">${q.text}</p>`;

  if(level===1) renderFillBlank();
  else if(level===2) renderKeywordLevel();
  else if(level===3) renderSentenceLevel();
  else renderIndependentLevel();

  function goLevel(n){ nav({screen:"answer", conceptId, level:n, qi}); }

  function renderFillBlank(){
    panel.innerHTML = questionLine + `<p style="font-size:14px;color:var(--ink-light);">Step 1 \u00B7 Fill in the blanks</p>`;
    const sentenceEl = document.createElement('div');
    sentenceEl.className = "fill-sentence";
    panel.appendChild(sentenceEl);

    const filled = new Array(q.blanks.length).fill(null);
    let activeBlank = 0;

    function drawSentence(){
      let html = "";
      q.fillSentence.forEach(part=>{
        const m = part.match(/^___BLANK(\d)___$/);
        if(m){
          const bi = parseInt(m[1],10)-1;
          html += `<span class="blank">${filled[bi] || '?'}</span> `;
        } else {
          html += part + " ";
        }
      });
      sentenceEl.innerHTML = html.replace(/ ([.,;:])/g, '$1');
    }
    drawSentence();

    const choicesWrap = document.createElement('div');
    choicesWrap.className = "word-choices";
    panel.appendChild(choicesWrap);

    function drawChoices(){
      choicesWrap.innerHTML = "";
      if(activeBlank >= q.blanks.length) return;
      q.blanks[activeBlank].choices.forEach(ch=>{
        const b = document.createElement('button');
        b.className = "word-choice";
        b.textContent = ch;
        b.onclick = ()=>{
          filled[activeBlank] = ch;
          if(ch === q.blanks[activeBlank].answer) activeBlank++;
          drawSentence(); drawChoices(); checkComplete();
        };
        choicesWrap.appendChild(b);
      });
    }
    drawChoices();

    const btnRow = document.createElement('div');
    btnRow.className = "btn-row";
    btnRow.innerHTML = `<button class="btn" id="nextLevel" disabled>Next: Keywords \u2192</button>`;
    panel.appendChild(btnRow);
    function checkComplete(){
      document.getElementById('nextLevel').disabled = activeBlank < q.blanks.length;
    }
    document.getElementById('nextLevel').onclick = ()=>{ markDone(conceptId,'answerLevel',2); goLevel(2); };
  }

  function renderKeywordLevel(){
    panel.innerHTML = questionLine + `<p style="font-size:14px;color:var(--ink-light);">Step 2 \u00B7 Choose the required keywords</p>`;
    const bank = document.createElement('div');
    bank.className = "keyword-bank";
    panel.appendChild(bank);

    const all = [...q.requiredKeywords, ...(q.distractors||c.distractors)].sort(()=>Math.random()-0.5);
    const chosen = new Set();
    all.forEach(word=>{
      const el = document.createElement('div');
      el.className = "kw";
      el.textContent = word;
      el.onclick = ()=>{
        if(chosen.has(word)){ chosen.delete(word); el.classList.remove('selected'); }
        else { chosen.add(word); el.classList.add('selected'); }
      };
      bank.appendChild(el);
    });

    const fb = document.createElement('div');
    fb.style.marginTop = "10px";
    panel.appendChild(fb);

    const btnRow = document.createElement('div');
    btnRow.className = "btn-row";
    btnRow.innerHTML = `<button class="btn secondary" id="checkKw">Check</button><button class="btn" id="nextLevel2" style="display:none;">Next: Sentence \u2192</button>`;
    panel.appendChild(btnRow);

    document.getElementById('checkKw').onclick = ()=>{
      const missing = q.requiredKeywords.filter(k=>!chosen.has(k));
      const wrongPicks = [...chosen].filter(k=>!q.requiredKeywords.includes(k));
      bank.querySelectorAll('.kw').forEach(el=>{
        if(q.requiredKeywords.includes(el.textContent) && chosen.has(el.textContent)) el.classList.add('correct');
        if(wrongPicks.includes(el.textContent)) el.classList.add('incorrect');
      });
      if(missing.length===0 && wrongPicks.length===0){
        fb.innerHTML = `<div class="feedback-row"><span class="icon">\u{1F7E2}</span> All the important keywords are there.</div>`;
        document.getElementById('nextLevel2').style.display = "inline-block";
      } else {
        let msg = "";
        if(missing.length) msg += `<div class="feedback-row"><span class="icon">\u{1F7E1}</span> Still missing: ${missing.join(', ')}</div>`;
        if(wrongPicks.length) msg += `<div class="feedback-row"><span class="icon">\u{1F7E1}</span> Not needed here: ${wrongPicks.join(', ')}</div>`;
        fb.innerHTML = msg;
      }
    };
    document.getElementById('nextLevel2').onclick = ()=>{ markDone(conceptId,'answerLevel',3); goLevel(3); };
  }

  function renderSentenceLevel(){
    panel.innerHTML = questionLine + `<p style="font-size:14px;color:var(--ink-light);">Step 3 \u00B7 Put the words in order</p>`;
    const buildEl = document.createElement('div');
    buildEl.className = "sentence-build";
    panel.appendChild(buildEl);

    const built = [];
    const words = [...q.scrambledWords].sort(()=>Math.random()-0.5);
    const choicesWrap = document.createElement('div');
    choicesWrap.className = "word-choices";
    panel.appendChild(choicesWrap);

    const fb = document.createElement('div');
    panel.appendChild(fb);

    words.forEach(w=>{
      const b = document.createElement('button');
      b.className = "word-choice";
      b.textContent = w;
      b.onclick = ()=>{
        built.push(w);
        b.disabled = true;
        buildEl.textContent = built.join(' ');
      };
      choicesWrap.appendChild(b);
    });

    const btnRow = document.createElement('div');
    btnRow.className = "btn-row";
    btnRow.innerHTML = `<button class="btn secondary" id="checkSent">Check order</button><button class="btn secondary" id="resetSent">Reset</button><button class="btn" id="nextLevel3" style="display:none;">Next: Write it yourself \u2192</button>`;
    panel.appendChild(btnRow);

    document.getElementById('resetSent').onclick = ()=>{ renderSentenceLevel(); };
    document.getElementById('checkSent').onclick = ()=>{
      const guess = built.join(' ').toLowerCase().replace(/\s+/g,' ').trim();
      const target = q.scrambledWords.join(' ').toLowerCase(); // any complete order is fine to attempt, compare to model instead
      const model = q.modelSentence.toLowerCase().replace(/[.,]/g,'').replace(/\s+/g,' ').trim();
      if(guess === model.split(' ').join(' ') || built.length===words.length){
        fb.innerHTML = `<div class="feedback-row"><span class="icon">\u{1F7E2}</span> Good \u2014 here's the model sentence to compare:</div><div class="model-answer">${q.modelSentence}</div>`;
        document.getElementById('nextLevel3').style.display = "inline-block";
      }
    };
    document.getElementById('nextLevel3').onclick = ()=>{ markDone(conceptId,'answerLevel',4); goLevel(4); };
  }

  function renderIndependentLevel(){
    panel.innerHTML = questionLine + `<p style="font-size:14px;color:var(--ink-light);">Step 4 \u00B7 Write your own answer \u2014 no hints</p>`;
    const box = document.createElement('textarea');
    box.className = "answer-box";
    box.placeholder = "Write your answer here...";
    panel.appendChild(box);

    const fb = document.createElement('div');
    fb.style.marginTop = "10px";
    panel.appendChild(fb);

    const btnRow = document.createElement('div');
    btnRow.className = "btn-row";
    btnRow.innerHTML = `<button class="btn" id="checkAns">Check answer</button>`;
    panel.appendChild(btnRow);

    document.getElementById('checkAns').onclick = ()=>{
      const text = box.value;
      const foundKeywords = q.requiredKeywords.filter(k => textHasKeyword(text, k));
      const missing = q.requiredKeywords.filter(k => !textHasKeyword(text, k));
      const conceptOk = text.trim().length > 15;
      const complete = conceptOk && missing.length===0;

      let html = `<div class="feedback-row"><span class="icon">${conceptOk?'\u{1F7E2}':'\u{1F7E1}'}</span> ${conceptOk? "You've made a start on the idea." : "Try writing a full sentence."}</div>`;
      html += `<div class="feedback-row"><span class="icon">${foundKeywords.length? '\u{1F7E2}':'\u{1F7E1}'}</span> Keywords used: ${foundKeywords.length? foundKeywords.join(', ') : 'none yet'}</div>`;
      if(missing.length) html += `<div class="feedback-row"><span class="icon">\u{1F7E1}</span> One idea still missing: ${missing[0]}</div>`;
      html += `<div class="model-answer"><strong>Model answer:</strong><br>${q.modelAnswer}</div>`;

      if(complete){
        html += `<div class="feedback-row" style="margin-top:12px;"><span class="icon">\u2705</span> <strong>That covers everything \u2014 nice work.</strong></div>`;
      } else {
        html += `<div class="feedback-row" style="margin-top:12px;"><span class="icon">\u{1F7E1}</span> Close, but not quite complete yet.</div>`;
      }
      html += `<div class="btn-row" id="finishRow"><button class="btn" id="finishReview">Mark reviewing complete</button></div>`;
      if(allQs.length>1) html += `<div class="btn-row"><button class="btn secondary" id="nextQuestion">Try another question \u2192</button></div>`;
      fb.innerHTML = html;
      if(conceptOk) markDone(conceptId, 'answerLevel', 4);   /* only a real attempt counts: an empty box earns nothing */
      const nq = document.getElementById('nextQuestion');
      if(nq) nq.onclick = ()=> nav({screen:"answer", conceptId, level:1, qi:(qi+1)%allQs.length});

      document.getElementById('finishReview').onclick = ()=>{
        addSavedAnswer({
          conceptId: conceptId,
          subject: found.subjectKey,
          subjectLabel: CONTENT[found.subjectKey].label,
          question: q.text,
          answer: complete ? text.trim() : q.modelAnswer,
          source: complete ? "own" : "model",
          savedAt: Date.now()
        });
        document.getElementById('finishRow').innerHTML = `<div class="feedback-row"><span class="icon">\u{1F4DA}</span> Reviewing complete \u2014 saved to <strong>My Flashcards</strong> for later.</div><button class="btn secondary" id="backToHub">Back to mission</button>`;
        document.getElementById('backToHub').onclick = ()=> nav({screen:"hub", conceptId});
      };
    };
  }
}

/* ---- MY FLASHCARDS (saved answers, reviewable + exportable) ---- */
function renderMyAnswers(subjectKey){
  const all0 = loadSavedAnswers();

  if(!subjectKey){
    /* Set picker: one row per subject, grouped like the sketchbook */
    topBar("\u{1F4DA} My Flashcards", ()=>nav({screen:lastTab}));

    if(all0.length===0){
      const empty = document.createElement('p');
      empty.className = "empty-note";
      empty.textContent = "No saved answers yet \u2014 finish reviewing a question in Answer Builder and it'll show up here.";
      app.appendChild(empty);
      addBuiltInCsvSection();
      return;
    }

    const toolbar = document.createElement('div');
    toolbar.className = "btn-row";
    toolbar.innerHTML = `<button class="btn secondary" id="exportCsv">\u2B07\uFE0F All my answers as one CSV</button>`;
    app.appendChild(toolbar);
    document.getElementById('exportCsv').onclick = ()=> exportAnswersCSV();

    const bySubject = {};
    all0.forEach(a => { (bySubject[a.subject] = bySubject[a.subject] || []).push(a); });
    const orderedKeys = Object.keys(CONTENT).filter(k => bySubject[k])
      .concat(Object.keys(bySubject).filter(k => !CONTENT[k]));

    orderedKeys.forEach(sKey => {
      const subj = CONTENT[sKey];
      const count = bySubject[sKey].length;
      const tile = document.createElement('div');
      tile.className = "topic-tile";
      tile.style.marginBottom = "10px";
      tile.innerHTML = `<span class="name">${subj ? subj.emoji + ' ' + subj.label : sKey}</span><span class="status">${count} card${count===1?'':'s'} \u00B7 <button class="btn secondary csvBtn" style="padding:4px 10px;margin:0;font-size:12px;">\u2B07\uFE0F CSV</button></span>`;
      tile.onclick = ()=> nav({screen:"myAnswers", subject:sKey});
      tile.querySelector('.csvBtn').onclick = (ev)=>{ ev.stopPropagation(); exportAnswersCSV(sKey); };
      app.appendChild(tile);
    });
    addBuiltInCsvSection();
    return;
  }

  /* One subject's set: the swipe-through deck */
  topBar(`${CONTENT[subjectKey] ? CONTENT[subjectKey].emoji : ''} My Flashcards \u2014 ${CONTENT[subjectKey] ? CONTENT[subjectKey].label : subjectKey}`, ()=>nav({screen:"myAnswers"}));

  const all = all0.filter(a => a.subject===subjectKey);

  const toolbar = document.createElement('div');
  toolbar.className = "btn-row";
  toolbar.innerHTML = `<button class="btn secondary" id="exportCsv">\u2B07\uFE0F Export CSV for Noji</button>`;
  app.appendChild(toolbar);

  if(all.length===0){
    const empty = document.createElement('p');
    empty.className = "empty-note";
    empty.textContent = "No saved answers yet \u2014 finish reviewing a question in Answer Builder and it'll show up here.";
    app.appendChild(empty);
    return;
  }

  document.getElementById('exportCsv').onclick = ()=> exportAnswersCSV(subjectKey);

  let idx = 0;
  let revealed = false;
  function draw(){
    const old = document.getElementById('myAnsWrap');
    if(old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = "myAnsWrap";
    const card = all[idx];
    wrap.innerHTML = `
      <div class="fc-progress">${idx+1} / ${all.length} \u00B7 ${card.source==='own' ? "in your own words" : "model answer (kept as reference)"}</div>
      <div class="fc-card">
        <div class="fc-type">${CONTENT[card.subject] ? CONTENT[card.subject].label : ''}</div>
        <div class="fc-q">${card.question}</div>
        ${revealed? `<div class="fc-a">${card.answer}</div>` : `<button class="btn" id="revealAns">Reveal answer</button>`}
      </div>
      ${revealed? `<div class="btn-row" style="justify-content:center;">
        <button class="btn secondary" id="prevAns" ${idx===0?'disabled':''}>\u2190 Prev</button>
        <button class="btn secondary" id="nextAns" ${idx===all.length-1?'disabled':''}>Next \u2192</button>
      </div>` : ``}
    `;
    app.appendChild(wrap);
    if(!revealed){
      document.getElementById('revealAns').onclick = ()=>{ revealed=true; draw(); };
    } else {
      const prevBtn = document.getElementById('prevAns');
      const nextBtn = document.getElementById('nextAns');
      if(prevBtn) prevBtn.onclick = ()=>{ idx--; revealed=false; draw(); };
      if(nextBtn) nextBtn.onclick = ()=>{ idx++; revealed=false; draw(); };
    }
  }
  draw();
}

/* ---- MY SKETCHBOOK (gallery of finished drawings) ---- */
/* ---- EXAM DAY REVIEW (organized by the real exam timetable) ---- */
function renderExamDay(day){
  topBar("\u{1F4C5} Exam Day Review", ()=>nav({screen:lastTab}));
  if(!EXAM_SCHEDULE.length){
    const none = document.createElement('div'); none.className = "panel";
    none.innerHTML = `<p class="prompt">The exam timetable has not been added yet.</p>`;
    app.appendChild(none); return;
  }

  const toggle = document.createElement('div');
  toggle.className = "day-toggle";
  toggle.innerHTML = EXAM_SCHEDULE.map(d =>
    `<button class="day-btn ${d.day===day?'active':''}" data-day="${d.day}">Day ${d.day}</button>`
  ).join("");
  app.appendChild(toggle);
  toggle.querySelectorAll('.day-btn').forEach(btn=>{
    btn.onclick = ()=> nav({screen:"examday", day:parseInt(btn.dataset.day,10)});
  });

  const dayData = EXAM_SCHEDULE.find(d => d.day===day) || EXAM_SCHEDULE[0];
  const dateLine = document.createElement('p');
  dateLine.className = "day-date";
  dateLine.textContent = dayData.dateLabel;
  app.appendChild(dateLine);

  dayData.slots.forEach((slot, i)=>{
    const card = document.createElement('div');
    if(slot.isBreak){
      card.className = "slot-card break";
      card.innerHTML = `
        <span class="slot-time">${slot.time}</span>
        <div class="slot-main"><span class="slot-subject">${slot.subject}</span></div>
      `;
    } else if(slot.subjectKey && CONTENT[slot.subjectKey]){
      const fcCount = subjectFlashcardCount(slot.subjectKey);
      const skCount = subjectSketchCount(slot.subjectKey);
      card.className = "slot-card";
      card.innerHTML = `
        <span class="slot-time">${slot.time}</span>
        <div class="slot-main">
          <span class="slot-subject">${CONTENT[slot.subjectKey].emoji} ${slot.subject}</span>
          <div class="slot-teacher">${slot.teacher}</div>
          <div class="slot-ready">\u{1F9E0} ${fcCount} flashcards \u00B7 \u{1F5BC}\uFE0F ${skCount} sketch${skCount===1?'':'es'}</div>
        </div>
        <span class="slot-arrow">\u2192</span>
      `;
      card.onclick = ()=> nav({screen:"examdayReview", day, slotIndex:i});
    } else {
      card.className = "slot-card noapp" + (slot.link ? "" : "");
      card.innerHTML = `
        <span class="slot-time">${slot.time}</span>
        <div class="slot-main">
          <span class="slot-subject">${slot.subject}</span>
          <div class="slot-teacher">${slot.teacher}</div>
          <div class="slot-note">${slot.note || "Not in this app"}${slot.link? ' \u2197' : ''}</div>
        </div>
        ${slot.link? '<span class="slot-arrow">\u2192</span>' : ''}
      `;
      if(slot.link){
        card.style.cursor = "pointer";
        card.onclick = ()=> window.open(slot.link, "_blank");
      }
    }
    app.appendChild(card);
  });
}

function renderExamDayReview(day, slotIndex){
  const dayData = EXAM_SCHEDULE.find(d => d.day===day);
  const slot = dayData && dayData.slots[slotIndex];
  if(!slot || !slot.subjectKey){ return nav({screen:"examday", day:day||1}); }
  const subjectKey = slot.subjectKey;
  const subject = CONTENT[subjectKey];

  topBar(`${subject.emoji} ${slot.subject}`, ()=>nav({screen:"examday", day}));

  const tag = document.createElement('p');
  tag.className = "review-tag";
  tag.textContent = `${slot.time} \u00B7 ${slot.teacher} \u00B7 ${dayData.dateLabel}`;
  app.appendChild(tag);

  const sketches = loadGallery().filter(g => g.subject === subjectKey);
  if(sketches.length){
    const h = document.createElement('h3');
    h.textContent = "\u{1F5BC}\uFE0F Your sketches";
    app.appendChild(h);
    const grid = document.createElement('div');
    grid.className = "gallery-grid";
    sketches.forEach(item=>{
      const tile = document.createElement('div');
      tile.className = "gallery-tile";
      tile.innerHTML = `
        <div class="gallery-thumb"><img src="${item.dataUrl}" alt="${item.title}"></div>
        <div class="gallery-caption">${item.emoji} ${item.title}</div>
      `;
      tile.onclick = ()=> nav({screen:"hub", conceptId:item.conceptId});
      const del = document.createElement('button');
      del.textContent = '\u2715'; del.title = 'Remove this sketch';
      del.setAttribute('aria-label','Remove sketch');
      del.style.cssText = 'position:absolute;top:6px;right:6px;width:34px;height:34px;border-radius:50%;border:2px solid #0B2A45;background:#fff;color:#0B2A45;font-weight:700;font-size:16px;cursor:pointer;';
      del.onclick = (ev)=>{
        ev.stopPropagation();
        if(!confirm('Remove this sketch from My Sketchbook?')) return;
        saveGallery(loadGallery().filter(g=>g.conceptId!==item.conceptId));
        localStorage.removeItem('sketch_'+item.conceptId); prepUndoSketch(item.conceptId);
        localStorage.removeItem('sketch_'+item.conceptId+'_ts');
        render();
      };
      tile.style.position = 'relative';
      tile.appendChild(del);
      grid.appendChild(tile);
    });
    app.appendChild(grid);
  } else {
    const empty = document.createElement('p');
    empty.className = "empty-note";
    empty.textContent = "No saved sketches for this subject yet.";
    app.appendChild(empty);
  }

  const cards = allFlashcardsForSubject(subjectKey);
  const fh = document.createElement('h3');
  fh.style.marginTop = "18px";
  fh.textContent = "\u{1F9E0} All flashcards \u2014 quick flip";
  app.appendChild(fh);

  if(!cards.length){
    const empty = document.createElement('p');
    empty.className = "empty-note";
    empty.textContent = "No flashcards for this subject yet.";
    app.appendChild(empty);
    return;
  }

  let idx = 0;
  let revealed = false;

  function draw(){
    const old = document.getElementById('edWrap');
    if(old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = "edWrap";

    const card = cards[idx];
    wrap.innerHTML = `
      <div class="fc-progress">${idx+1} / ${cards.length} \u00B7 ${card.conceptEmoji} ${card.conceptTitle}</div>
      <div class="fc-card">
        <div class="fc-type">${card.type}</div>
        <div class="fc-q">${card.q}</div>
        ${revealed? `<div class="fc-a">${card.a}</div>` : `<button class="btn" id="edThinkBtn">Reveal answer</button>`}
      </div>
      <div class="rate-row">
        <button class="rate-btn" id="edPrev" ${idx===0?'disabled':''}>\u2190 Prev</button>
        <button class="rate-btn know" id="edNext">${idx===cards.length-1? 'Done' : 'Next \u2192'}</button>
      </div>
    `;
    app.appendChild(wrap);

    if(!revealed){
      document.getElementById('edThinkBtn').onclick = ()=>{ revealed=true; draw(); };
    }
    document.getElementById('edPrev').onclick = ()=>{ if(idx>0){ idx--; revealed=false; draw(); } };
    document.getElementById('edNext').onclick = ()=>{
      if(idx < cards.length-1){ idx++; revealed=false; draw(); }
      else { markFlip(subjectKey); nav({screen:"examday", day}); }
    };
  }
  draw();
}

function renderGallery(){
  topBar("\u{1F5BC}\uFE0F My Sketchbook", ()=>nav({screen:lastTab}));

  const items = loadGallery().sort((a,b)=> b.savedAt - a.savedAt);
  if(items.length===0){
    const empty = document.createElement('p');
    empty.className = "empty-note";
    empty.textContent = "No finished drawings yet \u2014 save a sketch and it'll appear here.";
    app.appendChild(empty);
    return;
  }

  const bySubject = {};
  items.forEach(item => { (bySubject[item.subject] = bySubject[item.subject] || []).push(item); });
  const orderedKeys = Object.keys(CONTENT).filter(k => bySubject[k])
    .concat(Object.keys(bySubject).filter(k => !CONTENT[k]));

  orderedKeys.forEach(sKey => {
    const subj = CONTENT[sKey];
    const group = bySubject[sKey];
    const section = document.createElement('div');
    section.className = "subject-section";
    section.innerHTML = `<h3>${subj ? subj.emoji + ' ' + subj.label : sKey} <span style="font-size:13px;font-weight:400;color:var(--ink-light);">(${group.length})</span></h3>`;
    const grid = document.createElement('div');
    grid.className = "gallery-grid";
    group.forEach(item=>{
      const tile = document.createElement('div');
      tile.className = "gallery-tile";
      tile.innerHTML = `
        <div class="gallery-thumb"><img src="${item.dataUrl}" alt="${item.title}"></div>
        <div class="gallery-caption">${item.emoji} ${item.title}</div>
      `;
      tile.onclick = ()=> nav({screen:"hub", conceptId:item.conceptId});
      const del = document.createElement('button');
      del.textContent = '\u2715'; del.title = 'Remove this sketch';
      del.setAttribute('aria-label','Remove sketch');
      del.style.cssText = 'position:absolute;top:6px;right:6px;width:34px;height:34px;border-radius:50%;border:2px solid #0B2A45;background:#fff;color:#0B2A45;font-weight:700;font-size:16px;cursor:pointer;';
      del.onclick = (ev)=>{
        ev.stopPropagation();
        if(!confirm('Remove this sketch from My Sketchbook?')) return;
        saveGallery(loadGallery().filter(g=>g.conceptId!==item.conceptId));
        localStorage.removeItem('sketch_'+item.conceptId); prepUndoSketch(item.conceptId);
        localStorage.removeItem('sketch_'+item.conceptId+'_ts');
        render();
      };
      tile.style.position = 'relative';
      tile.appendChild(del);
      grid.appendChild(tile);
    });
    section.appendChild(grid);
    app.appendChild(section);
  });
}

/* ---- BADGES ---- */
function renderBadges(){
  topBar("\u{1F3C5} My Badges", ()=>nav({screen:lastTab}));

  const xp = loadXP();
  const {current} = rankFor(xp);
  const summary = document.createElement('p');
  summary.style.color = "var(--ink-light)";
  summary.style.fontSize = "14px";
  summary.textContent = `${current.emoji} ${current.title} \u00B7 ${xp} XP` + (loadBonusXP() ? ` \u00B7 \u2B50 ${loadBonusXP()} bonus XP from Daily Specials` : '');
  app.appendChild(summary);

  const earned = loadBadges();
  const grid = document.createElement('div');
  grid.className = "badge-grid";
  BADGE_DEFS.forEach(def=>{
    const got = earned.find(b=>b.id===def.id);
    const tile = document.createElement('div');
    tile.className = "badge-tile" + (got ? '' : ' locked');
    tile.innerHTML = `
      <span class="emoji">${def.emoji}</span>
      <div class="name">${def.name}</div>
      <div class="desc">${def.desc}</div>
    `;
    grid.appendChild(tile);
  });
  app.appendChild(grid);
}


/* ---- EXAM TRAPS (mistakes that lose marks) ---- */

/* ---- EXAM TRAPS LAB (spot it, fill it, flip it) ---- */
const _sv = b => '<svg viewBox="0 0 240 110" xmlns="http://www.w3.org/2000/svg" font-family="Atkinson Hyperlegible,sans-serif" font-size="12" fill="#0B2A45" stroke="#0B2A45" stroke-width="2" stroke-linecap="round"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0L8,4L0,8z" fill="#0B2A45" stroke="none"/></marker></defs>'+b+'</svg>';
const _t = (x,y,s,c,w) => `<text x="${x}" y="${y}" stroke="none" ${c?'fill="'+c+'"':''} ${w?'font-weight="700"':''}>${s}</text>`;
const TRAP_V = {
  tbl: _sv([0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${70+c*40}" y="${12+r*28}" width="40" height="28" fill="${r==2&&c==0?'#D4AF37':r==2?'#FFF3D6':c==0?'#DCEBF5':'#fff'}" stroke-width="1.5"/>`).join('')).join('')+_t(88,88,'Na',0,1)+_t(6,88,'Period 3 →',0,1)+_t(66,107,'Group I ↑',0,1)),
  mol: _sv('<circle cx="100" cy="52" r="36" fill="none"/><circle cx="140" cy="52" r="36" fill="none"/>'+[[114,38],[126,38],[114,66],[126,66]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#C0392B" stroke="none"/>`).join('')+_t(88,56,'O',0,1)+_t(144,56,'O',0,1)+_t(78,106,'overlap = shared pairs','#C0392B',1)),
  spd: _sv('<polygon points="120,6 60,98 180,98" fill="#FFF3D6"/><line x1="90" y1="56" x2="150" y2="56"/><line x1="120" y1="56" x2="120" y2="98"/>'+_t(114,44,'d',0,1)+_t(96,84,'s',0,1)+_t(138,84,'t',0,1)+_t(190,60,'d ÷ t')+_t(6,60,'unit!','#C0392B',1)),
  mom: _sv('<line x1="20" y1="66" x2="220" y2="66" stroke-width="6"/><polygon points="120,68 106,98 134,98" fill="#D4AF37"/><line x1="40" y1="14" x2="40" y2="60" marker-end="url(#ah)"/>'+_t(48,30,'F force')+'<line x1="40" y1="82" x2="118" y2="82" stroke-width="1.5"/>'+_t(66,100,'d from pivot')+_t(100,58,'pivot','#A8841C',1)),
  prs: _sv('<polygon points="50,10 74,10 62,76" fill="#B9C7D2"/><rect x="150" y="30" width="70" height="46" fill="#E8B58C"/><line x1="62" y1="2" x2="62" y2="9" marker-end="url(#ah)"/><line x1="185" y1="14" x2="185" y2="29" marker-end="url(#ah)"/>'+_t(22,96,'small area = HIGH','#C0392B',1)+_t(140,96,'large area = low')),
  ray: _sv('<line x1="20" y1="88" x2="220" y2="88" stroke-width="5"/><line x1="120" y1="88" x2="120" y2="8" stroke-dasharray="5 4" stroke-width="1.5"/><line x1="50" y1="14" x2="118" y2="86" marker-end="url(#ah)" stroke="#3E7CB1"/><line x1="122" y1="86" x2="190" y2="14" marker-end="url(#ah)" stroke="#2E8B57"/>'+_t(124,20,'normal 90°')+_t(66,62,'i','#3E7CB1',1)+_t(166,62,'r','#2E8B57',1)+_t(6,106,'mirror surface')),
  ref: _sv('<rect x="10" y="58" width="220" height="44" fill="#DCEBF5" stroke-width="1.5"/><line x1="110" y1="6" x2="110" y2="106" stroke-dasharray="5 4" stroke-width="1.5"/><line x1="52" y1="8" x2="108" y2="58" marker-end="url(#ah)" stroke="#3E7CB1"/><line x1="110" y1="58" x2="136" y2="100" marker-end="url(#ah)" stroke="#C0392B"/>'+_t(150,28,'air')+_t(150,84,'glass','#3E7CB1',1)+_t(116,14,'normal')),
  spc: _sv('<polygon points="30,60 44,36 66,38 74,60 56,76" fill="#B9C7D2"/><circle cx="120" cy="56" r="5" fill="#0B2A45"/><circle cx="190" cy="56" r="12" fill="#DCEBF5"/><path d="M178,56 L130,44 M178,56 L130,56 M178,56 L130,68" stroke-width="1.5"/>'+_t(24,98,'asteroid')+_t(94,98,'meteoroid')+_t(166,98,'comet')+_t(30,22,'rocky')+_t(95,40,'tiny')+_t(166,26,'icy + tail')),
  net: _sv('<ellipse cx="120" cy="55" rx="112" ry="50" fill="#F4F9FC" stroke-width="1.5"/><ellipse cx="120" cy="60" rx="66" ry="32" fill="#DCEBF5" stroke-width="1.5"/><ellipse cx="120" cy="64" rx="28" ry="15" fill="#FFF3D6" stroke-width="1.5"/>'+_t(104,68,'PAN',0,1)+_t(100,52,'LAN','#3E7CB1',1)+_t(100,22,'WAN','#C0392B',1)),
  wire: _sv('<rect x="14" y="10" width="54" height="26" rx="5" fill="#fff"/><rect x="170" y="10" width="54" height="26" rx="5" fill="#fff"/><line x1="68" y1="23" x2="170" y2="23"/><rect x="14" y="68" width="54" height="26" rx="5" fill="#fff"/><rect x="170" y="68" width="54" height="26" rx="5" fill="#fff"/><line x1="68" y1="81" x2="170" y2="81" stroke-dasharray="7 6"/>'+_t(22,27,'PC')+_t(180,27,'Switch')+_t(18,85,'Laptop')+_t(184,85,'WAP')+_t(84,16,'solid = wired','#2E8B57',1)+_t(76,74,'dashed = wireless','#3E7CB1',1)),
  echo: _sv('<rect x="10" y="30" width="62" height="40" rx="6" fill="#DCEBF5"/><rect x="168" y="30" width="62" height="40" rx="6" fill="#FFF3D6"/><line x1="74" y1="42" x2="166" y2="42" marker-end="url(#ah)"/><line x1="166" y1="60" x2="74" y2="60" marker-end="url(#ah)" stroke="#C0392B"/>'+_t(18,54,'Sender',0,1)+_t(172,54,'Receiver',0,1)+_t(96,36,'data')+_t(86,78,'copy back','#C0392B',1)+_t(52,100,'sender compares both','#A8841C',1)),
  ui: _sv('<rect x="10" y="12" width="100" height="76" rx="6" fill="#0B2A45"/><text x="20" y="40" fill="#7CFC9A" stroke="none" font-family="monospace" font-size="14">&gt; type cmd_</text><rect x="130" y="12" width="100" height="76" rx="6" fill="#fff"/><rect x="142" y="28" width="22" height="22" rx="4" fill="#D4AF37"/><rect x="172" y="28" width="22" height="22" rx="4" fill="#3E7CB1"/><path d="M200 56 l0 20 l6-5 l5 10 l4-2 l-5-10 l8 0z" fill="#0B2A45"/>'+_t(40,106,'CLI',0,1)+_t(170,106,'GUI',0,1))
};
let ts = {mode:null, subj:"all", deck:[], i:0, score:0, flip:false};
const tShuf = a => a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const tVis = k => '<div class="tvis">'+(TRAP_V[k] || '<span style="font-size:38px">'+k+'</span>')+'</div>';
function trapStart(mode){
  const src = mode==="fill" ? TRAP_FILL : TRAP_ITEMS;
  ts.mode = mode; ts.i = 0; ts.score = 0; ts.flip = false;
  ts.deck = tShuf(src.filter(x=> ts.subj==="all" || x[0]===ts.subj));
  renderTraps();
}
function renderTraps(){
  app.innerHTML = "";
  topBar("\u26A0\uFE0F Exam Traps", ()=>{ if(ts.mode){ ts.mode=null; renderTraps(); } else nav({screen:lastTab}); });
  if(!ts.mode) return trapMenu();
  if(ts.mode==="read") return trapRead();
  if(ts.i >= ts.deck.length) return trapEnd();
  const it = ts.deck[ts.i];
  const panel = document.createElement('div'); panel.className = "panel";
  const bar = `<div class="fc-progress">${TS_SUBJ[it[0]][0]} ${TS_SUBJ[it[0]][1]} \u00B7 ${ts.i+1} of ${ts.deck.length}</div><div class="tbar"><i style="width:${ts.i/ts.deck.length*100}%"></i></div>`;
  const fb = document.createElement('div');
  const next = (ok)=>{ logTrap(it[0]); if(ok) ts.score++; ts.i++; renderTraps(); };
  const nextBtn = (ok)=>{ fb.innerHTML += `<div class="btn-row"><button class="btn" id="tNext">Next \u2192</button></div>`; document.getElementById('tNext').onclick = ()=>next(ok); };
  if(ts.mode==="mc"){
    panel.innerHTML = bar + tVis(it[1]) + `<div class="tag">SPOT THE TRAP</div><p class="prompt">${it[2]}</p>`;
    const box = document.createElement('div'); box.className = "word-choices"; box.style.flexDirection = "column";
    let done = false;
    tShuf(it[3].map((t,j)=>[t,j===0])).forEach(([t,ok])=>{
      const b = document.createElement('button'); b.className = "word-choice"; b.style.textAlign = "left"; b.textContent = t;
      b.onclick = ()=>{
        if(done) return; done = true;
        box.querySelectorAll('button').forEach(x=>{ x.disabled = true; if(x.textContent===it[3][0]) x.classList.add('good'); else if(x===b) x.classList.add('bad'); });
        fb.innerHTML = `<div class="feedback-row"><span class="icon">${ok?'\u{1F7E2}':'\u{1F7E1}'}</span> ${ok?'Correct!':'Not quite \u2014 it is <strong>'+it[3][0]+'</strong>.'}</div><div class="model-answer">${it[4]}</div>`;
        nextBtn(ok);
      };
      box.appendChild(b);
    });
    panel.appendChild(box);
  } else if(ts.mode==="fill"){
    panel.innerHTML = bar + tVis(it[1]) + `<div class="tag">FILL THE GAP</div><p class="fill-sentence">${it[2].replace("__",'<span class="blank" id="tBlank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>')}</p>`;
    const box = document.createElement('div'); box.className = "word-choices";
    let done = false;
    tShuf([it[3][0], ...it[4]]).forEach(t=>{
      const b = document.createElement('button'); b.className = "word-choice"; b.textContent = t;
      b.onclick = ()=>{
        if(done) return; done = true;
        const ok = t===it[3][0], bl = document.getElementById('tBlank');
        bl.textContent = it[3][0]; bl.classList.add(ok?'good':'bad');
        box.querySelectorAll('button').forEach(x=>{ x.disabled = true; if(x.textContent===it[3][0]) x.classList.add('good'); else if(x===b) x.classList.add('bad'); });
        fb.innerHTML = `<div class="feedback-row"><span class="icon">${ok?'\u{1F7E2}':'\u{1F7E1}'}</span> ${ok?'Correct!':'Not quite \u2014 it is <strong>'+it[3][0]+'</strong>.'}</div><div class="model-answer">${it[5]}</div>`;
        nextBtn(ok);
      };
      box.appendChild(b);
    });
    panel.appendChild(box);
  } else if(ts.mode==="cards"){
    panel.innerHTML = bar + tVis(it[1]) + `<div class="tag">TRAP CARD</div><p class="prompt">${it[2]}</p>`;
    if(!ts.flip){
      fb.innerHTML = `<div class="btn-row"><button class="btn" id="tShow">Show the rule</button></div>`;
      setTimeout(()=>{ const s = document.getElementById('tShow'); if(s) s.onclick = ()=>{ ts.flip = true; renderTraps(); }; });
    } else {
      fb.innerHTML = `<div class="fc-a"><strong>${it[3][0]}</strong></div><div class="model-answer">${it[4]}</div>
        <div class="rate-row"><button class="rate-btn again" id="tAgain">\u274C Again</button><button class="rate-btn know" id="tKnow">\u{1F7E2} Got it</button></div>`;
      setTimeout(()=>{
        document.getElementById('tAgain').onclick = ()=>{ logTrap(it[0]); ts.deck.push(it); ts.flip = false; ts.i++; renderTraps(); };
        document.getElementById('tKnow').onclick = ()=>{ logTrap(it[0]); ts.score++; ts.flip = false; ts.i++; renderTraps(); };
      });
    }
  }
  panel.appendChild(fb); app.appendChild(panel);
}
function trapMenu(){
  const p = document.createElement('div'); p.className = "panel";
  p.innerHTML = `<p class="prompt">Practise the mistakes that lose marks. Every answer is checked for you.</p><div class="insert-label">Choose a subject:</div>`;
  const row = document.createElement('div'); row.className = "keyword-bank";
  Object.keys(TS_SUBJ).forEach(k=>{
    const b = document.createElement('button'); b.className = "kw"+(ts.subj===k?" selected":""); b.textContent = TS_SUBJ[k][0]+" "+TS_SUBJ[k][1];
    b.onclick = ()=>{ ts.subj = k; renderTraps(); };
    row.appendChild(b);
  });
  p.appendChild(row); app.appendChild(p);
  const n = k => (k==="fill"?TRAP_FILL:TRAP_ITEMS).filter(x=>ts.subj==="all"||x[0]===ts.subj).length;
  [["mc","\u{1F50D} Spot the trap","Multiple choice with a picture",n("mc")],["fill","\u{1F9E9} Fill the gap","Tap the right word",n("fill")],["cards","\u{1F0CF} Trap cards","Flip, then rate yourself",n("mc")],["read","\u{1F4D6} Last-minute read","All the reminders in a list",null]].forEach(([m,t,s,c])=>{
    const tile = document.createElement('div'); tile.className = "topic-tile";
    tile.innerHTML = `<span class="name">${t}</span><span class="status">${s}${c?' \u00B7 '+c:''}</span>`;
    tile.onclick = ()=>{ if(m==="read"){ ts.mode = "read"; renderTraps(); } else trapStart(m); };
    app.appendChild(tile);
  });
}
function trapEnd(){
  const tot = ts.deck.length, p = document.createElement('div'); p.className = "panel";
  const pct = tot ? ts.score/tot : 0;
  p.innerHTML = `<h3 style="margin-top:0">${pct>=0.8?'\u{1F7E2} Sharp eyes!':pct>=0.5?'\u{1F7E1} Getting there':'\u{1F535} Keep practising'}</h3><p class="prompt">${ts.score} of ${tot} correct.</p>
    <div class="btn-row"><button class="btn" id="tAgainAll">Play again</button><button class="btn secondary" id="tMenu">Menu</button></div>`;
  app.appendChild(p);
  document.getElementById('tAgainAll').onclick = ()=> trapStart(ts.mode);
  document.getElementById('tMenu').onclick = ()=>{ ts.mode = null; renderTraps(); };
}
function trapRead(){
  EXAM_TRAPS.forEach(group=>{
    const panel = document.createElement('div'); panel.className = "panel";
    panel.innerHTML = `<h3 style="margin-top:0">${group.emoji} ${group.subject}</h3>` +
      group.items.map(t=>`<div class="feedback-row"><span class="icon">\u26A0\uFE0F</span><span>${t}</span></div>`).join('');
    app.appendChild(panel);
  });
}

/* ---- ELEMENT DRILL (Retest-style practice, checks itself) ---- */
const ROMAN = ["","I","II","III","IV","V","VI","VII","VIII"];
let drillState = {mode:null, score:0, total:0, streak:0, best:0, q:null, answered:false};
function shuffleArr(a){ return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]); }
function pickElements(){ return ELEMENTS.filter(e=>e.s!=="He" || drillState.mode==="shells" ? true : true); }
function renderDrill(){
  topBar("\u{1F3AF} Element Drill", ()=>{ drillState.mode=null; nav({screen:lastTab}); });
  if(!drillState.mode){
    const panel = document.createElement('div');
    panel.className = "panel";
    panel.innerHTML = `<p class="prompt">Practise the same kinds of questions as the Chemistry paper. It checks every answer for you.</p>`;
    app.appendChild(panel);
    [["name","\u{1F50E} Name the element","Given a Period and Group (e.g. P3 G V)"],
     ["pg","\u{1F4CD} Period & Group","Given an element, pick its Period and Group"],
     ["shells","\u{1F3AF} Shells & valence electrons","Given an element, pick shells and valence electrons"]].forEach(([m,t,s])=>{
      const tile = document.createElement('div');
      tile.className = "topic-tile";
      tile.innerHTML = `<span class="name">${t}</span><span class="status">${s}</span>`;
      tile.onclick = ()=>{ drillState = {mode:m,score:0,total:0,streak:0,best:0,q:null,answered:false}; renderDrill_(); };
      app.appendChild(tile);
    });
    return;
  }
  renderDrill_();
}
function renderDrill_(){
  app.innerHTML = "";
  topBar("\u{1F3AF} Element Drill", ()=>{ drillState.mode=null; nav({screen:lastTab}); });
  const st = drillState;
  if(!st.q || st.answered){ st.q = ELEMENTS[Math.floor(Math.random()*ELEMENTS.length)]; st.answered=false; }
  const e = st.q;
  const panel = document.createElement('div');
  panel.className = "panel";
  const score = `<div class="fc-progress">${st.score} / ${st.total} correct \u00B7 streak ${st.streak}</div>`;
  let prompt = "";
  if(st.mode==="name") prompt = `<div class="tag">IDENTIFY</div><p class="prompt">Name the element: <strong>Period ${e.p}, Group ${e.g}</strong></p>`;
  if(st.mode==="pg") prompt = `<div class="tag">PERIOD & GROUP</div><p class="prompt">Which Period and Group is <strong>${e.n} (${e.s})</strong> in?</p><p style="font-size:13px;color:var(--ink-light);margin:0">Period in numbers (1, 2, 3\u2026), Group in Roman numerals (I, II, III\u2026).</p>`;
  if(st.mode==="shells") prompt = `<div class="tag">ATOMIC MODEL</div><p class="prompt">How many shells and how many valence electrons does <strong>${e.n} (${e.s})</strong> have?</p>`;
  panel.innerHTML = score + prompt;
  const choices = document.createElement('div');
  choices.className = "word-choices";
  const fb = document.createElement('div');
  fb.style.marginTop = "10px";
  let options = [], correct = "";
  if(st.mode==="name"){
    correct = e.n;
    const pool = shuffleArr(ELEMENTS.filter(x=>x.s!==e.s)).slice(0,3).map(x=>x.n);
    options = shuffleArr([correct,...pool]);
  } else if(st.mode==="pg"){
    correct = `Period ${e.p}, Group ${e.g}`;
    const set = new Set([correct]);
    while(set.size<4){
      const p = Math.max(1, Math.min(7, e.p + [-1,0,1][Math.floor(Math.random()*3)]));
      const g = ROMAN[Math.max(1, Math.min(8, ROMAN.indexOf(e.g) + [-1,0,1,2][Math.floor(Math.random()*4)]))];
      set.add(`Period ${p}, Group ${g}`);
    }
    options = shuffleArr([...set]);
  } else {
    const v = e.s==="He" ? 2 : e.sh[e.sh.length-1];
    correct = `${e.p} shells, ${v} valence electrons`;
    const set = new Set([correct]);
    while(set.size<4){
      const p = Math.max(1, e.p + [-1,0,1][Math.floor(Math.random()*3)]);
      const vv = Math.max(1, v + [-2,-1,0,1,2][Math.floor(Math.random()*5)]);
      set.add(`${p} shells, ${vv} valence electrons`);
    }
    options = shuffleArr([...set]);
  }
  options.forEach(opt=>{
    const b = document.createElement('button');
    b.className = "word-choice";
    b.textContent = opt;
    b.onclick = ()=>{
      if(st.answered) return;
      st.answered = true; st.total++; logDrill('el');
      const ok = opt===correct;
      if(ok){ st.score++; st.streak++; st.best=Math.max(st.best,st.streak); } else { st.streak=0; }
      choices.querySelectorAll('button').forEach(x=>{
        x.disabled = true;
        if(x.textContent===correct) x.style.borderColor = "var(--ready)";
        else if(x===b) x.style.borderColor = "var(--repair)";
      });
      let why = "";
      if(st.mode==="name") why = `Period ${e.p} = ${e.p} shells; Group ${e.g} = ${e.g==="VIII"&&e.s==="He"?2:ROMAN.indexOf(e.g)} valence electrons \u2192 ${e.n} (${e.s}).`;
      if(st.mode==="pg") why = `${e.n} has ${e.p} shell${e.p>1?'s':''} \u2192 Period ${e.p}, and ${e.s==="He"?2:ROMAN.indexOf(e.g)} valence electrons \u2192 Group ${e.g}.`;
      if(st.mode==="shells") why = `Electron arrangement: ${e.sh.join(', ')}. Shells = Period ${e.p}; outer shell = ${e.sh[e.sh.length-1]}.`;
      fb.innerHTML = `<div class="feedback-row"><span class="icon">${ok?'\u{1F7E2}':'\u{1F7E1}'}</span> ${ok?'Correct!':'Not quite \u2014 the answer is <strong>'+correct+'</strong>.'}</div><div class="model-answer">${why}</div>
        <div class="btn-row"><button class="btn" id="nextQ">Next \u2192</button></div>`;
      document.getElementById('nextQ').onclick = ()=> renderDrill_();
    };
    choices.appendChild(b);
  });
  panel.appendChild(choices);
  panel.appendChild(fb);
  app.appendChild(panel);
}

/* ---- CALCULATION DRILL (Physics: speed, weight, convert, moments, pressure) ---- */
let calcState = {mode:null, score:0, total:0, streak:0, q:null, answered:false};
function cFmt(n){ return String(parseFloat(Number(n).toFixed(2))); }
function cPick(a){ return a[Math.floor(Math.random()*a.length)]; }
function makeMockCalc(){
  const kind = cPick(["leg","beam","bottle","bottlePa","resultant"]);
  const r2 = x => Math.round(x*100)/100;
  let text, correct, unit, wrongs, steps, hint;
  if(kind==="leg"){
    const v = cPick([10,12,15,20,25]), t1 = cPick([1.2,1.5,2,2.5,3]), t2 = cPick([1.4,1.6,1.8,2.2,2.4]);
    const d1 = r2(v*t1), d2 = r2(v*t2);
    hint = "Use only the distance and time for the part you are asked about. Speed = distance \u00F7 time. Time = distance \u00F7 speed.";
    if(Math.random()<0.5){
      text = `A football is kicked from player A to player B, ${d1} m away, in ${t1} s. Then it goes ${d2} m from B to C. Calculate the average speed of the ball between A and B.`;
      correct = v; unit = "m/s"; wrongs = [r2((d1+d2)/t1), r2(d2/t1), r2(d1*t1)];
      steps = `Only A to B counts: speed = ${d1} \u00F7 ${t1} = ${v} m/s. Do not add the ${d2} m.`;
    } else {
      text = `A football is kicked ${d1} m from A to B in ${t1} s. Player B kicks it ${d2} m to player C with the same average speed. Calculate the time taken from B to C.`;
      correct = t2; unit = "s"; wrongs = [r2((d1+d2)/v), r2(d2*v), r2(d1/v)];
      steps = `Speed A to B = ${d1} \u00F7 ${t1} = ${v} m/s. Time B to C = ${d2} \u00F7 ${v} = ${t2} s. Do not add the two distances.`;
    }
  }
  if(kind==="beam"){
    const t = cPick([[6,20,30],[5,30,25],[2,50,20],[3,40,30],[4.5,20,30],[8,15,40]]), Wc = t[0], dc = t[1], db = t[2], M = r2(Wc*dc), Wb = r2(M/db);
    hint = "Principle of moments: clockwise moment = anticlockwise moment. Keep cm with cm.";
    text = `A beam is balanced on a pivot. A cylinder weighing ${Wc} N is ${dc} cm from the pivot. A block is ${db} cm from the pivot on the other side. Calculate the weight of the block.`;
    correct = Wb; unit = "N"; wrongs = [r2(Wc*db/dc), M, r2(Wc+Wb)];
    steps = `Moment of cylinder = ${Wc} \u00D7 ${dc} = ${M} N\u00B7cm. The block's moment is the same: W \u00D7 ${db} = ${M}, so W = ${M} \u00F7 ${db} = ${Wb} N. Sense-check: the block is ${db>dc?"further from":"closer to"} the pivot, so it should be ${db>dc?"lighter":"heavier"} than the cylinder.`;
  }
  if(kind==="bottle" || kind==="bottlePa"){
    const t = cPick([[12,25],[20,25],[30,25],[45,25],[30,50],[20,50],[36,40],[18,30]]), F = t[0], A = t[1], P = r2(F/A);
    hint = "Pressure = force \u00F7 area. Keep the area unit the question asks for. 1 m\u00B2 = 10 000 cm\u00B2.";
    if(kind==="bottle"){
      text = `A plastic bottle has a weight of ${F} N. The area in contact with the bench is ${A} cm\u00B2. Calculate the pressure of the bottle on the bench in N/cm\u00B2.`;
      correct = P; unit = "N/cm\u00B2"; wrongs = [r2(A/F), F*A, r2(F+A)];
      steps = `Pressure = force \u00F7 area = ${F} \u00F7 ${A} = ${P} N/cm\u00B2`;
    } else {
      const Pa = Math.round(F*10000/A);
      text = `A plastic bottle has a weight of ${F} N. The area in contact with the bench is ${A} cm\u00B2. Calculate the pressure of the bottle on the bench in Pa.`;
      correct = Pa; unit = "Pa"; wrongs = [P, r2(P*100), r2(P*1000)];
      steps = `${A} cm\u00B2 \u00F7 10 000 = ${A/10000} m\u00B2. Pressure = ${F} \u00F7 ${A/10000} = ${Pa} Pa`;
    }
  }
  if(kind==="resultant"){
    const F1 = cPick([180,200,220,240,260,300]), F2 = cPick([100,120,140,160]);
    hint = "Forces in opposite directions: subtract. Forces in the same direction: add.";
    text = `A cyclist is pushed forward by a force of ${F1} N. The forces holding the cyclist back add up to ${F2} N. Calculate the size of the resultant force on the cyclist.`;
    correct = F1-F2; unit = "N"; wrongs = [F2, F1, F1+F2];
    steps = `Opposite directions, so subtract: ${F1} \u2212 ${F2} = ${F1-F2} N forward. The cyclist speeds up (accelerates).`;
  }
  const seen = new Set([cFmt(correct)]), opts = [{v:correct, ok:true}];
  wrongs.concat([correct*2, correct+1, correct+2, correct*10]).forEach(w=>{
    const k = cFmt(w);
    if(opts.length<4 && isFinite(w) && w>0 && !seen.has(k)){ seen.add(k); opts.push({v:w, ok:false}); }
  });
  return {mode:"mock", text, unit, hint, steps, opts: shuffleArr(opts)};
}
function makeCalc(mode){
  if(mode==="mock") return makeMockCalc();
  if(mode==="mixed") mode = cPick(["speed","moment","pressure","weight","convert"]);
  let text, correct, unit, wrongs, steps, hint;
  if(mode==="speed"){
    const km = Math.random()<0.4;
    const v = cPick([2,3,4,5,6,8,10,12,15,20,25,30]), t = cPick([2,3,4,5,6,8,10]), d = v*t;
    const du = km?"km":"m", tu = km?"h":"s", vu = km?"km/h":"m/s";
    hint = "Speed = distance \u00F7 time \u00B7 distance = speed \u00D7 time \u00B7 time = distance \u00F7 speed";
    const kind = cPick(["speed","distance","time"]);
    if(kind==="speed"){ text = `An object travels ${d} ${du} in ${t} ${tu}. Calculate its speed.`; correct=v; unit=vu; wrongs=[d*t, t/d, d-t]; steps=`Speed = distance \u00F7 time = ${d} \u00F7 ${t} = ${cFmt(v)} ${vu}`; }
    if(kind==="distance"){ text = `An object moves at ${v} ${vu} for ${t} ${tu}. Calculate the distance it travels.`; correct=d; unit=du; wrongs=[v/t, v+t, v*t*2]; steps=`Distance = speed \u00D7 time = ${v} \u00D7 ${t} = ${cFmt(d)} ${du}`; }
    if(kind==="time"){ text = `An object travels ${d} ${du} at ${v} ${vu}. Calculate the time taken.`; correct=t; unit=tu; wrongs=[d*v, v/d, d-v]; steps=`Time = distance \u00F7 speed = ${d} \u00F7 ${v} = ${cFmt(t)} ${tu}`; }
  }
  if(mode==="moment"){
    const F = cPick([5,10,12,15,20,25,30,40]), d = cPick([0.5,1,2,3,4]), M = F*d;
    hint = "Moment = force \u00D7 distance from the pivot \u00B7 force = moment \u00F7 distance \u00B7 distance = moment \u00F7 force";
    const kind = cPick(["moment","force","distance"]);
    if(kind==="moment"){ text = `A force of ${F} N acts ${cFmt(d)} m from a pivot. Calculate the moment.`; correct=M; unit="N\u00B7m"; wrongs=[F/d, F+d, F*d*10]; steps=`Moment = force \u00D7 distance = ${F} \u00D7 ${cFmt(d)} = ${cFmt(M)} N\u00B7m`; }
    if(kind==="force"){ text = `A moment of ${cFmt(M)} N\u00B7m is made by a force acting ${cFmt(d)} m from the pivot. Calculate the force.`; correct=F; unit="N"; wrongs=[M*d, M+d, d/M]; steps=`Force = moment \u00F7 distance = ${cFmt(M)} \u00F7 ${cFmt(d)} = ${F} N`; }
    if(kind==="distance"){ text = `A force of ${F} N makes a moment of ${cFmt(M)} N\u00B7m. How far is the force from the pivot?`; correct=d; unit="m"; wrongs=[M*F, F/M, M-F]; steps=`Distance = moment \u00F7 force = ${cFmt(M)} \u00F7 ${F} = ${cFmt(d)} m`; }
  }
  if(mode==="pressure"){
    const A = cPick([0.5,1,2,4,5,10]), Pr = cPick([20,40,50,100,200,300,500]), F = Pr*A;
    hint = "Pressure = force \u00F7 area \u00B7 force = pressure \u00D7 area \u00B7 area = force \u00F7 pressure";
    const kind = cPick(["pressure","force","area"]);
    if(kind==="pressure"){ text = `A force of ${cFmt(F)} N acts on an area of ${cFmt(A)} m\u00B2. Calculate the pressure.`; correct=Pr; unit="Pa"; wrongs=[F*A, A/F, F-A]; steps=`Pressure = force \u00F7 area = ${cFmt(F)} \u00F7 ${cFmt(A)} = ${cFmt(Pr)} Pa`; }
    if(kind==="force"){ text = `The pressure is ${cFmt(Pr)} Pa on an area of ${cFmt(A)} m\u00B2. Calculate the force.`; correct=F; unit="N"; wrongs=[Pr/A, Pr+A, F*2]; steps=`Force = pressure \u00D7 area = ${cFmt(Pr)} \u00D7 ${cFmt(A)} = ${cFmt(F)} N`; }
    if(kind==="area"){ text = `A force of ${cFmt(F)} N gives a pressure of ${cFmt(Pr)} Pa. Calculate the area.`; correct=A; unit="m\u00B2"; wrongs=[F*Pr, Pr/F, F-Pr]; steps=`Area = force \u00F7 pressure = ${cFmt(F)} \u00F7 ${cFmt(Pr)} = ${cFmt(A)} m\u00B2`; }
  }
  if(mode==="weight"){
    const pl = cPick([["on Earth",10],["on Earth",10],["on the Moon",1.6],["on Mars",3.7]]), g = pl[1], m = cPick([0.2,0.5,2,3,5,8,10,20,50]), W = +(m*g).toFixed(2);
    hint = "Weight = mass \u00D7 g \u00B7 mass = weight \u00F7 g \u00B7 weight is in N, mass is in kg";
    if(Math.random()<0.5){ text = `An object has a mass of ${cFmt(m)} kg. Calculate its weight ${pl[0]} (g = ${g} N/kg).`; correct=W; unit="N"; wrongs=[m/g, m+g, W*10]; steps=`Weight = mass \u00D7 g = ${cFmt(m)} \u00D7 ${g} = ${cFmt(W)} N`; }
    else { text = `An object weighs ${cFmt(W)} N ${pl[0]} (g = ${g} N/kg). Calculate its mass.`; correct=m; unit="kg"; wrongs=[W*g, g/W, W-g]; steps=`Mass = weight \u00F7 g = ${cFmt(W)} \u00F7 ${g} = ${cFmt(m)} kg`; }
  }
  if(mode==="convert"){
    const p = cPick([[250,80,1200],[20,50,60],[30,100,180],[50,40,120],[40,25,60],[25,60,90]]), v=p[0], t=p[1], d=p[2];
    hint = "Change to metres and seconds first: 1 km = 1000 m and 1 min = 60 s. Then speed = distance \u00F7 time.";
    text = `A vehicle travels ${d} km in ${t} min. Calculate its average speed in m/s.`; correct=v; unit="m/s"; wrongs=[d/t, d*1000/t, d/(t/60)];
    steps=`${d} km = ${d*1000} m and ${t} min = ${t*60} s. Speed = ${d*1000} \u00F7 ${t*60} = ${v} m/s`;
  }
  const seen = new Set([cFmt(correct)]);
  const opts = [{v:correct, ok:true}];
  wrongs.concat([correct*2, correct+1, correct+2, correct*10]).forEach(w=>{
    const k = cFmt(w);
    if(opts.length<4 && isFinite(w) && w>0 && !seen.has(k)){ seen.add(k); opts.push({v:w, ok:false}); }
  });
  return Object.assign({mode, text, unit, hint, steps, opts: shuffleArr(opts)}, (mode==="convert"?{}:cExtra(mode, text, steps)));
}

/* ---- diagrams for the Calculation Drill ---- */
const _tx = (x,y,s,a,c,sz) => `<text x="${x}" y="${y}" stroke="none" text-anchor="${a||'middle'}" ${c?'fill="'+c+'"':''} font-size="${sz||13}" font-weight="700">${s}</text>`;
function cExtra(mode, text, steps){
  const m = steps.match(/= ([\d.]+) ([\u00F7\u00D7]) ([\d.]+) = ([\d.]+)/);
  if(!m) return {};
  const a = +m[1], op = m[2], b = +m[3], r = +m[4], kind = steps.split(' ')[0].toLowerCase(), km = /\bkm\b/.test(text);
  let v = {}, u = {};
  if(mode==="speed"){ u = km ? {d:"km",t:"h",v:"km/h"} : {d:"m",t:"s",v:"m/s"};
    v = kind==="speed" ? {d:a,t:b,v:r} : kind==="distance" ? {v:a,t:b,d:r} : {d:a,v:b,t:r}; }
  if(mode==="moment"){ u = {F:"N",d:"m",M:"N\u00B7m"};
    v = kind==="moment" ? {F:a,d:b,M:r} : kind==="force" ? {M:a,d:b,F:r} : {M:a,F:b,d:r}; }
  if(mode==="pressure"){ u = {F:"N",A:"m\u00B2",P:"Pa"};
    v = kind==="pressure" ? {F:a,A:b,P:r} : kind==="force" ? {P:a,A:b,F:r} : {F:a,P:b,A:r}; }
  if(mode==="weight"){ u = {m:"kg",g:"N/kg",W:"N"}; v = kind==="weight" ? {m:a,g:b,W:r} : {W:a,g:b,m:r}; }
  const unk = Object.keys(v).find(k=> ({speed:"v",distance:"d",time:"t",moment:"M",force:"F",pressure:"P",area:"A"})[kind]===k && (mode!=="moment"||true));
  const unkKey = ({weight:"W",mass:"m",speed:"v",distance:"d",time:"t",moment:"M",force:"F",pressure:"P",area:"A"})[kind];
  return {ws:{a:+cFmt(a), op, b:+cFmt(b)}, viz:{mode, v, u, unk:unkKey}};
}
function cVizSvg(z){
  if(!z) return "";
  const L = k => k===z.unk ? "?" : cFmt(z.v[k])+" "+z.u[k];
  const R = (k,t) => `${t} = ${L(k)}`;
  if(z.mode==="speed") return _sv(
    `<text x="20" y="30" stroke="none" font-size="26">\u{1F697}</text>`+_tx(70,22,R("v","speed"),"start","#3E7CB1")+
    `<line x1="30" y1="66" x2="210" y2="66" stroke="#D4AF37" stroke-width="4"/><circle cx="30" cy="66" r="6" fill="#2A9D8F" stroke="none"/><circle cx="210" cy="66" r="6" fill="#C0392B" stroke="none"/><line x1="34" y1="50" x2="204" y2="50" stroke="#2A9D8F" marker-end="url(#ah)"/>`+
    _tx(120,44,R("d","distance"))+_tx(120,96,"\u23F1 "+R("t","time")));
  if(z.mode==="weight") return _sv(
    `<rect x="95" y="30" width="50" height="34" rx="4" fill="#C9CED6"/><line x1="40" y1="76" x2="200" y2="76" stroke-width="4"/><line x1="120" y1="64" x2="120" y2="94" marker-end="url(#ah)" stroke="#C0392B"/>`+
    _tx(120,22,R("m","mass"))+_tx(150,96,R("W","weight"),"start","#C0392B",12)+_tx(34,52,R("g","g"),"end",0,11));
  if(z.mode==="moment") return _sv(
    `<line x1="20" y1="66" x2="220" y2="66" stroke-width="6"/><polygon points="120,68 106,98 134,98" fill="#D4AF37"/><line x1="40" y1="12" x2="40" y2="60" marker-end="url(#ah)"/>`+
    _tx(48,24,R("F","force"),"start")+`<line x1="40" y1="82" x2="118" y2="82" stroke-width="1.5"/>`+_tx(56,103,R("d","distance"),"middle",0,11)+_tx(232,40,R("M","moment"),"end","#A8841C")+_tx(120,60,"pivot","middle","#A8841C",11));
  return _sv(
    `<rect x="60" y="46" width="120" height="26" fill="#E8B58C"/><line x1="120" y1="6" x2="120" y2="42" marker-end="url(#ah)"/>`+
    _tx(130,22,R("F","force"),"start")+_tx(120,89,R("A","area"))+_tx(120,106,R("P","pressure"),"middle","#3E7CB1"));
}
/* ---- Working Space (place-value columns, carries and borrows) ---- */
const WS_LAB = ["TTh","Th","H","T","O"];
const _D = n => String(n).split('').map(Number);
const _pad = (a,n) => Array(Math.max(0,n-a.length)).fill('').concat(a);
function wsGrid(n, rows){
  let h = `<div class="wsg" style="grid-template-columns:30px repeat(${n},1fr)"><span></span>` +
    Array.from({length:n},(_,i)=>`<b class="wsh">${WS_LAB[5-n+i]||"\u00B7"}</b>`).join('');
  rows.forEach(r=>{ h += `<span class="wsl">${r.lab||''}</span>` + r.cells.map(c=>`<span class="wsc ${r.cls||''}">${c===''||c==null?'&nbsp;':c}</span>`).join(''); });
  return h + '</div>';
}
function wsSolve(a, op, b){
  const bad = m => `<p class="ws-note">${m}</p>`;
  if(!(a>=0) || !(b>=0) || isNaN(a) || isNaN(b)) return bad("Type two numbers (0 or bigger) first.");
  const dec = x => (String(x).split('.')[1]||'').length, da = dec(a), db = dec(b);
  let A = Math.round(a*10**da), B = Math.round(b*10**db), note = '', scale = 1, k;
  if(da||db){
    if(op==="\u00F7"){ k = Math.max(da,db); A = Math.round(a*10**k); B = Math.round(b*10**k); note = `Decimals: multiply both numbers by ${10**k} first. The answer stays the same.`; }
    else if(op==="\u00D7"){ scale = 10**(da+db); note = `Decimals: work with whole numbers (${A} \u00D7 ${B}), then divide by ${scale}.`; }
    else { k = Math.max(da,db); A = Math.round(a*10**k); B = Math.round(b*10**k); scale = 10**k; note = `Decimals: work with whole numbers, then divide by ${scale}.`; }
  }
  const dA = _D(A), dB = _D(B); let rows = [], n, res, extra = '';
  if(op==="+"){
    res = A+B; n = String(res).length; const nt = Array(n).fill(''); let c = 0;
    for(let r=0;r<n;r++){ const x = (dA[dA.length-1-r]||0)+(dB[dB.length-1-r]||0)+c; c = x>=10?1:0; if(c && n-2-r>=0) nt[n-2-r] = "+1"; }
    rows = [{cells:nt,cls:'nb'},{cells:_pad(dA,n)},{lab:'+',cells:_pad(dB,n)},{cells:_pad(_D(res),n),cls:'ans ln'}];
  } else if(op==="\u2212"){
    if(A<B) return bad("The first number must be bigger than the second.");
    res = A-B; n = dA.length; const nt = Array(n).fill(''), top = dA.map(String); let br = 0;
    for(let c=n-1;c>=0;c--){
      let t = dA[c]-br; const bd = dB[c-(n-dB.length)]||0; if(br){ nt[c] = "\u22121"; top[c] = `<s>${dA[c]}</s>`; } br = 0;
      if(t<bd){ br = 1; nt[c] = (nt[c]?nt[c]+" ":"")+"+10"; }
    }
    rows = [{cells:nt,cls:'nbp'},{cells:top},{lab:'\u2212',cells:_pad(dB,n)},{cells:_pad(_D(res),n),cls:'ans ln'}];
  } else if(op==="\u00D7"){
    res = A*B;
    if(B<10){
      n = String(res).length; const nt = Array(n).fill(''); let c = 0;
      for(let r=0;r<dA.length;r++){ const x = dA[dA.length-1-r]*B+c; c = Math.floor(x/10); if(c && n-2-r>=0) nt[n-2-r] = "+"+c; }
      rows = [{cells:nt,cls:'nb'},{cells:_pad(dA,n)},{lab:'\u00D7',cells:_pad(dB,n)},{cells:_pad(_D(res),n),cls:'ans ln'}];
    } else {
      const parts = dB.map((d,i)=>[d, 10**(dB.length-1-i)]).filter(p=>p[0]>0);
      extra = `<div class="ws-chips">` + parts.map(p=>`<span>${A} \u00D7 ${p[0]*p[1]} = ${A*p[0]*p[1]}</span>`).join('') + `</div><p class="ws-note">Add the parts: ${parts.map(p=>A*p[0]*p[1]).join(' + ')} = ${res}</p>`;
    }
  } else {
    if(B===0) return bad("You cannot divide by 0.");
    res = A/B;
    if(B<10){
      n = dA.length; const q = [], nt = Array(n).fill(''); let r = 0;
      for(let i=0;i<n;i++){ const cur = r*10+dA[i]; q.push(Math.floor(cur/B)); r = cur%B; if(i+1<n && r) nt[i+1] = "+"+r; }
      let lead = true; const qs = q.map((d,i)=>{ if(lead && d===0 && i<n-1) return ''; lead = false; return d; });
      rows = [{cells:qs,cls:'ans'},{cells:nt,cls:'nb'},{lab:B+")",cells:dA}];
      if(r) extra = `<p class="ws-note">Remainder ${r}, so the answer is ${cFmt(res)} as a decimal.</p>`;
      res = Math.floor(A/B) + (r? r/B : 0);
    } else {
      const ch = Array.from({length:10},(_,i)=>`<span class="${B*(i+1)===A?'hit':''}">${B} \u00D7 ${i+1} = ${B*(i+1)}</span>`).join('');
      extra = `<p class="ws-note">Multiples of ${B}:</p><div class="ws-chips">${ch}</div><p class="ws-note">Check: ${cFmt(res)} \u00D7 ${B} = ${cFmt(res*B)}</p>`;
    }
  }
  const final = scale>1 ? `<p class="ws-note">${res} \u00F7 ${scale} = <strong>${cFmt(res/scale)}</strong></p>` : `<p class="ws-note">Answer: <strong>${cFmt(res)}</strong></p>`;
  return (note?`<p class="ws-note">${note}</p>`:'') + (rows.length ? wsGrid(Math.max(...rows.map(r=>r.cells.length)), rows) : '') + extra + final;
}
function wsPanel(ws){
  const box = document.createElement('div'); box.className = "ws-box";
  let op = ws ? ws.op : "+";
  box.innerHTML = `<div class="insert-label" style="margin-top:0">\u{1F9EE} Working space \u2014 line the numbers up by place value</div>
    <div class="ws-row"><input class="ws-in" id="wsA" inputmode="decimal" placeholder="First number" value="${ws?ws.a:''}"><input class="ws-in" id="wsB" inputmode="decimal" placeholder="Second number" value="${ws?ws.b:''}"></div>
    <div class="ws-row" id="wsOps">${["+","\u2212","\u00D7","\u00F7"].map(o=>`<button class="ws-op${o===op?' on':''}" data-o="${o}">${o}</button>`).join('')}<button class="btn" id="wsGo" style="flex:1">\u25B6 Solve &amp; show working</button></div>
    <div id="wsOut"></div>
    <p class="ws-note"><span style="color:#2A9D8F;font-weight:700">Blue</span> = carry. <span style="color:#D63384;font-weight:700">Pink</span> = borrow (the column lends 10, the next one shows \u22121).</p>`;
  setTimeout(()=>{
    box.querySelectorAll('.ws-op').forEach(b=> b.onclick = ()=>{ op = b.dataset.o; box.querySelectorAll('.ws-op').forEach(x=>x.classList.toggle('on', x===b)); });
    box.querySelector('#wsGo').onclick = ()=>{ box.querySelector('#wsOut').innerHTML = wsSolve(parseFloat(box.querySelector('#wsA').value), op, parseFloat(box.querySelector('#wsB').value)); };
  });
  return box;
}
function renderCalc(){
  app.innerHTML = "";
  topBar("\u{1F9EE} Calculation Drill", ()=>{ if(calcState.mode){ calcState.mode=null; renderCalc(); } else nav({screen:lastTab}); });
  if(!calcState.mode){
    const panel = document.createElement('div');
    panel.className = "panel";
    panel.innerHTML = `<p class="prompt">Physics calculations like the Final exam. Each question has a diagram and a working space, and it checks every answer.</p>`;
    app.appendChild(panel);
    [["speed","\u{1F3C3} Speed","distance, time, speed"],["weight","\u2696\uFE0F Weight","mass, g, weight"],["convert","\u{1F501} Convert & Solve","km, min \u2192 m/s"],["moment","\u{1F527} Moments","force, distance, moment"],
     ["pressure","\u{1F463} Pressure","force, area, pressure"],["mock","\u{1F4DD} Mock-test style","two steps, like the sample paper"],["mixed","\u{1F500} Mixed","all five"]].forEach(([m,t,sub])=>{
      const tile = document.createElement('div');
      tile.className = "topic-tile";
      tile.innerHTML = `<span class="name">${t}</span><span class="status">${sub}</span>`;
      tile.onclick = ()=>{ calcState = {mode:m,score:0,total:0,streak:0,q:null,answered:false}; renderCalc(); };
      app.appendChild(tile);
    });
    return;
  }
  const st = calcState;
  if(!st.q || st.answered){ st.q = makeCalc(st.mode); st.answered=false; }
  const q = st.q;
  const panel = document.createElement('div');
  panel.className = "panel";
  panel.innerHTML = `<div class="fc-progress">${st.score} / ${st.total} correct \u00B7 streak ${st.streak}</div>
    <div class="tag">CALCULATE</div><p class="prompt">${q.text}</p>
    <div class="tvis">${cVizSvg(q.viz)}</div>
    <p style="font-size:13px;color:var(--ink-light);margin:0 0 8px;" id="calcHint"></p>
    <div class="btn-row" style="margin-bottom:6px"><button class="btn secondary" id="hintBtn">\u{1F4A1} Show the formula</button><button class="btn secondary" id="wsBtn">\u{1F9EE} Working space</button></div>`;
  const choices = document.createElement('div');
  choices.className = "word-choices"; choices.id = "calcPanelChoices";
  const fb = document.createElement('div'); fb.style.marginTop = "10px";
  q.opts.forEach(o=>{
    const b = document.createElement('button');
    b.className = "word-choice";
    b.textContent = `${cFmt(o.v)} ${q.unit}`;
    b.onclick = ()=>{
      if(st.answered) return;
      st.answered = true; st.total++; logDrill('calc');
      if(o.ok){ st.score++; st.streak++; } else { st.streak=0; }
      choices.querySelectorAll('button').forEach((x,i)=>{
        x.disabled = true;
        if(q.opts[i].ok) x.style.borderColor = "var(--ready)";
        else if(x===b) x.style.borderColor = "var(--repair)";
      });
      fb.innerHTML = `<div class="feedback-row"><span class="icon">${o.ok?'\u{1F7E2}':'\u{1F7E1}'}</span> ${o.ok?'Correct!':'Not quite \u2014 check the working below.'}</div>
        <div class="model-answer">${q.steps}</div><div class="btn-row"><button class="btn" id="nextC">Next \u2192</button></div>`;
      document.getElementById('nextC').onclick = ()=> renderCalc();
    };
    choices.appendChild(b);
  });
  panel.appendChild(choices); panel.appendChild(fb);
  const wsHost = document.createElement('div'); panel.appendChild(wsHost);
  app.appendChild(panel);
  document.getElementById('hintBtn').onclick = ()=>{ document.getElementById('calcHint').textContent = q.hint; };
  document.getElementById('wsBtn').onclick = ()=>{ wsHost.innerHTML = ""; if(!wsHost.dataset.open){ wsHost.appendChild(wsPanel(q.ws)); wsHost.dataset.open = "1"; } else delete wsHost.dataset.open; };
}

/* ---- TEXT SKILLS DRILL (Social Studies / Global Perspectives) ---- */
let tdState = {mode:null, score:0, total:0, streak:0, q:null, answered:false};
function renderTextDrill(){
  app.innerHTML = "";
  topBar(tdState.mode==="tf" ? "\u2705 True or False Drill" : "\u{1F9E0} Text Skills Drill", ()=>{ if(tdState.mode){ tdState.mode=null; renderTextDrill(); } else nav({screen:lastTab}); });
  if(!tdState.mode){
    const panel = document.createElement('div');
    panel.className = "panel";
    panel.innerHTML = `<p class="prompt">Practise sorting sentences the way the Social Studies exam asks. It checks each answer and tells you why. (Practice sentences written for this app.)</p>`;
    app.appendChild(panel);
    [["fo","\u{1F4CC} Fact or opinion"],["cre","\u{1F9F1} Claim, reason or evidence"],["ae","\u2696\uFE0F Analysis or evaluation"],["tf","\u2705 True or false (Health)"],["mixed","\u{1F500} Mixed"]].forEach(([m,t])=>{
      const tile = document.createElement('div');
      tile.className = "topic-tile";
      tile.innerHTML = `<span class="name">${t}</span><span class="status">${m==="mixed"?"all three":"10 sentences, shuffled"}</span>`;
      tile.onclick = ()=>{ tdState = {mode:m,score:0,total:0,streak:0,q:null,answered:false}; renderTextDrill(); };
      app.appendChild(tile);
    });
    return;
  }
  const st = tdState;
  if(!st.q || st.answered){
    const key = st.mode==="mixed" ? ["fo","cre","ae"][Math.floor(Math.random()*3)] : st.mode;
    const set = TEXT_DRILL[key];
    const it = set.items[Math.floor(Math.random()*set.items.length)];
    st.q = {key, text:it[0], answer:it[1], why:it[2], options:set.options};
    st.answered = false;
  }
  const q = st.q;
  const panel = document.createElement('div');
  panel.className = "panel";
  panel.innerHTML = `<div class="fc-progress">${st.score} / ${st.total} correct \u00B7 streak ${st.streak}</div>
    <div class="tag">${TEXT_DRILL[q.key].label.toUpperCase()}</div>
    <p class="prompt">\u201C${q.text}\u201D</p>`;
  const choices = document.createElement('div');
  choices.className = "word-choices";
  const fb = document.createElement('div'); fb.style.marginTop = "10px";
  q.options.forEach(opt=>{
    const b = document.createElement('button');
    b.className = "word-choice";
    b.textContent = opt;
    b.onclick = ()=>{
      if(st.answered) return;
      st.answered = true; st.total++; logDrill(tdState.mode==='tf'?'tf':'text');
      const ok = opt===q.answer;
      if(ok){ st.score++; st.streak++; } else { st.streak=0; }
      choices.querySelectorAll('button').forEach(x=>{
        x.disabled = true;
        if(x.textContent===q.answer) x.style.borderColor = "var(--ready)";
        else if(x===b) x.style.borderColor = "var(--repair)";
      });
      fb.innerHTML = `<div class="feedback-row"><span class="icon">${ok?'\u{1F7E2}':'\u{1F7E1}'}</span> ${ok?'Correct!':'Not quite \u2014 it is <strong>'+q.answer+'</strong>.'}</div>
        <div class="model-answer">${q.why}</div><div class="btn-row"><button class="btn" id="nextT">Next \u2192</button></div>`;
      document.getElementById('nextT').onclick = ()=> renderTextDrill();
    };
    choices.appendChild(b);
  });
  panel.appendChild(choices); panel.appendChild(fb);
  app.appendChild(panel);
}


/* ---- ENGLISH DRILL (English: prepositions, conditionals, who said it, poems, report phrases) ---- */
const ED_MODES = {prep:["prep","fs"], cond:["cond","wish","fix"], who:["who"], poem:["doves","poem","nat"], phr:["phr","rep"],
  mixed:["prep","fs","cond","wish","fix","who","doves","poem","nat","phr","rep"]};
let edState = {mode:null, score:0, total:0, streak:0, q:null, answered:false, last:null};
function edShuf(a){ return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]); }
function renderEnglishDrill(){
  app.innerHTML = "";
  topBar("\u{1F4DD} English Drill", ()=>{ if(edState.mode){ edState.mode=null; renderEnglishDrill(); } else nav({screen:lastTab}); });
  if(!edState.mode){
    const panel = document.createElement('div'); panel.className = "panel";
    panel.innerHTML = `<p class="prompt">Practise the English Final topics from your book. It checks every answer and tells you why. (Practice sentences written for this app.)</p>`;
    app.appendChild(panel);
    [["prep","\u{1F51A} Prepositions","at the end of a clause (3.1)"],["cond","\u{1F914} Conditionals","if, unless, wish, if only (3.3)"],
     ["who","\u{1F5E3}\uFE0F Who said it?","country or city opinions (3.3)"],["poem","\u{1F54A}\uFE0F Poems","The Doves of Damascus, The Return (3.9)"],
     ["phr","\u{1F4A1} Report & suggestions","phrases, steps, paragraphs (2.7)"],["mixed","\u{1F500} Mixed","everything"]].forEach(([m,t,sub])=>{
      const tile = document.createElement('div'); tile.className = "topic-tile";
      tile.innerHTML = `<span class="name">${t}</span><span class="status">${sub}</span>`;
      tile.onclick = ()=>{ edState = {mode:m,score:0,total:0,streak:0,q:null,answered:false,last:null}; renderEnglishDrill(); };
      app.appendChild(tile);
    });
    return;
  }
  const st = edState;
  if(!st.q || st.answered){
    const keys = ED_MODES[st.mode] || ED_MODES.mixed;
    let key, set, it, n = 0;
    do{ key = keys[Math.floor(Math.random()*keys.length)]; set = ENG_DRILL[key]; it = set.items[Math.floor(Math.random()*set.items.length)]; n++; }
    while(it[0] === st.last && n < 20);
    let opts = it[3] || set.options;
    if(opts.length > 4) opts = [it[1]].concat(edShuf(opts.filter(o=>o!==it[1])).slice(0,3));
    if(set.shuffle) opts = edShuf(opts);
    st.q = {key, text:it[0], answer:it[1], why:it[2], options:opts, quote:set.quote};
    st.last = it[0]; st.answered = false;
  }
  const q = st.q;
  const panel = document.createElement('div'); panel.className = "panel";
  panel.innerHTML = `<div class="fc-progress">${st.score} / ${st.total} correct \u00B7 streak ${st.streak}</div>
    <div class="tag">${ENG_DRILL[q.key].label.toUpperCase()}</div>
    <p class="prompt">${q.quote ? "\u201C"+q.text+"\u201D" : q.text}</p>`;
  const choices = document.createElement('div'); choices.className = "word-choices";
  const fb = document.createElement('div'); fb.style.marginTop = "10px";
  q.options.forEach(opt=>{
    const b = document.createElement('button'); b.className = "word-choice"; b.textContent = opt;
    if(opt.length > 26) b.style.cssText = "display:block;width:100%;text-align:left;margin:6px 0;";
    b.onclick = ()=>{
      if(st.answered) return;
      st.answered = true; st.total++; logDrill('eng');
      const ok = opt === q.answer;
      if(ok){ st.score++; st.streak++; } else { st.streak = 0; }
      choices.querySelectorAll('button').forEach(x=>{
        x.disabled = true;
        if(x.textContent === q.answer) x.style.borderColor = "var(--ready)";
        else if(x === b) x.style.borderColor = "var(--repair)";
      });
      fb.innerHTML = `<div class="feedback-row"><span class="icon">${ok?'\u{1F7E2}':'\u{1F7E1}'}</span> ${ok?'Correct!':'Not quite \u2014 it is <strong>'+q.answer+'</strong>.'}</div>
        <div class="model-answer">${q.why}</div><div class="btn-row"><button class="btn" id="nextE">Next \u2192</button></div>`;
      document.getElementById('nextE').onclick = ()=> renderEnglishDrill();
    };
    choices.appendChild(b);
  });
  panel.appendChild(choices); panel.appendChild(fb);
  app.appendChild(panel);
}
DRILL_LIST.push({key:"eng", emoji:"\u{1F4DD}", name:"English Drill", sub:"English: prepositions, conditionals, poems, report",
  open(){ edState = {mode:null,score:0,total:0,streak:0,q:null,answered:false,last:null}; nav({screen:"engdrill"}); },
  go(){ edState = {mode:"mixed",score:0,total:0,streak:0,q:null,answered:false,last:null}; nav({screen:"engdrill"}); },
  count(){ return edState.mode ? edState.total : 0; }});


/* ---- Network Drill diagrams ---- */
const ND_DEV = [["\u{1F5C4}\uFE0F","Server","serves"],["\u{1F500}","Switch","wired"],["\u{1F4E1}","WAP","Wi-Fi"],["\u{1F310}","Router","Internet"]];
/* [left emoji, left label, right emoji, right label] in the same order as NET_DRILL.line.items */
const ND_LINE = [["\u{1F5A5}\uFE0F","PC","\u{1F500}","switch"],["\u{1F4BB}","laptop","\u{1F4E1}","WAP"],["\u{1F4F1}","phone","\u{1F5FC}","mobile mast"],["\u231A","smartwatch","\u{1F4F1}","phone"],["\u{1F5A8}\uFE0F","printer","\u{1F500}","switch"],["\u{1F500}","switch","\u{1F310}","router"],["\u{1F3E2}","site A","\u{1F3E2}","site B"],["\u{1F4F2}","tablet","\u{1F4E1}","WAP"]];
function ndScene(q){
  const t = q.text;
  const sc = (emo, lbl, dash, net) => _sv(
    `<text x="10" y="50" stroke="none" font-size="24">${emo}</text><line x1="92" y1="42" x2="${net?110:140}" y2="42" ${dash?'stroke-dasharray="7 6"':''}/>`+
    `<rect x="${net?110:140}" y="22" width="40" height="40" rx="7" fill="#FFF3D6" stroke="#C0392B"/>`+_tx(net?130:160,50,"?","middle","#C0392B",22)+
    (net?`<line x1="150" y1="42" x2="184" y2="42"/><text x="186" y="50" stroke="none" font-size="24">\u{1F310}</text>`:'')+_tx(120,96,lbl,"middle","#4C6B84",12));
  if(/5 PCs and the printer/.test(t)) return sc("\u{1F5A5}\uFE0F\u{1F5A5}\uFE0F\u{1F5A8}\uFE0F","Ethernet cables (wired)",false,false);
  if(/5 laptops use Wi-Fi/.test(t)) return sc("\u{1F4BB}\u{1F4BB}\u{1F4BB}","Wi-Fi (wireless)",true,false);
  if(/connect to the Internet/.test(t)) return sc("\u{1F3E0}","my network \u2192 ? \u2192 Internet",false,true);
  return "";
}
function ndGuide(ans){
  return _sv(ND_DEV.map((d,i)=>{ const x = 4+i*58, hit = d[1]===ans;
    return `<rect x="${x}" y="8" width="54" height="92" rx="8" fill="${hit?'#FFF3D6':'#fff'}" stroke="${hit?'#2E8B57':'#B9C7D2'}" stroke-width="${hit?3:1.5}"/>`+
      `<text x="${x+27}" y="42" stroke="none" text-anchor="middle" font-size="24">${d[0]}</text>`+_tx(x+27,64,d[1],"middle",0,12)+_tx(x+27,82,d[2],"middle","#4C6B84",9);
  }).join(''));
}
function ndLine(q, done){
  const i = NET_DRILL.line.items.findIndex(x=>x[0]===q.text), v = ND_LINE[i]; if(!v) return "";
  const wired = q.answer==="Solid line";
  const mid = done ? `<line x1="78" y1="44" x2="162" y2="44" stroke="${wired?'#2E8B57':'#3E7CB1'}" stroke-width="3" ${wired?'':'stroke-dasharray="8 6"'}/>`+_tx(120,34,wired?"solid = wired":"dashed = wireless","middle",wired?"#2E8B57":"#3E7CB1",12)
                  : `<line x1="78" y1="44" x2="162" y2="44" stroke="#B9C7D2" stroke-width="3" stroke-dasharray="2 6"/>`+_tx(120,38,"?","middle","#C0392B",22);
  return _sv(`<text x="36" y="52" stroke="none" font-size="28" text-anchor="middle">${v[0]}</text><text x="204" y="52" stroke="none" font-size="28" text-anchor="middle">${v[2]}</text>`+mid+_tx(36,78,v[1],"middle",0,11)+_tx(204,78,v[3],"middle",0,11));
}
function ndZone(ans, done){
  const f = k => done && k===ans ? '#FFE08A' : (k==="WAN"?'#F4F9FC':k==="LAN"?'#DCEBF5':'#EEF6EA');
  const s = k => done && k===ans ? ' stroke="#2E8B57" stroke-width="3"' : ' stroke-width="1.5"';
  return _sv(`<ellipse cx="120" cy="50" rx="112" ry="46" fill="${f('WAN')}"${s('WAN')}/><ellipse cx="120" cy="56" rx="66" ry="30" fill="${f('LAN')}"${s('LAN')}/><ellipse cx="120" cy="60" rx="28" ry="14" fill="${f('PAN')}"${s('PAN')}/>`+
    _tx(120,64,"PAN",0,0,12)+_tx(120,41,"LAN","middle","#3E7CB1",12)+_tx(120,20,"WAN","middle","#C0392B",12)+_tx(120,104,"PAN: person \u00B7 LAN: site \u00B7 WAN: large area","middle","#4C6B84",9));
}
function ndSpeed(q, done){
  const m = q.text.match(/(\d)G compared with (\d)G/), a = m?+m[1]:0, b = m?+m[2]:0;
  return _sv([2,3,4,5].map((g,i)=>{ const h = 18+i*20, x = 22+i*52, hit = done && (g===a||g===b);
    const col = done && g===a ? '#3E7CB1' : done && g===b ? '#E0A93E' : '#DCEBF5';
    return `<rect x="${x}" y="${90-h}" width="38" height="${h}" rx="4" fill="${col}" stroke-width="${hit?2.5:1.5}"/>`+_tx(x+19,103,g+"G","middle",0,12);
  }).join('')+`<line x1="14" y1="14" x2="226" y2="14" stroke="#4C6B84" stroke-width="1.5" marker-end="url(#ah)"/>`+_tx(120,10,"newer = faster","middle","#4C6B84",10)+
    (done ? _tx(12,32,a+"G","start","#3E7CB1",12)+_tx(36,32,"vs","start",0,11)+_tx(54,32,b+"G","start","#A8841C",12) : ""));
}
function ndVis(q, done){
  if(q.key==="dev") return done ? ndGuide(q.answer) : ndScene(q);
  if(q.key==="line") return ndLine(q, done);
  if(q.key==="zone") return ndZone(q.answer, done);
  if(q.key==="speed") return ndSpeed(q, done);
  return "";
}

/* ---- NETWORK DRILL (ICT: devices, line types, PAN/LAN/WAN, speeds) ---- */
let ndState = {mode:null, score:0, total:0, streak:0, q:null, answered:false};
function renderNetDrill(){
  app.innerHTML = "";
  topBar("\u{1F4E1} Network Drill", ()=>{ if(ndState.mode){ ndState.mode=null; renderNetDrill(); } else nav({screen:lastTab}); });
  if(!ndState.mode){
    const panel = document.createElement('div');
    panel.className = "panel";
    panel.innerHTML = `<p class="prompt">Quick practice for the ICT paper: network devices, solid or dashed lines for drawing, PAN / LAN / WAN, and mobile speeds. It checks every answer and tells you why.</p>`;
    app.appendChild(panel);
    [["dev","\u{1F5C4}\uFE0F Which device?","Server, switch, WAP, router"],["line","\u270F\uFE0F Solid or dashed line?","For the network drawing"],["zone","\u{1F310} PAN, LAN or WAN?","Label the area"],["speed","\u{1F4F6} 2G / 3G / 4G / 5G","Faster or slower"],["mixed","\u{1F500} Mixed","all four"]].forEach(([m,t,sub])=>{
      const tile = document.createElement('div');
      tile.className = "topic-tile";
      tile.innerHTML = `<span class="name">${t}</span><span class="status">${sub}</span>`;
      tile.onclick = ()=>{ ndState = {mode:m,score:0,total:0,streak:0,q:null,answered:false}; renderNetDrill(); };
      app.appendChild(tile);
    });
    return;
  }
  const st = ndState;
  if(!st.q || st.answered){
    const keys = Object.keys(NET_DRILL);
    const key = st.mode==="mixed" ? keys[Math.floor(Math.random()*keys.length)] : st.mode;
    const set = NET_DRILL[key];
    const it = set.items[Math.floor(Math.random()*set.items.length)];
    st.q = {key, text:it[0], answer:it[1], why:it[2], options:set.options};
    st.answered = false;
  }
  const q = st.q;
  const panel = document.createElement('div');
  panel.className = "panel";
  panel.innerHTML = `<div class="fc-progress">${st.score} / ${st.total} correct \u00B7 streak ${st.streak}</div>
    <div class="tag">${NET_DRILL[q.key].label.toUpperCase()}</div>
    <p class="prompt">${q.text}</p><div class="tvis" id="ndVis">${ndVis(q,false)}</div>`;
  const choices = document.createElement('div');
  choices.className = "word-choices";
  const fb = document.createElement('div'); fb.style.marginTop = "10px";
  q.options.forEach(opt=>{
    const b = document.createElement('button');
    b.className = "word-choice";
    b.textContent = opt;
    b.onclick = ()=>{
      if(st.answered) return;
      st.answered = true; st.total++; logDrill('net');
      const ok = opt===q.answer;
      if(ok){ st.score++; st.streak++; } else { st.streak=0; }
      choices.querySelectorAll('button').forEach(x=>{
        x.disabled = true;
        if(x.textContent===q.answer) x.style.borderColor = "var(--ready)";
        else if(x===b) x.style.borderColor = "var(--repair)";
      });
      fb.innerHTML = `<div class="feedback-row"><span class="icon">${ok?'\u{1F7E2}':'\u{1F7E1}'}</span> ${ok?'Correct!':'Not quite \u2014 it is <strong>'+q.answer+'</strong>.'}</div>
        <div class="model-answer">${q.why}</div><div class="btn-row"><button class="btn" id="nextN">Next \u2192</button></div>`;
      const nv = document.getElementById('ndVis'); if(nv) nv.innerHTML = ndVis(q,true);
      document.getElementById('nextN').onclick = ()=> renderNetDrill();
    };
    choices.appendChild(b);
  });
  panel.appendChild(choices); panel.appendChild(fb);
  app.appendChild(panel);
}


/* ---- Flashcard / sketch counts and the flat flashcard list for a subject (read the exam's CONTENT) ---- */
function subjectFlashcardCount(subjectKey){
  if(!CONTENT[subjectKey]) return 0;
  let n = 0;
  for(const tKey in CONTENT[subjectKey].topics){
    for(const cKey in CONTENT[subjectKey].topics[tKey].concepts){
      n += (CONTENT[subjectKey].topics[tKey].concepts[cKey].flashcards || []).length;
    }
  }
  return n;
}
function subjectSketchCount(subjectKey){
  return loadGallery().filter(g => g.subject === subjectKey).length;
}
function allFlashcardsForSubject(subjectKey){
  const out = [];
  const subject = CONTENT[subjectKey];
  if(!subject) return out;
  for(const tKey in subject.topics){
    const topic = subject.topics[tKey];
    for(const cKey in topic.concepts){
      const c = topic.concepts[cKey];
      (c.flashcards || []).forEach(fc => {
        out.push({...fc, conceptTitle:c.title, conceptEmoji:c.emoji, topicLabel:topic.label, conceptId:cKey});
      });
    }
  }
  return out;
}

/* ============ BOOT ============
   Called by the exam shell once the config, content, engine and exam pack are loaded.
   Orders the drill list the way the exam config asks (packs register drills as they load), then draws the first screen. */
function bootExam(){
  const order = EXAM_CONFIG.drillOrder;
  if(order){ for(let i = DRILL_LIST.length - 1; i >= 0; i--) if(order.indexOf(DRILL_LIST[i].key) < 0) DRILL_LIST.splice(i, 1); }
  if(order) DRILL_LIST.sort((a,b)=>{ const x = order.indexOf(a.key), y = order.indexOf(b.key); return (x<0?999:x) - (y<0?999:y); });
  render();
}

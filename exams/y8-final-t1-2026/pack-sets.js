/* Exam-specific Practice Sets and the dated study plan for Year 8 Final T1. Runs after the first render. */
/* ============ PRACTICE SETS: short 3-5 minute sets, daily plan, exam-day and reading-day plans ============ */
(function(){
const KEY = EXAM_CONFIG.prefix + "_psets_v1";
const ldS = ()=>{ try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ return {}; } };
const svS = o=>{ try{ localStorage.setItem(KEY, JSON.stringify(o)); }catch(e){} };
const G = {
  el:m=>{ drillState = {mode:m,score:0,total:0,streak:0,best:0,q:null,answered:false}; nav({screen:"drill"}); },
  calc:m=>{ calcState = {mode:m,score:0,total:0,streak:0,q:null,answered:false}; nav({screen:"calc"}); },
  ft:(s,m)=>{ ftState = {set:s,mode:m,score:0,total:0,streak:0,q:null,step:0,hist:[],done:false,whyText:"",whyMiss:null}; nav({screen:"ftest"}); },
  net:m=>{ ndState = {mode:m,score:0,total:0,streak:0,q:null,answered:false}; nav({screen:"netdrill"}); },
  td:m=>{ tdState = {mode:m,score:0,total:0,streak:0,q:null,answered:false}; nav({screen:"textdrill"}); },
  tr:s=>{ ts.subj = s; route = {screen:"traps"}; trapStart("mc"); window.scrollTo(0,0); },
  rd:()=>{ rdState = {q:null,revealed:false,total:0,score:0}; nav({screen:"recalldrill"}); },
  ed:m=>{ edState = {mode:m,score:0,total:0,streak:0,q:null,answered:false,last:null}; nav({screen:"engdrill"}); }
};
/* ---- new practice banks that fill the gaps (all from this app's own Exam Traps and concepts) ---- */
const ACID = [
 ["Blue litmus paper goes into an acid. What colour does it turn?","Red",["Blue","Pink"],"Acids turn blue litmus red."],
 ["Red litmus paper goes into a base. What colour does it turn?","Blue",["Red","Yellow"],"Bases turn red litmus blue."],
 ["A solution has pH 3. What is it?","An acid",["A base","Neutral"],"Below pH 7 is acid."],
 ["A solution has pH 7. What is it?","Neutral",["An acid","A base"],"pH 7 is neutral."],
 ["A solution has pH 11. What is it?","A base",["An acid","Neutral"],"Above pH 7 is a base."],
 ["An acid has an excess of which ion?","H⁺",["OH⁻","Na⁺"],"Acid = excess H⁺. Base = excess OH⁻."],
 ["A base has an excess of which ion?","OH⁻",["H⁺","Cl⁻"],"Base = excess OH⁻. Acid = excess H⁺."],
 ["pH 1 compared with pH 2 is…","Ten times more acidic",["Twice as acidic","Only a little more acidic"],"One pH unit = TEN times."],
 ["Phenolphthalein turns pink in…","A base",["An acid","Neutral"],"It is pink only in a base."],
 ["Methyl orange in an acid is…","Red-orange",["Yellow","Pink"],"Red-orange in acid, yellow in neutral and base."],
 ["Universal indicator goes from acid to base as…","Red → green → purple",["Purple → green → red","Green → red → purple"],"Red → green → purple."],
 ["Acid + base →","Salt + water",["Salt + hydrogen","Water only"],"Neutralisation: acid + base → salt + water."],
 ["After neutralisation the mixture is…","Closer to neutral",["Always exactly pH 7","More acidic"],"It is closer to neutral, not always exactly pH 7."]
];
const FOOD = [
 ["Benedict's test with a reducing sugar: the colour change is…","Blue → green → orange → brick-red",["Orange-brown → blue-black","Blue → purple → pink"],"Benedict's goes blue → green → orange → brick-red."],
 ["Benedict's turns brick-red. What does that mean?","A lot of reducing sugar",["No sugar","Starch is present"],"More sugar = redder."],
 ["Benedict's stays blue. What does that mean?","No reducing sugar",["A lot of sugar","Starch is present"],"Blue is where the colour change starts: no reducing sugar."],
 ["Iodine turns blue-black. What is present?","Starch",["Reducing sugar","Protein"],"Iodine with starch: orange-brown → blue-black."],
 ["Iodine starts which colour?","Orange-brown",["Blue-black","Brick-red"],"Iodine starts orange-brown."],
 ["Which test is used for starch?","Iodine",["Benedict's","Litmus"],"Iodine = starch. Benedict's = reducing sugar."],
 ["Which test is used for reducing sugar?","Benedict's",["Iodine","Universal indicator"],"Benedict's = reducing sugar."],
 ["Vitamin C prevents…","Scurvy",["Rickets","Beri-beri"],"Vitamin C → scurvy."],
 ["A lack of vitamin D causes…","Rickets",["Scurvy","Beri-beri"],"Vitamin D → rickets."],
 ["A lack of vitamin B causes…","Beri-beri",["Scurvy","Rickets"],"Vitamin B → beri-beri."],
 ["A disaccharide is made of how many sugars?","2",["1","Hundreds"],"Mono = 1, di = 2, poly = hundreds to thousands."],
 ["Starch is a…","Polysaccharide",["Monosaccharide","Disaccharide"],"Starch is a polysaccharide: hundreds to thousands of sugars."],
 ["The formula of glucose is…","C₆H₁₂O₆",["CO₂","H₂O"],"Glucose = C₆H₁₂O₆."],
 ["Vitamin D is made in the skin by…","Sunlight",["Fibre","Water"],"Vitamin D is made in the skin by sunlight."]
];
const FLOW = [
 ["Which flowchart shape is used for START and STOP?","Oval",["Rectangle","Diamond"],"Oval = START / STOP."],
 ["Which shape is used for INPUT and OUTPUT?","Parallelogram",["Oval","Diamond"],"Parallelogram = INPUT / OUTPUT."],
 ["Which shape is used for a calculation (process)?","Rectangle",["Diamond","Parallelogram"],"Rectangle = process."],
 ["Which shape is used for a decision?","Diamond",["Oval","Rectangle"],"Diamond = decision."],
 ["In pseudocode, what comes first after START?","The INPUTs",["The calculation","OUTPUT"],"Inputs always come BEFORE the calculation."],
 ["Where does OUTPUT go?","After the calculation, before STOP",["Before the INPUTs","After STOP"],"Order: START, INPUTs, calculation, OUTPUT, STOP."],
 ["A box saying P = a + b + c is a…","Rectangle (process)",["Parallelogram","Oval"],"A calculation is a process: rectangle."],
 ["A box asking “Is x > 5?” is a…","Diamond",["Rectangle","Oval"],"A question with two ways out is a decision: diamond."],
 ["A box saying INPUT a is a…","Parallelogram",["Rectangle","Diamond"],"INPUT / OUTPUT = parallelogram."],
 ["What do the arrows in a flowchart show?","The direction to follow",["The size of the data","The speed"],"Arrows show direction."],
 ["What is the last line of the pseudocode?","STOP",["START","OUTPUT"],"Pseudocode ends with STOP."]
];
/* ---- the sets ---- */
const S = {};
const add = (code,emoji,title,where,target,min,launch,unit)=>{ S[code] = {code,emoji,title,where,target,min,launch,unit:unit||"Qs"}; };
add("C1","🎯","Shells sprint","Element Drill → Shells & valence",12,3,()=>G.el("shells"));
add("C2","📍","Period & Group","Element Drill → Period & Group",12,3,()=>G.el("pg"));
add("C3","✏️","Write the formula","Formulas & Names → Write the formula",3,4,()=>G.ft("chem","formula"));
add("C4","🏷️","Name it","Formulas & Names → Name the compound",5,4,()=>G.ft("chem","name"));
add("C5","⚛️","Dot-and-cross","Formulas & Names → Dot-and-cross models",3,5,()=>G.ft("chem","ions"));
add("C7","🧪","Acids, bases & pH","New · acids, bases, indicators",6,3,()=>mcGo("C7",ACID,"el","Acids, bases & pH"));
add("CT","⚠️","Chemistry traps","Exam Traps → Chemistry → Spot the trap",4,3,()=>G.tr("ch"));
add("P1","🏃","Speed","Calculation Drill → Speed",3,4,()=>G.calc("speed"));
add("P2","🔧","Moments","Calculation Drill → Moments",3,4,()=>G.calc("moment"));
add("P3","👣","Pressure","Calculation Drill → Pressure",3,4,()=>G.calc("pressure"));
add("P4","⚖️","Weight","Calculation Drill → Weight",4,3,()=>G.calc("weight"));
add("P5","🔁","Convert & solve","Calculation Drill → Convert & Solve",2,4,()=>G.calc("convert"));
add("P6","✅","Forces true or false","Forces Test Practice → True or false",8,3,()=>G.ft("forces","tf"));
add("P7","🗣️","Is Oliver correct?","Forces Test Practice → Is Oliver correct?",3,4,()=>G.ft("forces","claim"));
add("P8","✍️","Explain it","Forces Test Practice → Explain why",2,5,()=>G.ft("forces","why"));
add("PT","⚠️","Physics traps","Exam Traps → Physics → Spot the trap",4,3,()=>G.tr("ph"));
add("N1","🗄️","Which device?","Network Drill → Which device?",12,3,()=>G.net("dev"));
add("N2","📡","Network mix","Network Drill → Mixed",15,4,()=>G.net("mixed"));
add("N3","🃏","Pseudocode flip","Flashcards: Algorithms & Flowchart Symbols",8,4,()=>flipGo("N3","ict",c=>/pseudocode|flowchart|algorithm/i.test(c.conceptTitle),8,"Pseudocode & flowchart cards"),"cards");
add("N5","🔷","Flowcharts & pseudocode","New · shapes and order",6,3,()=>mcGo("N5",FLOW,"net","Flowcharts & pseudocode"));
add("NT","⚠️","ICT traps","Exam Traps → ICT → Spot the trap",4,3,()=>G.tr("ic"));
add("B1","🧬","Biology recall","Biology Recall Drill",12,4,()=>G.rd(),"cards");
add("B2","🃏","Food tests flip","Flashcards: Nutrients & Food Tests",8,4,()=>flipGo("B2","biology",c=>/Nutrients/.test(c.topicLabel),8,"Nutrients & food tests"),"cards");
add("B3","🍊","Food tests & vitamins","New · colours, sugars, vitamins",6,3,()=>mcGo("B3",FOOD,"recall","Food tests & vitamins"));
add("BT","⚠️","Biology traps","Exam Traps → Biology → Spot the trap",4,3,()=>G.tr("bi"));
add("S1","🧠","Text skills mix","Text Skills Drill → Mixed",15,4,()=>G.td("mixed"));
add("S2","⚖️","Analysis or evaluation","Text Skills Drill → Analysis or evaluation",10,3,()=>G.td("ae"));
add("ST","⚠️","Social Studies traps","Exam Traps → Social Studies → Spot the trap",4,3,()=>G.tr("ss"));
add("H1","✅","Health true or false","True or False Drill",15,3,()=>G.td("tf"));
add("H3","🃏","Health chapter flip","Flashcards: Chapters 3, 4, 5",6,3,()=>flipGo("H3","health",c=>/Chapter [345]/.test(c.topicLabel),6,"Health chapters 3–5"),"cards");
add("HT","⚠️","Health traps","Exam Traps → Health & PE → Spot the trap",4,3,()=>G.tr("hp"));
add("E","🃏","English flip","Flashcards: English",6,3,()=>flipGo("E","english",c=>true,6,"English cards"),"cards");
add("EN","📝","English mix","English Drill → Mixed",15,4,()=>G.ed("mixed"));
add("E3","🤔","Conditionals & wishes","English Drill → Conditionals",10,3,()=>G.ed("cond"));
add("E4","🕊️","Poems & who said it","English Drill → Poems",10,3,()=>G.ed("poem"));
add("ET","⚠️","English traps","Exam Traps → English → Spot the trap",4,3,()=>G.tr("en"));
/* last-minute reads, flip-throughs and links count as done when opened */
[["Rch","ch","Chemistry","⚛️"],["Rph","ph","Physics","⚡"],["Ric","ic","Computer / ICT","💻"],["Rbi","bi","Biology","🧬"],["Rss","ss","Social Studies","🌏"],["Rhp","hp","Health & PE","🩺"],["Ren","en","English","📝"]].forEach(r=>{
  add(r[0],"📖",r[2]+" last-minute read","Exam Traps → Last-minute read",0,2,()=>{ ts.subj = r[1]; ts.mode = "read"; nav({screen:"traps"});
    [...app.querySelectorAll(".panel")].forEach(p=>{ const h = p.querySelector("h3"); if(h && !h.textContent.includes(r[2])) p.style.display = "none"; }); });
});
[["FP","Physics",0,"⚡"],["FI","ICT",1,"💻"],["FS","Social Studies",2,"🌏"],["FB","Biology",4,"🧬"]].forEach(r=>{
  add(r[0],"🗂️",r[1]+" flip-through","Exam Day Review → Day 2",0,4,()=>nav({screen:"examdayReview",day:2,slotIndex:r[2]}));
});
add("LM","➗","Maths review","Math Exam Lab (opens in a new tab)",0,5,()=>window.open("https://ybipmaththaikitchen.vercel.app/Math_Exam_Lab.html","_blank"));
add("LT","🇹🇭","Thai review","Thai apps (opens in a new tab)",0,5,()=>window.open("https://ybipmaththaikitchen.vercel.app/Thai_Exam_Survival_-_Index.html","_blank"));
add("XC","🎨","Sketch catch-up","Skipped sketches to finish",0,5,()=>nav({screen:"catchup"}));
/* ---- plans ---- */
const D = (t,c)=>({t,c});
const DL = ["After school","Early evening","Before bed"];
const daily = {
 "2026-11-13":["C1","P1","H1"], "2026-11-14":["B1","C3","E"], "2026-11-15":["P4","N1","S1"], "2026-11-16":["C4","P6","HT"],
 "2026-11-17":["C5","B3","E"], "2026-11-18":["P2","N2","H3"], "2026-11-19":["C2","S2","P7"], "2026-11-20":["C7","B2","P5"],
 "2026-11-21":["P8","E3","N5"], "2026-11-22":["CT","E4","E"]
};
const PLAN = {};
Object.keys(daily).forEach(d=>{ PLAN[d] = daily[d].map((c,i)=>D(DL[i],[c])); });
PLAN["2026-11-23"] = [D("Morning at home",["C4","H3"]),D("09:10–09:30 · before English",["E","EN","ET"]),D("10:30–10:50 · before Maths",["LM"]),
  D("Lunch, about 12:20 · before Health & PE",["H1","Rhp"]),D("13:50–14:10 · before Chemistry",["Rch","C1"]),D("Evening · easy, then rest",["N1"])];
PLAN["2026-11-24"] = [D("Block 1 · Physics",["P1","P3","P8"]),D("Block 2 · ICT",["N2","N3","NT"]),D("Block 3 · Social Studies",["S1","S2","ST"]),
  D("After lunch · Biology",["B1","B2","BT"]),D("Afternoon · repair and Thai",["P2","P5","XC","LT"]),D("Evening · flip-through, finish by 20:00",["FP","FI","FS","FB"])];
PLAN["2026-11-25"] = [D("Morning at home · before Physics",["P6","Rph"]),D("09:10–09:30 · before ICT",["N1","Ric"]),D("10:30–10:50 · before Social Studies",["S1","Rss"]),
  D("Lunch, about 12:25 · before Biology",["B1","Rbi"]),D("13:50–14:10 · before Thai",["LT"])];
const TITLE = {"2026-11-23":"Exam day 1","2026-11-24":"Reading day","2026-11-25":"Exam day 2"};
/* ---- state ---- */
let PS = null, FROM = false, X = null, SEL = null;
function tick(){ if(PS && !PS.over && PS.set.target){ PS.n++; if(PS.n >= PS.set.target) finish(); } }
function mark(code, day){ const st = ldS(); st[day] = st[day] || {}; const first = !st[day][code]; st[day][code] = 1; svS(st); if(first && day !== "free"){ try{ addBonusXP(5, "Practice set " + code); }catch(e){} } }
function finish(){
  PS.over = true; mark(PS.set.code, PS.day);
  setTimeout(()=>{
    const d = document.createElement("div"); d.id = "psOv";
    d.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:9999;";
    d.innerHTML = `<div class="panel" style="max-width:420px;margin:16px;text-align:center"><h3 style="margin-top:0">✅ Set complete</h3><p class="prompt">${PS.set.emoji} ${PS.set.title} · ${PS.set.target} ${PS.set.unit} done.</p><div class="btn-row"><button class="btn" id="psOk">Back to my sets</button><button class="btn secondary" id="psMore">Keep going</button></div></div>`;
    document.body.appendChild(d);
    d.querySelector("#psOk").onclick = ()=>{ d.remove(); nav({screen:"psets"}); };
    d.querySelector("#psMore").onclick = ()=> d.remove();
  }, 900);
}
function launch(code){
  const s = S[code], day = (PLAN[SEL] || []).some(g=>g.c.includes(code)) ? SEL : "free";
  PS = {set:s, day, n:0, over:false}; FROM = true;
  if(!s.target){ PS.over = true; mark(code, day); }
  s.launch();
}
/* ---- own screens: quiz bank and card flip ---- */
function mcGo(code, bank, key, title){
  X = {kind:"mc", pool:shuffleArr(bank).slice(0, S[code].target), i:0, ok:0, key, t:title, ans:false};
  PS.set = Object.assign({}, PS.set, {target:X.pool.length}); nav({screen:"psmc"});
}
function renderMC(){
  app.innerHTML = ""; topBar("🎯 " + X.t, ()=>nav({screen:"psets"}));
  const it = X.pool[X.i], p = document.createElement("div"); p.className = "panel"; app.appendChild(p);
  if(!it){ p.innerHTML = `<h3 style="margin-top:0">Set finished</h3><p class="prompt">${X.ok} of ${X.pool.length} correct. Use “Practice Sets” to go back.</p>`; return; }
  p.innerHTML = `<div class="fc-progress">${X.i+1} of ${X.pool.length} · ${X.ok} correct</div><div class="tag">${X.t.toUpperCase()}</div><p class="prompt">${it[0]}</p>`;
  const box = document.createElement("div"); p.appendChild(box);
  shuffleArr([[it[1],1]].concat(it[2].map(w=>[w,0]))).forEach(o=>{
    const b = document.createElement("button"); b.className = "btn secondary"; b.style.cssText = "display:block;width:100%;margin:8px 0;text-align:left;"; b.textContent = o[0];
    b.onclick = ()=>{
      if(X.ans) return; X.ans = true; if(o[1]) X.ok++;
      b.style.outline = "3px solid " + (o[1] ? "#2e9d5b" : "#d9a400");
      const fb = document.createElement("div");
      fb.innerHTML = `<div class="feedback-row"><span class="icon">${o[1]?"🟢":"🟡"}</span> ${o[1]?"Correct!":"Not quite — the right answer is “"+it[1]+"”."}</div><div class="model-answer">${it[3]}</div><div class="btn-row"><button class="btn" id="mcN">Next →</button></div>`;
      p.appendChild(fb); fb.querySelector("#mcN").onclick = ()=>{ X.i++; X.ans = false; renderMC(); window.scrollTo(0,0); };
      logDrill(X.key);
    };
    box.appendChild(b);
  });
}
function flipGo(code, subj, test, n, title){
  const pool = shuffleArr(allFlashcardsForSubject(subj).filter(test)).slice(0, n);
  X = {kind:"flip", pool, i:0, rev:false, t:title};
  PS.set = Object.assign({}, PS.set, {target:pool.length}); nav({screen:"psflip"});
}
function renderFlip(){
  app.innerHTML = ""; topBar("🃏 " + X.t, ()=>nav({screen:"psets"}));
  const c = X.pool[X.i], p = document.createElement("div"); p.className = "panel"; app.appendChild(p);
  if(!c){ p.innerHTML = `<h3 style="margin-top:0">All cards seen</h3><p class="prompt">Use “Practice Sets” to go back.</p>`; return; }
  p.innerHTML = `<div class="fc-progress">${X.i+1} of ${X.pool.length}</div><div class="fc-card"><div class="fc-type">${c.conceptEmoji||""} ${c.conceptTitle} · ${c.type}</div><div class="fc-q">${c.q}</div>${X.rev ? `<div class="fc-a">${c.a}</div>` : `<button class="btn" id="fR">Reveal answer</button>`}</div>` +
    (X.rev ? `<div class="rate-row"><button class="rate-btn again" data-r="0">❌ Again</button><button class="rate-btn almost" data-r="1">🟡 Almost</button><button class="rate-btn know" data-r="2">🟢 Know it</button></div>` : "");
  if(!X.rev) p.querySelector("#fR").onclick = ()=>{ X.rev = true; renderFlip(); };
  else p.querySelectorAll(".rate-btn").forEach(b=>b.onclick = ()=>{ X.rev = false; X.i++; tick(); renderFlip(); });
}
/* ---- the Practice Sets screen ---- */
function dayLabel(d){ return new Date(d+"T12:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric"}); }
function tile(code, done){
  const s = S[code], t = document.createElement("div"); t.className = "topic-tile";
  t.innerHTML = `<span class="name">${done?"✅":"⚪"} ${s.emoji} ${s.title}</span><span class="status">${s.where}${s.target ? " · "+s.target+" "+s.unit : ""} · ≈${s.min} min</span>`;
  t.onclick = ()=>launch(code); return t;
}
function renderPS(){
  app.innerHTML = ""; topBar("🗓️ Practice Sets", ()=>nav({screen:lastTab}));
  const days = Object.keys(PLAN); if(!SEL) SEL = days.includes(dDay()) ? dDay() : days[0];
  const st = ldS()[SEL] || {}, groups = PLAN[SEL], all = [].concat.apply([], groups.map(g=>g.c));
  const nDone = all.filter(c=>st[c]).length;
  const top = document.createElement("div"); top.className = "panel";
  top.innerHTML = `<p class="prompt">Short sets, 3 to 5 minutes each. Do them one at a time and stop when the set says it is complete.</p><div class="insert-label">Choose a day:</div>`;
  const row = document.createElement("div"); row.className = "keyword-bank";
  days.forEach(d=>{ const b = document.createElement("button"); b.className = "kw" + (d===SEL?" selected":""); b.textContent = dayLabel(d) + (TITLE[d] ? " · "+TITLE[d] : ""); b.onclick = ()=>{ SEL = d; renderPS(); }; row.appendChild(b); });
  top.appendChild(row); app.appendChild(top);
  const h = document.createElement("div"); h.className = "panel";
  h.innerHTML = `<div class="tag">${TITLE[SEL] ? TITLE[SEL].toUpperCase() : "DAILY PLAN"} · ${dayLabel(SEL)}</div><p class="prompt">${nDone} of ${all.length} done${SEL===dDay() ? " · today" : ""}. Eat, drink water and rest between sets. Practise only the paper that comes next.</p>`;
  app.appendChild(h);
  groups.forEach(g=>{ const l = document.createElement("div"); l.className = "insert-label"; l.style.margin = "14px 4px 6px"; l.textContent = g.t; app.appendChild(l); g.c.forEach(c=>app.appendChild(tile(c, st[c]))); });
  const det = document.createElement("details"); det.style.margin = "18px 0";
  det.innerHTML = `<summary style="cursor:pointer;font-weight:700;padding:8px 0;">All sets (extra practice)</summary>`;
  [["⚛️ Chemistry","C"],["⚡ Physics","P"],["💻 ICT","N"],["🧬 Biology","B"],["🌏 Social Studies","S"],["🩺 Health & PE","H"],["📖 English","E"]].forEach(g=>{
    const l = document.createElement("div"); l.className = "insert-label"; l.style.margin = "12px 4px 6px"; l.textContent = g[1]; l.textContent = g[0]; det.appendChild(l);
    Object.keys(S).filter(k=>S[k].target && k[0]===g[1] && !(g[1]==="C" && false)).forEach(k=>det.appendChild(tile(k, (ldS().free||{})[k])));
  });
  app.appendChild(det);
}
/* ---- wiring: routes, floating back button, counting, home tile ---- */
const r0 = render;
render = function(){
  const s = route.screen, old = document.getElementById("psBack"); if(old) old.remove();
  if(s === "psets" || s === "home"){ PS = null; FROM = false; }
  if(s === "psets"){ app.innerHTML = ""; return renderPS(); }
  if(s === "psmc" && X){ return renderMC(); }
  if(s === "psflip" && X){ return renderFlip(); }
  const out = r0.apply(this, arguments);
  if(FROM){ const b = document.createElement("button"); b.id = "psBack"; b.className = "btn secondary"; b.textContent = "← Practice Sets";
    b.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:9000;box-shadow:0 2px 8px rgba(0,0,0,.25);"; b.onclick = ()=>nav({screen:"psets"}); document.body.appendChild(b); }
  return out;
};
const ld0 = logDrill, lt0 = logTrap;
logDrill = function(k){ ld0(k); tick(); };
logTrap = function(k){ lt0(k); tick(); };
/* ---- Today's mission = today's practice sets (when the day has a plan) ---- */
function planMission(){
  const day = dDay(), groups = PLAN[day], card = app.querySelector(".mission-card");
  if(!groups || !card) return;
  const st = ldS()[day] || {}, all = [].concat.apply([], groups.map(g=>g.c));
  const left = all.filter(c=>!st[c]), nDone = all.length - left.length;
  const cur = groups.find(g=>g.c.some(c=>!st[c]));
  const show = all.length <= 4 ? groups : (cur ? [cur] : []);
  const next = left[0];
  const lists = show.map(g=>`<div class="insert-label" style="margin:8px 0 4px">${g.t}</div><ul class="mission-list">${g.c.map(c=>`<li class="${st[c]?'done':''}" data-c="${c}" style="cursor:pointer"><span class="dot">${st[c]?'\u2713':''}</span><span class="label">${S[c].emoji} ${S[c].title} <span style="color:var(--ink-light);font-size:13px">\u00B7 \u2248${S[c].min} min</span></span></li>`).join("")}</ul>`).join("");
  let cm = null; try{ cm = pickTodaysMission(); }catch(e){}
  card.innerHTML = `
    <span class="tag">\u{1F6A8} ${EXAM_CONFIG.tag}</span>
    <h2>\u{1F5D3}\uFE0F Today's mission: ${TITLE[day] || "practice sets"}</h2>
    <p style="margin:0 0 6px;color:var(--ink-light);font-size:14px;">${nDone} of ${all.length} sets done today${next ? "" : " \u2014 well done, that is everything for today."}</p>
    ${lists}
    <div class="btn-row">
      ${next ? `<button class="btn" id="pmNext">Start: ${S[next].emoji} ${S[next].title}</button>` : `<button class="btn" id="pmAll">See today's sets</button>`}
      ${next ? `<button class="btn secondary" id="pmAll">All of today's sets</button>` : ""}
      ${cm && !cm.cp.missionComplete ? `<button class="btn secondary" id="pmConcept">${cm.concept.emoji||""} Concept: ${cm.concept.title}</button>` : ""}
    </div>`;
  const go = ()=>{ SEL = day; nav({screen:"psets"}); };
  const b1 = card.querySelector("#pmNext"); if(b1) b1.onclick = ()=>{ SEL = day; launch(next); };
  const b2 = card.querySelector("#pmAll"); if(b2) b2.onclick = go;
  const b3 = card.querySelector("#pmConcept"); if(b3) b3.onclick = ()=>nav({screen:"hub", conceptId:cm.id});
  card.querySelectorAll("li[data-c]").forEach(li=>li.onclick = ()=>{ SEL = day; launch(li.dataset.c); });
}
const rh0 = renderHome;
renderHome = function(){
  rh0.apply(this, arguments);
  try{ planMission(); }catch(e){ console.error(e); }
  const n = document.createElement("div"); n.className = "topic-tile"; n.style.marginBottom = "18px";
  const today = PLAN[dDay()], st = ldS()[dDay()] || {}, all = today ? [].concat.apply([], today.map(g=>g.c)) : [];
  n.innerHTML = `<span class="name">🗓️ Practice Sets</span><span class="status">${today ? all.filter(c=>st[c]).length+" of "+all.length+" done today" : "3–5 minute sets · daily, exam days, reading day"}</span>`;
  n.onclick = ()=>{ SEL = null; nav({screen:"psets"}); };
  const t = [...app.children].find(e=>e.classList && e.classList.contains("topic-tile") && /Practice Drills/.test(e.textContent));
  if(t) app.insertBefore(n, t); else app.appendChild(n);
};
/* the first render() ran before this block loaded, so draw the home screen again with the new wiring */
if(route && route.screen === "home") render();
})();

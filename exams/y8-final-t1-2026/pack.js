/* Exam-specific practice code for Year 8 Final T1: Forces test practice and unit-test style sets. */
/* ============ FORCES TEST PRACTICE (Physics) ============
   The question styles of the school's Forces unit test, as short repeatable practice with fresh numbers every time:
   true/false, units & formulas, Given-Formula-Solution, "Is Oliver correct?" with a diagram, mass vs weight on
   another planet, and "explain why". Questions are written for this app (new wording, new numbers). */
let ftState = {set:"forces", mode:null, score:0, total:0, streak:0, q:null, step:0, hist:[], done:false, whyText:"", whyMiss:null};
const FT_G = 10;   // N/kg on Earth, as used everywhere else in this app
function ftShuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function ftOpts(correct, wrongs){ return ftShuffle([{t:correct, ok:true}].concat(wrongs.map(w=>({t:w, ok:false})))); }
const ftSv = b => _sv(b).replace('viewBox="0 0 240 110"', 'viewBox="0 0 240 150"');

/* ---- True / False pool ---- */
const FT_TF = [
  ["The deeper you dive into water, the greater the pressure.", true, "There is more water above you pressing down."],
  ["If a see-saw is balanced, the clockwise moment equals the anticlockwise moment.", true, "Balanced means the two turning effects are equal."],
  ["As you climb up a mountain, the air pressure increases.", false, "There is less air above you, so the pressure decreases."],
  ["Pressure decreases when the area a force acts on gets bigger.", true, "Pressure = force \u00F7 area. Bigger area, smaller pressure."],
  ["When a glass stands upright, its weight acts upwards.", false, "Weight always acts downwards, towards the centre of the Earth."],
  ["Mass is measured in newtons.", false, "Mass is in kg. Weight (a force) is in newtons."],
  ["An astronaut's mass changes when he travels to the Moon.", false, "Mass is the amount of matter. It stays the same everywhere."],
  ["An astronaut weighs less on the Moon than on Earth.", true, "The Moon's gravity is weaker (g is smaller)."],
  ["Moment is measured in newtons (N).", false, "Moment = force \u00D7 distance, so the unit is N\u00B7m (newton-metre)."],
  ["Pressure is measured in pascals (Pa), which is the same as N/m\u00B2.", true, "Force in N divided by area in m\u00B2 gives N/m\u00B2 = Pa."],
  ["A sharp knife cuts well because the force acts on a large area.", false, "A sharp edge has a SMALL area, so the pressure is large."],
  ["Snowshoes stop you sinking because they make the area bigger.", true, "Bigger area, same weight, smaller pressure."],
  ["If the forces on an object are balanced, the object must be standing still.", false, "It could also be moving at a constant speed in a straight line."],
  ["Unbalanced forces can change an object's speed or direction.", true, "That is what a resultant force does."],
  ["Weight = mass \u00D7 g, and g on Earth is about 10 N/kg.", true, "So a 5 kg bag weighs about 50 N."],
  ["Doubling the force at the same distance from the pivot doubles the moment.", true, "Moment = force \u00D7 distance, so it is proportional to the force."],
  ["The pivot is the point that a lever turns around.", true, "Distances for moments are measured from the pivot."],
  ["Two forces that are equal in size and opposite in direction cancel each other out.", true, "Their resultant force is zero."],
  ["A heavier object always has a bigger area in contact with the ground.", false, "Weight and contact area are different things. Pressure depends on both."],
  ["Weight is a force, so it is measured in newtons.", true, "Mass is in kg, weight is in N."]
];

/* ---- Units & formulas ---- */
const FT_UNITS = [
  {q:"Moment",   e:"\u{1F527}", f:"Moment = force \u00D7 distance", fw:["Moment = force \u00F7 distance","Moment = mass \u00D7 distance"], u:"N\u00B7m", n:"newton-metre"},
  {q:"Pressure", e:"\u{1F463}", f:"Pressure = force \u00F7 area",   fw:["Pressure = force \u00D7 area","Pressure = area \u00F7 force"],     u:"Pa (N/m\u00B2)", n:"pascal"},
  {q:"Weight",   e:"\u2696\uFE0F", f:"Weight = mass \u00D7 g",        fw:["Weight = mass \u00F7 g","Weight = mass + g"],                   u:"N", n:"newton"},
  {q:"Speed",    e:"\u{1F3C3}", f:"Speed = distance \u00F7 time",   fw:["Speed = distance \u00D7 time","Speed = time \u00F7 distance"],     u:"m/s", n:"metre per second"}
];
const FT_UNIT_POOL = ["N\u00B7m","Pa (N/m\u00B2)","N","m/s","kg","m\u00B2","N/kg"];

/* ---- Explain why ---- */
// need = groups of acceptable words; every group must appear. label = the idea in plain words.
const FT_WHY = [
  {q:"Aiko hammers two identical nails into wood with the same force. One nail has a sharp point, the other has a flat end. Explain why the sharp nail goes in more easily.",
   need:[{l:"the point has a small area", w:["small","smaller","less","tiny","tip"]},{l:"area", w:["area"]},{l:"so the pressure is greater", w:["pressure"]},{l:"greater / higher", w:["greater","bigger","higher","more","larger","increase"]}],
   model:"The sharp point has a smaller area, so the same force makes a greater pressure on the wood."},
  {q:"A camel walks on sand without sinking in much. A horse of the same weight sinks in more. Explain why.",
   need:[{l:"camel feet have a bigger area", w:["large","larger","bigger","big","wide","wider","spread"]},{l:"area", w:["area"]},{l:"so the pressure is smaller", w:["pressure"]},{l:"less / smaller", w:["less","smaller","lower","reduced","small"]}],
   model:"The camel's feet have a larger area, so the same weight gives a smaller pressure on the sand."},
  {q:"An astronaut flies to the Moon. Explain why his weight changes but his mass does not.",
   need:[{l:"mass is the amount of matter", w:["mass"]},{l:"it stays the same", w:["same","stays","constant","not change","doesn't change","does not change","unchanged"]},{l:"gravity on the Moon", w:["gravity","gravitational"," g "]},{l:"weaker / smaller", w:["weaker","less","smaller","lower","reduced"]}],
   model:"His mass stays the same because it is the amount of matter in him. His weight is smaller because the Moon's gravity is weaker."},
  {q:"A car travels along a straight road at a constant speed. Explain why, using forces.",
   need:[{l:"the forces are balanced", w:["balanced","equal","cancel"]},{l:"the forward force (driving force / thrust)", w:["forward","thrust","driving","engine"]},{l:"the backward force (friction / air resistance)", w:["resistance","friction","drag","backward","backwards"]}],
   model:"The forward driving force is equal to the air resistance and friction, so the forces are balanced and the speed stays constant."},
  {q:"Explain why the pressure is greater at the bottom of a deep swimming pool than near the top.",
   need:[{l:"more water", w:["more","greater","deeper","larger","bigger"]},{l:"water", w:["water"]},{l:"above / pressing down", w:["above","weight","push","pushing","pressing","press","on top"]}],
   model:"At the bottom there is more water above, and its weight pushes down, so the pressure is greater."},
  {q:"A child sits at the far end of a see-saw. Explain why this makes it easier to turn the see-saw than sitting near the pivot.",
   need:[{l:"the distance from the pivot is bigger", w:["distance","further","farther","far"]},{l:"moment", w:["moment","turning"]},{l:"greater / bigger", w:["greater","bigger","larger","more","increase"]}],
   model:"Moment = force \u00D7 distance. A bigger distance from the pivot gives a greater moment, so it is easier to turn."},
  {q:"A person lying flat on thin ice is less likely to fall through than a person standing up. Explain why.",
   need:[{l:"lying down spreads weight over a bigger area", w:["large","larger","bigger","big","wide","wider","spread"]},{l:"area", w:["area"]},{l:"so the pressure is smaller", w:["pressure"]},{l:"less / smaller", w:["less","smaller","lower","reduced","small"]}],
   model:"Lying flat gives a larger area, so the same weight makes a smaller pressure on the ice."}
];

/* ---- Diagrams ---- */
function ftBeamSvg(F1,d1,F2,d2){
  const x0 = 30, x1 = 210, px = x0 + (x1-x0)*d1/(d1+d2);
  return _sv(
    `<rect x="${x0-14}" y="44" width="${x1-x0+28}" height="10" fill="#C9CED6"/>`+
    `<polygon points="${px},56 ${px-9},84 ${px+9},84" fill="#D4AF37"/>`+_tx(px,100,"pivot","middle",0,11)+
    `<line x1="${x0}" y1="54" x2="${x0}" y2="76" marker-end="url(#ah)"/>`+_tx(x0,92,F1+" N","middle","#C0392B")+
    `<line x1="${x1}" y1="54" x2="${x1}" y2="76" marker-end="url(#ah)"/>`+_tx(x1,92,F2+" N","middle","#C0392B")+
    `<line x1="${x0}" y1="30" x2="${px}" y2="30" stroke-width="1.5"/>`+_tx((x0+px)/2,24,d1+" m")+
    `<line x1="${px}" y1="30" x2="${x1}" y2="30" stroke-width="1.5"/>`+_tx((px+x1)/2,24,d2+" m"));
}
function ftFeetSvg(W, a, b){   // a, b = {name, emoji, area}
  const card = (x, p) => `<rect x="${x}" y="14" width="108" height="100" rx="8" fill="#FFF7E6" stroke-width="1.5"/>`+
    _tx(x+54,50,`<tspan font-size="26">${p.emoji}</tspan>`)+_tx(x+54,72,p.name,"middle",0,13)+
    _tx(x+54,92,"weight = "+W+" N","middle",0,12)+_tx(x+54,108,"area = "+p.area+" cm\u00B2","middle",0,12);
  return ftSv(card(8,a)+card(124,b));
}
function ftForcesSvg(o){   // o = {emoji, up, down, left, right}; each {l, v, unit}
  const vals = ["up","down","left","right"].map(k=>o[k] ? o[k].v : 0), mx = Math.max.apply(null, vals) || 1;
  const L = k => 16 + 22*(o[k].v/mx);
  const lab = (x,y,k,anchor) => _tx(x,y,o[k].l,anchor||"middle",0,11)+_tx(x,y+13,o[k].v+" "+o[k].unit,anchor||"middle","#C0392B",11);
  let s = `<text x="120" y="86" stroke="none" text-anchor="middle" font-size="36">${o.emoji}</text>`;
  if(o.up){ const l=L("up"); s += `<line x1="120" y1="54" x2="120" y2="${54-l}" marker-end="url(#ah)"/>`+lab(132,54-l+8,"up","start"); }
  if(o.down){ const l=L("down"); s += `<line x1="120" y1="98" x2="120" y2="${98+l}" marker-end="url(#ah)"/>`+lab(132,98+l-8,"down","start"); }
  if(o.left){ const l=L("left"); s += `<line x1="84" y1="76" x2="${84-l}" y2="76" marker-end="url(#ah)"/>`+lab(100,98,"left","end"); }
  if(o.right){ const l=L("right"); s += `<line x1="156" y1="76" x2="${156+l}" y2="76" marker-end="url(#ah)"/>`+lab(156+l/2+4,98,"right"); }
  return ftSv(s);
}

/* ---- Question makers. Every non-"why" question is a list of steps; the last step may be a typed number. ---- */
function ftMakeTF(){
  const it = cPick(FT_TF);
  return {kind:"tf", tag:"TRUE OR FALSE", text:it[0], svg:"",
    steps:[{label:"Is it true or false?", opts:[{t:"TRUE", ok:it[1]},{t:"FALSE", ok:!it[1]}]}],
    explain:`<b>${it[1]?"TRUE":"FALSE"}.</b> ${it[2]}`};
}
function ftMakeUnits(){
  const u = cPick(FT_UNITS);
  const uw = ftShuffle(FT_UNIT_POOL.filter(x=>x!==u.u)).slice(0,2);
  return {kind:"units", tag:"UNITS AND FORMULAS", text:`${u.e} <b>${u.q}</b>`, svg:"",
    steps:[{label:`What is the formula for ${u.q.toLowerCase()}?`, opts:ftOpts(u.f, u.fw)},
           {label:`What is the SI unit of ${u.q.toLowerCase()}?`, opts:ftOpts(u.u, uw)}],
    explain:`${u.f}<br>SI unit: <b>${u.u}</b> (${u.n}).`};
}
function ftMakeMoon(){
  const p = cPick([["the Moon",1.6],["Mars",3.7]]), m = cPick([60,72,80,87,90]);
  const same = {t:"The same", ok:true};
  return {kind:"moon", tag:"MASS AND WEIGHT", text:`An astronaut has a mass of ${m} kg on Earth. He travels to ${p[0]}, where g = ${p[1]} N/kg.`, svg:"",
    steps:[{label:`On ${p[0]}, will his <b>mass</b> be more, less or the same?`, opts:[{t:"More",ok:false},{t:"Less",ok:false},same]},
           {label:`On ${p[0]}, will his <b>weight</b> be more, less or the same?`, opts:[{t:"More",ok:false},{t:"Less",ok:true},{t:"The same",ok:false}]}],
    explain:`Mass is the amount of matter, so it stays <b>${m} kg</b>.<br>Weight = mass \u00D7 g. On Earth: ${m} \u00D7 10 = ${m*10} N. On ${p[0]}: ${m} \u00D7 ${p[1]} = ${cFmt(m*p[1])} N. The weight is <b>less</b> because g is smaller.`};
}
function ftMakeGFS(){
  const kind = cPick(["weight","area","moment","pressure","balance","fpa"]);
  let text, given, gw, formula, fw, ans, unit, solution, trap = "";
  if(kind==="weight"){
    const m = cPick([5,12,25,40,60,87,100]);
    text = `An object has a mass of ${m} kg. What is its weight on Earth?`;
    given = `mass = ${m} kg, g = 10 N/kg`; gw = [`weight = ${m} N, g = 10 N/kg`, `mass = 10 kg, g = ${m} N/kg`];
    formula = "weight = mass \u00D7 g"; fw = ["weight = mass \u00F7 g","weight = mass + g"];
    ans = m*FT_G; unit = "N"; solution = `Weight = ${m} \u00D7 10 = ${ans} N`;
  } else if(kind==="area"){
    const m = cPick([5,10,20,25]), A = cPick([0.1,0.2,0.25,0.5,1,2]), F = m*FT_G, P = F/A;
    text = `A ${m} kg box applies a pressure of ${cFmt(P)} Pa to the floor. What is the area of the box in contact with the floor? (g = 10 N/kg)`;
    given = `mass = ${m} kg, pressure = ${cFmt(P)} Pa, g = 10 N/kg`; gw = [`force = ${m} N, pressure = ${cFmt(P)} Pa`, `mass = ${cFmt(P)} kg, pressure = ${m} Pa`];
    formula = "weight = mass \u00D7 g, then area = force \u00F7 pressure"; fw = ["area = pressure \u00F7 force","area = mass \u00F7 pressure"];
    ans = A; unit = "m\u00B2"; solution = `Weight = ${m} \u00D7 10 = ${F} N<br>Area = ${F} \u00F7 ${cFmt(P)} = ${cFmt(A)} m\u00B2`;
    trap = "<br><b>Trap:</b> mass is not a force. Change it to weight (N) first.";
  } else if(kind==="moment"){
    const F = cPick([5,10,12,15,20,25,40]), d = cPick([0.5,1,2,3,4]);
    text = `A force of ${F} N acts ${cFmt(d)} m from the pivot. Calculate the moment.`;
    given = `force = ${F} N, distance = ${cFmt(d)} m`; gw = [`force = ${cFmt(d)} N, distance = ${F} m`, `mass = ${F} kg, distance = ${cFmt(d)} m`];
    formula = "moment = force \u00D7 distance"; fw = ["moment = force \u00F7 distance","moment = force + distance"];
    ans = F*d; unit = "N\u00B7m"; solution = `Moment = ${F} \u00D7 ${cFmt(d)} = ${cFmt(ans)} N\u00B7m`;
  } else if(kind==="balance"){
    let F1, d1, d2, Fx, X;
    if(Math.random() < 0.5){
      do{ F1 = cPick([10,15,20,25,30,40,50,75]); d1 = cPick([10,20,24,25,30,40,60]); Fx = cPick([10,15,20,25,30,40,50,60]); X = F1*d1/Fx; } while(!Number.isInteger(X) || F1===Fx || F1===d1 || d1===Fx || X<5 || X>100 || X===d1);
      text = `A beam is balanced on a pivot. A ${F1} N force acts ${d1} cm from the pivot on one side. A ${Fx} N force acts on the other side. How far from the pivot is the ${Fx} N force?`;
      given = `F\u2081 = ${F1} N, d\u2081 = ${d1} cm, F\u2082 = ${Fx} N`; gw = [`F\u2081 = ${d1} N, d\u2081 = ${F1} cm, F\u2082 = ${Fx} N`, `F\u2081 = ${F1} N, d\u2081 = ${Fx} cm, F\u2082 = ${d1} N`];
      ans = X; unit = "cm"; solution = `${F1} \u00D7 ${d1} = ${Fx} \u00D7 d, so d = ${F1*d1} \u00F7 ${Fx} = ${X} cm`;
    } else {
      do{ F1 = cPick([10,15,20,25,30,40,50,75]); d1 = cPick([10,20,24,25,30,40,60]); d2 = cPick([10,12,15,20,25,30,40,50]); X = F1*d1/d2; } while(!Number.isInteger(X) || X===F1 || F1===d1 || d1===d2 || F1===d2);
      text = `A beam is balanced on a pivot. A ${F1} N force acts ${d1} cm from the pivot on one side. A second force acts ${d2} cm from the pivot on the other side. Calculate the second force.`;
      given = `F\u2081 = ${F1} N, d\u2081 = ${d1} cm, d\u2082 = ${d2} cm`; gw = [`F\u2081 = ${d1} N, d\u2081 = ${F1} cm, d\u2082 = ${d2} cm`, `F\u2081 = ${F1} N, d\u2081 = ${d2} cm, d\u2082 = ${d1} cm`];
      ans = X; unit = "N"; solution = `${F1} \u00D7 ${d1} = F \u00D7 ${d2}, so F = ${F1*d1} \u00F7 ${d2} = ${X} N`;
    }
    formula = "clockwise moment = anticlockwise moment: F\u2081 \u00D7 d\u2081 = F\u2082 \u00D7 d\u2082"; fw = ["F\u2081 \u00F7 d\u2081 = F\u2082 \u00F7 d\u2082","F\u2081 + d\u2081 = F\u2082 + d\u2082"];
    trap = "<br><b>Trap:</b> keep the distances in the same unit (cm with cm).";
  } else if(kind==="fpa"){
    const A = cPick([0.5,1,2,3,4]);
    text = `Atmospheric pressure is 100 000 Pa. Calculate the force on a surface of area ${cFmt(A)} m\u00B2.`;
    given = `pressure = 100 000 Pa, area = ${cFmt(A)} m\u00B2`; gw = [`pressure = ${cFmt(A)} Pa, area = 100 000 m\u00B2`, `force = 100 000 N, area = ${cFmt(A)} m\u00B2`];
    formula = "force = pressure \u00D7 area"; fw = ["force = pressure \u00F7 area","force = area \u00F7 pressure"];
    ans = 100000*A; unit = "N"; solution = `Force = 100 000 \u00D7 ${cFmt(A)} = ${fsComma(ans)} N`;
  } else {
    const A = cPick([0.5,1,2,4,5]), P = cPick([20,40,50,100,200,300]), F = P*A;
    text = `A force of ${cFmt(F)} N acts on an area of ${cFmt(A)} m\u00B2. Calculate the pressure.`;
    given = `force = ${cFmt(F)} N, area = ${cFmt(A)} m\u00B2`; gw = [`force = ${cFmt(A)} N, area = ${cFmt(F)} m\u00B2`, `pressure = ${cFmt(F)} Pa, area = ${cFmt(A)} m\u00B2`];
    formula = "pressure = force \u00F7 area"; fw = ["pressure = force \u00D7 area","pressure = area \u00F7 force"];
    ans = P; unit = "Pa"; solution = `Pressure = ${cFmt(F)} \u00F7 ${cFmt(A)} = ${cFmt(P)} Pa`;
  }
  return {kind:"gfs", tag:"GIVEN \u00B7 FORMULA \u00B7 SOLUTION", text, svg:"",
    steps:[{label:"<b>Given</b> \u2014 which values does the question give you?", opts:ftOpts(given, gw)},
           {label:"<b>Formula</b> \u2014 which formula do you need?", opts:ftOpts(formula, fw)}],
    num:{answer:ans, unit},
    explain:`<b>Given:</b> ${given}<br><b>Formula:</b> ${formula}<br><b>Solution:</b> ${solution}${trap}`};
}
function ftMakeClaim(){
  const which = cPick(["beam","feet","plane","lorry"]);
  if(which==="beam"){
    const bal = Math.random() < 0.4; let F1, d1, d2, F2;
    do{ F1 = cPick([2,3,4,5,6,8]); d1 = cPick([1,2,3,4]); d2 = cPick([1,2,3,4,5,6]); F2 = bal ? F1*d1/d2 : cPick([2,3,4,5,6,8,10]); }
    while(bal ? (!Number.isInteger(F2) || F2>12 || F2<1) : (F1*d1 === F2*d2));
    const Ma = F1*d1, Mc = F2*d2;
    return {kind:"claim", tag:"IS OLIVER CORRECT?", text:`Oliver says: <b>\u2018The beam in this diagram will balance.\u2019</b>`, svg:ftBeamSvg(F1,d1,F2,d2),
      steps:[{label:"Is Oliver correct?", opts:[{t:"Yes",ok:bal},{t:"No",ok:!bal}]},
             {label:"Which reason is right?", opts:ftOpts(`Anticlockwise moment = ${F1} \u00D7 ${d1} = ${Ma} N\u00B7m. Clockwise moment = ${F2} \u00D7 ${d2} = ${Mc} N\u00B7m. They are ${bal?"equal":"not equal"}.`,
               ["A beam balances when the two forces are equal.","A beam balances when the two distances are equal."])}],
      explain:`Moment = force \u00D7 distance.<br>Left (anticlockwise): ${F1} \u00D7 ${d1} = ${Ma} N\u00B7m<br>Right (clockwise): ${F2} \u00D7 ${d2} = ${Mc} N\u00B7m<br>${bal?"They are equal, so the beam balances.":"They are not equal, so the beam does not balance."}`};
  }
  if(which==="feet"){
    const W = cPick([3000,4000,5000,6000]), big = cPick([1500,2000,2500]), small = cPick([300,400,500]);
    const names = ftShuffle([{name:"camel", emoji:"\u{1F42A}"},{name:"horse", emoji:"\u{1F434}"}]);
    const a = Object.assign({area:big}, names[0]), b = Object.assign({area:small}, names[1]);
    const pa = W/big, pb = W/small;
    const pick = cPick([a,b]), same = Math.random() < 0.4;
    const claim = same ? `\u2018The pressure on the ground is the same from the ${a.name} feet and from the ${b.name} feet.\u2019` : `\u2018The ${pick.name} feet make a greater pressure on the ground than the ${(pick===a?b:a).name} feet.\u2019`;
    const yes = same ? false : (pick.area === small);
    return {kind:"claim", tag:"IS OLIVER CORRECT?", text:`Both animals weigh the same. Oliver says: <b>${claim}</b>`, svg:ftFeetSvg(W,a,b),
      steps:[{label:"Is Oliver correct?", opts:[{t:"Yes",ok:yes},{t:"No",ok:!yes}]},
             {label:"Which reason is right?", opts:ftOpts(`Pressure = force \u00F7 area. The weight is the same (${W} N), so the smaller area (${small} cm\u00B2) gives the greater pressure.`,
               ["The same weight always gives the same pressure.","A bigger area gives a bigger pressure."])}],
      explain:`Pressure = force \u00F7 area.<br>${a.name}: ${W} \u00F7 ${a.area} = ${cFmt(W/a.area)} N/cm\u00B2<br>${b.name}: ${W} \u00F7 ${b.area} = ${cFmt(W/b.area)} N/cm\u00B2<br>The animal with the smaller area makes the greater pressure.`};
  }
  if(which==="plane"){
    const bal = Math.random() < 0.5, T = cPick([40,60,80]), R = bal ? T : cPick([20,40,60,80,100].filter(x=>x!==T)), V = cPick([200,300,400]);
    const kind = cPick(["const","bal","speedup"]);
    let claim, yes;
    if(kind==="const"){ claim = "The aeroplane moves forward at a constant speed."; yes = bal; }
    else if(kind==="bal"){ claim = "The forces on the aeroplane are balanced."; yes = bal; }
    else { claim = "The aeroplane is speeding up."; yes = T > R; }
    const reason = bal ? `Thrust (${T} kN) equals air resistance (${R} kN), and upthrust equals weight, so the forces are balanced.`
                       : (T > R ? `Thrust (${T} kN) is bigger than air resistance (${R} kN), so there is a resultant force forwards.`
                                : `Thrust (${T} kN) is smaller than air resistance (${R} kN), so there is a resultant force backwards.`);
    return {kind:"claim", tag:"IS OLIVER CORRECT?", text:`Look at the force diagram. Oliver says: <b>\u2018${claim}\u2019</b>`,
      svg:ftForcesSvg({emoji:"\u2708\uFE0F", up:{l:"upthrust",v:V,unit:"kN"}, down:{l:"weight",v:V,unit:"kN"}, left:{l:"air resistance",v:R,unit:"kN"}, right:{l:"thrust",v:T,unit:"kN"}}),
      steps:[{label:"Is Oliver correct?", opts:[{t:"Yes",ok:yes},{t:"No",ok:!yes}]},
             {label:"Which reason is right?", opts:ftOpts(reason, ["A moving object always needs a bigger forward force than backward force.","Upthrust and weight are different kinds of force, so they can never balance."])}],
      explain:`${reason}<br>${bal ? "Balanced forces: no resultant force, so the speed stays constant." : "Unbalanced forces: the speed changes."}`};
  }
  // lorry
  const V = cPick([3000,4000,5000,6000]); let Lf, Rt;
  do{ Lf = cPick([1000,1100,1200,1300,1400,1500]); Rt = cPick([1000,1100,1200,1300,1400,1500]); } while(Lf === Rt);
  const res = Math.abs(Lf-Rt), dir = Lf > Rt ? "left" : "right";
  return {kind:"lorry", tag:"FORCE DIAGRAM", text:"The diagram shows the forces on a lorry travelling along a flat road. <b>Two of the forces cancel each other out. Which two?</b>",
    svg:ftForcesSvg({emoji:"\u{1F69A}", up:{l:"up",v:V,unit:"N"}, down:{l:"down",v:V,unit:"N"}, left:{l:"left",v:Lf,unit:"N"}, right:{l:"right",v:Rt,unit:"N"}}),
    steps:[{label:"Which two forces cancel?", opts:ftOpts(`The ${V} N up and the ${V} N down`, [`The ${Lf} N left and the ${Rt} N right`, `The ${V} N up and the ${Lf} N left`, `The ${V} N down and the ${Rt} N right`])}],
    explain:`The ${V} N up and ${V} N down are <b>equal in size and opposite in direction</b>, so they cancel (resultant = 0).<br>Sideways: ${cFmt(Math.max(Lf,Rt))} \u2212 ${cFmt(Math.min(Lf,Rt))} = ${res} N, so there is a resultant of ${res} N to the ${dir}.`};
}
function ftMakeWhy(){
  const w = cPick(FT_WHY);
  return {kind:"why", tag:"EXPLAIN WHY", text:w.q, svg:"", need:w.need, model:w.model};
}
function makeFT(mode){
  if(mode==="mixed") mode = cPick(["tf","tf","units","gfs","gfs","moon","claim","claim","why"]);
  if(mode==="tf") return ftMakeTF();
  if(mode==="units") return ftMakeUnits();
  if(mode==="gfs") return ftMakeGFS();
  if(mode==="moon") return ftMakeMoon();
  if(mode==="claim") return ftMakeClaim();
  return ftMakeWhy();
}
function ftFinish(ok){
  const st = ftState;
  st.done = true; st.total++;
  if(ok){ st.score++; st.streak++; } else st.streak = 0;
  logDrill(ftState.set === "chem" ? 'el' : 'calc');   // counts towards the subject's drill tick on the Exam Checklist
}
function ftNext(){ ftState.q = null; ftState.step = 0; ftState.hist = []; ftState.done = false; ftState.whyText = ""; ftState.whyMiss = null; renderFTest(); }

function renderFTest(){
  app.innerHTML = "";
  const st = ftState;
  topBar((st.set==="speed" || st.set==="chem") ? FT_TITLE[st.set] : "\u{1F4DD} Forces Test Practice", ()=>{ if(st.mode){ st.mode = null; st.q = null; renderFTest(); } else nav({screen:"drills"}); });
  if(!st.mode && (st.set==="speed" || st.set==="chem")){ renderFTSetMenu(st); return; }
  if(!st.mode){
    const panel = document.createElement('div');
    panel.className = "panel";
    panel.innerHTML = `<p class="prompt">Physics questions in the style of the Forces unit test: true or false, units, Given \u00B7 Formula \u00B7 Solution, \u201CIs Oliver correct?\u201D, and explain why. New numbers every time. (Questions written for this app.)</p>`;
    app.appendChild(panel);
    [["mixed","\u{1F500} Mixed \u2014 like the test","all question types"],["tf","\u2705 True or false","statements, with the reason"],["units","\u{1F4CF} Units & formulas","quantity \u2192 formula \u2192 SI unit"],
     ["gfs","\u{1F9EE} Given \u00B7 Formula \u00B7 Solution","weight, pressure, area, moments"],["claim","\u{1F5E3}\uFE0F Is Oliver correct?","beam, feet, aeroplane, lorry diagrams"],
     ["moon","\u{1F319} Mass or weight?","astronaut on another world"],["why","\u270D\uFE0F Explain why","write it, keywords are checked"]].forEach(([m,t,sub])=>{
      const tile = document.createElement('div');
      tile.className = "topic-tile";
      tile.innerHTML = `<span class="name">${t}</span><span class="status">${sub}</span>`;
      tile.onclick = ()=>{ ftState = {mode:m, score:0, total:0, streak:0, q:null, step:0, hist:[], done:false, whyText:"", whyMiss:null}; renderFTest(); };
      app.appendChild(tile);
    });
    return;
  }
  if(!st.q){ st.q = makeFTx(st.mode); st.step = 0; st.hist = []; st.done = false; st.whyText = ""; st.whyMiss = null; }
  const q = st.q;
  const panel = document.createElement('div');
  panel.className = "panel";
  panel.innerHTML = `<div class="fc-progress">${st.score} / ${st.total} correct \u00B7 streak ${st.streak}</div>
    <div class="tag">${q.tag}</div><p class="prompt">${q.text}</p>${q.svg ? `<div class="tvis">${q.svg}</div>` : ""}`;
  app.appendChild(panel);
  const finalBlock = (ok, html)=>{
    const fb = document.createElement('div');
    fb.innerHTML = `<div class="feedback-row"><span class="icon">${ok?'\u{1F7E2}':'\u{1F7E1}'}</span> ${ok?'All correct!':'One important idea is missing \u2014 look at the model answer.'}</div>
      <div class="model-answer">${html}</div><div class="btn-row"><button class="btn" id="ftNext">Next \u2192</button></div>`;
    panel.appendChild(fb);
    fb.querySelector('#ftNext').onclick = ftNext;
  };

  /* ---- "Explain why": write, then check keywords ---- */
  if(q.kind === "why"){
    if(!st.done){
      const ta = document.createElement('textarea');
      ta.style.cssText = "width:100%;min-height:110px;font:inherit;padding:10px;border:2px solid var(--line);border-radius:8px;box-sizing:border-box;";
      ta.placeholder = "Write your answer here\u2026";
      ta.value = st.whyText;
      const hintBox = document.createElement('p');
      hintBox.style.cssText = "font-size:14px;color:var(--ink-light);margin:8px 0;";
      const row = document.createElement('div');
      row.className = "btn-row";
      row.innerHTML = `<button class="btn secondary" id="ftHint">\u{1F4A1} Show key words</button><button class="btn" id="ftCheck">Check my answer</button>`;
      panel.appendChild(ta); panel.appendChild(hintBox); panel.appendChild(row);
      row.querySelector('#ftHint').onclick = ()=>{ hintBox.textContent = "Ideas to include: " + q.need.map(g=>g.l).join(" \u00B7 "); };
      row.querySelector('#ftCheck').onclick = ()=>{
        const txt = " " + ta.value.trim() + " ";
        if(ta.value.trim().length < 8){ hintBox.textContent = "Write a sentence first \u2014 even a short one."; return; }
        const miss = q.need.filter(g => !g.w.some(w => textHasKeyword(txt, w)));
        st.whyText = ta.value.trim(); st.whyMiss = miss.map(g=>g.l);
        ftFinish(miss.length === 0);
        renderFTest();
      };
    } else {
      const mine = document.createElement('div');
      mine.className = "model-answer";
      mine.style.background = "#F4F9FC";
      mine.innerHTML = `<b>Your answer:</b> ${st.whyText.replace(/</g,"&lt;")}`;
      panel.appendChild(mine);
      const ok = st.whyMiss.length === 0;
      finalBlock(ok, (ok ? "" : `<b>Ideas to add:</b> ${st.whyMiss.join(" \u00B7 ")}<br>`) + `<b>Model answer:</b> ${q.model}`);
    }
    return;
  }

  /* ---- Step questions ---- */
  st.hist.forEach(h=>{
    const r = document.createElement('div');
    r.className = "feedback-row";
    r.innerHTML = `<span class="icon">${h.ok?'\u{1F7E2}':'\u{1F7E1}'}</span> <span><b>${h.label.replace(/<[^>]+>/g,"")}</b> ${h.chosen}</span>`;
    panel.appendChild(r);
  });
  if(st.done){
    finalBlock(st.hist.every(h=>h.ok), q.explain);
    return;
  }
  if(st.step < q.steps.length){
    const stp = q.steps[st.step];
    const lab = document.createElement('p');
    lab.className = "prompt"; lab.style.marginTop = "12px";
    lab.innerHTML = stp.label;
    panel.appendChild(lab);
    const choices = document.createElement('div');
    choices.className = "word-choices";
    const fb = document.createElement('div');
    stp.opts.forEach(o=>{
      const b = document.createElement('button');
      b.className = "word-choice";
      b.textContent = o.t;
      b.onclick = ()=>{
        choices.querySelectorAll('button').forEach((x,i)=>{
          x.disabled = true;
          if(stp.opts[i].ok) x.style.borderColor = "var(--ready)";
          else if(x===b) x.style.borderColor = "var(--repair)";
        });
        st.hist.push({label:stp.label, chosen:o.t, ok:o.ok});
        st.step++;
        const last = st.step >= q.steps.length && !q.num;
        if(last) ftFinish(st.hist.every(h=>h.ok));
        fb.innerHTML = `<div class="btn-row"><button class="btn" id="ftCont">${last ? "See the answer" : "Continue \u2192"}</button></div>`;
        fb.querySelector('#ftCont').onclick = renderFTest;
      };
      choices.appendChild(b);
    });
    panel.appendChild(choices); panel.appendChild(fb);
    return;
  }
  /* typed number (Solution step) */
  const lab = document.createElement('p');
  lab.className = "prompt"; lab.style.marginTop = "12px";
  lab.innerHTML = "<b>Solution</b> \u2014 work it out (use the working space on paper if you like) and type the answer.";
  const row = document.createElement('div');
  row.className = "btn-row";
  row.style.alignItems = "center";
  row.innerHTML = `<input id="ftNum" type="text" inputmode="decimal" autocomplete="off" style="font:inherit;font-size:20px;padding:8px 10px;width:130px;border:2px solid var(--line);border-radius:8px;"> <b style="font-size:18px">${q.num.unit}</b> <button class="btn" id="ftNumGo">Check</button>`;
  panel.appendChild(lab); panel.appendChild(row);
  row.querySelector('#ftNumGo').onclick = ()=>{
    const v = parseFloat(row.querySelector('#ftNum').value.replace(",","."));
    if(!isFinite(v)){ row.querySelector('#ftNum').focus(); return; }
    const ok = Math.abs(v - q.num.answer) <= (q.num.tol != null ? q.num.tol : Math.max(0.005, Math.abs(q.num.answer)*0.01));
    st.hist.push({label:"Solution", chosen:`${fsFmt(v)} ${q.num.unit}${ok ? "" : " (correct: " + fsFmt(q.num.answer, q.num.tol ? 3 : 2) + " " + q.num.unit + ")"}`, ok});
    ftFinish(st.hist.every(h=>h.ok));
    renderFTest();
  };
}
/* ============ UNIT-TEST STYLE SETS: SPEED (15 Oct test) and FORMULAS & NAMES (19 Oct worksheet) ============ */
const FT_TITLE = {speed:"⏱️ Speed Test Practice", chem:"🧪 Formulas & Names Practice"};
const FT_SETS = {
  speed:{intro:"Physics questions in the style of the Understanding Speed test: units and instruments, Given · Formula · Solution, converting km, hours and minutes, speed tables, detectors, and explain. New numbers every time. (Questions written for this app.)",
    tiles:[["mixed","🔀 Mixed — like the test","all question types"],["units","📏 Units & instruments","quantity → SI unit → instrument"],["gfs","🧮 Given · Formula · Solution","speed, time and distance"],
      ["convert","🔄 Convert, then solve","km → m, h + min → s"],["table","🏎️ Which car is fastest?","table of times, speed to 1 d.p."],["limit","🚦 Speed limit detectors","is the car breaking the limit?"],
      ["word","📣 Echoes & trains","round trips and long vehicles"],["why","✍️ Explain","write it, keywords are checked"]]},
  chem:{intro:"Chemistry questions in the style of the formulas worksheet: write the formula (Part I), name the compound (Part II) and the dot-and-cross model (Part III). New compounds every time. (Questions written for this app.)",
    tiles:[["mixed","🔀 Mixed — like the worksheet","formula, name, model"],["formula","✏️ Write the formula","Part I: charges, criss-cross, simplify"],["name","🏷️ Name the compound","Part II: metal + non-metal-ide"],
      ["ions","⚛️ Dot-and-cross models","Part III: electrons and ions"],["why","✍️ Explain","write it, keywords are checked"]]}
};
function makeFTx(m){ return ftState.set==="speed" ? makeSpeedQ(m) : ftState.set==="chem" ? makeChemQ(m) : makeFT(m); }
function fsFmt(n,d){ return String(parseFloat(Number(n).toFixed(d==null?3:d))); }
function fsComma(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g," "); }
function fsUniq(correct, cands, n){ const out=[]; cands.forEach(c=>{ const s=String(c); if(s!==String(correct) && !out.includes(s) && out.length<n) out.push(s); }); return out; }

/* ---- Extra Forces statements for the new Final topics ---- */
FT_TF.push(
  ["Atmospheric pressure at sea level is about 100 000 Pa.", true, "That is about one atmosphere."],
  ["Air pressure is the same at the top of a mountain as at sea level.", false, "There is less air above, so the pressure is lower at altitude."],
  ["A distance–time graph that curves upwards shows an object that is accelerating.", true, "The gradient gets steeper, so the speed is increasing."],
  ["A horizontal line on a distance–time graph shows constant speed.", false, "A horizontal line means the object is stopped."],
  ["Squashing a gas into a smaller volume increases its pressure.", true, "The particles hit the walls more often."],
  ["Force = pressure × area.", true, "Rearranged from pressure = force ÷ area."]
);

/* ---- SPEED set ---- */
const FS_UNITS = [
  {q:"Distance", u:"metre (m)", uw:["kilogram (kg)","second (s)"], i:"ruler or tape measure", iw:["stopwatch","speedometer"]},
  {q:"Time", u:"second (s)", uw:["metre (m)","newton (N)"], i:"stopwatch or timer", iw:["ruler","speedometer"]},
  {q:"Speed", u:"metre per second (m/s)", uw:["metre (m)","metre per second squared (m/s²)"], i:"speedometer", iw:["ruler","stopwatch"]}
];
function fsUnits(){
  const u = cPick(FS_UNITS);
  return {kind:"units", tag:"UNITS AND INSTRUMENTS", text:`📏 <b>${u.q}</b>`, svg:"",
    steps:[{label:`What is the SI unit of ${u.q.toLowerCase()}?`, opts:ftOpts(u.u, u.uw)},{label:`Which instrument measures ${u.q.toLowerCase()}?`, opts:ftOpts(u.i, u.iw)}],
    explain:`${u.q}: SI unit <b>${u.u}</b>, measured with a <b>${u.i}</b>.`};
}
function fsGfs(){
  const kind = cPick(["speed","time","time2","distance"]);
  let text, given, gw, formula, fw, ans, unit, solution, tol = null;
  if(kind==="speed"){
    const v = cPick([2,3,4,5,8,12,15,20,25]), t = cPick([2,4,5,10,20,30]), d = v*t;
    text = `A runner covers ${d} m in ${t} s. Calculate the speed.`;
    given = `distance = ${d} m, time = ${t} s`; gw = [`distance = ${t} m, time = ${d} s`, `speed = ${d} m/s, time = ${t} s`];
    formula = "speed = distance ÷ time"; fw = ["speed = distance × time","speed = time ÷ distance"];
    ans = v; unit = "m/s"; solution = `Speed = ${d} ÷ ${t} = ${v} m/s`;
  } else if(kind==="time"){
    const d = cPick([1.2,1.0,1.5]), v = cPick([20,25,30]); ans = d/v; tol = ans*0.02;
    text = `Two detectors are ${fsFmt(d)} m apart. The speed limit is ${v} m/s. Calculate the shortest time a car can take to cross the detectors without breaking the limit.`;
    given = `speed = ${v} m/s, distance = ${fsFmt(d)} m`; gw = [`speed = ${fsFmt(d)} m/s, distance = ${v} m`, `time = ${v} s, distance = ${fsFmt(d)} m`];
    formula = "time = distance ÷ speed"; fw = ["time = speed ÷ distance","time = distance × speed"];
    unit = "s"; solution = `Time = ${fsFmt(d)} ÷ ${v} = ${fsFmt(ans,3)} s`;
  } else if(kind==="time2"){
    const v = cPick([2,5,8,10,15]), t = cPick([4,6,10,20,30]), d = v*t;
    text = `A cyclist travels ${d} m at a steady ${v} m/s. Calculate the time taken.`;
    given = `distance = ${d} m, speed = ${v} m/s`; gw = [`distance = ${v} m, speed = ${d} m/s`, `time = ${d} s, speed = ${v} m/s`];
    formula = "time = distance ÷ speed"; fw = ["time = speed ÷ distance","time = distance × speed"];
    ans = t; unit = "s"; solution = `Time = ${d} ÷ ${v} = ${t} s`;
  } else {
    const v = cPick([3,5,12,20,25]), t = cPick([4,8,10,30,60]); ans = v*t;
    text = `A car travels at ${v} m/s for ${t} s. Calculate the distance it travels.`;
    given = `speed = ${v} m/s, time = ${t} s`; gw = [`speed = ${t} m/s, time = ${v} s`, `distance = ${v} m, time = ${t} s`];
    formula = "distance = speed × time"; fw = ["distance = speed ÷ time","distance = time ÷ speed"];
    unit = "m"; solution = `Distance = ${v} × ${t} = ${ans} m`;
  }
  return {kind:"gfs", tag:"GIVEN · FORMULA · SOLUTION", text, svg:"",
    steps:[{label:"<b>Given</b> — which values does the question give you?", opts:ftOpts(given, gw)},{label:"<b>Formula</b> — which formula do you need?", opts:ftOpts(formula, fw)}],
    num:{answer:ans, unit, tol}, explain:`<b>Given:</b> ${given}<br><b>Formula:</b> ${formula}<br><b>Solution:</b> ${solution}`};
}
function fsConvert(){
  const L = cPick([[1200,1,20],[900,1,15],[1500,1,40],[600,0,40],[1800,1,40]]), D = L[0], h = L[1], m = L[2];
  const mins = h*60+m, secs = mins*60, metres = D*1000, v = metres/secs;
  const tstr = (h ? h+" h " : "") + m + " min";
  const minW = fsUniq(mins, [h>0 ? h*100+m : mins+20, mins+10, mins-10, mins*2], 2);
  return {kind:"convert", tag:"CONVERT, THEN SOLVE", text:`A jet aircraft travels ${fsComma(D)} km in ${tstr}. Calculate its average speed in m/s.`, svg:"",
    steps:[{label:`How many <b>metres</b> is ${fsComma(D)} km?`, opts:ftOpts(fsComma(metres), fsUniq(fsComma(metres), [fsComma(D*100), fsComma(D*10), fsComma(D*10000)], 2))},
           {label:`How many <b>minutes</b> is ${tstr}?`, opts:ftOpts(String(mins), minW)},
           {label:`How many <b>seconds</b> is ${mins} minutes?`, opts:ftOpts(fsComma(secs), fsUniq(fsComma(secs), [fsComma(mins*100), fsComma(mins*10), fsComma(mins)], 2))}],
    num:{answer:v, unit:"m/s"},
    explain:`${fsComma(D)} km × 1000 = ${fsComma(metres)} m.<br>${tstr} = ${mins} min. ${mins} × 60 = ${fsComma(secs)} s.<br>Speed = ${fsComma(metres)} ÷ ${fsComma(secs)} = <b>${fsFmt(v,2)} m/s</b>.<br><b>Trap:</b> hours and minutes are not decimals. For example 1 h 20 min is 80 minutes, not 120 or 100.`};
}
function fsTable(){
  const names = ["Red","Green","Yellow"]; let ts;
  do{ ts = names.map(()=> Math.round((3.4 + Math.random()*1.8)*10)/10); } while(new Set(ts).size < 3);
  const fast = Math.random() < 0.7, idx = ts.indexOf(fast ? Math.min.apply(null,ts) : Math.max.apply(null,ts));
  const ans = Math.round(100/ts[idx]*10)/10;
  return {kind:"table", tag:"SPEED TABLE", text:`Three cars each travel 100 m. ${names.map((n,i)=>`${n}: ${fsFmt(ts[i],1)} s`).join(" · ")}.<br>Which car is the <b>${fast?"fastest":"slowest"}</b>? Then calculate its speed in m/s to one decimal place.`, svg:"",
    steps:[{label:`Which car is the ${fast?"fastest":"slowest"}?`, opts:ftOpts(names[idx], names.filter((n,i)=>i!==idx))}],
    num:{answer:ans, unit:"m/s", tol:0.06},
    explain:`The ${fast?"least":"most"} time for the same distance means the ${fast?"fastest":"slowest"} car: <b>${names[idx]}</b> (${fsFmt(ts[idx],1)} s).<br>Speed = 100 ÷ ${fsFmt(ts[idx],1)} = <b>${fsFmt(ans,1)} m/s</b>.`};
}
function fsLimit(){
  let d, L, t, v;
  do{ d = cPick([1.2,1.0,1.5]); L = cPick([20,25,30]); t = cPick([0.040,0.045,0.050,0.055,0.060]); v = d/t; } while(Math.abs(v-L) < 0.4);
  const brk = v > L, vs = fsFmt(v,1);
  const wr = fsUniq(vs, [fsFmt(t/d,3), fsFmt(v/10,2), fsFmt(v*10,1)], 2);
  return {kind:"limit", tag:"SPEED DETECTORS", text:`Detectors on a road are ${fsFmt(d)} m apart. A car takes ${fsFmt(t,3)} s to travel between them. The speed limit is ${L} m/s. Is the car breaking the speed limit?`, svg:"",
    steps:[{label:"Which formula do you need?", opts:ftOpts("speed = distance ÷ time", ["speed = time ÷ distance","speed = distance × time"])},
           {label:"What is the car's speed in m/s?", opts:ftOpts(vs, wr)},
           {label:`Is the car breaking the ${L} m/s limit?`, opts:[{t:"Yes",ok:brk},{t:"No",ok:!brk}]}],
    explain:`Speed = ${fsFmt(d)} ÷ ${fsFmt(t,3)} = <b>${vs} m/s</b>.<br>${vs} is ${brk?"more":"less"} than ${L}, so the car is <b>${brk?"":"not "}breaking the limit</b>.`};
}
function fsWord(){
  if(Math.random() < 0.5){
    const dd = cPick([170,340,510]), tot = dd*2, t = tot/340;
    return {kind:"word", tag:"ECHO (THERE AND BACK)", text:`A ship sends a sound pulse that travels at 340 m/s to a cliff ${dd} m away. The echo comes back to the ship. Calculate the time between sending the pulse and hearing the echo.`, svg:"",
      steps:[{label:"What <b>total distance</b> does the sound travel?", opts:ftOpts(tot+" m", [dd+" m", (dd/2)+" m"])},
             {label:"Which formula do you need?", opts:ftOpts("time = distance ÷ speed", ["time = speed ÷ distance","time = distance × speed"])}],
      num:{answer:t, unit:"s"}, explain:`The pulse goes there <b>and back</b>: ${dd} × 2 = ${tot} m.<br>Time = ${tot} ÷ 340 = <b>${fsFmt(t)} s</b>.`};
  }
  const T = cPick([[180,50],[150,30],[240,60],[300,20],[120,40]]), L = T[0], v = T[1], t = L/v;
  return {kind:"word", tag:"LONG VEHICLE", text:`A high-speed train is ${L} m long and travels at ${v} m/s. Calculate how long it takes to pass a person standing at a level crossing.`, svg:"",
    steps:[{label:"What <b>distance</b> must the train travel to pass the person completely?", opts:ftOpts(`its own length, ${L} m`, [`${L*2} m`,`0 m`])},
           {label:"Which formula do you need?", opts:ftOpts("time = distance ÷ speed", ["time = speed ÷ distance","time = distance × speed"])}],
    num:{answer:t, unit:"s"}, explain:`The whole train must pass the person, so the distance is its length: ${L} m.<br>Time = ${L} ÷ ${v} = <b>${fsFmt(t)} s</b>.`};
}
const FS_WHY = [
  {q:"Two detectors are placed 1 m apart on a road. Explain how the speed of a vehicle can be calculated.",
   need:[{l:"the distance between the detectors", w:["distance","metre","apart"]},{l:"the time between the two detectors", w:["time","timer","seconds"]},{l:"divide distance by time", w:["divide","divided","over","per"," ÷ "]}],
   model:"The distance between the detectors is divided by the time taken to travel it: speed = distance ÷ time."},
  {q:"A jet travels 1200 km in 1 hour 20 minutes. Explain why you change the units before calculating the speed in m/s.",
   need:[{l:"the units must match", w:["same","match","consistent","correct unit"]},{l:"metres and seconds", w:["metre","seconds","m/s"]},{l:"convert / change", w:["convert","change","multiply","1000"]}],
   model:"The units must match: the speed is in m/s, so the distance must be in metres and the time in seconds. Convert km to m and minutes to seconds first."},
  {q:"A car's average speed is 60 km/h. Explain what average speed means.",
   need:[{l:"total distance", w:["total","whole","all the distance","distance"]},{l:"total time", w:["time"]},{l:"divided by", w:["divide","divided","over","per"]}],
   model:"Average speed is the total distance travelled divided by the total time taken."},
  {q:"A sound pulse is sent to a cliff and its echo returns. Explain why the distance the sound travels is double the distance to the cliff.",
   need:[{l:"it goes to the cliff and back", w:["back","return","reflect","echo","there and"]},{l:"double / twice", w:["double","twice","two","2"]},{l:"distance", w:["distance"]}],
   model:"The sound travels to the cliff and then back again, so the total distance is twice the distance to the cliff."}
];
function makeSpeedQ(mode){
  if(mode==="mixed") mode = cPick(["units","gfs","gfs","convert","table","limit","word","why"]);
  if(mode==="units") return fsUnits();
  if(mode==="gfs") return fsGfs();
  if(mode==="convert") return fsConvert();
  if(mode==="table") return fsTable();
  if(mode==="limit") return fsLimit();
  if(mode==="word") return fsWord();
  const w = cPick(FS_WHY); return {kind:"why", tag:"EXPLAIN", text:w.q, svg:"", need:w.need, model:w.model};
}

/* ---- CHEMISTRY set ---- */
function fcSub(n){ return n===1 ? "" : String(n).split("").map(x=>"₀₁₂₃₄₅₆₇₈₉"[+x]).join(""); }
function fcGcd(a,b){ return b ? fcGcd(b,a%b) : a; }
const FC_M = [{s:"Li",n:"lithium",g:"I",c:1},{s:"Na",n:"sodium",g:"I",c:1},{s:"K",n:"potassium",g:"I",c:1},{s:"Rb",n:"rubidium",g:"I",c:1},
  {s:"Be",n:"beryllium",g:"II",c:2},{s:"Mg",n:"magnesium",g:"II",c:2},{s:"Ca",n:"calcium",g:"II",c:2},{s:"Al",n:"aluminium",g:"III",c:3},{s:"Ga",n:"gallium",g:"III",c:3}];
const FC_A = [{s:"N",n:"nitrogen",ide:"nitride",g:"V",c:3},{s:"P",n:"phosphorus",ide:"phosphide",g:"V",c:3},{s:"O",n:"oxygen",ide:"oxide",g:"VI",c:2},
  {s:"S",n:"sulfur",ide:"sulfide",g:"VI",c:2},{s:"Se",n:"selenium",ide:"selenide",g:"VI",c:2},{s:"Te",n:"tellurium",ide:"telluride",g:"VI",c:2},
  {s:"F",n:"fluorine",ide:"fluoride",g:"VII",c:1},{s:"Cl",n:"chlorine",ide:"chloride",g:"VII",c:1},{s:"Br",n:"bromine",ide:"bromide",g:"VII",c:1},{s:"I",n:"iodine",ide:"iodide",g:"VII",c:1}];
function fcPair(){ return [cPick(FC_M), cPick(FC_A)]; }
function fcCounts(m,a){ const g = fcGcd(m.c,a.c); return {mc:a.c/g, ac:m.c/g}; }
function fcFormula(m,a){ const k = fcCounts(m,a); return m.s + fcSub(k.mc) + a.s + fcSub(k.ac); }
function fcNumOpts(c){ return fsUniq(c, [c+1, c+2, c-1, c+3].filter(x=>x>0), 2).map(Number); }
function fcFormulaQ(){
  const p = fcPair(), m = p[0], a = p[1], k = fcCounts(m,a), f = fcFormula(m,a);
  const wrongs = fsUniq(f, [m.s+fcSub(a.c)+a.s+fcSub(m.c), m.s+fcSub(k.ac)+a.s+fcSub(k.mc), m.s+fcSub(m.c)+a.s+fcSub(a.c), m.s+fcSub(k.mc+1)+a.s+fcSub(k.ac)], 3);
  return {kind:"formula", tag:"WRITE THE FORMULA", text:`Write the formula of <b>${m.n} ${a.ide}</b>.`, svg:"",
    steps:[{label:`${m.n[0].toUpperCase()+m.n.slice(1)} is in Group ${m.g}. What is the charge on its ion?`, opts:ftOpts(m.c+"+", [m.c+"−", (m.c===1?2:1)+"+"])},
           {label:`${a.n[0].toUpperCase()+a.n.slice(1)} is in Group ${a.g}. What is the charge on its ion?`, opts:ftOpts(a.c+"−", [a.c+"+", (8-a.c)+"−"])},
           {label:"Criss-cross and simplify. What is the formula?", opts:ftOpts(f, wrongs)}],
    explain:`${m.s}<sup>${m.c>1?m.c:""}+</sup> and ${a.s}<sup>${a.c>1?a.c:""}−</sup>. Criss-cross the numbers: ${m.s}<sub>${a.c>1?a.c:""}</sub>${a.s}<sub>${m.c>1?m.c:""}</sub>, then simplify to the lowest ratio: <b>${f}</b>.<br>Metal first. A subscript of 1 is not written.`};
}
function fcNameQ(){
  const p = fcPair(), m = p[0], a = p[1], f = fcFormula(m,a), stem = a.ide.replace(/ide$/,"");
  return {kind:"name", tag:"NAME THE COMPOUND", text:`Name this compound: <b>${f}</b>`, svg:"",
    steps:[{label:`The non-metal is ${a.n}. What does it become in the name?`, opts:ftOpts(a.ide, fsUniq(a.ide, [a.n, stem+"ate", stem+"ine"], 2))},
           {label:"Which is the correct name?", opts:ftOpts(`${m.n} ${a.ide}`, fsUniq(`${m.n} ${a.ide}`, [`${m.n} ${a.n}`, `${a.ide} ${m.n}`, `${m.n} ${stem}ate`], 3))}],
    explain:`Metal first, name unchanged: <b>${m.n}</b>.<br>Non-metal second with -ide: ${a.n} → <b>${a.ide}</b>.<br>The numbers in the formula are not in the name: <b>${m.n} ${a.ide}</b>.`};
}
function fcIonsQ(){
  const p = fcPair(), m = p[0], a = p[1], k = fcCounts(m,a), f = fcFormula(m,a);
  return {kind:"ions", tag:"DOT-AND-CROSS MODEL", text:`You are drawing the dot-and-cross model of <b>${f}</b> (${m.n} ${a.ide}).`, svg:"",
    steps:[{label:"How many electrons does <b>each metal atom</b> transfer?", opts:ftOpts(String(m.c), fcNumOpts(m.c).map(String))},
           {label:"What charge goes at the top right of the <b>non-metal ion's</b> square brackets?", opts:ftOpts(a.c+"−", [a.c+"+", (a.c+1)+"−"])},
           {label:"How many <b>metal ions</b> does the model need?", opts:ftOpts(String(k.mc), fcNumOpts(k.mc).map(String))},
           {label:"How many <b>non-metal ions</b> does the model need?", opts:ftOpts(String(k.ac), fcNumOpts(k.ac).map(String))}],
    explain:`${m.s} transfers ${m.c} electron${m.c>1?"s":""} and ${a.s} gains ${a.c}. Each ion goes in square brackets with its charge: [${m.s}]<sup>${m.c>1?m.c:""}+</sup> and [${a.s}]<sup>${a.c>1?a.c:""}−</sup>.<br>The formula ${f} gives ${k.mc} ${m.s} ion${k.mc>1?"s":""} and ${k.ac} ${a.s} ion${k.ac>1?"s":""}.`};
}
const FC_WHY = [
  {q:"Explain why the formula of magnesium chloride is MgCl₂.",
   need:[{l:"the ion charges", w:["charge","charges","2+","1−","ion"]},{l:"they must balance / cancel", w:["balance","cancel","equal","neutral","total"]},{l:"two chloride ions", w:["two","2","both"]}],
   model:"Magnesium ions are 2+ and chloride ions are 1−. Two chloride ions are needed to balance one magnesium ion, so the formula is MgCl₂."},
  {q:"Explain why aluminium sulfide is Al₂S₃ and not AlS.",
   need:[{l:"Al is 3+", w:["3+","three","3 "]},{l:"S is 2−", w:["2−","two","2 "]},{l:"the charges balance (6+ and 6−)", w:["balance","cancel","equal","neutral","total"]}],
   model:"Aluminium ions are 3+ and sulfide ions are 2−. Two Al³⁺ (6+) balance three S²⁻ (6−), so the formula is Al₂S₃."},
  {q:"Explain what happens to the electrons when sodium forms an ionic bond with chlorine.",
   need:[{l:"sodium gives / loses an electron", w:["gives","loses","lose","transfer","donate","passes"]},{l:"chlorine gains it", w:["gain","gains","receive","accept","takes","get"]},{l:"full outer shell", w:["full","outer shell","stable","noble"]}],
   model:"Sodium transfers its outer electron and chlorine gains it. Sodium becomes Na⁺ and chlorine becomes Cl⁻, and both have a full outer shell."},
  {q:"Explain why the name of sodium and oxygen is sodium oxide, not sodium oxygen.",
   need:[{l:"the non-metal ending changes", w:["ending","end","changes","change","becomes"]},{l:"-ide", w:["ide"]},{l:"metal first", w:["metal","first","sodium"]}],
   model:"In an ionic compound the metal name comes first and stays the same, and the non-metal ending changes to -ide, so oxygen becomes oxide."}
];
function makeChemQ(mode){
  if(mode==="mixed") mode = cPick(["formula","formula","name","name","ions","why"]);
  if(mode==="formula") return fcFormulaQ();
  if(mode==="name") return fcNameQ();
  if(mode==="ions") return fcIonsQ();
  const w = cPick(FC_WHY); return {kind:"why", tag:"EXPLAIN", text:w.q, svg:"", need:w.need, model:w.model};
}
function renderFTSetMenu(st){
  const cfg = FT_SETS[st.set];
  const panel = document.createElement('div'); panel.className = "panel";
  panel.innerHTML = `<p class="prompt">${cfg.intro}</p>`; app.appendChild(panel);
  cfg.tiles.forEach(t=>{
    const tile = document.createElement('div'); tile.className = "topic-tile";
    tile.innerHTML = `<span class="name">${t[1]}</span><span class="status">${t[2]}</span>`;
    tile.onclick = ()=>{ ftState = {set:st.set, mode:t[0], score:0, total:0, streak:0, q:null, step:0, hist:[], done:false, whyText:"", whyMiss:null}; renderFTest(); };
    app.appendChild(tile);
  });
}

DRILL_LIST.push({key:"ftest", emoji:"\u{1F4DD}", name:"Forces Test Practice", sub:"Physics: the style of the Forces unit test",
  open(){ ftState = {set:"forces", mode:null, score:0, total:0, streak:0, q:null, step:0, hist:[], done:false, whyText:"", whyMiss:null}; nav({screen:"ftest"}); },
  go(){ ftState = {set:"forces", mode:"mixed", score:0, total:0, streak:0, q:null, step:0, hist:[], done:false, whyText:"", whyMiss:null}; nav({screen:"ftest"}); },
  count(){ return (ftState.set==="forces" && ftState.mode) ? ftState.total : 0; }});
DRILL_LIST.push({key:"stest", emoji:"⏱️", name:"Speed Test Practice", sub:"Physics: the style of the Understanding Speed test",
  open(){ ftState = {set:"speed", mode:null, score:0, total:0, streak:0, q:null, step:0, hist:[], done:false, whyText:"", whyMiss:null}; nav({screen:"ftest"}); },
  go(){ ftState = {set:"speed", mode:"mixed", score:0, total:0, streak:0, q:null, step:0, hist:[], done:false, whyText:"", whyMiss:null}; nav({screen:"ftest"}); },
  count(){ return (ftState.set==="speed" && ftState.mode) ? ftState.total : 0; }});
DRILL_LIST.push({key:"ctest", emoji:"🧪", name:"Formulas & Names Practice", sub:"Chemistry: the style of the formulas worksheet",
  open(){ ftState = {set:"chem", mode:null, score:0, total:0, streak:0, q:null, step:0, hist:[], done:false, whyText:"", whyMiss:null}; nav({screen:"ftest"}); },
  go(){ ftState = {set:"chem", mode:"mixed", score:0, total:0, streak:0, q:null, step:0, hist:[], done:false, whyText:"", whyMiss:null}; nav({screen:"ftest"}); },
  count(){ return (ftState.set==="chem" && ftState.mode) ? ftState.total : 0; }});



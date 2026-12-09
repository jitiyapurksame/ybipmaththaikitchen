/* ═══════════════════════════════════════════════════════════════════════════
   kn-dishes.js — "dishes served" counter for Kitchen Ninja HQ
   Used by: menu-book.html (the Menu Book) and index.html (the hub banner).
   Reads the save keys of the other apps. It never writes to them.

   WORDS
     plate  = one picture in the Menu Book (a module). Fill % = done / n.
     dish   = one finished thing. The Chef Rank counts dishes served.
              each:true  → every part is a dish (Math level, Thai mission, topic). served = d
              each:false → the whole plate is one dish.                          served = 1 when d >= n

   WHERE THE NUMBERS COME FROM
     Math, Thai Reading, Read & Write, Writing Types, Literature, Answer Kitchen
        → counted here from their save keys. The TOTALS (n) are written in this file.
          When you add content to one of those apps, change its n here.
          Run  node tests/dishes-test.js  — it checks every n against the real apps.
     Chinese Kitchen, Math Exam Lab (they grow every term)
        → the apps publish their own list into  kn-dishes-chinese / kn-dishes-examlab
          (shape {v:1, sections:[{title, courses:[{id,t,e,d,n,sub}]}]}). Nothing to edit here.
          Open each app once and the Menu Book fills in.

   TO CHANGE THE RANKS: edit RANKS (the min = dishes served needed).
   ═══════════════════════════════════════════════════════════════════════════ */
(function (w) {
  'use strict';

  var RANKS = [
    { n: 'Dishwasher',        e: '🧽', min: 0 },
    { n: 'Kitchen Helper',    e: '🥄', min: 10 },
    { n: 'Prep Cook',         e: '🔪', min: 25 },
    { n: 'Line Cook',         e: '🍳', min: 50 },
    { n: 'Sous-Chef',         e: '🥘', min: 90 },
    { n: 'Chef de Partie',    e: '👨‍🍳', min: 140 },
    { n: 'Head Chef',         e: '🎩', min: 200 },
    { n: 'Executive Chef',    e: '⭐', min: 280 },
    { n: 'Iron Chef',         e: '🔥', min: 380 },
    { n: 'Master Chef Ninja', e: '🥷', min: 500 }
  ];

  function J(key) { try { return JSON.parse(w.localStorage.getItem(key) || 'null'); } catch (e) { return null; } }
  function cnt(o) { if (!o || typeof o !== 'object') return 0; return Object.keys(o).filter(function (k) { return o[k]; }).length; }
  function course(id, t, e, d, n, each, href, extra) {
    var c = { id: id, t: t, e: e, d: Math.max(0, Math.min(d, n)), n: n, each: !!each, href: href };
    if (extra) for (var k in extra) c[k] = extra[k];
    return c;
  }

  /* ───────── Math Kitchen Ninja: one plate per Part, one dish per level (level done = 10/10 missions) ───────── */
  var MATH_SEASONS = [
    ['Season 1 · Year 8', [
      [1, 9,   'Foundations',     '🍳', 'math-part1-foundations.html'],
      [10, 19, 'Geometry & Data', '🥞', 'math-part2-geometry-data.html'],
      [20, 28, 'Advanced & Exam', '🍕', 'math-part3-advanced-exam.html']]],
    ['Season 2 · Year 9', [
      [101, 110, 'Number Kitchen II',  '🍜', 'math-y9-part-a-number-kitchen.html'],
      [111, 120, 'Algebra Kitchen II', '🍲', 'math-y9-part-b-algebra-kitchen.html'],
      [121, 130, 'Shape & Data II',    '🥘', 'math-y9-part-c-shape-data-kitchen.html']]],
    ['Season 3 · Year 10', [
      [201, 210, 'Algebra Kitchen III',   '🍣', 'math-y10-part-a-algebra-kitchen.html'],
      [211, 220, 'Graphs & Trig Kitchen', '🍱', 'math-y10-part-b-graphs-trig-kitchen.html'],
      [221, 230, 'Shape & Data III',      '🥩', 'math-y10-part-c-shape-data-kitchen-3.html']]]
  ];
  function mathPage() {
    var st = J('math-complete-state'), lp = (st && st.levelProgress) || {};
    var done = function (i) { return (lp[i] || 0) >= 10; };
    // Same lock rule as the hub: Y10 A opens after level 130, B after 210, C after 220.
    var y10a = done(130), y10b = y10a && done(210), y10c = y10b && done(220);
    var sections = MATH_SEASONS.map(function (s) {
      return {
        title: s[0],
        courses: s[1].map(function (p) {
          var d = 0; for (var i = p[0]; i <= p[1]; i++) if (done(i)) d++;
          var locked = (p[0] === 201 && !y10a) || (p[0] === 211 && !y10b) || (p[0] === 221 && !y10c);
          return course('math-' + p[0], p[2], p[3], d, p[1] - p[0] + 1, true, p[4], { locked: locked, sub: 'Levels ' + p[0] + '–' + p[1] });
        })
      };
    });
    return { id: 'math', short: 'Math', title: 'Math Kitchen Ninja', e: '🔪', href: 'math-part1-foundations.html', sections: sections };
  }

  /* ───────── Math Exam Lab (published by the app) ───────── */
  function publishedPage(id, title, e, href, key, emptyNote, short) {
    var p = J(key), sections = (p && p.sections) || [];
    return { id: id, short: short || title, title: title, e: e, href: href, note: sections.length ? '' : emptyNote,
      sections: sections.map(function (s) {
        return { title: s.title, courses: (s.courses || []).map(function (c) {
          return course(c.id, c.t, c.e || '🍽️', c.d || 0, c.n || 1, false, href, { sub: c.sub });
        }) };
      }) };
  }

  /* ───────── Thai Reading Survival: one dish per mission / tool ───────── */
  function thaiReadingPage() {
    var st = J('thai-reading-state'), dn = (st && st.done) || {};
    var yes = function (keys) { return keys.filter(function (k) { return dn[k]; }).length; };
    var st2 = J('thai-reading-state-y8t2'), dn2 = (st2 && st2.done) || {};
    var yes2 = function (keys) { return keys.filter(function (k) { return dn2[k]; }).length; };
    var h = 'thai-reading-y8-t1.html';
    return { id: 'thai-reading', short: 'Reading', title: 'Thai Reading Survival', e: '📖', href: h, sections: [{ title: 'Year 8 · Term 1', courses: [
      course('tr-science', 'Science Missions', '🥗', yes(['1','2','3','4','5','6','7','8','9']), 9, true, h, { sub: 'Mission 001–009' }),
      course('tr-grammar', 'Grammar Kitchen',  '🍲', yes(['grammar0','grammar','grammar15','grammar2','decoder']), 5, true, h, { sub: 'Word types · sentences · chunks' }),
      course('tr-survival','Survival Tiers',   '🍱', yes(['ps1','ps2','ps3','ps4','ps5','ps6','ps7','ps8']), 8, true, h, { sub: 'Exam passages' }),
      course('tr-skills',  'Reading Skills',   '🍰', yes(['visual','speed','strategy']), 3, true, h, { sub: 'Visual · speed · strategy' })
    ] }, { title: 'Year 8 · Term 2', courses: [
      course('tr-tales', 'Folk Tale Missions', '🐉', yes2(['1','2','3','4']), 4, true, 'thai-reading-y8-t2.html', { sub: 'Practice tales (more to come)' })
    ] }] };
  }

  /* ───────── Thai Read & Write Survival: one plate per tile; the plate is the dish ───────── */
  function thaiRWPage() {
    var st = J('thai-rw-state') || {}, h = 'thai-readwrite-y8-t1.html', r = st.r || {};
    var P = function (id, t, e, d, n, sub) { return course(id, t, e, d, n, false, h, { sub: sub }); };
    return { id: 'thai-rw', short: 'Read&Write', title: 'Thai Read & Write', e: '✍️', href: h, sections: [
      { title: 'World 1 · Letter & Word Lab', courses: [
        P('rw-l1', 'Look-Alike Letters', '🔤', cnt(st.letters), 12),
        P('rw-l2', 'Confusing Vowels',   '🧩', cnt(st.vowels), 10),
        P('rw-l3', 'Hard Word Memory',   '🧠', cnt(st.hardWords), 30)] },
      { title: 'World 2 · Reading Aloud', courses: [
        P('rw-r1', 'R1 Words',          '🥄', cnt(r.r1), 8),
        P('rw-r2', 'R2 Phrases',        '🥢', cnt(r.r2), 6),
        P('rw-r3', 'R3 Sentences',      '🍜', cnt(r.r3), 5),
        P('rw-r4', 'R4 Prose Passages', '📖', cnt(r.r4), 3)] },
      { title: 'World 4 · Sentence Builder', courses: [
        P('rw-s1', 'S1 Arrange',            '🧩', cnt(st.s1), 5),
        P('rw-s2', 'S2 Sentence Expansion', '🌱', cnt(st.s2), 5),
        P('rw-sp', 'Sentence Pattern Cards','🃏', cnt(st.patterns), 6)] },
      { title: 'World 5 · Writing Ladder', courses: [
        P('rw-w1', 'W1 Fill the Blank',    '😊', cnt(st.w1), 5),
        P('rw-w2', 'W2 Sentence Starters', '✍️', cnt(st.w2), 3),
        P('rw-w3', 'W3 3-Sentence Paragraph','📄', cnt(st.w3), 3),
        P('rw-w4', 'W4 Paragraph Builder', '🧱', cnt(st.w4), 2),
        P('rw-w5', 'W5 Essay / Genre',     '📝', cnt(st.w5), 4)] }
    ] };
  }

  /* ───────── Thai writing and literature: small apps, one plate each, every part is a dish ───────── */
  function thaiWritingPage() {
    var rw = J('thai-rw-state') || {}, lit = J('thaiKitchenState_v1') || {}, ak = J('thai-writing-lab-state') || {};
    var litDone = Array.isArray(lit.done) ? lit.done.filter(Boolean).length : 0;
    var lit2 = J('thaiKitchenState_v1_y8t2') || {};
    var lit2Done = Array.isArray(lit2.done) ? lit2.done.filter(Boolean).length : 0;
    return { id: 'thai-writing', short: 'Writing', title: 'Thai Writing & Literature', e: '🇹🇭', href: 'thai-writing-lab.html', sections: [{ title: 'Year 8 · Term 1 and any term', courses: [
      course('wt', 'Writing Types',  '📚', cnt(rw.writingTypes), 10, true, 'thai-writing-types-y8-t1.html', { sub: '10 kinds of writing' }),
      course('ak', 'Answer Kitchen', '🍽️', cnt(ak.done), 18, true, 'thai-writing-lab.html', { sub: 'Exam answers to print' }),
      course('lit', 'Literature',    '🎭', litDone, 4, true, 'thai-literature-y8-t1.html', { sub: '4 classic texts' })
    ] }, { title: 'Year 8 · Term 2', courses: [
      course('rw2', 'Read & Write T2', '📖', cnt(((J('thai-rw-state-y8t2') || {}).done)), 14, true, 'thai-readwrite-y8-t2.html', { sub: 'Reading skills · opinion writing' }),
      course('wt2', 'Writing Types T2', '📝', cnt((J('thai-wt-state-y8t2') || {}).writingTypes), 3, true, 'thai-writing-types-y8-t2.html', { sub: 'Analyse · summarise · name the type' }),
      course('lit2', 'Literature T2', '🎭', lit2Done, 7, true, 'thai-literature-y8-t2.html', { sub: 'Midterm 2 + Final 5 texts' })
    ] }] };
  }

  /* ───────── Compute everything ───────── */
  function compute() {
    var pages = [
      mathPage(),
      publishedPage('examlab', 'Math Exam Lab', '🧪', 'math-exam-lab.html', 'kn-dishes-examlab', 'Open Math Exam Lab once and its plates appear here.', 'Exam Lab'),
      thaiReadingPage(),
      thaiRWPage(),
      thaiWritingPage(),
      publishedPage('chinese', 'Chinese Kitchen', '🥟', 'chinese-kitchen.html', 'kn-dishes-chinese', 'Open Chinese Kitchen once and its plates appear here.', 'Chinese')
    ];
    var served = 0, total = 0;
    pages.forEach(function (p) {
      p.served = 0; p.total = 0;
      p.sections.forEach(function (s) { s.courses.forEach(function (c) {
        c.served = c.each ? c.d : (c.n > 0 && c.d >= c.n ? 1 : 0);
        c.dishes = c.each ? c.n : 1;
        c.pct = c.n ? Math.round(100 * c.d / c.n) : 0;
        p.served += c.served; p.total += c.dishes;
      }); });
      served += p.served; total += p.total;
    });
    return { pages: pages, served: served, total: total, rank: rankFor(served) };
  }

  function rankFor(served) {
    var i = 0; for (var k = 0; k < RANKS.length; k++) if (served >= RANKS[k].min) i = k;
    var cur = RANKS[i], next = RANKS[i + 1] || null;
    return { idx: i, name: cur.n, e: cur.e, min: cur.min, next: next, toNext: next ? next.min - served : 0,
             pct: next ? Math.round(100 * (served - cur.min) / (next.min - cur.min)) : 100 };
  }

  // "Keep cooking": today's pick. Only apps that still have an open plate take part.
  // The app rotates by day (so there is variety) but never changes during the day.
  // Inside the chosen app: the plate he has started (most filled first), else the first open plate.
  function nextUp(D, seed) {
    var open = [];
    D.pages.forEach(function (p) {
      var started = null, first = null;
      p.sections.forEach(function (s) { s.courses.forEach(function (c) {
        if (c.locked || c.pct >= 100) return;
        c.__page = p;
        if (c.pct > 0 && (!started || c.pct > started.pct)) started = c;
        if (!first) first = c;
      }); });
      if (started || first) open.push(started || first);
    });
    if (!open.length) return null;
    if (seed == null) { var n = new Date(); seed = Math.floor((n.getTime() - n.getTimezoneOffset() * 60000) / 86400000); }
    return open[((seed % open.length) + open.length) % open.length];
  }

  w.KN_DISHES = { compute: compute, rankFor: rankFor, nextUp: nextUp, RANKS: RANKS };
})(window);

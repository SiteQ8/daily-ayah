// The days the count needs for the whole Quran: a line for each year, a dot for each day and its verse. The two sentences above it
// are questions: when does a surah come, and which verse comes on a day.
(() => {
  'use strict';
  const ar = document.documentElement.lang === 'ar', $ = s => document.querySelector(s), box = $('#years'), DAY = 864e5, ZERO = Date.UTC(2024, 0, 1);
  const LEN = box.dataset.lengths.split(',').map(Number), NAME = box.dataset.names.split('|'), FROM = [], ALL = LEN.reduce((a, n) => (FROM.push(a), a + n), 0);
  const now = new Date(), today = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - ZERO) / DAY);
  const START = Math.max(0, Math.floor(today / ALL)) * ALL, END = START + ALL - 1;            // the count that is running now
  const words = new Intl.DateTimeFormat(ar ? 'ar-KW-u-ca-gregory-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const date = i => words.format(ZERO + i * DAY), iso = i => new Date(ZERO + i * DAY).toISOString().slice(0, 10), year = i => new Date(ZERO + i * DAY).getUTCFullYear();
  const surah = i => { let k = 0; while (k < 113 && FROM[k + 1] <= i - START) k++; return k; };
  const verse = i => i - START - FROM[surah(i)] + 1;
  let picked = 17, day = Math.min(Math.max(today, START), END);

  // the two sentences
  const say = {
    when(k) {
      const a = START + FROM[k], b = a + LEN[k] - 1, past = b < today, next = a > today;
      return ar ? (next ? 'تبدأ يوم ' : 'بدأت يوم ') + date(a) + (past ? ' وانتهت يوم ' : ' وتنتهي يوم ') + date(b) + '.' : (next ? 'begins on ' : 'began on ') + date(a) + (past ? ' and ended on ' : ' and ends on ') + date(b) + '.';
    },
    which: i => ar ? 'هي الآية ' + verse(i) + ' من سورة ' + NAME[surah(i)] + '.' : 'is verse ' + verse(i) + ' of ' + NAME[surah(i)] + '.',
    out: () => ar ? 'اختر يوما بين ' + date(START) + ' و' + date(END) + '.' : 'Choose a day between ' + date(START) + ' and ' + date(END) + '.',
    short: i => ar ? 'سورة ' + NAME[surah(i)] + '، الآية ' + verse(i) : NAME[surah(i)] + ', verse ' + verse(i),
  };
  const list = $('#surah'), when = $('#day');
  NAME.forEach((n, k) => list.add(new Option(ar ? n : 'Surah ' + n, k, k === picked, k === picked)));
  when.min = iso(START); when.max = iso(END); when.value = iso(day);

  // the drawing: from edge to edge a year is a line, and on a narrow screen it is a column, so that all of it stays in one look
  const svg = (n, a, t) => { const x = document.createElementNS('http://www.w3.org/2000/svg', n); for (const k in a) x.setAttribute(k, a[k]); if (t) x.textContent = t; return x; };
  const pen = document.createElement('canvas').getContext('2d'), Y0 = year(START), ROWS = year(END) - Y0 + 1;
  let g, wide, root, chosen, mark, tip;
  const place = i => {
    const y = year(i), row = y - Y0, d = Math.round((ZERO + i * DAY - Date.UTC(y, 0, 1)) / DAY); const at = wide ? [g.lead + d * g.step, g.top + row * g.gap] : [(row + .5) * g.gap, g.top + d * g.step];
    return [ar ? g.W - at[0] : at[0], at[1]];
  };
  // the dots of some days, in one stroke for each year they lie in
  function dots(a, b, r, name) {
    let d = ''; for (let i = a; i <= b;) { const last = Math.min(b, Math.round((Date.UTC(year(i) + 1, 0, 1) - ZERO) / DAY) - 1), p = place(i), q = place(last), more = .02 * (wide && ar ? -1 : 1); d += 'M' + p.map(n => n.toFixed(2)).join(' ') + (wide ? 'H' + (q[0] + more).toFixed(2) : 'V' + (q[1] + .02).toFixed(2)); i = last + 1; }
    return svg('path', { d, class: name, 'stroke-width': (2 * r).toFixed(2), 'stroke-dasharray': '0 ' + g.step.toFixed(4) });
  }
  function draw() {
    const W = box.clientWidth; wide = W >= 640;
    g = wide ? { W, lead: 64, top: 34, gap: W > 1000 ? 47 : 44, step: (W - 64 - 8) / 366, size: W > 1000 ? 16 : 15 } : { W, top: 40, gap: W / ROWS, step: Math.max(1.75, Math.min(2.2, (innerHeight - 150) / 366)), size: 15 };
    g.r = Math.min(1.25, g.step * .36); g.H = wide ? g.top + (ROWS - 1) * g.gap + 26 : g.top + 366 * g.step + 14;
    root = svg('svg', { width: W, height: g.H.toFixed(1), viewBox: '0 0 ' + W + ' ' + g.H.toFixed(1), 'aria-hidden': 'true' });
    if (today > START) root.append(dots(START, Math.min(today - 1, END), g.r, 'past')); if (today < END) root.append(dots(today + 1, END, g.r, 'next'));
    FROM.forEach(f => { const i = START + f, [x, y] = place(i); root.append(svg('circle', { cx: x.toFixed(2), cy: y.toFixed(2), r: (g.r * 2.1).toFixed(2), class: i < today ? 'past' : 'next' })); });
    chosen = svg('g', {}); root.append(chosen);
    pen.font = '400 ' + g.size + 'px Alyamama';
    if (wide) for (let row = 0; row < ROWS; row++) {
      const a = Math.max(START, Math.round((Date.UTC(Y0 + row, 0, 1) - ZERO) / DAY)), b = Math.min(END, Math.round((Date.UTC(Y0 + row + 1, 0, 1) - ZERO) / DAY) - 1), y = g.top + row * g.gap;
      root.append(svg('text', { x: ar ? W : 0, y: y + 6, class: 'year' }, String(Y0 + row)));
      // a name is written where there is room for it. A short one may lean over the next surah when that one is long enough to keep its own name
      const seg = []; for (let i = a; i <= b;) { const k = surah(i), end = Math.min(b, START + FROM[k] + LEN[k] - 1); seg.push({ i, k, long: (end - i + 1) * g.step, need: pen.measureText(NAME[k]).width + 10 }); i = end + 1; }
      let free = 0, at = 0; seg.forEach((s, j) => {
        const from = Math.max(at, free), lean = from - at, room = at + s.long - from, next = seg[j + 1]; const most = !row && j < 2 ? 64 : 38, fits = lean <= most && (s.need <= room || (next && lean === 0 && s.need - s.long <= most && s.need - s.long + next.need <= next.long) || (!next && row === ROWS - 1));
        if (fits) { const [x] = place(s.i); root.append(svg('text', { x: (x + (ar ? 2 - lean : lean - 2)).toFixed(1), y: y - 11, class: (s.i < today ? 'past' : 'next') + (s.i === START + FROM[s.k] ? '' : ' on'), 'data-k': s.k, 'font-size': g.size }, NAME[s.k])); free = from + s.need; }
        at += s.long;
      });
    } else for (let row = 0; row < ROWS; row += 4) root.append(svg('text', { x: ((ar ? ROWS - row - .5 : row + .5) * g.gap).toFixed(1), y: 20, class: 'year', 'text-anchor': 'middle' }, String(Y0 + row)));
    mark = svg('circle', { r: 6.5, class: 'mark' }); const [tx, ty] = place(Math.min(Math.max(today, START), END)); root.append(mark, svg('circle', { cx: tx.toFixed(2), cy: ty.toFixed(2), r: wide ? 7 : 5.5, class: 'today' }));
    box.replaceChildren(root, tip); show();
  }
  function show() {
    const k = picked, a = START + FROM[k]; chosen.replaceChildren(dots(a, a + LEN[k] - 1, g.step * (wide ? .43 : .6), 'chosen'));
    root.querySelectorAll('text[data-k]').forEach(t => t.classList.toggle('chosen', +t.dataset.k === k));
    const [x, y] = place(day); mark.setAttribute('cx', x); mark.setAttribute('cy', y); mark.setAttribute('visibility', day === today ? 'hidden' : 'visible');
    $('#when').textContent = say.when(k); $('#which').textContent = say.which(day);
  }
  // the day under the pointer
  function near(e) {
    const r = box.getBoundingClientRect(), x = ar ? r.right - e.clientX : e.clientX - r.left, y = e.clientY - r.top; const row = Math.max(0, Math.min(ROWS - 1, Math.round(wide ? (y - g.top) / g.gap : x / g.gap - .5))), d = Math.round((wide ? x - g.lead : y - g.top) / g.step);
    const a = Math.round((Date.UTC(Y0 + row, 0, 1) - ZERO) / DAY), n = Math.round((Date.UTC(Y0 + row + 1, 0, 1) - Date.UTC(Y0 + row, 0, 1)) / DAY); return Math.max(START, Math.min(END, a + Math.max(0, Math.min(n - 1, d))));
  }
  function point(i) {
    const [x, y] = place(i); tip.replaceChildren(date(i), document.createElement('br'), say.short(i)); tip.hidden = false; const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(0, Math.min(g.W - w, x - w / 2)) + 'px'; tip.style.top = (y - h - 14 < -30 ? y + 16 : y - h - 14) + 'px';
  }
  tip = document.createElement('p'); tip.className = 'tip'; tip.hidden = true;
  box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') point(near(e)); });
  box.addEventListener('pointerleave', () => { tip.hidden = true; });
  box.addEventListener('click', e => { day = near(e); when.value = iso(day); picked = surah(day); list.value = picked; show(); point(day); });
  list.addEventListener('change', () => { picked = +list.value; show(); });
  when.addEventListener('input', () => { const i = Math.round((Date.parse(when.value + 'T00:00:00Z') - ZERO) / DAY); if (i >= START && i <= END) { day = i; show(); } else $('#which').textContent = say.out(); });
  let width = 0; const fit = () => { if (box.clientWidth !== width) { width = box.clientWidth; draw(); } };
  $('.find').hidden = false; fit(); addEventListener('resize', fit); if (document.fonts) document.fonts.load('400 16px Alyamama', NAME[0]).then(draw);
})();

/* Radium Builder engine for the demo: prices, defaults, compatibility and estimates from the live builder's data (builder-data.js).
   Fixes from the BLD critique: card specs come from the builder defaults; every option shows +$ or -$ against the current choice;
   a processor that needs a new board and memory shows the true net price (the swap is priced in, never a surprise drop);
   graphics cards grouped by resolution with estimated fps; ship date and warranty next to the total. */
(function () {
  var R = window.RB_DATA, X = window.RBX = { R: R };
  var STEP_ORDER = ['gpu', 'cpu', 'ram', 'ssd', 'cooler', 'psu', 'fans', 'os', 'ssd2', 'mb', 'cables'];
  var NAMES = { gpu: 'Graphics card', cpu: 'Processor', mb: 'Motherboard', ram: 'Memory', ssd: 'Storage', ssd2: 'Second drive', psu: 'Power supply', cooler: 'Cooler', fans: 'Fans', os: 'Windows', cables: 'Sleeved cables' };
  X.NAMES = NAMES;

  X.part = function (i) {
    var p = R.P[i] || ['Unknown part'], im = p[1] || '';
    if (im.charAt(0) === '~') { var m = im.match(/^~(\d+)~(.*)$/); im = R.K[+m[1]] + m[2]; }
    return { i: i, name: p[0], img: im ? R.cdn + im + '?width=160' : '', a: R.A[i] || {} };
  };
  X.base = function (h) { for (var i = 0; i < R.B.length; i++) if (R.B[i].h === h) return R.B[i]; return null; };
  X.bases = R.B;
  X.photo = function (b, w) { return R.cdn + b.ph + '?width=' + (w || 600); };
  X.steps = function (b) {
    var by = {}; b.s.forEach(function (s) { by[s[0]] = { k: s[0], label: NAMES[s[0]] || s[1], req: s[2] || s[0] === 'gpu', def: s[3], opts: s[4] }; });
    return STEP_ORDER.filter(function (k) { return by[k]; }).map(function (k) { return by[k]; });
  };
  X.step = function (b, k) { return X.steps(b).filter(function (s) { return s.k === k; })[0]; };
  X.cents = function (b, k, idx) { if (idx < 0) return 0; var s = X.step(b, k); for (var i = 0; i < s.opts.length; i++) if (s.opts[i][0] === idx) return s.opts[i][1]; return 0; };
  X.defaults = function (b) { var sel = {}; X.steps(b).forEach(function (s) { sel[s.k] = s.def; }); return sel; };
  X.total = function (b, sel, extra) {
    var t = b.bp + b.cp; Object.keys(sel).forEach(function (k) { t += X.cents(b, k, sel[k]); });
    return t + (extra || 0);
  };
  X.money = function (cents) { return '$' + Math.round(cents / 100).toLocaleString('en-AU'); };
  X.delta = function (cents) { var d = Math.round(cents / 100); return d === 0 ? '+$0' : (d > 0 ? '+$' : '−$') + Math.abs(d).toLocaleString('en-AU'); };

  /* compatibility: processor socket and memory type must match the board; memory type must match */
  function fits(k, idx, sel) {
    var a = X.part(idx).a;
    if (k === 'mb') { var c = X.part(sel.cpu).a; return (!c.so || a.so === c.so) && (!c.mem || !a.mem || a.mem === c.mem); }
    if (k === 'ram') { var mb = X.part(sel.mb).a; return !mb.mem || !a.mem || a.mem === mb.mem; }
    return true;
  }
  X.fits = fits;
  function gb(name) { var m = name.match(/(\d+)GB/); return m ? +m[1] : 0; }
  /* choosing a processor: keep the board and memory when they fit, otherwise the cheapest fitting board and memory of the same size */
  X.withCpu = function (b, sel, cpu) {
    var n = {}; for (var k in sel) n[k] = sel[k];
    n.cpu = cpu;
    var swapped = [];
    if (!fits('mb', n.mb, n)) {
      var mbs = X.step(b, 'mb').opts.filter(function (o) { return fits('mb', o[0], n); }).sort(function (x, y) { return x[1] - y[1]; });
      if (mbs.length) { n.mb = mbs[0][0]; swapped.push('mb'); }
    }
    if (!fits('ram', n.ram, n)) {
      var want = gb(X.part(sel.ram).name);
      var rams = X.step(b, 'ram').opts.filter(function (o) { return fits('ram', o[0], n); }).sort(function (x, y) { return x[1] - y[1]; });
      var same = rams.filter(function (o) { return gb(X.part(o[0]).name) === want; });
      var pick = (same[0] || rams[0]); if (pick) { n.ram = pick[0]; swapped.push('ram'); }
    }
    return { sel: n, swapped: swapped };
  };

  /* graphics cards: resolution tier and estimated fps from a Radium build with the same card */
  X.gpuInfo = function (idx) {
    var g = R.G[idx] || [1080, null], ref = g[1] && window.RD && window.RD.find(g[1]);
    return { tier: g[0], fps: ref && ref.fps ? ref.fps : null, ref: ref };
  };
  X.tierName = { 1080: '1080p', 1440: '1440p', 2160: '4K' };
  X.short = function (k, idx) {
    if (idx < 0) return 'None';
    var n = X.part(idx).name;
    if (k === 'gpu') {
      var model = (n.match(/\d{4}/) || [''])[0], suf = (n.match(/\d{4}\s?(Ti|TI|XT|GRE)/) || [])[1], mem = (n.match(/(\d+)GB/) || [])[1];
      return (/RTX/.test(n) ? 'RTX ' : 'RX ') + model + (suf ? ' ' + (suf.toUpperCase() === 'TI' ? 'Ti' : suf) : '') + (mem ? ' ' + mem + 'GB' : '');
    }
    if (k === 'cpu') return n.replace(/^(AMD|Intel)\s/, '').replace('Core Ultra ', 'Core Ultra ').replace(' Processor', '');
    if (k === 'ram') { var r = n.match(/(DDR\d)\s-\s(\d+GB)/); return r ? r[2].replace('GB', ' GB') + ' ' + r[1] : n; }
    if (k === 'ssd' || k === 'ssd2') { var s = n.match(/^(\d+(?:TB|GB))/); return s ? s[1].replace(/(\d)(TB|GB)/, '$1 $2') + ' SSD' : n; }
    if (k === 'os') return /Pro/.test(n) ? 'Windows 11 Pro' : 'Windows 11 Home';
    if (k === 'psu') return n.split(' ')[0] + ' ' + (n.match(/80\+\s?\w+/i) || [''])[0];
    return n.replace(/\s-\s(Black|White)$/i, '');
  };
  X.spec = function (b, sel) { return [X.short('gpu', sel.gpu), X.short('cpu', sel.cpu), X.short('ram', sel.ram), X.short('ssd', sel.ssd)].join(', '); };
  /* editorial picks, not sales data */
  X.recommended = function (b, k, sel) {
    var s = X.step(b, k); if (!s) return -1;
    var opts = s.opts.filter(function (o) { return fits(k, o[0], sel); });
    if (k === 'gpu') { var g = opts.filter(function (o) { return (R.G[o[0]] || [0])[0] === 1440; }).sort(function (x, y) { return x[1] - y[1]; }); return g.length ? g[0][0] : -1; }
    if (k === 'ram') { var r = opts.filter(function (o) { return gb(X.part(o[0]).name) === 32; }).sort(function (x, y) { return x[1] - y[1]; }); return r.length ? r[0][0] : -1; }
    if (k === 'ssd') { var want = /^512GB/.test(X.part(s.def).name) ? '1TB' : '2TB'; var d = opts.filter(function (o) { return X.part(o[0]).name.indexOf(want) === 0; }).sort(function (x, y) { return x[1] - y[1]; }); return d.length ? d[0][0] : -1; }
    if (k === 'os') { var w = opts.filter(function (o) { return !/Pro/.test(X.part(o[0]).name); }); return w.length ? w[0][0] : -1; }
    if (k === 'cpu') { var c = opts.filter(function (o) { return /7800X3D/.test(X.part(o[0]).name); }); return c.length ? c[0][0] : -1; }
    return -1;
  };

  /* custom builds: usually 10 to 15 business days (true lead time) */
  X.ship = function () {
    var d = new Date(), n = 15; while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; }
    return 'Usually ships by ' + ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()] + ' ' + d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
  };

  /* shareable build in the URL: base + k.idx pairs */
  X.encode = function (sel, extra) { return Object.keys(sel).map(function (k) { return k + '.' + sel[k]; }).concat(extra || []).join('_'); };
  X.decode = function (b, str) {
    var sel = X.defaults(b), ex = {};
    (str || '').split('_').forEach(function (p) { var kv = p.split('.'); if (kv.length !== 2) return; if (sel.hasOwnProperty(kv[0])) sel[kv[0]] = +kv[1]; else ex[kv[0]] = kv[1]; });
    return { sel: sel, ex: ex };
  };
})();

/* Radium demo (Starforge look): shared header with promo bar and PCs mega-menu, footer, menu, search, cart drawer,
   sales mode, family cards with tier switching, collection cards, swipers, helpers.
   Cart persists in localStorage ("rd-starforge-cart"). Sales mode in localStorage ("rd-sale": "1" or "0"). Nothing is sent anywhere. */
(function () {
  var D = window.RD_DATA, RD = window.RD = { D: D };
  var doc = document, root = doc.documentElement;

  /* ---------- helpers ---------- */
  RD.$ = function (s, el) { return (el || doc).querySelector(s); };
  RD.$$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  RD.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  RD.fmt = function (n) { var c = Math.round(n * 100) / 100; return '$' + c.toLocaleString('en-AU', c % 1 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 }); };
  RD.q4 = function (n) { var q = Math.round(n * 25) / 100; return '$' + q.toLocaleString('en-AU', { minimumFractionDigits: q % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
  RD.ap = function (n) { return 'or 4 × ' + RD.q4(n) + ' with Afterpay'; };
  RD.S = ''; /* owner rule 30 Nov 2026: no "sample" labels anywhere */
  RD.SL = '';
  RD.icon = function (n, cls) { return '<svg class="' + (cls || 'ic') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  RD.param = function (k) { return new URLSearchParams(location.search).get(k); };
  RD.store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- products ---------- */
  RD.products = D.products;
  RD.gaming = D.products.filter(function (p) { return p.type !== 'w'; });
  RD.workstations = D.products.filter(function (p) { return p.type === 'w'; });
  RD.find = function (id) { for (var i = 0; i < D.products.length; i++) if (D.products[i].id === id) return D.products[i]; return null; };
  RD.url = function (p) { return 'pc.html?id=' + encodeURIComponent(p.id); };
  RD.specs = function (p) { return p.gpu.replace(/ \d+GB$/, '') + ', ' + p.cpu + ', ' + p.ram + ' GB'; };
  RD.resIdx = { 1080: 0, 1440: 1, 2160: 2 };
  RD.resName = { 1080: '1080p', 1440: '1440p', 2160: '4K' };
  /* family and tier from a product name: "Delta Core Black" -> Delta Black + Core */
  RD.split = function (p) {
    var m = p.name.match(/^(.*?)\s(Core|Prime|Elite|Ultra|Titan|Pro|Studio)(\sBlack)?$/);
    return m ? { fam: m[1] + (m[3] || ''), tier: m[2] } : { fam: p.name, tier: '' };
  };
  RD.gpuShort = function (p) { return p.gpu.replace(/ \d+GB$/, ''); };
  RD.gpuParts = function (p) {
    var s = RD.gpuShort(p), m;
    if ((m = s.match(/^RTX PRO (.+)$/))) return { k: 'RTX PRO', v: m[1].replace(' Blackwell', '') };
    if ((m = s.match(/^RTX (.+)$/))) return { k: 'GeForce RTX', v: m[1] };
    if ((m = s.match(/^RX (.+)$/))) return { k: 'Radeon RX', v: m[1] };
    return { k: 'Graphics', v: s };
  };
  RD.cpuParts = function (p) {
    var m = p.cpu.match(/^(Ryzen \d|Core Ultra \d|Core i\d)\s(.+)$/);
    return m ? { k: m[1], v: m[2] } : { k: 'Processor', v: p.cpu };
  };

  /* photo html: still object from data (f, p, z, o, alt) */
  RD.img = function (st, o) {
    o = o || {};
    var style = 'object-position:' + (st.p || '50% 50%') + (st.z ? ';transform:scale(' + st.z + ');transform-origin:' + (st.o || '50% 50%') : '');
    return '<img src="' + (st.u || 'img/' + st.f) + '" alt="' + RD.esc(o.alt === undefined ? st.alt : o.alt) + '"' + (o.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" style="' + style + '">';
  };
  RD.runSm = function () { return ''; };
  RD.runLg = function () { return ''; };

  /* ---------- dispatch dates (like the live dispatch-dates snippet) ---------- */
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function addBiz(d, n) { d = new Date(d); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } return d; }
  function dstr(d, withMonth) { return DAYS[d.getDay()] + ' ' + d.getDate() + (withMonth === false ? '' : ' ' + MON[d.getMonth()]); }
  RD.ship = function (p) {
    var now = new Date(), a, b;
    if (p.ship === 'rts') { a = addBiz(now, now.getHours() < 12 && now.getDay() % 6 ? 1 : 2); return { rts: true, date: a, short: 'Usually out ' + dstr(a), range: 'Ready to ship, usually out ' + dstr(a) }; }
    a = addBiz(now, 5); b = addBiz(now, 8);
    return { rts: false, date: b, short: 'Usually ships by ' + dstr(b), range: 'Usually ships ' + dstr(a, a.getMonth() !== b.getMonth()) + ' to ' + dstr(b) };
  };

  /* ---------- sales mode ---------- */
  RD.sale = function () { var v = RD.store.get('rd-sale', null); return v === null ? D.campaign.on : v === 1; };
  RD.setSale = function (on) { RD.store.set('rd-sale', on ? 1 : 0); root.classList.toggle('sale', on); doc.dispatchEvent(new CustomEvent('rd:sale', { detail: on })); RD.renderCart(); syncSaleSwitch(); };

  /* ---------- pricing ---------- */
  RD.defaults = function (p) {
    var sel = { mem: p.ram, sto: p.sto, cool: 'stock', win: 'none', war: 3, theme: null, grill: null };
    if (p.type !== 'w' && RD.sale()) sel.grill = { d: 'logo', c: 'black', n: 3 };
    return sel;
  };
  RD.groups = function (p) {
    return [
      { k: 'mem', label: 'Memory', opts: D.memOpts(p) },
      { k: 'sto', label: 'Storage', opts: D.up.sto },
      { k: 'cool', label: 'Cooler', opts: D.up.cool },
      { k: 'win', label: 'Windows', opts: D.up.win },
      { k: 'war', label: 'Warranty', opts: D.up.war }
    ];
  };
  function optOf(g, val) { for (var i = 0; i < g.opts.length; i++) if (String(g.opts[i].v) === String(val)) return g.opts[i]; return g.opts[0]; }
  RD.grillPrice = function (g, p) {
    if (!g) return 0;
    var pk = D.grills.packs.filter(function (x) { return x.v === g.n; })[0] || D.grills.packs[0];
    if (p && p.type !== 'w' && RD.sale() && g.n === 3) return 0;
    return g.c === 'colour' ? pk.multi : pk.price;
  };
  RD.theme = function (id) { return D.themes.filter(function (t) { return t.id === id; })[0] || null; };
  RD.grillDesign = function (id) { return D.grills.designs.filter(function (d) { return d.id === id; })[0] || D.grills.designs[0]; };
  RD.price = function (p, sel) {
    var total = p.price, ups = [], adds = [];
    RD.groups(p).forEach(function (g) { var o = optOf(g, sel[g.k]); total += o.add; if (o.add) ups.push({ label: g.k === 'war' ? o.label + ' warranty' : g.k === 'sto' ? o.label + ' SSD' : g.k === 'mem' ? o.label + ' memory' : o.label, add: o.add }); });
    var t = sel.theme && RD.theme(sel.theme);
    if (t) { total += t.price; adds.push({ label: t.name + ' theme pack', add: t.price }); }
    if (sel.grill) {
      var gp = RD.grillPrice(sel.grill, p), gd = RD.grillDesign(sel.grill.d), col = gd.only || sel.grill.c;
      total += gp; adds.push({ label: 'Fan grills, ' + gd.name + ', ' + (col === 'colour' ? 'multicolour' : col) + ', ' + sel.grill.n + '-pack', add: gp, free: gp === 0 });
    }
    return { total: total, ups: ups, adds: adds };
  };

  /* ---------- cart ---------- */
  var cart = RD.store.get('rd-starforge-cart', []);
  RD.gearItem = function (id) { for (var i = 0; i < D.gear.length; i++) if (D.gear[i].id === id) return D.gear[i]; return null; };
  RD.gearImg = function (g, w) { return D.cdn + g.img + '?width=' + (w || 400); };
  function valid(l) { return l && (l.cb ? true : l.pid ? RD.find(l.pid) : RD.gearItem(l.gid)); }
  cart = cart.filter(valid);
  function lineTotal(l) { if (l.cb) return l.cb.total / 100; if (l.gid) return RD.gearItem(l.gid).price * (l.qty || 1); return RD.price(RD.find(l.pid), l.sel).total; }
  function save() { RD.store.set('rd-starforge-cart', cart); RD.renderCart(); }
  RD.cart = {
    lines: function () { return cart; },
    get: function (id) { return cart.filter(function (l) { return l.id === id; })[0] || null; },
    add: function (pid, sel) { var l = { id: 'l' + Date.now().toString(36), pid: pid, sel: sel }; cart.push(l); save(); return l; },
    addCustom: function (cb, id) {
      if (id) { var ex = cart.filter(function (x) { return x.id === id; })[0]; if (ex) { ex.cb = cb; save(); return ex; } }
      var l = { id: 'l' + Date.now().toString(36), cb: cb }; cart.push(l); save(); return l;
    },
    addGear: function (gid, size) {
      var l = cart.filter(function (x) { return x.gid === gid && (x.size || '') === (size || ''); })[0];
      if (l) l.qty = (l.qty || 1) + 1; else { l = { id: 'l' + Date.now().toString(36), gid: gid, size: size || '', qty: 1 }; cart.push(l); }
      save(); return l;
    },
    update: function (id, sel) { cart.forEach(function (l) { if (l.id === id) l.sel = sel; }); save(); },
    remove: function (id) { cart = cart.filter(function (l) { return l.id !== id; }); save(); },
    count: function () { return cart.length; },
    total: function () { return cart.reduce(function (s, l) { return s + lineTotal(l); }, 0); }
  };

  /* ---------- families: Core / Prime / Elite / Ultra (Titan) tiers ---------- */
  var FAMS = [['talos', 'Talos', /^Talos /, 1], ['apex', 'APEX', /^APEX /, 1], ['redemption', 'Redemption', /^Redemption /, 1], ['omen', 'OMEN', /^OMEN /, 0], ['delta', 'Delta Black', /^Delta /, 1]];
  RD.families = FAMS.map(function (f) {
    return { id: f[0], name: f[1], def: f[3], tiers: RD.gaming.filter(function (p) { return f[2].test(p.name); }).sort(function (a, b) { return a.price - b.price; }) };
  });
  RD.famOf = function (p) { for (var i = 0; i < RD.families.length; i++) if (RD.families[i].tiers.indexOf(p) > -1) return RD.families[i]; return null; };
  RD.fam = function (id) { return RD.families.filter(function (f) { return f.id === id; })[0]; };
  RD.singles = RD.gaming.filter(function (p) { return !RD.famOf(p); }).sort(function (a, b) { return a.price - b.price; });
  RD.tierName = function (p) { return RD.split(p).tier || p.name; };
  RD.bestFor = function (p) { return 'Best for: ' + RD.resName[p.tier || 1440] + ' gaming'; };
  /* siblings for the product page: same family name (gaming families and workstation lines) */
  RD.siblings = function (p) {
    var f = RD.split(p).fam;
    return D.products.filter(function (q) { return RD.split(q).fam === f; }).sort(function (a, b) { return a.price - b.price; });
  };

  /* ---------- markup ---------- */
  var SPRITE = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
    '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/></symbol>' +
    '<symbol id="i-bag" viewBox="0 0 24 24"><path d="M3 4h2.2l2.1 11h10.9L20.5 7H6.4"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></symbol>' +
    '<symbol id="i-play" viewBox="0 0 12 12"><path d="M2 1.2v9.6L10.4 6Z"/></symbol>' +
    '<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></symbol>' +
    '<symbol id="i-chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></symbol>' +
    '<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>' +
    '<symbol id="i-gpu" viewBox="0 0 24 24"><rect x="2" y="6.5" width="20" height="11" rx="1.5"/><circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/><path d="M4 17.5v2.5"/></symbol>' +
    '<symbol id="i-cpu" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/></symbol>' +
    '<symbol id="i-ram" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="9" rx="1"/><path d="M6 10v3M10 10v3M14 10v3M18 10v3M4 16v3M20 16v3"/></symbol>' +
    '<symbol id="i-ssd" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="8" rx="1.5"/><circle cx="7" cy="12" r="1"/><path d="M11 12h7"/></symbol>' +
    '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></symbol>' +
    '<symbol id="i-shop" viewBox="0 0 24 24"><path d="M3 21V9.5L12 4l9 5.5V21"/><path d="M9 21v-6.5h6V21M3 21h18"/></symbol>' +
    '<symbol id="i-box" viewBox="0 0 24 24"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/></symbol>' +
    '<symbol id="i-card" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></symbol>' +
    '</svg>';
  var NAV = [
    ['gaming', 'gaming-pcs.html', 'Gaming PCs'],
    ['ws', 'workstations.html', 'Workstations'],
    ['build', 'custom-pc-builder-radium-pcs.html', 'Build your own'],
    ['deals', 'deals.html', 'Theme packs'],
    ['gear-kb', 'gear.html?cat=kb', 'Keyboards'],
    ['gear-mouse', 'gear.html?cat=mouse', 'Mice'],
    ['gear-mon', 'gear.html?cat=mon', 'Monitors'],
    ['gear-headset', 'gear.html?cat=headset', 'Headsets'],
    ['gear-laptop', 'gear.html?cat=laptop', 'Laptops'],
    ['gear-radium', 'gear.html?cat=radium', 'Radium-made']
  ];
  var here = doc.body.getAttribute('data-nav') || '';
  var MENU_IMG = { gaming: D.cdn + 'DSC07010.png?width=200', ws: D.cdn + 'Fractal_North_0502ccb2-bdc2-42d3-9944-07c1137b6505.png?width=200', build: 'img/itx-held.webp', deals: D.cdn + 'theme-pack-sakura.webp?width=200', 'gear-laptop': D.cdn + '2000_SAoelGE_4PUFmnG.webp?width=200', 'gear-mon': D.cdn + '1024_faSx9FG.png?width=200', 'gear-kb': D.cdn + 'NuPhyWH80NovaWhiteTopf5f5f5.jpg?width=200', 'gear-mouse': D.cdn + 'Keychron-G6-HE-UltraLight-Wireless-Mouse-Black-new.jpg?width=200', 'gear-headset': D.cdn + 'mchose-official-headphones-mchose-v9-series-wireless-gaming-headset-1242801647.jpg?width=200', 'gear-radium': D.cdn + '6_Radium_Logo_black.png?width=160' };
  var MENU_N = { gaming: RD.gaming.length, ws: RD.workstations.length };
  D.gearCats.forEach(function (c) { MENU_N['gear-' + c[0]] = D.gear.filter(function (g) { return g.cat === c[0]; }).length; });
  function cur(k) { return k === here || (k === 'gear' && /^gear/.test(here)) ? ' aria-current="page"' : ''; }
  function menuLinks() {
    return NAV.map(function (n) {
      return '<a href="' + n[1] + '"' + cur(n[0]) + '><span class="mi' + (/^gear-/.test(n[0]) ? ' lt' : '') + '"><img src="' + MENU_IMG[n[0]] + '" alt="" loading="lazy"></span><span class="ml">' + n[2] + '</span>' + (MENU_N[n[0]] ? '<span class="mn">' + MENU_N[n[0]] + '</span>' : '') + RD.icon('chev') + '</a>';
    }).join('');
  }
  var MARK = '<a class="mark" href="index.html"><img src="img/brand/radium-lockup-light-ink.png" alt="Radium home" width="78" height="30"></a>';
  /* mega-menu: families with thumbs, other PCs and workstations, theme packs, a ready-to-ship pick */
  var rts = RD.gaming.filter(function (p) { return p.ship === 'rts'; })[0];
  var WSL = [['Creator WS', 'video'], ['CADFORCE WS', 'cad'], ['Precision WS', 'ai']];
  var MEGA = '<div class="mega" id="mega"><div class="mi2">' +
    '<div><a class="top" href="gaming-pcs.html">Shop all ' + RD.gaming.length + ' gaming PCs ' + RD.icon('chev') + '</a><h3>Gaming PC families</h3><div class="fl">' + RD.families.map(function (f) {
      var p = f.tiers[f.def];
      return '<a href="' + RD.url(p) + '"><span class="th">' + RD.img(p.img, { alt: '' }) + '</span><span><small>From ' + RD.fmt(f.tiers[0].price) + '</small><b>' + RD.esc(f.name) + '</b></span></a>';
    }).join('') + '</div></div>' +
    '<div><h3>More gaming PCs</h3><div class="ll">' + RD.singles.map(function (p) { return '<a href="' + RD.url(p) + '">' + RD.esc(p.name) + ' <em>' + RD.fmt(p.price) + '</em></a>'; }).join('') + '</div>' +
    '<h3><a href="workstations.html">Workstations</a></h3><div class="ll">' + WSL.map(function (w) { return '<a href="workstations.html?use=' + w[1] + '">' + w[0] + '</a>'; }).join('') + '</div></div>' +
    '<div><h3><a href="deals.html">Theme packs</a></h3><div class="ll">' + D.themes.map(function (t) { return '<a href="pc.html?id=talos-prime&amp;theme=' + t.id + '#addons">' + t.name + ' <em>' + RD.fmt(t.price) + '</em></a>'; }).join('') +
    '<a href="gear.html?cat=radium">Fan grills <em>from ' + RD.fmt(D.grills.packs[0].price) + '</em></a></div>' +
    '<h3>Build</h3><div class="ll"><a href="custom-pc-builder-radium-pcs.html">Build your own</a><a href="quiz.html">Find my PC</a></div></div>' +
    '<div><h3>Ready to ship</h3><a class="pick" href="' + RD.url(rts) + '"><span class="still">' + RD.img(rts.img, { alt: '' }) + '</span><b>' + RD.esc(rts.name) + '</b><span>' + RD.fmt(rts.price) + '</span></a></div>' +
    '</div></div>';
  var DNAV = [['ws', 'workstations.html', 'Workstations'], ['build', 'custom-pc-builder-radium-pcs.html', 'Build your own'], ['deals', 'deals.html', 'Theme packs'], ['gear-kb', 'gear.html?cat=kb', 'Keyboards'], ['gear', 'gear.html', 'Gear']];
  var HEADER = '<a class="skip" href="#main">Skip to content</a><div class="hwrap">' +
    '<div class="promo"><div class="in"><p class="pt">' +
    '<span data-sale><b>Free fan grills</b> <span class="ps">3-pack with every gaming PC</span></span>' +
    '<span data-nosale><b>Ready to ship</b> <span class="ps">Usually out next business day</span></span>' +
    '<a class="pl" href="gaming-pcs.html">Shop PCs ' + RD.icon('chev', '') + '</a></p>' +
    '<nav class="util" aria-label="Support"><a href="help.html"' + (here === 'help' ? ' aria-current="page"' : '') + '>Help</a><a href="track-order.html">Track order</a><a href="contact.html">Contact</a></nav></div></div>' +
    '<header class="hdr" id="top"><div class="in"><div class="lft"><button class="ib menu-btn" type="button" data-open="menu" aria-label="Menu">' + RD.icon('menu') + '</button>' + MARK + '</div>' +
    '<nav class="nav" aria-label="Main"><button type="button" class="mg' + (here === 'gaming' ? ' cur' : '') + '" aria-expanded="false" aria-controls="mega">PCs ' + RD.icon('chev') + '</button>' +
    DNAV.map(function (n) { return '<a href="' + n[1] + '"' + (n[0] === here || (n[0] === 'gear' && /^gear/.test(here) && here !== 'gear-kb') ? ' aria-current="page"' : '') + '>' + n[2] + '</a>'; }).join('') + '</nav>' +
    '<div class="icons"><button class="ib" type="button" data-open="search" aria-label="Search">' + RD.icon('search') + '</button>' +
    '<button class="ib" type="button" data-open="cart" aria-label="Cart">' + RD.icon('bag') + '<span class="cnt" hidden>0</span></button></div>' +
    '</div>' + MEGA + '</header></div>' +
    '<nav class="cats2" aria-label="Categories"><div class="in2"><a href="gaming-pcs.html"' + cur('gaming') + '>PCs</a>' + NAV.slice(1).map(function (n) { return '<a href="' + n[1] + '"' + cur(n[0]) + '>' + n[2] + '</a>'; }).join('') + '</div></nav>';
  var FOOTER = '<footer class="ftr"><div class="wrap"><div class="cols">' +
    '<div>' + MARK + '</div>' +
    '<div><h2>Help</h2><nav aria-label="Help"><a href="help.html">Help centre</a><a href="track-order.html">Track order</a><a href="contact.html">Contact</a><a href="blog.html">Blog</a></nav></div>' +
    '<div><h2>Shop</h2><nav aria-label="Shop"><a href="gaming-pcs.html">Gaming PCs</a><a href="workstations.html">Workstations</a><a href="custom-pc-builder-radium-pcs.html">Build your own</a><a href="gear.html">Gear</a><a href="deals.html">Theme packs</a></nav></div>' +
    '<div><h2>Workshop</h2><p class="addr">207 Hyde St, Yarraville VIC 3013<br>Pick-up Mon to Fri, 9:30 am to 5:30 pm</p></div>' +
    '</div><div class="bot"><span>© Radium PCs 2026</span><span class="demo">Design preview, orders switched off</span></div></div></footer>';
  var SHEETS = '<div class="scrim" data-close></div>' +
    '<div class="sheet menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu"><div class="sheet-h">' + MARK + '<button class="ib" type="button" data-close aria-label="Close menu">' + RD.icon('close') + '</button></div>' +
    '<nav aria-label="Menu">' + menuLinks() + '</nav>' +
    '<div class="sub"><a href="gear.html">All gear</a><a href="help.html">Help</a><a href="track-order.html">Track order</a><a href="contact.html">Contact</a><a href="blog.html">Blog</a><p>207 Hyde St, Yarraville</p></div></div>' +
    '<div class="sheet search" id="search" role="dialog" aria-modal="true" aria-label="Search">' +
    '<form role="search" action="gaming-pcs.html"><label class="sr" for="q">Search PCs</label><input class="inp" id="q" name="q" type="search" placeholder="Search PCs, like RTX 5070 Ti" autocomplete="off">' +
    '<button class="ib" type="button" data-close aria-label="Close search">' + RD.icon('close') + '</button></form><div class="sres" aria-live="polite"></div></div>' +
    '<aside class="sheet drawer" id="cart" role="dialog" aria-modal="true" aria-label="Cart"><div class="sheet-h"><h2>Cart</h2><button class="ib" type="button" data-close aria-label="Close cart">' + RD.icon('close') + '</button></div>' +
    '<div class="dlines"></div><div class="dfoot"></div></aside><div class="toast" role="status" aria-live="polite"></div>';

  function mount(id, html) { var el = doc.getElementById(id); if (el) el.outerHTML = html; }
  doc.body.insertAdjacentHTML('afterbegin', SPRITE);
  mount('hdr', HEADER);
  mount('ftr', FOOTER);
  doc.body.insertAdjacentHTML('beforeend', SHEETS);

  /* ---------- mega-menu ---------- */
  var hdr = RD.$('.hdr'), mega = RD.$('#mega'), mgBtn = RD.$('.hdr .mg'), mgT;
  function mg(on) { clearTimeout(mgT); mega.classList.toggle('on', on); hdr.classList.toggle('mg-on', on); mgBtn.setAttribute('aria-expanded', on); }
  var mgHover = 0;
  mgBtn.addEventListener('click', function () { mg(Date.now() - mgHover < 700 || mgBtn.getAttribute('aria-expanded') !== 'true'); });
  mgBtn.addEventListener('mouseenter', function () { if (matchMedia('(hover:hover)').matches) { mgHover = Date.now(); mg(true); } });
  hdr.addEventListener('mouseleave', function () { mgT = setTimeout(function () { mg(false); }, 180); });
  hdr.addEventListener('mouseenter', function () { clearTimeout(mgT); });
  doc.addEventListener('click', function (e) { if (mega.classList.contains('on') && !e.target.closest('.hdr')) mg(false); });
  doc.addEventListener('focusin', function (e) { if (mega.classList.contains('on') && !e.target.closest('.hdr')) mg(false); });

  /* ---------- sheets ---------- */
  var scrim = RD.$('.scrim'), openSheet = null, lastFocus = null;
  RD.open = function (id) {
    if (openSheet) RD.close(true);
    mg(false);
    var el = doc.getElementById(id); if (!el) return;
    lastFocus = doc.activeElement; openSheet = el;
    el.classList.add('on'); scrim.classList.add('on'); doc.body.style.overflow = 'hidden';
    if (id === 'search') { searchRender(); setTimeout(function () { RD.$('#q').focus(); }, 60); }
    else setTimeout(function () { var f = el.querySelector('button,a,input'); f && f.focus(); }, 60);
  };
  RD.close = function (quiet) {
    if (!openSheet) return;
    openSheet.classList.remove('on'); scrim.classList.remove('on'); doc.body.style.overflow = '';
    openSheet = null; if (!quiet && lastFocus) lastFocus.focus();
  };
  RD.openCart = function () { RD.renderCart(); RD.open('cart'); };
  doc.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); o.getAttribute('data-open') === 'cart' ? RD.openCart() : RD.open(o.getAttribute('data-open')); return; }
    if (e.target.closest('[data-close]')) { e.preventDefault(); RD.close(); return; }
    if (e.target.closest('[data-sale-switch]')) { RD.setSale(!RD.sale()); RD.toast(RD.sale() ? 'Sales mode on' : 'Sales mode off'); }
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (mega.classList.contains('on')) { mg(false); mgBtn.focus(); } RD.close(); }
    if (e.key === 'Tab' && openSheet) {
      var f = RD.$$('a[href],button:not([disabled]),input,select,textarea', openSheet).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return; var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && doc.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  function onScroll() { hdr.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var toastT;
  RD.toast = function (msg, undo) {
    var t = RD.$('.toast'); t.innerHTML = '<span>' + RD.esc(msg) + '</span>' + (undo ? '<button type="button" class="undo">Undo</button>' : '');
    t.classList.toggle('top', !!openSheet); t.classList.add('on'); clearTimeout(toastT);
    if (undo) t.querySelector('.undo').onclick = function () { undo(); t.classList.remove('on'); };
    toastT = setTimeout(function () { t.classList.remove('on'); }, undo ? 5000 : 2600);
  };

  function syncSaleSwitch() {
    var on = RD.sale(); root.classList.toggle('sale', on);
    RD.$$('[data-sale-switch]').forEach(function (b) { b.setAttribute('aria-checked', on ? 'true' : 'false'); });
  }
  syncSaleSwitch();

  /* ---------- search ---------- */
  var PAGES = [
    { t: 'Theme packs and offers', u: 'deals.html', k: 'deals sale offer bundle fan grill theme pack ready to ship' },
    { t: 'Laptops', u: 'gear.html?cat=laptop', k: 'laptop laptops notebook gigabyte aero' },
    { t: 'Monitors', u: 'gear.html?cat=mon', k: 'monitor monitors screen display msi' },
    { t: 'Gear', u: 'gear.html', k: 'gear accessories peripherals keyboard mouse monitor headset fan grill cooler hoodie shirt merch' },
    { t: 'Custom PC builder', u: 'custom-pc-builder-radium-pcs.html', k: 'build your own custom pc builder configure configurator parts' },
    { t: 'Find my PC quiz', u: 'quiz.html', k: 'quiz find my pc what do you play' },
    { t: 'Workstations', u: 'workstations.html', k: 'workstation cad ai data video 3d quote business' },
    { t: 'How much fps do you need for 144 Hz?', u: 'help-fps-144hz.html', k: 'fps 144hz hz monitor refresh help guide' },
    { t: 'Help', u: 'help.html', k: 'help warranty shipping support faq knowledge' },
    { t: 'Track order', u: 'track-order.html', k: 'track order status delivery' },
    { t: 'Contact', u: 'contact.html', k: 'contact phone email address yarraville pickup' },
    { t: 'Blog', u: 'blog.html', k: 'blog build story video' }
  ];
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ''); }
  RD.search = function (q) {
    var toks = String(q).toLowerCase().split(/\s+/).map(norm).filter(Boolean);
    if (!toks.length) return { products: [], gear: [], pages: [] };
    var hit = function (h) { h = norm(h); return toks.every(function (t) { var t2 = t.replace(/^(rtx|rx|ryzen|core)/, ''); return h.indexOf(t) > -1 || (t2.length > 1 && h.indexOf(t2) > -1); }); };
    return {
      products: D.products.filter(function (p) { return hit(p.name + ' ' + p.gpu + ' ' + p.cpu + ' ' + p.ram + 'gb ' + (p.type === 'w' ? 'workstation ' + D.uses[p.use].name : 'gaming pc')); }),
      gear: D.gear.filter(function (g) { return hit(g.name + ' ' + g.brand + ' ' + g.cat); }),
      pages: PAGES.filter(function (g) { return hit(g.t + ' ' + g.k); })
    };
  };
  function searchRender() {
    var q = RD.$('#q').value.trim(), box = RD.$('.sres');
    if (!q) {
      box.innerHTML = '<div class="quick"><a class="chip" href="gaming-pcs.html?budget=lt2">Under $2,000</a><a class="chip" href="gaming-pcs.html?ship=rts">Ready to ship</a><a class="chip" href="gaming-pcs.html?screen=1440">1440p</a><a class="chip" href="workstations.html">Workstations</a></div>';
      return;
    }
    var r = RD.search(q), h = '';
    r.products.slice(0, 8).forEach(function (p) {
      h += '<a href="' + RD.url(p) + '"><span class="still">' + RD.img(p.img, { alt: '' }) + '</span><span><b>' + RD.esc(p.name) + '</b><span>' + RD.esc(RD.specs(p)) + '</span></span><em>' + RD.fmt(p.price) + '</em></a>';
    });
    r.gear.slice(0, Math.max(2, 8 - r.products.length)).forEach(function (g) {
      h += '<a href="gear.html#g-' + g.id + '"><span class="still gi"><img src="' + RD.gearImg(g, 160) + '" alt="" loading="lazy"></span><span><b>' + RD.esc(g.name) + '</b><span>' + RD.esc(g.brand) + '</span></span><em>' + RD.fmt(g.price) + '</em></a>';
    });
    r.pages.slice(0, 4).forEach(function (g) { h += '<a href="' + g.u + '" style="grid-template-columns:1fr"><b>' + RD.esc(g.t) + '</b></a>'; });
    box.innerHTML = h || '<p class="none">No match for "' + RD.esc(q) + '"</p>';
  }
  RD.$('#q').addEventListener('input', searchRender);

  /* ---------- cart drawer ---------- */
  RD.renderCart = function () {
    var n = cart.length;
    RD.$$('.cnt').forEach(function (c) { c.textContent = n; c.hidden = !n; });
    RD.$$('[data-open="cart"]').forEach(function (b) { b.setAttribute('aria-label', 'Cart, ' + n + (n === 1 ? ' item' : ' items')); });
    var lines = RD.$('.dlines'), foot = RD.$('.dfoot');
    if (!lines) return;
    if (!n) {
      lines.innerHTML = '<div class="empty"><p class="h3">Your cart is empty</p><a class="btn" href="gaming-pcs.html">Shop gaming PCs</a></div>';
      foot.innerHTML = ''; foot.style.display = 'none'; return;
    }
    foot.style.display = '';
    var latest = null;
    var now = new Date(), gearShip = addBiz(now, 3), customShip = addBiz(now, 15), pcs = cart.filter(function (l) { return l.pid || l.cb; });
    lines.innerHTML = cart.map(function (l) {
      if (l.cb) {
        var c = l.cb;
        if (!latest || customShip > latest.date) latest = { date: customShip, short: 'Usually ships by ' + dstr(customShip) };
        return '<div class="line"><div class="top"><a class="still ph" href="' + c.url + '&edit=' + l.id + '" tabindex="-1"><img src="' + c.img + '" alt="" loading="lazy"></a>' +
          '<div><h3><a href="' + c.url + '&edit=' + l.id + '">' + RD.esc(c.name) + '</a></h3><p>' + RD.esc(c.spec) + '</p><b class="lp">' + RD.fmt(c.total / 100) + '</b></div></div>' +
          '<details class="bl"><summary>Full build, ' + c.parts.length + ' parts</summary><ul class="adds">' + c.parts.map(function (x) { return '<li><span>' + RD.esc(x[0]) + '</span><span>' + RD.esc(x[1]) + '</span></li>'; }).join('') + '</ul></details>' +
          '<div class="acts"><a class="tlink" href="' + c.url + '&edit=' + l.id + '" style="display:inline-flex;align-items:center">Edit build</a><button class="tlink muted" type="button" data-remove="' + l.id + '">Remove</button></div></div>';
      }
      if (l.gid) {
        var g = RD.gearItem(l.gid);
        if (!latest || gearShip > latest.date) latest = { date: gearShip, short: 'Usually ships by ' + dstr(gearShip) };
        return '<div class="line"><div class="top"><span class="still gi"><img src="' + RD.gearImg(g, 200) + '" alt="" loading="lazy"></span>' +
          '<div><h3>' + RD.esc(g.name) + '</h3><p>' + RD.esc(g.brand + (l.size ? ', size ' + l.size : '') + ((l.qty || 1) > 1 ? ', qty ' + l.qty : '')) + '</p>' +
          '<b class="lp">' + RD.fmt(lineTotal(l)) + '</b></div></div>' +
          '<div class="acts"><button class="tlink muted" type="button" data-remove="' + l.id + '">Remove</button></div></div>';
      }
      var p = RD.find(l.pid), pr = RD.price(p, l.sel), sh = RD.ship(p);
      if (!latest || sh.date > latest.date) latest = sh;
      var ups = pr.ups.filter(function (u) { return !/ (memory|SSD)$/.test(u.label); }).map(function (u) { return u.label; });
      var specs = p.gpu.replace(/ \d+GB$/, '') + ', ' + p.cpu + ', ' + l.sel.mem + ' GB, ' + l.sel.sto + ' TB';
      var adds = pr.adds.map(function (a) { return '<li><span>' + RD.esc(a.label) + '</span><span>' + (a.free ? 'Free' : '+' + RD.fmt(a.add)) + RD.S + '</span></li>'; }).join('');
      return '<div class="line"><div class="top"><a class="still" href="' + RD.url(p) + '" tabindex="-1">' + RD.img(p.img, { alt: '' }) + '</a>' +
        '<div><h3><a href="' + RD.url(p) + '">' + RD.esc(p.name) + '</a></h3><p>' + RD.esc(specs + (ups.length ? ', ' + ups.join(', ') : '')) + '</p>' +
        '<b class="lp">' + RD.fmt(pr.total) + RD.S + '</b></div></div>' +
        (adds ? '<ul class="adds">' + adds + '</ul>' : '') +
        '<div class="acts"><a class="tlink" href="' + RD.url(p) + '&edit=' + l.id + '" style="display:inline-flex;align-items:center">Edit build</a><button class="tlink muted" type="button" data-remove="' + l.id + '">Remove</button></div></div>';
    }).join('');
    var tot = RD.cart.total();
    var bigPc = pcs.some(function (l) { return lineTotal(l) > 1000; });
    foot.innerHTML = '<ul class="ticks">' +
      '<li>' + RD.icon('check') + (bigPc ? 'Free standard shipping' : 'Pick-up from Yarraville at checkout') + '</li>' +
      '<li>' + RD.icon('check') + RD.esc(latest.short) + RD.S + '</li>' +
      '<li>' + RD.icon('check') + (pcs.length ? Math.max.apply(null, pcs.map(function (l) { return l.cb ? (+l.cb.war || 3) : (+l.sel.war || 3); })) + '-year warranty, parts and labour' : 'Lifetime tech support') + '</li></ul>' +
      '<div class="tot"><span>Subtotal</span><b>' + RD.fmt(tot) + RD.S + '</b></div>' +
      '<p class="gst">GST included (' + RD.fmt(tot / 11) + ')</p>' +
      '<button class="btn" type="button" data-checkout style="width:100%;height:56px">Checkout</button><p class="note" hidden>Design preview: checkout is switched off.</p>';
  };
  RD.$('#cart').addEventListener('click', function (e) {
    var r = e.target.closest('[data-remove]');
    if (r) {
      var id = r.getAttribute('data-remove'), idx = cart.map(function (x) { return x.id; }).indexOf(id), l = cart[idx];
      RD.cart.remove(id);
      RD.toast((l ? (l.cb ? l.cb.name : l.pid ? RD.find(l.pid).name : RD.gearItem(l.gid).name) : 'Item') + ' removed', l ? function () { cart.splice(idx, 0, l); save(); } : null);
      var f = RD.$('#cart [data-remove], #cart .btn'); f && f.focus();
    }
    if (e.target.closest('[data-checkout]')) { var nt = RD.$('#cart .note'); nt.hidden = false; }
  });
  RD.renderCart();
  window.addEventListener('storage', function (e) { if (e.key === 'rd-starforge-cart') { cart = RD.store.get('rd-starforge-cart', []).filter(valid); RD.renderCart(); } });

  /* ---------- product tile (collection grid, deals, quiz, workstations) ---------- */
  RD.tile = function (p, o) {
    o = o || {};
    var res = o.res || (p.tier === 2160 ? 2160 : p.tier === 1440 ? 1440 : 1080), game = o.game || 'fn';
    var gname = D.games.filter(function (g) { return g.k === game; })[0].name;
    var fps = p.fps ? '<p class="fp">' + p.fps[game][RD.resIdx[res]] + ' fps in ' + gname + ' at ' + RD.resName[res] + ', estimated</p>' : '';
    return '<a class="tile" href="' + RD.url(p) + '"><span class="still">' + RD.img(p.img, { alt: '' }) + (p.ship === 'rts' ? '<span class="badge">Ready to ship</span>' : '') + '</span>' +
      '<h3>' + RD.esc(p.name) + '</h3><p class="sp">' + RD.esc(RD.gpuShort(p)) + '<span class="sx">, ' + RD.esc(p.cpu) + '</span></p>' + fps +
      '<div class="row"><b>' + RD.fmt(p.price) + RD.S + '</b><span class="ap">' + RD.ap(p.price) + '</span></div></a>';
  };
  RD.row = function (p) {
    return '<a class="r" href="' + RD.url(p) + '"><span class="still">' + RD.img(p.img) + '</span>' +
      '<span><h3>' + RD.esc(p.name) + '</h3><p>' + RD.esc(RD.specs(p)) + '</p><b>' + RD.fmt(p.price) + RD.S + '</b></span></a>';
  };
  RD.mini = function (p) { return RD.tile(p); };

  /* ---------- spec icon grid (GPU, CPU, memory, storage) ---------- */
  RD.specGrid = function (p, n) {
    var g = RD.gpuParts(p), c = RD.cpuParts(p);
    var cells = [['gpu', g.k, g.v, ' g', ' big'], ['cpu', c.k, c.v, '', '']];
    if (n !== 2) cells.push(['ram', 'Memory', p.ram + 'GB ' + p.ramType, '', ''], ['ssd', 'Storage', p.sto + 'TB NVMe', '', '']);
    return cells.map(function (x) { return '<li><span class="si' + x[3] + '">' + RD.icon(x[0]) + '</span><span><span class="k">' + RD.esc(x[1]) + '</span><b class="v' + x[4] + '">' + RD.esc(x[2]) + '</b></span></li>'; }).join('');
  };

  /* ---------- family card (home): Starforge "Gaming PC Collections" ---------- */
  RD.famCard = function (f, i, o) {
    o = o || {};
    if (i === undefined || i === null) i = f.def;
    var p = f.tiers[i], hx = o.h || 'h3', min = f.tiers[0];
    var cells = f.tiers.map(function (t, j) {
      return '<button type="button" data-tier="' + j + '" aria-pressed="' + (j === i) + '"><span class="tn">' + RD.esc(RD.tierName(t)) + '</span><span class="tp">' + RD.fmt(t.price) + '</span><span class="tg">' + RD.esc(RD.gpuShort(t)) + '</span></button>';
    });
    if (cells.length % 2) cells.push('<span class="tx" aria-hidden="true"></span>');
    return '<article class="fam" data-fam="' + f.id + '" id="fam-' + f.id + '" aria-label="' + RD.esc(f.name) + '">' +
      '<button class="ftog" type="button" aria-expanded="false"><span class="th">' + RD.img(f.tiers[f.def].img, { alt: '' }) + '</span><b>' + RD.esc(f.name) + '</b><span class="fr">From <em>' + RD.fmt(min.price) + '</em></span><span class="bfm">' + RD.esc(RD.bestFor(f.tiers[f.def]).replace('Best for: ', 'Best for ')) + '</span>' + RD.icon('chev') + '</button>' +
      '<div class="fbody"><a class="fph" data-f="ph" href="' + RD.url(p) + '" tabindex="-1" aria-hidden="true">' + RD.img(p.img, { alt: '', eager: o.eager }) + '</a>' +
      '<div class="fhd"><' + hx + '><a data-f="nm" href="' + RD.url(p) + '">' + RD.esc(f.name) + '</a></' + hx + '><p class="lab bf" data-f="bf">' + RD.esc(RD.bestFor(p)) + '</p><p class="fpz" data-f="pz">' + RD.fmt(p.price) + '</p><span class="ap" data-f="ap">' + RD.ap(p.price) + '</span></div>' +
      '<div class="tiers" role="group" aria-label="' + RD.esc(f.name) + ' tiers">' + cells.join('') + '</div>' +
      '<p class="fsl" data-f="sl">' + RD.esc(p.name) + ' specs</p><ul class="sg" data-f="sg">' + RD.specGrid(p) + '</ul>' +
      '<a class="fgo" data-f="go" href="' + RD.url(p) + '" aria-label="View ' + RD.esc(p.name) + '">View PC</a></div></article>';
  };
  /* collection card (gaming-pcs page): photo beside name and price, tier tabs, GPU and CPU tiles, View PC */
  RD.pcCard = function (f, i, o) {
    o = o || {};
    var fam = !!f.tiers, tiers = fam ? f.tiers : [f], p, name;
    if (i === undefined || i === null) i = fam ? f.def : 0;
    p = tiers[i]; name = fam ? f.name : f.name;
    return '<article class="pcc"' + (fam ? ' data-fam="' + f.id + '" id="fam-' + f.id + '"' : '') + '>' +
      '<div class="pch"><a class="still" data-f="ph" href="' + RD.url(p) + '" tabindex="-1" aria-hidden="true">' + RD.img(p.img, { alt: '' }) + (p.ship === 'rts' ? '<span class="badge">Ready to ship</span>' : '') + '</a>' +
      '<div><h3><a data-f="nm" href="' + RD.url(p) + '">' + RD.esc(name) + '</a></h3><p class="pz" data-f="pz">' + RD.fmt(p.price) + '</p><span class="ap" data-f="ap">' + RD.ap(p.price) + '</span><p class="lab bf" data-f="bf">' + RD.esc(RD.bestFor(p)) + '</p></div></div>' +
      (fam ? '<div class="ptabs" role="group" aria-label="' + RD.esc(f.name) + ' tiers" style="grid-template-columns:repeat(' + tiers.length + ',minmax(0,1fr))">' + tiers.map(function (t, j) {
        return '<button type="button" data-tier="' + j + '" aria-pressed="' + (j === i) + '"><span class="tn">' + RD.esc(RD.tierName(t)) + '</span><span class="tg">' + RD.esc(RD.gpuParts(t).v) + '</span></button>';
      }).join('') + '</div>' : '') +
      '<ul class="sg two" data-f="sg2">' + RD.specGrid(p, 2) + '</ul>' +
      '<p class="mini" data-f="mini">' + miniSpecs(p) + '</p>' +
      '<a class="btn sq" data-f="go" href="' + RD.url(p) + '" aria-label="View ' + RD.esc(p.name) + '">View PC ' + RD.icon('chev') + '</a></article>';
  };
  function miniSpecs(p) { return [RD.icon('ram') + p.ram + 'GB RAM', RD.icon('ssd') + p.sto + 'TB SSD'].map(function (s) { return '<span>' + s + '</span>'; }).join(''); }
  function setTier(card, p) {
    var f = function (k) { return RD.$('[data-f="' + k + '"]', card); }, x;
    if ((x = f('ph'))) { x.innerHTML = RD.img(p.img, { alt: '', eager: true }) + (card.classList.contains('pcc') && p.ship === 'rts' ? '<span class="badge">Ready to ship</span>' : ''); x.href = RD.url(p); }
    if ((x = f('nm'))) x.href = RD.url(p);
    if ((x = f('bf'))) x.textContent = RD.bestFor(p);
    if ((x = f('pz'))) x.textContent = RD.fmt(p.price);
    if ((x = f('ap'))) x.textContent = RD.ap(p.price);
    if ((x = f('sl'))) x.textContent = p.name + ' specs';
    if ((x = f('sg'))) x.innerHTML = RD.specGrid(p);
    if ((x = f('sg2'))) x.innerHTML = RD.specGrid(p, 2);
    if ((x = f('mini'))) x.innerHTML = miniSpecs(p);
    if ((x = f('go'))) { x.href = RD.url(p); x.setAttribute('aria-label', 'View ' + p.name); }
  }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest('.ftog');
    if (t) { var c = t.closest('.fam'), on = !c.classList.contains('open'); c.classList.toggle('open', on); t.setAttribute('aria-expanded', on); return; }
    var b = e.target.closest('[data-fam] [data-tier]'); if (!b) return;
    var card = b.closest('[data-fam]'), fm = RD.fam(card.getAttribute('data-fam')), p = fm.tiers[+b.getAttribute('data-tier')];
    RD.$$('[data-tier]', card).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    setTier(card, p);
  });

  /* ---------- swipers: progress bar and arrows for any .swipe ---------- */
  RD.swipers = function (scope) {
    RD.$$('[data-swipe]', scope).forEach(function (w) {
      if (w._sw) return; w._sw = 1;
      var row = RD.$('.swipe', w), bar = RD.$('.sbar', w), th = bar && bar.querySelector('i'), id = w.getAttribute('data-swipe');
      var prev = RD.$('[data-prev="' + id + '"]'), next = RD.$('[data-next="' + id + '"]');
      function upd() {
        var sw = row.scrollWidth, cw = row.clientWidth, over = sw - cw > 4;
        if (bar) { bar.hidden = !over; if (over) { th.style.width = (cw / sw * 100) + '%'; th.style.left = (row.scrollLeft / sw * 100) + '%'; } }
        if (prev) { prev.disabled = !over || row.scrollLeft < 4; next.disabled = !over || row.scrollLeft > sw - cw - 4; }
        if (prev) { prev.parentNode.style.visibility = over ? '' : 'hidden'; }
      }
      function step(d) { var it = row.firstElementChild; var gap = parseFloat(getComputedStyle(row).columnGap) || 0; row.scrollBy({ left: d * (it ? it.getBoundingClientRect().width + gap : row.clientWidth), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
      row.addEventListener('scroll', upd, { passive: true });
      window.addEventListener('resize', upd);
      if (prev) { prev.addEventListener('click', function () { step(-1); }); next.addEventListener('click', function () { step(1); }); }
      upd(); setTimeout(upd, 400);
    });
  };
  RD.arrows = function (id, label) {
    return '<div class="arrows"><button class="arr prev" type="button" data-prev="' + id + '" aria-label="Previous ' + label + '">' + RD.icon('chev') + '</button><button class="arr next" type="button" data-next="' + id + '" aria-label="Next ' + label + '">' + RD.icon('chev') + '</button></div>';
  };
})();

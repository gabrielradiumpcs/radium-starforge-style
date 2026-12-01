/* Product page (gaming and workstation PCs), Starforge layout: sticky gallery left, a buy column right with
   "Choose your build" tier rows, upgrades with +$, theme packs, fan grills and a sticky subtotal bar; below it
   estimated fps, delivery and warranty, tech specs and step up or down. Logic as before: edit from cart, sales mode. */
document.addEventListener('DOMContentLoaded', function () {
  var D = RD.D, $ = RD.$, $$ = RD.$$, esc = RD.esc;
  var box = $('#pdp');
  var p = RD.find(RD.param('id') || 'talos-prime');
  if (!p) {
    box.innerHTML = '<div class="miss wrap"><h1 class="h1">We couldn’t find that PC</h1><a class="btn inline" href="gaming-pcs.html">Shop gaming PCs</a></div>';
    return;
  }
  var ws = p.type === 'w';
  document.title = p.name + ' | Radium design preview';
  if (ws) {
    $$('.hdr .nav a, .cats2 a').forEach(function (a) { if (a.getAttribute('href') === 'workstations.html') a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $$('.hdr .mg').forEach(function (b) { b.classList.remove('cur'); });
  }

  var editId = RD.param('edit'), editLine = editId && RD.cart.get(editId);
  var sel = editLine && editLine.pid === p.id ? JSON.parse(JSON.stringify(editLine.sel)) : RD.defaults(p);
  if (!editLine) editId = null;
  /* a theme pack chosen elsewhere (home page bundles) arrives pre-selected */
  var th = RD.param('theme');
  if (!editId && !ws && th && RD.theme(th)) sel.theme = th;
  var res = p.tier || 1440;

  var gal = p.photos.slice(0, 5).map(function (ph, i) { return { st: ph, label: 'Photo ' + (i + 1) }; });
  var sib = RD.siblings(p), nm = RD.split(p);
  var groups = RD.groups(p);
  var cols = { mem: 'opts', sto: 'opts three', cool: 'opts one', win: 'opts one', war: 'opts three' };
  function addTxt(a) { return a ? '+' + RD.fmt(a) : 'Included'; }
  function chk() { return '<span class="ck" aria-hidden="true">' + RD.icon('check') + '</span>'; }

  var h = '<div class="pd">';
  /* gallery */
  h += '<div class="gal"><div class="gm"><div class="still main">' + RD.img(gal[0].st, { eager: true }) + '</div></div>' +
    (gal.length > 1 ? '<div class="thumbs" role="group" aria-label="Photos">' + gal.map(function (g, i) {
      return '<button type="button" data-g="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="' + g.label + '">' + RD.img(g.st, { alt: '' }).replace(' loading="lazy"', '') + '</button>';
    }).join('') + '</div>' : '') + '</div>';
  /* buy column */
  h += '<div class="buy" id="buy">';
  h += '<section class="bk b1" aria-label="' + esc(p.name) + '"><h1><span class="fn">' + esc(nm.fam) + '</span>' + (nm.tier ? ' <span class="tag">' + esc(nm.tier) + '</span>' : '') + '</h1>' +
    '<p class="specs">' + esc(RD.gpuShort(p) + ', ' + p.cpu) + '</p>' +
    '<p class="price"><span data-total></span></p><p class="ap" data-paylater></p>' +
    '<p class="ship" data-ship></p>' + (ws ? '' : '<p class="gift" data-sale>' + RD.icon('check') + esc(D.campaign.short) + ' included</p>') + '</section>';
  h += '<section class="bk" aria-labelledby="cb-h"><div class="bh"><h2 class="lab" id="cb-h">Choose your build</h2><a class="link" href="#specs">Tech specs</a></div><nav class="trows" aria-label="Builds">' + sib.map(function (t) {
    var g = RD.gpuParts(t), c = RD.cpuParts(t);
    return '<a class="trow" href="' + RD.url(t) + '"' + (t === p ? ' aria-current="page"' : '') + '><span class="t1"><b>' + esc(RD.split(t).tier || t.name) + '</b><span class="tp">' + RD.fmt(t.price) + '</span></span>' +
      '<span class="t2"><span>' + esc(g.v) + '</span><span>' + esc(c.v) + '</span><span>' + t.ram + 'GB <i>RAM</i></span><span>' + t.sto + 'TB <i>SSD</i></span></span></a>';
  }).join('') + '</nav>' +
    (ws ? '<a class="btn ghost qt" href="workstations.html?build=' + p.id + '&qty=3#quote">Quote 3 or more</a>' : '') + '</section>';
  /* upgrades */
  h += '<section class="bk" id="ups" aria-labelledby="ups-h"><h2 class="bt" id="ups-h">Upgrades</h2>' + groups.map(function (g) {
    return '<details class="acc"><summary><span class="al">' + g.label + '</span><span class="av" data-sum="' + g.k + '"></span>' + RD.icon('chev') + '</summary><div class="' + cols[g.k] + '" role="group" aria-label="' + g.label + '">' + g.opts.map(function (o) {
      return '<button class="o" type="button" data-k="' + g.k + '" data-v="' + o.v + '" aria-pressed="false">' + esc(o.label) + '<span>' + addTxt(o.add) + '</span></button>';
    }).join('') + '</div></details>';
  }).join('') + '</section>';
  if (!ws) {
    /* theme packs, Starforge "case print bundles" tiles */
    h += '<section class="bk" id="addons" aria-labelledby="tp-h"><h2 class="bt" id="tp-h">Theme packs</h2><p class="lab lv sub">Grills for all ' + p.fans + ' fans, charms in the box</p><div class="packs" role="group" aria-label="Theme pack">' +
      '<button class="pk" type="button" data-theme="" aria-pressed="false"><span class="im">' + RD.img(p.img, { alt: '' }) + '</span><b>No pack</b><span class="p">Included</span>' + chk() + '</button>' +
      D.themes.map(function (t) {
        return '<button class="pk" type="button" data-theme="' + t.id + '" aria-pressed="false"><span class="im lt"><img src="' + D.cdn + t.img + '?width=400" alt="' + esc(t.alt) + '" loading="lazy"></span><b>' + t.name + '</b><span class="p">+' + RD.fmt(t.price) + RD.S + '</span>' + chk() + '</button>';
      }).join('') + '</div></section>';
    /* fan grills */
    h += '<section class="bk" id="grills" aria-labelledby="fg-h"><h2 class="bt" id="fg-h">Fan grills</h2>' +
      '<div class="grp"><p class="lab">Design <b data-gname></b></p><div class="gd" role="group" aria-label="Grill design">' + D.grills.designs.map(function (d) {
        return '<button type="button" data-gd="' + d.id + '" aria-label="' + esc(d.name) + '" aria-pressed="false"><img data-gimg="' + d.id + '" alt="" loading="lazy"></button>';
      }).join('') + '</div></div>' +
      '<div class="grp"><p class="lab">Colour</p><div class="seg" role="group" aria-label="Grill colour">' + D.grills.colours.map(function (c) {
        return '<button type="button" data-gc="' + c.v + '" aria-pressed="false">' + c.label + '</button>';
      }).join('') + '</div></div>' +
      '<div class="grp"><p class="lab">Pack</p><div class="opts" role="group" aria-label="Grill pack" data-packs></div></div></section>';
  }
  /* subtotal bar: sticky at the foot of the column, fixed to the screen on phones */
  h += '<div class="subt"><div><span class="lab">Subtotal</span><b data-total></b><span class="ap" data-paylater2></span></div><button class="btn" type="button" id="add">' + (editId ? 'Update cart' : 'Add to cart') + '</button></div>';
  h += '</div></div>';

  /* below the fold */
  h += '<div class="more wrap">';
  h += '<div class="two">';
  if (ws) {
    h += '<section class="perf" aria-labelledby="mf-h"><h2 class="h2" id="mf-h">Made for</h2><p class="lab">' + esc(D.uses[p.use].name) + '</p><p class="apps">' + esc(D.uses[p.use].apps) + '</p></section>';
  } else {
    h += '<section class="perf" id="fps" aria-labelledby="fps-h"><h2 class="h2" id="fps-h">Performance</h2><p class="lab">Estimated frames per second</p>' +
      '<div class="seg" role="group" aria-label="Screen">' + [1080, 1440, 2160].map(function (r) {
        return '<button type="button" data-res="' + r + '" aria-pressed="false">' + RD.resName[r] + '</button>';
      }).join('') + '</div><div class="fpsg" data-fps></div><p class="fnote">High settings. Estimates, not measured on this exact PC.</p></section>';
  }
  h += '<section class="use" aria-labelledby="dw-h"><h2 class="h2" id="dw-h">Delivery and warranty</h2><div class="ug">' +
    '<div><h3>' + (p.ship === 'rts' ? 'Ready to ship' : 'Built to order') + '</h3><p data-shipshort2></p></div>' +
    '<div><h3>3-year warranty</h3><p>Parts and labour. Radium pays shipping both ways.</p></div>' +
    '<div><h3>Pick-up</h3><p>207 Hyde St, Yarraville, Mon to Fri, 9:30 am to 5:30 pm.</p></div>' +
    '<div><h3>Pay in 4</h3><p>Afterpay or PayPal at checkout.</p></div></div></section></div>';
  h += '<section class="tspec" id="specs" aria-labelledby="sp-h"><h2 class="h2" id="sp-h">Tech specs</h2><div class="tsg"><div><p class="lab lv">Performance</p><ol class="nl" data-specs></ol>' +
    '<p class="lab lv">Platform and extras</p><ol class="nl" start="5" data-specs2></ol></div>' +
    '<div class="still tsi">' + RD.img(gal[gal.length > 1 ? 1 : 0].st, { alt: '' }) + '</div></div></section>';
  var all = (ws ? RD.workstations : RD.gaming).slice().sort(function (a, b) { return a.price - b.price || (a.id < b.id ? -1 : 1); });
  var at = all.indexOf(p), trio = [all[at - 1], p, all[at + 1]].filter(Boolean);
  h += '<section class="cmpw" aria-labelledby="cmp-h"><h2 class="h2" id="cmp-h">Step up or down</h2><div class="grid cmp">' + trio.map(function (q) {
    return RD.tile(q).replace('class="tile"', 'class="tile' + (q === p ? ' me" aria-current="page' : '') + '"');
  }).join('') + '</div></section>';
  h += '</div>';
  box.innerHTML = h;

  /* full-width dock once the buy column has scrolled away (desktop) */
  var dock = $('#dock');
  dock.innerHTML = '<span class="dth still">' + RD.img(p.img, { alt: '' }) + '</span><span class="nm">' + esc(p.name) + '</span><div><span class="lab">Subtotal</span><b data-total></b><span class="l" data-shipshort></span></div><button class="btn" type="button" data-add>' + (editId ? 'Update cart' : 'Add to cart') + '</button>';

  /* ---------- render state ---------- */
  function optLabel(k) { var g = groups.filter(function (x) { return x.k === k; })[0]; var o = g.opts.filter(function (x) { return String(x.v) === String(sel[k]); })[0] || g.opts[0]; return o.label; }
  function render() {
    var pr = RD.price(p, sel), sh = RD.ship(p);
    $$('[data-total]').forEach(function (e) { e.innerHTML = RD.fmt(pr.total); });
    $('[data-paylater]').textContent = 'or 4 × ' + RD.q4(pr.total) + ' with Afterpay or PayPal';
    $('[data-paylater2]').textContent = RD.ap(pr.total);
    groups.forEach(function (g) { var o = g.opts.filter(function (x) { return String(x.v) === String(sel[g.k]); })[0] || g.opts[0]; $('[data-sum="' + g.k + '"]').innerHTML = esc(o.label) + (o.add ? ' <i>+' + RD.fmt(o.add) + '</i>' : ''); });
    $('[data-ship]').innerHTML = esc(sh.range) + RD.S;
    $('[data-shipshort]').innerHTML = esc(sh.short) + RD.S;
    $('[data-shipshort2]').textContent = sh.range + '.';
    $$('[data-k]').forEach(function (b) { b.setAttribute('aria-pressed', String(sel[b.dataset.k]) === b.dataset.v); });
    if (!ws) {
      $$('[data-theme]').forEach(function (b) { b.setAttribute('aria-pressed', (sel.theme || '') === b.dataset.theme); });
      var g = sel.grill, gd = RD.grillDesign(g ? g.d : 'logo'), col = g ? g.c : 'black';
      $('[data-gname]').textContent = gd.name;
      $$('[data-gd]').forEach(function (b) {
        var d = RD.grillDesign(b.dataset.gd);
        b.setAttribute('aria-pressed', !!g && g.d === d.id);
        var im = b.querySelector('img'), src = D.grillImg(d, col, 200);
        if (im.getAttribute('src') !== src) im.setAttribute('src', src);
      });
      $$('[data-gc]').forEach(function (b) {
        b.disabled = !!gd.only && gd.only !== b.dataset.gc;
        b.setAttribute('aria-pressed', (gd.only || col) === b.dataset.gc);
      });
      var packs = [{ v: 0, label: 'None' }].concat(D.grills.packs.map(function (k) { return { v: k.v, label: k.v + '-pack' }; }));
      $('[data-packs]').innerHTML = packs.map(function (k) {
        var on = k.v === 0 ? !g : !!g && g.n === k.v, price;
        if (k.v) { var gp = RD.grillPrice({ d: gd.id, c: gd.only || col, n: k.v }, p); price = gp === 0 ? 'Free' + RD.S : '+' + RD.fmt(gp) + RD.S; }
        return '<button class="o" type="button" data-pack="' + k.v + '" aria-pressed="' + on + '">' + k.label + (k.v ? '<span>' + price + '</span>' : '<span>No grills</span>') + '</button>';
      }).join('');
      $$('[data-res]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.res === res); });
      $('[data-fps]').innerHTML = D.games.map(function (gm) { return '<div><span class="gn">' + gm.name + '</span><b>' + p.fps[gm.k][RD.resIdx[res]] + '</b><span class="u">fps</span></div>'; }).join('');
    }
    var row = function (k, v, n) { return '<li><span class="n">' + n + '</span><span class="k">' + k + '</span><span class="v">' + esc(v) + '</span></li>'; };
    var a = [['Graphics card', p.gpu], ['Processor', p.cpu], ['Memory', optLabel('mem') + ' ' + p.ramType], ['Storage', optLabel('sto') + ' NVMe SSD']];
    var b = [['Case', p.cs], ['Cooler', sel.cool === 'stock' ? 'Included cooler' : optLabel('cool')], ['Fans', p.fans + ' × 120 mm'], ['Windows', sel.win === 'none' ? 'Not included' : optLabel('win')], ['Warranty', optLabel('war') + ', parts and labour']];
    if (!ws && sel.theme) b.push(['Theme pack', RD.theme(sel.theme).name]);
    $('[data-specs]').innerHTML = a.map(function (r, i) { return row(r[0], r[1], i + 1); }).join('');
    $('[data-specs2]').innerHTML = b.map(function (r, i) { return row(r[0], r[1], i + 5); }).join('');
  }
  render();

  /* ---------- events ---------- */
  box.addEventListener('click', function (e) {
    var b;
    if ((b = e.target.closest('[data-k]'))) { var v = b.dataset.v; sel[b.dataset.k] = isNaN(+v) ? v : +v; render(); return; }
    if ((b = e.target.closest('[data-theme]'))) { sel.theme = b.dataset.theme || null; render(); return; }
    if ((b = e.target.closest('[data-gd]'))) { var d = RD.grillDesign(b.dataset.gd); sel.grill = { d: d.id, c: d.only || (sel.grill ? sel.grill.c : 'black'), n: sel.grill ? sel.grill.n : 3 }; render(); return; }
    if ((b = e.target.closest('[data-gc]'))) { if (b.disabled) return; if (!sel.grill) sel.grill = { d: 'logo', c: 'black', n: 3 }; sel.grill.c = b.dataset.gc; render(); return; }
    if ((b = e.target.closest('[data-pack]'))) { var n = +b.dataset.pack; if (!n) sel.grill = null; else { var gd = RD.grillDesign(sel.grill ? sel.grill.d : 'logo'); sel.grill = { d: gd.id, c: gd.only || (sel.grill ? sel.grill.c : 'black'), n: n }; } render(); return; }
    if ((b = e.target.closest('[data-res]'))) { res = +b.dataset.res; render(); return; }
    if ((b = e.target.closest('[data-g]'))) {
      var i = +b.dataset.g, main = $('.gal .main'), im = main.querySelector('img');
      im.outerHTML = RD.img(gal[i].st, { eager: true });
      $$('[data-g]').forEach(function (t) { t.setAttribute('aria-pressed', t === b); });
      return;
    }
    if (e.target.closest('#add')) addToCart();
  });
  dock.addEventListener('click', function (e) { if (e.target.closest('[data-add]')) addToCart(); });
  function addToCart() {
    var s = JSON.parse(JSON.stringify(sel));
    if (editId && RD.cart.get(editId)) { RD.cart.update(editId, s); }
    else { RD.cart.add(p.id, s); }
    RD.openCart();
  }
  document.addEventListener('rd:sale', function () { render(); });

  /* dock once the gallery and buy column have scrolled away (desktop; phones keep the fixed subtotal bar) */
  var pd = $('.pd');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var on = !en[0].isIntersecting && en[0].boundingClientRect.top < 0 && matchMedia('(min-width:1024px)').matches;
      dock.classList.toggle('on', on); dock.setAttribute('aria-hidden', !on);
    }, { rootMargin: '-120px 0px 0px 0px' }).observe($('.subt'));
  }
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 50); }
});

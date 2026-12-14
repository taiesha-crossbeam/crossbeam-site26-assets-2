/* wfpage: built from redesign/site/platform.html */
(function(){  /* FAQ: one open at a time; the list reserves the tallest single-open height */
  var list = document.getElementById('faqList');
  var items = Array.prototype.slice.call(list.querySelectorAll('.faq__item'));
  function setOpen(item){
    items.forEach(function(it){
      var on = it === item;
      it.classList.toggle('is-open', on);
      it.querySelector('.faq__q').setAttribute('aria-expanded', on);
    });
  }
  function reserve(){
    var clone = list.cloneNode(true);
    clone.removeAttribute('id');
    clone.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;min-height:0;width:' + list.offsetWidth + 'px';
    Array.prototype.forEach.call(clone.querySelectorAll('[id]'), function(n){ n.removeAttribute('id'); });
    Array.prototype.forEach.call(clone.querySelectorAll('.faq__a'), function(a){ a.style.transition = 'none'; });
    list.parentNode.appendChild(clone);
    var cItems = clone.querySelectorAll('.faq__item'), max = 0;
    Array.prototype.forEach.call(cItems, function(ci){
      Array.prototype.forEach.call(cItems, function(o){ o.classList.toggle('is-open', o === ci); });
      max = Math.max(max, clone.offsetHeight);
    });
    clone.remove();
    list.style.minHeight = max + 'px';
  }
  items.forEach(function(it){
    it.querySelector('.faq__q').addEventListener('click', function(){ setOpen(it.classList.contains('is-open') ? null : it); });
  });
  reserve();
  window.addEventListener('resize', reserve);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(reserve);

})();
;
(function(){
  var still = /[?&]step=(\d)/.exec(location.search);
  var reduce = !!still || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var stg = document.getElementById('stg'), scenes = [].slice.call(stg.querySelectorAll('.scene'));
  var tabs = [].slice.call(document.querySelectorAll('.dsteps button')), track = document.getElementById('track');
  var DUR = [4600, 4400, 5200, 5600], TOTAL = DUR.reduce(function(a, b){ return a + b; }, 0);
  var timers = [], cur = -1, loopStart = 0, raf = null;

  function later(fn, ms){ timers.push(setTimeout(fn, reduce ? 0 : ms)); }
  function clear(){ timers.forEach(clearTimeout); timers = []; }
  function reset(sc){
    sc.classList.remove('lit', 'grow');
    [].forEach.call(sc.querySelectorAll('.in,.done,.press'), function(e){ e.classList.remove('in', 'done', 'press'); });
    [].forEach.call(sc.querySelectorAll('[data-count]'), function(e){ e.textContent = '0'; });
    [].forEach.call(sc.querySelectorAll('[data-money]'), function(e){ e.textContent = '$0.0M'; });
    [].forEach.call(sc.querySelectorAll('.run__t'), function(e){ e.textContent = 'Run play'; });
  }
  function count(el, to, fmt, ms){
    if(reduce){ el.textContent = fmt(to); return; }
    var t0 = performance.now();
    (function f(t){ var p = Math.max(0, Math.min(1, (t - t0) / ms)), v = to * (1 - Math.pow(1 - p, 3)); el.textContent = fmt(v); if(p < 1) requestAnimationFrame(f); })(t0);
  }
  function play(i){
    /* Match -> Act: same table in the same place, so it stays put and only Copilot comes in */
    scenes[2].classList.toggle('keep', cur === 1 && i === 2);
    clear(); cur = i;
    scenes.forEach(function(s, k){ if(k !== i) s.classList.remove('on'); });
    var sc = scenes[i]; reset(sc); sc.classList.add('on');
    tabs.forEach(function(t, k){ t.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    [].forEach.call(sc.querySelectorAll('[data-at]'), function(e){
      var at = +e.getAttribute('data-at');
      later(function(){
        if(e.hasAttribute('data-count')) count(e, +e.getAttribute('data-count'), function(v){ return Math.round(v).toLocaleString('en-US'); }, 1400);
        else if(e.hasAttribute('data-money')) count(e, +e.getAttribute('data-money'), function(v){ return '$' + v.toFixed(1) + 'M'; }, 1300);
        else e.classList.add(e.classList.contains('src') ? 'done' : 'in');
      }, at);
    });
    if(i === 2){
      later(function(){ sc.classList.add('lit'); }, 900);
      var run = sc.querySelector('.run');
      later(function(){ run.classList.add('press'); }, +run.getAttribute('data-press'));
      later(function(){ run.classList.remove('press'); run.classList.add('done'); run.querySelector('.run__t').textContent = 'Intro requested from Holver'; }, +run.getAttribute('data-done'));
    }
    if(i === 3) later(function(){ sc.classList.add('grow'); }, 700);
    if(!reduce) later(function(){ play((i + 1) % scenes.length); }, DUR[i]);
    loopStart = performance.now() - DUR.slice(0, i).reduce(function(a, b){ return a + b; }, 0);
  }
  function tick(t){
    var p = ((t - loopStart) % TOTAL) / TOTAL;
    track.style.transform = 'scaleX(' + (reduce ? (cur + 1) / 4 : p) + ')';
    raf = requestAnimationFrame(tick);
  }
  tabs.forEach(function(t, k){ t.addEventListener('click', function(){ play(k); }); });
  if(still){ play(+still[1]); track.style.transform = 'scaleX(' + ((+still[1] + 1) / 4) + ')'; return; }
  var started = false;
  new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting && !started){ started = true; play(0); raf = requestAnimationFrame(tick); } }); }, {threshold:.3}).observe(stg);
})();
;
(function(){
  var box = document.querySelector('.dro .stg-box'), stg = document.getElementById('stg'); if(!box || !stg) return;
  function fit(){
    if(innerWidth < 768){ var sc = Math.min(1, box.clientWidth / 640); stg.style.setProperty('--s', sc); box.style.height = (stg.offsetHeight * sc) + 'px'; }
    else { stg.style.removeProperty('--s'); box.style.height = ''; }
  }
  fit(); addEventListener('resize', fit);
})();
;
[].forEach.call(document.querySelectorAll('.ar'), function(ar){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var inner = ar.querySelector('.ar-in'), scenes = [].slice.call(ar.querySelectorAll('.ar-sc'));
  var sec = ar.closest('.pil'), caps = [].slice.call(sec.querySelectorAll('.cap')), capsBox = sec.querySelector('.caps');
  var DUR = 6200, timers = [], cur = -1, paused = false, visible = false;
  function fit(){ inner.style.setProperty('--s', ar.clientWidth / 600); }
  fit(); addEventListener('resize', fit);
  function later(fn, ms){ timers.push(setTimeout(fn, reduce ? 0 : ms)); }
  function money(el){
    var to = +el.getAttribute('data-to'), pre = el.classList.contains('ar-num') ? '' : '$', fmt = function(v){ return pre + Math.round(v).toLocaleString('en-US'); };
    if(reduce){ el.textContent = fmt(to); return; }
    var t0 = performance.now(); (function f(t){ if(el.dataset.fin){ el.textContent = fmt(to); return; } var p = Math.max(0, Math.min(1, (t - t0) / 1200)); el.textContent = fmt(to * (1 - Math.pow(1 - p, 3))); if(p < 1) requestAnimationFrame(f); })(t0);
  }
  function reset(sc){
    [].forEach.call(sc.querySelectorAll('.in,.go,.press,.done'), function(e){ e.classList.remove('in','go','press','done'); });
    [].forEach.call(sc.querySelectorAll('.ar-money'), function(e){ e.textContent = e.classList.contains('ar-num') ? '0' : '$0'; delete e.dataset.fin; });
    var n = sc.querySelector('.ar-n'); if(n) n.textContent = '0';
    var t = sc.querySelector('.ar-save__t, .ar-add[data-press] .ar-add__t'); if(t){ if(!t.dataset.l) t.dataset.l = t.textContent; t.textContent = t.dataset.l; }
  }
  function show(i){
    timers.forEach(clearTimeout); timers = []; cur = i;
    scenes.forEach(function(s, k){ s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
    var sc = scenes[i]; reset(sc);
    caps.forEach(function(c, k){ c.classList.remove('is-on'); c.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    capsBox.classList.add('has-on');
    var dur = +sc.getAttribute('data-dur') || DUR; caps[i].style.setProperty('--d', (dur / 1000) + 's');
    void caps[i].offsetWidth; caps[i].classList.add('is-on');
    [].forEach.call(sc.querySelectorAll('[data-at]'), function(e){
      later(function(){
        if(e.classList.contains('ar-money')) money(e);
        else if(e.classList.contains('ar-seg__on')) e.parentNode.classList.add('go');
        else e.classList.add('in');
        if(e.classList.contains('ar-rl__row')){ var n = sc.querySelector('.ar-n'); n.textContent = sc.querySelectorAll('.ar-rl__row.in').length; }
      }, +e.getAttribute('data-at') + 320);
    });
    var sv = sc.querySelector('.ar-save, .ar-add[data-press]');
    if(sv){
      later(function(){ sv.classList.add('press'); }, +sv.getAttribute('data-press') + 320);
      later(function(){ sv.classList.remove('press'); sv.classList.add('done'); sv.querySelector('.ar-save__t, .ar-add__t').textContent = sv.getAttribute('data-done-text'); }, +sv.getAttribute('data-done') + 320);
    }
    if(!reduce && !paused) later(function(){ if(visible) show((cur + 1) % scenes.length); }, dur);
  }
  sec.style.setProperty('--d', (DUR / 1000) + 's');
  caps.forEach(function(c, k){
    c.addEventListener('click', function(e){ if(e.target.closest('.cap__go')) return; show(k); });
    c.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); show(k); } });
  });
  var box = sec.querySelector('.pil__shot');
  [box, capsBox].forEach(function(el){
  });
  new IntersectionObserver(function(es){ es.forEach(function(e){ var was = visible; visible = e.isIntersecting; if(visible && !was) show(cur < 0 ? 0 : cur); }); }, {threshold:.35}).observe(ar);
});
;
/* soft parallax: texture backgrounds */
(function(){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items = [], tick = false;
  function size(it){
    var w = it.el.clientWidth, h = it.el.clientHeight; if(!w || !h) return;
    var e = h * .08, H = h + 2 * e, bw, bh;
    if(w / H > it.r){ bw = w; bh = w / it.r; } else { bh = H; bw = H * it.r; }
    it.e = Math.min(e, (bh - h) / 2); it.bx = (w - bw) / 2; it.by = (h - bh) / 2;
    it.el.style.backgroundSize = bw.toFixed(1) + 'px ' + bh.toFixed(1) + 'px';
  }
  function run(){
    var vh = innerHeight;
    items.forEach(function(it){
      if(it.e === undefined) return;
      var r = it.el.getBoundingClientRect(); if(r.bottom < 0 || r.top > vh) return;
      var c = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
      it.el.style.backgroundPosition = it.bx.toFixed(1) + 'px ' + (it.by - c * it.e).toFixed(1) + 'px';
    });
    tick = false;
  }
  [].forEach.call(document.querySelectorAll('.tex, .pcta, .pil__shot, .rl__l'), function(el){
    var m = /url\(["']?([^"')]+)["']?\)/.exec(getComputedStyle(el).backgroundImage); if(!m) return;
    var it = { el: el }, im = new Image();
    im.onload = function(){ it.r = im.naturalWidth / im.naturalHeight; items.push(it); size(it); run(); };
    im.src = m[1];
  });
  addEventListener('scroll', function(){ if(!tick){ tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', function(){ items.forEach(size); run(); });
})();
;
/* load-in: hero on load, everything else on scroll */
(function(){
  var root = document.documentElement; if(!root.classList.contains('rv-on')) return;
  var HERO = '.whero__copy > *';
  var SCROLL = '.sec > h2, .sec > .lede, .elg__hd, .ch__copy, .ch > .tex, .rl__copy, .rl__f, .tool, .rc, .pq__copy, .pq__img, .faqwrap > h2, .faq__item, .wkint, .elg__c, .ipanel > .lede, .pcta > *, .fx, .tsw > h2, .tsi, .tmw > h2, .tm, .dmo, .elgl__hd, .elgl__c, .ev, .ip, .oh';
  // every section title and lede too (Oct 29: pages built later wrap their headings in their own header and card classes, so the list
  // above missed most of them); skipped inside the hero and inside anything already rising, so nothing animates twice
  var TITLES = 'main h2, main h3, main .lede';
  // h1 and h2 rise word by word from behind a mask, exactly as Home's headlines do (.rise: 70ms a word, .9s); Home's own .rise is left alone
  var st = document.createElement('style');
  st.textContent = '.wr .wd{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .1em .14em;margin:0 -.1em -.14em}'
    + '.wr .wd>span{display:inline-block;-webkit-transform:translateY(105%);transform:translateY(105%);-webkit-transition:-webkit-transform .9s cubic-bezier(.16,.8,.2,1);transition:transform .9s cubic-bezier(.16,.8,.2,1);transition-delay:calc(var(--i) * 70ms + var(--rvd,0s))}'
    + '.wr.in .wd>span{-webkit-transform:none;transform:none}';
  document.head.appendChild(st);
  var first = document.querySelector('main > section, main > header');
  function app(el){ return el.closest('.ap, .st, .cur, svg, .rise'); }
  function ok(el){ return !app(el) && !(first && first.contains(el)); }
  function split(h){
    var tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, null), nodes = [], i = 0;
    while(tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach(function(t){
      var frag = document.createDocumentFragment();
      t.nodeValue.split(/([ \t\n\r]+)/).forEach(function(p){   // no-break spaces stay inside a word, so no-widow joins hold
        if(!p) return;
        if(/^[ \t\n\r]+$/.test(p)){ frag.appendChild(document.createTextNode(' ')); return; }
        var w = document.createElement('span'), x = document.createElement('span');
        w.className = 'wd'; w.style.setProperty('--i', i++); x.textContent = p; w.appendChild(x); frag.appendChild(w);
      });
      t.parentNode.replaceChild(frag, t);
    });
    h.classList.add('wr');
  }
  // clean up only after the reveal: the hide below can still fire a transitionend, which used to strip .rv before the element was ever shown
  function done(el){ el.addEventListener('transitionend', function f(e){ if(e.target !== el || e.propertyName !== 'opacity' || !el.classList.contains('rv-in')) return; el.removeEventListener('transitionend', f); el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rvd'); }); }
  // hide instantly: the page may already be painted when this runs, and a transition here faded everything out (Oct 29 fix)
  function hide(list){ list.forEach(function(el){ el.style.transition = 'none'; el.classList.add('rv'); done(el); }); void document.body.offsetWidth; list.forEach(function(el){ el.style.transition = ''; }); }
  // CTA bands keep the soft fade, not the word rise (Taiesha, Oct 29)
  var risers = [].filter.call(document.querySelectorAll('main h1, main h2'), function(el){ return !app(el) && !el.closest('.pcta, .dmo'); });
  risers.forEach(split);
  var heroRise = risers.filter(function(el){ return first && first.contains(el); });
  var hero = [].filter.call(document.querySelectorAll(HERO), function(el){ return !app(el) && risers.indexOf(el) < 0; });
  hero.forEach(function(el, i){ el.style.setProperty('--rvd', (.35 + i * .09).toFixed(2) + 's'); });
  var items = [].filter.call(document.querySelectorAll(SCROLL + ', ' + TITLES), function(el){ return ok(el) && hero.indexOf(el) < 0; });
  items = items.filter(function(el){ return !items.some(function(o){ return o !== el && o.contains(el); }); });
  items = items.filter(function(el){ return risers.indexOf(el) < 0; });
  hide(hero.concat(items));
  var later = risers.filter(function(el){ return heroRise.indexOf(el) < 0; });
  requestAnimationFrame(function(){ requestAnimationFrame(function(){
    heroRise.forEach(function(el){ el.style.setProperty('--rvd', '.1s'); el.classList.add('in'); });
    hero.forEach(function(el){ el.classList.add('rv-in'); });
  }); });
  var io = new IntersectionObserver(function(es){
    var vis = es.filter(function(e){ return e.isIntersecting; }).map(function(e){ return e.target; });
    vis.sort(function(a, b){ var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return (ra.top - rb.top) || (ra.left - rb.left); });
    vis.forEach(function(el, i){ el.style.setProperty('--rvd', Math.min(i * .08, .4).toFixed(2) + 's'); el.classList.add(el.classList.contains('wr') ? 'in' : 'rv-in'); io.unobserve(el); });
  }, {rootMargin: '0px 0px -8% 0px', threshold: .12});
  items.concat(later).forEach(function(el){ io.observe(el); });
})();
;
/* cta + footer rollout: how far the panel has risen over the pinned band, 0 to 1 */
(function(){
  var foot = document.querySelector('.foot--dl'), wrap = foot && foot.querySelector(':scope > .frame'); if(!wrap || !document.documentElement.classList.contains('rv-on')) return;
  var tick = false, last = -1;
  function run(){
    tick = false;
    var vh = innerHeight, r = wrap.getBoundingClientRect(), ci = foot.querySelector('.pcta__in'), c = ci && ci.getBoundingClientRect();
    var z = Math.max(c ? c.top : vh * .45, vh - r.height + 1), a = Math.min(vh, (c ? c.bottom : vh * .6) + vh * .12);
    if(a - z < 120) a = z + 120;
    var p = Math.max(0, Math.min(1, (a - r.top) / (a - z)));
    if(Math.abs(p - last) > .004){ last = p; foot.style.setProperty('--fb', p.toFixed(3)); }
  }
  addEventListener('scroll', function(){ if(!tick){ tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run); run();
})();

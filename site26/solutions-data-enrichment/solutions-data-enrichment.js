/* wfpage: built from redesign/site/solutions-data-enrichment.html */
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
/* story reels: scroll-stepped */
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STEP = .75;   /* scroll per step, as a share of the screen (a Home day is 76vh) */
  var reels = [];
  [].forEach.call(document.querySelectorAll('.rls'), function(g){ g.classList.add('rls--sc'); });
  [].forEach.call(document.querySelectorAll('.rl'), function(rl){
    /* the panel (copy + frame) moves into a sticky wrapper; the article becomes the scroll track */
    var pin = document.createElement('div'); pin.className = 'rl__pin';
    while(rl.firstChild) pin.appendChild(rl.firstChild);
    rl.appendChild(pin); rl.classList.add('rl--sc');
    /* raw step bounds (Dec 3): scroll picks the step, so steps play on the animation's own bounds (data-raw-*), not the reading clock */
    var st = rl.querySelector('.st'), steps = [].slice.call(rl.querySelectorAll('.rl__s')), total = +(rl.getAttribute('data-raw-total') || rl.getAttribute('data-total'));
    var at = steps.map(function(s){ return +(s.getAttribute('data-raw-at') || s.getAttribute('data-at')); });
    var evs = [], cur = st.querySelector('.cur'), path = [];
    [].forEach.call(st.querySelectorAll('[data-seq]'), function(el){
      el.getAttribute('data-seq').split(',').forEach(function(x){ var i = x.indexOf(':'); evs.push({el: el, ms: +x.slice(0, i), fx: x.slice(i + 1)}); });
      var lb = el.querySelector('.lbl'); if(lb) lb.dataset.l = lb.textContent;
    });
    if(cur) cur.getAttribute('data-path').split(',').forEach(function(x){ var i = x.indexOf(':'); var s = x.slice(i + 1), h = s.charAt(0) === '~'; path.push({ms: +x.slice(0, i), sel: h ? s.slice(1) : s, hover: h}); });
    var R = {rl: rl, pin: pin, st: st, steps: steps, at: at, total: total, evs: evs, cur: cur, path: path, list: rl.querySelector('.rl__steps'), k: -2, timers: []};
    reels.push(R);
    steps.forEach(function(s, k){
      function go(){ var top = rl.getBoundingClientRect().top + pageYOffset - R.top + R.slice * (k + .1); scrollTo({top: Math.ceil(top), behavior: reduce ? 'auto' : 'smooth'}); }
      s.addEventListener('click', go);
      s.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); go(); } });
    });
    rl.__seek = function(ms){ stop(R); state(R, ms, true); var k = 0; at.forEach(function(a, i){ if(ms >= a) k = i; }); bar(R, k, ms, false); };
  });
  if(!reels.length) return;
  function layout(){
    var vh = innerHeight;
    reels.forEach(function(R){
      /* step list never changes height */
      var list = R.list; list.style.minHeight = ''; var max = 0, on = R.steps.findIndex(function(s){ return s.classList.contains('is-on'); });
      R.steps.forEach(function(s, k){ R.steps.forEach(function(x, j){ x.classList.toggle('is-on', j === k); }); max = Math.max(max, list.offsetHeight); });
      R.steps.forEach(function(x, j){ x.classList.toggle('is-on', j === on); }); list.style.minHeight = max + 'px';
      var h = R.pin.offsetHeight;
      /* centred in the screen; a panel taller than the screen pins by its bottom so the frame and steps stay in view */
      R.top = Math.round(h <= vh ? (vh - h) / 2 : vh - h);
      R.rl.style.setProperty('--pin-top', R.top + 'px');
      R.slice = Math.round(vh * STEP);
      R.rl.style.height = (h + R.slice * R.steps.length) + 'px';
    });
    tick();
  }
  function stop(R){ R.timers.forEach(clearTimeout); R.timers = []; }
  function done(el, on){ el.classList.remove('press'); el.classList.toggle('done', on); var lb = el.querySelector('.lbl'); if(lb && el.getAttribute('data-done-text')) lb.textContent = on ? el.getAttribute('data-done-text') : lb.dataset.l; }
  function panTo(el, on){ el.classList.toggle('scroll', on); var t = on && el.querySelector(el.getAttribute('data-scroll-to')); el.style.transform = t ? 'translateY(' + (-t.offsetTop) + 'px)' : ''; }
  function apply(e, on){
    if(e.fx === 'press'){ if(on) done(e.el, true); else done(e.el, false); }
    else if(e.fx === 'scroll') panTo(e.el, on);
    else e.el.classList.toggle(e.fx, on);
  }
  function moveCur(R, p, snap){
    var cur = R.cur, st = R.st; if(!cur) return;
    if(!p){ cur.classList.remove('on', 'click'); cur.style.transform = ''; return; }
    var tg = st.querySelector(p.sel); if(!tg) return;
    var sr = st.getBoundingClientRect(), r = tg.getBoundingClientRect(), k = st.offsetWidth / (sr.width || 1);
    var x = r.left - sr.left + Math.min(r.width * .5, 36), y = r.top - sr.top + r.height * .55;
    if(p.hover){ x = Math.min(r.right - sr.left - 3, sr.width - 26); y = r.top - sr.top + Math.min(r.height * .5, 12); }
    cur.classList.add('on'); cur.classList.remove('click'); cur.style.transform = 'translate(' + (x * k).toFixed(1) + 'px,' + (y * k).toFixed(1) + 'px)';
    if(!snap && !p.hover) R.timers.push(setTimeout(function(){ cur.classList.add('click'); }, 760));
  }
  /* the stage exactly as it stands at ms; snap = no transitions (used when stepping back) */
  function state(R, ms, snap){
    if(snap) R.st.classList.add('snap');
    R.evs.forEach(function(e){ apply(e, e.ms < ms); });
    var last = null; R.path.forEach(function(p){ if(p.ms - 760 <= ms) last = p; });
    moveCur(R, last, true);
    if(snap){ void R.st.offsetWidth; R.st.classList.remove('snap'); }
  }
  /* step k active; its bar fills over what is left of the step */
  function bar(R, k, ms, run){
    var end = k + 1 < R.at.length ? R.at[k + 1] : R.total;
    R.steps.forEach(function(s, j){ s.classList.toggle('is-on', j === k); s.setAttribute('aria-selected', j === k ? 'true' : 'false'); s.classList.add('bar-hold'); s.style.setProperty('--p', 0); });
    if(k < 0) return;
    var s = R.steps[k]; s.style.setProperty('--p', Math.min(1, Math.max(0, (ms - R.at[k]) / ((end - R.at[k]) || 1))));
    if(!run) return;
    R.rl.style.setProperty('--d', Math.max(.3, (end - ms) / 1000) + 's'); void s.offsetWidth;
    s.classList.remove('bar-hold'); s.style.setProperty('--p', 1);
  }
  /* play-through (Dec 3): the whole animation plays once the reel pins; scroll only picks the step text */
  /* catch up (Dec 3): scrolling to a step the animation hasn't reached yet jumps it to that step's start and plays on from there */
  function playAll(R, from){
    from = from || 0; stop(R); state(R, from, !from); R.t0 = Date.now() - from;
    if(reduce){ state(R, R.total, true); return; }
    R.evs.forEach(function(e){ if(e.ms >= from) R.timers.push(setTimeout(function(){
      if(e.fx === 'press'){ e.el.classList.add('press'); R.timers.push(setTimeout(function(){ done(e.el, true); }, 200)); } else apply(e, true); }, e.ms - from)); });
    R.path.forEach(function(p){ var t = p.ms - 760; if(t >= from) R.timers.push(setTimeout(function(){ moveCur(R, p, false); }, t - from)); });
    /* loop (Dec 3): hold the last frame 3s, then replay while the reel is on screen; off screen it stops and restarts on return */
    R.timers.push(setTimeout(function(){ var r = R.rl.getBoundingClientRect(); if(r.bottom > 0 && r.top < innerHeight) playAll(R, 0); else { stop(R); R.on = false; R.k = -2; } }, R.total - from + 3000));
  }
  function text(R, k, f){
    R.steps.forEach(function(s, j){ s.classList.toggle('is-on', j === k); s.setAttribute('aria-selected', j === k ? 'true' : 'false'); s.classList.add('bar-hold'); s.style.setProperty('--p', j === k ? f : 0); });
  }
  var raf = 0;
  function tick(){
    raf = 0;
    reels.forEach(function(R){
      var y = -(R.rl.getBoundingClientRect().top - R.top);             /* px scrolled since the panel pinned */
      var n = R.steps.length, sl = R.slice || 1, k = y < 0 ? -1 : Math.min(n - 1, Math.floor(y / sl));
      if(k < 0){ if(R.k !== -1){ R.k = -1; R.on = false; stop(R); state(R, 0, true); text(R, 0, 0); } return; }
      if(!R.on){ R.on = true; playAll(R, R.at[k]); }                    /* landing mid-reel starts at that step */
      else if(k !== R.k && Date.now() - R.t0 < R.at[k]) playAll(R, R.at[k]);   /* ahead of the animation: catch up */
      R.k = k; text(R, k, Math.min(1, Math.max(0, (y - k * sl) / sl)));
    });
  }
  addEventListener('scroll', function(){ if(!raf) raf = requestAnimationFrame(tick); }, {passive: true});
  addEventListener('resize', function(){ reels.forEach(function(R){ R.k = -2; }); layout(); });
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  addEventListener('load', layout);
  layout();
})();
;
(function(){var v=document.querySelector('.whero__bg');if(!v)return;var m=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
function set(){if(m&&m.matches){v.pause();v.removeAttribute('autoplay');}else{var p=v.play();if(p&&p.catch)p.catch(function(){});}}set();if(m&&m.addEventListener)m.addEventListener('change',set);})();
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
;
(function(){[].forEach.call(document.querySelectorAll('.ns'),function(f){
var cs=[].slice.call(f.querySelectorAll('.ns__c')),l=f.querySelector('.ns__lsn'),n=cs.length,i=-1,t=null,vis=false;
var red=false;try{red=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
f.classList.add('ns--js');
function lay(){cs.forEach(function(c,k){var d=i-k;c.classList.remove('p0','p1','p2','p3');if(d>=0&&d<3)c.classList.add('p'+d);else if(d===3)c.classList.add('p3');});}
function step(){i++;if(i>=n){/* loop: clear the stack, then start again from the oldest */
    cs.forEach(function(c){c.classList.remove('p0','p1','p2');c.classList.add('p3');});i=-1;t=setTimeout(function(){cs.forEach(function(c){c.style.transition='none';c.classList.remove('p3');});void f.offsetWidth;cs.forEach(function(c){c.style.transition='';});step();},900);return;}
  lay();l.classList.remove('blip');void l.offsetWidth;l.classList.add('blip');t=setTimeout(step,i===n-1?4200:2200);}
if(red){i=n-1;lay();return;}
function start(){if(t)return;step();}
function stop(){clearTimeout(t);t=null;}
if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(e){vis=e.isIntersecting;vis?start():stop();});},{threshold:.3}).observe(f);else start();
});})();

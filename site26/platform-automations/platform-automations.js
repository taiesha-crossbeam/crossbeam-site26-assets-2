/* wfpage: built from redesign/site/platform-automations.html */
(function(){
  /* FAQ: one open at a time; the list reserves the tallest single-open height */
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
/* animated panels: each plays its own timeline while in view */
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('.anim'), function(fg){
    var total = +fg.getAttribute('data-total'), evs = [], path = [], timers = [], cur = fg.querySelector('.cur'), visible = false;
    [].forEach.call(fg.querySelectorAll('[data-seq]'), function(el){
      el.getAttribute('data-seq').split(',').forEach(function(x){ var i = x.indexOf(':'); evs.push({el: el, ms: +x.slice(0, i), fx: x.slice(i + 1)}); });
      var lb = el.querySelector('.lbl'); if(lb) lb.dataset.l = lb.textContent;
    });
    if(cur) cur.getAttribute('data-path').split(',').forEach(function(x){ var i = x.indexOf(':'), s = x.slice(i + 1), h = s.charAt(0) === '~'; path.push({ms: +x.slice(0, i), sel: h ? s.slice(1) : s, hover: h}); });
    fg.classList.add('js');
    function done(el){ el.classList.remove('press'); el.classList.add('done'); var lb = el.querySelector('.lbl'); if(lb && el.getAttribute('data-done-text')) lb.textContent = el.getAttribute('data-done-text'); }
    function apply(e){ if(e.fx === 'press'){ e.el.classList.add('press'); timers.push(setTimeout(function(){ done(e.el); }, 200)); } else e.el.classList.add(e.fx); }
    function moveCur(p){
      var tg = fg.querySelector(p.sel); if(!tg || !cur) return;
      var fr = fg.getBoundingClientRect(), r = tg.getBoundingClientRect(), k = fg.offsetWidth / (fr.width || 1);
      cur.classList.add('on'); cur.classList.remove('click');
      cur.style.transform = 'translate(' + ((r.left - fr.left + Math.min(r.width * .5, 36)) * k).toFixed(1) + 'px,' + ((r.top - fr.top + r.height * .55) * k).toFixed(1) + 'px)';
      if(!p.hover) timers.push(setTimeout(function(){ cur.classList.add('click'); }, 760));
    }
    function stop(){ timers.forEach(clearTimeout); timers = []; }
    function reset(){
      fg.classList.add('snap');
      evs.forEach(function(e){ e.el.classList.remove(e.fx, 'press', 'done'); var lb = e.el.querySelector('.lbl'); if(lb && lb.dataset.l) lb.textContent = lb.dataset.l; });
      if(cur){ cur.classList.remove('on', 'click'); cur.style.transform = ''; }
      void fg.offsetWidth; fg.classList.remove('snap');
    }
    function play(){
      stop(); reset();
      evs.forEach(function(e){ timers.push(setTimeout(function(){ apply(e); }, e.ms)); });
      path.forEach(function(p){ timers.push(setTimeout(function(){ moveCur(p); }, Math.max(0, p.ms - 760))); });
      timers.push(setTimeout(function(){ if(visible) play(); }, total));
    }
    fg.__seek = function(ms){ stop(); reset(); fg.classList.add('snap'); evs.forEach(function(e){ if(e.ms < ms){ if(e.fx === 'press') done(e.el); else e.el.classList.add(e.fx); } });
      var last = null; path.forEach(function(p){ if(p.ms <= ms) last = p; }); if(last){ moveCur(last); stop(); } void fg.offsetWidth; fg.classList.remove('snap'); };
    if(reduce){ evs.forEach(function(e){ if(e.fx === 'press') done(e.el); else e.el.classList.add(e.fx); }); return; }
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){ es.forEach(function(e){
      var was = visible; visible = e.isIntersecting;
      if(visible && !was) play();
      if(!visible && was) stop();
    }); }, {threshold:.4}).observe(fg);
    else evs.forEach(function(e){ e.el.classList.add(e.fx); });
  });
})();
;
(function(){document.querySelectorAll('.tpx').forEach(function(r){
var bs=[].slice.call(r.querySelectorAll('.tpx__b')),cs=[].slice.call(r.querySelectorAll('.tpx__c')),g=r.querySelector('.tpx__g'),busy=0;
var red=false;try{red=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
r.classList.add('tpx--js');
function cur(){return r.querySelector('.tpx__b.on')||bs[0];}
function place(){var b=cur();r.style.setProperty('--px',b.offsetLeft+'px');r.style.setProperty('--py',b.offsetTop+'px');r.style.setProperty('--pw',b.offsetWidth+'px');r.style.setProperty('--ph',b.offsetHeight+'px');}
function hold(){g.style.removeProperty('--gh');var h=0;cs.forEach(function(c){c.classList.remove('gone');});h=g.offsetHeight;cs.forEach(function(c){if(c.dataset.hide)c.classList.add('gone');});g.style.setProperty('--gh',h+'px');}
function show(f){var t=++busy;var vis=cs.filter(function(c){return f==='all'||c.getAttribute('data-cat')===f;});
  cs.forEach(function(c){c.dataset.hide=vis.indexOf(c)<0?'1':'';});
  if(red){cs.forEach(function(c){c.classList.toggle('gone',!!c.dataset.hide);});return;}
  cs.forEach(function(c){if(!c.classList.contains('gone'))c.classList.add('out');});
  setTimeout(function(){if(t!==busy)return;
    cs.forEach(function(c){c.classList.toggle('gone',!!c.dataset.hide);c.style.transitionDelay='';});
    void g.offsetWidth;
    vis.forEach(function(c,k){c.style.transitionDelay=(k*60)+'ms';c.classList.remove('out');});
  },230);}
bs.forEach(function(b){b.addEventListener('click',function(){if(b.classList.contains('on'))return;
  bs.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false');});place();show(b.getAttribute('data-f'));});});
window.addEventListener('resize',function(){place();hold();});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place();hold();});
place();hold();});})();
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
  [].forEach.call(document.querySelectorAll('.tex, .pcta, .pil__shot, .rl__l, .ipanel, .join'), function(el){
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
  // h1 and h2 rise word by word from behind a mask (classes namespaced rv-*: product-updates has its own .wr rows), exactly as Home's headlines do (.rise: 70ms a word, .9s); Home's own .rise is left alone
  var st = document.createElement('style');
  st.textContent = '.rv-rise .rv-w{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .1em .14em;margin:0 -.1em -.14em}'
    + '.rv-rise .rv-w>span{display:inline-block;-webkit-transform:translateY(105%);transform:translateY(105%);-webkit-transition:-webkit-transform .9s cubic-bezier(.16,.8,.2,1);transition:transform .9s cubic-bezier(.16,.8,.2,1);transition-delay:calc(var(--i) * 70ms + var(--rvd,0s))}'
    + '.rv-rise.in .rv-w>span{-webkit-transform:none;transform:none}';
  document.head.appendChild(st);
  var first = document.querySelector('main > section, main > header');
  function app(el){ return el.closest('.ap, .st, .cur, svg, .rise, .vh, .sr-only'); }   // .vh: visually hidden headings for screen readers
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
        w.className = 'rv-w'; w.style.setProperty('--i', i++); x.textContent = p; w.appendChild(x); frag.appendChild(w);
      });
      t.parentNode.replaceChild(frag, t);
    });
    h.classList.add('rv-rise');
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
    vis.forEach(function(el, i){ el.style.setProperty('--rvd', Math.min(i * .08, .4).toFixed(2) + 's'); el.classList.add(el.classList.contains('rv-rise') ? 'in' : 'rv-in'); io.unobserve(el); });
  }, {rootMargin: '0px 0px -8% 0px', threshold: .12});
  items.concat(later).forEach(function(el){ io.observe(el); });
})();

/* wfpage: built from redesign/site/what-is-elg.html */
/* jump bar: the pill follows the section in view */
(function(){
  var bar=document.querySelector('.jump__in'); if(!bar)return;
  var pill=bar.querySelector('.jump__pill'), links=[].slice.call(bar.querySelectorAll('a'));
  var targets=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1));}), cur=null;
  function place(a){ if(!a){pill.style.opacity='0';return;} pill.style.opacity='1'; pill.style.width=a.offsetWidth+'px'; pill.style.transform='translateX('+a.offsetLeft+'px)';
    if(a.offsetLeft<bar.scrollLeft||a.offsetLeft+a.offsetWidth>bar.scrollLeft+bar.clientWidth){bar.scrollTo({left:a.offsetLeft-16,behavior:'smooth'});} }
  function update(){ var y=window.innerHeight*0.35,on=null; targets.forEach(function(t,i){if(t&&t.getBoundingClientRect().top<=y){on=links[i];}});
    if(on!==cur){links.forEach(function(a){a.classList.toggle('on',a===on);});cur=on;place(on);} }
  var raf; window.addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(update);},{passive:true});
  window.addEventListener('resize',function(){place(cur);}); update();
})();
/* FAQ: one answer open at a time; the list keeps the height of its tallest one-open state, so the page never jumps */
(function(){
  var list=document.querySelector('.faq'); if(!list)return;
  var items=[].slice.call(list.querySelectorAll('.faq__item'));
  function reserve(){ list.style.minHeight=''; var base=list.offsetHeight, most=0;
    items.forEach(function(it){ var p=it.querySelector('.faq__a p'); most=Math.max(most,p.offsetHeight); }); list.style.minHeight=(base+most)+'px'; }
  items.forEach(function(it){ var b=it.querySelector('.faq__q');
    b.addEventListener('click',function(){ var open=!it.classList.contains('is-open');
      items.forEach(function(o){o.classList.remove('is-open');o.querySelector('.faq__q').setAttribute('aria-expanded','false');});
      if(open){it.classList.add('is-open');b.setAttribute('aria-expanded','true');} }); });
  reserve(); window.addEventListener('resize',reserve);
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(reserve);}
})();
/* reads by team: sliding pill, pane fade, arrow keys */
(function(){
  var tt=document.querySelector('.tt'); if(!tt)return;
  var tabs=[].slice.call(tt.querySelectorAll('.tt__tab')), panes=[].slice.call(tt.querySelectorAll('.tt__pane')), pill=tt.querySelector('.tt__pill');
  function place(t,instant){ if(instant){pill.style.transition='none';} pill.style.width=t.offsetWidth+'px'; pill.style.transform='translateX('+t.offsetLeft+'px)'; if(instant){pill.offsetWidth;pill.style.transition='';} }
  function go(k,focus){
    tabs.forEach(function(t,i){var on=i===k;t.classList.toggle('is-on',on);t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;});
    panes.forEach(function(p,i){var on=i===k;p.classList.toggle('is-on',on);if(on){p.removeAttribute('aria-hidden');}else{p.setAttribute('aria-hidden','true');}});
    place(tabs[k],false); if(focus){tabs[k].focus();}
  }
  tabs.forEach(function(t,i){ t.addEventListener('click',function(){go(i,false);});
    t.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go((i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length,true);} }); });
  place(tabs[0],true);
  window.addEventListener('resize',function(){place(tt.querySelector('.tt__tab.is-on'),true);});
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){place(tt.querySelector('.tt__tab.is-on'),true);});}
})();
/* ELG leaders: file tabs (gliding open tab, pane fade, background crossfade, arrow keys) */
(function(){
  var fx=document.querySelector('.fx'); if(!fx)return;
  var tabs=[].slice.call(fx.querySelectorAll('.fx__tab')), panes=[].slice.call(fx.querySelectorAll('.fx__pane')), bgs=[].slice.call(fx.querySelectorAll('.fx__bg')), pill=fx.querySelector('.fx__pill');
  function place(t,instant){ if(instant){pill.style.transition='none';} pill.style.width=t.offsetWidth+'px'; pill.style.transform='translateX('+t.offsetLeft+'px)'; if(instant){pill.offsetWidth;pill.style.transition='';} }
  function go(k,focus){
    tabs.forEach(function(t,i){var on=i===k;t.classList.toggle('is-on',on);t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;});
    panes.forEach(function(p,i){var on=i===k;p.classList.toggle('is-on',on);if(on){p.removeAttribute('aria-hidden');}else{p.setAttribute('aria-hidden','true');}});
    bgs.forEach(function(b,i){b.classList.toggle('is-on',i===k);}); place(tabs[k],false); if(focus){tabs[k].focus();}
  }
  tabs.forEach(function(t,i){ t.addEventListener('click',function(){go(i,false);});
    t.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go((i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length,true);} }); });
  place(tabs[0],true);
  window.addEventListener('resize',function(){place(fx.querySelector('.fx__tab.is-on'),true);});
  window.addEventListener('load',function(){place(fx.querySelector('.fx__tab.is-on'),true);});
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
  [].forEach.call(document.querySelectorAll('.tex, .pcta, .pil__shot, .rl__l, .ipanel'), function(el){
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

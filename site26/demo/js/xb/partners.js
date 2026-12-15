/* ============================================================
   APP AREA: PARTNERS (js/xb/partners.js)
   My Partners list (+ sort menu), partner page header and tabs,
   Account Mapping Matrix (overlaps / potential revenue, expanded
   rows and columns), Add a Partner modal, and the offline partner
   Partner Data tab. Recreated from the live app (reference
   snapshots partners-list, partners-sort-menu, partner-bozala*,
   partner-acmeco*, partner-invite*, Oct 2026) and the Navattic
   offline-partners shots for the missing-population state.
   Styles: css/xb/partners.css. Pure functions: each takes a plain
   options object and returns an HTML string.
   Sample data: the CrowdBlossom demo org as shown in the snapshots.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp, I = A.I, t = A.t;
  var ROOT = (document.body.getAttribute('data-root') || '');

  /* Icons the app draws from Font Awesome solid/regular (not in the kit). */
  window.XB_ICONS = window.XB_ICONS || {};
  /* fas up-right-and-down-left-from-center (path from the app's own render in reference/snapshots/partner-bozala.html) */
  window.XB_ICONS['xbp-expand'] = [512, 512, 'M344 0L488 0c13.3 0 24 10.7 24 24l0 144c0 9.7-5.8 18.5-14.8 22.2s-19.3 1.7-26.2-5.2l-39-39-87 87c-9.4 9.4-24.6 9.4-33.9 0l-32-32c-9.4-9.4-9.4-24.6 0-33.9l87-87L327 41c-6.9-6.9-8.9-17.2-5.2-26.2S334.3 0 344 0zM168 512L24 512c-13.3 0-24-10.7-24-24L0 344c0-9.7 5.8-18.5 14.8-22.2s19.3-1.7 26.2 5.2l39 39 87-87c9.4-9.4 24.6-9.4 33.9 0l32 32c9.4 9.4 9.4 24.6 0 33.9l-87 87 39 39c6.9 6.9 8.9 17.2 5.2 26.2s-12.5 14.8-22.2 14.8z'];
  /* fas down-left-and-up-right-to-center (path from the app's own render in reference/snapshots/partner-bozala-customers-row.html) */
  window.XB_ICONS['xbp-collapse'] = [512, 512, 'M439 7c9.4-9.4 24.6-9.4 33.9 0l32 32c9.4 9.4 9.4 24.6 0 33.9l-87 87 39 39c6.9 6.9 8.9 17.2 5.2 26.2s-12.5 14.8-22.2 14.8l-144 0c-13.3 0-24-10.7-24-24l0-144c0-9.7 5.8-18.5 14.8-22.2s19.3-1.7 26.2 5.2l39 39L439 7zM72 272l144 0c13.3 0 24 10.7 24 24l0 144c0 9.7-5.8 18.5-14.8 22.2s-19.3 1.7-26.2-5.2l-39-39L73 505c-9.4 9.4-24.6 9.4-33.9 0L7 473c-9.4-9.4-9.4-24.6 0-33.9l87-87L55 313c-6.9-6.9-8.9-17.2-5.2-26.2s12.5-14.8 22.2-14.8z'];
  /* fas grid-2 (path from the app's own render in reference/snapshots/partners-list.html) */
  window.XB_ICONS['xbp-grid-2'] = [512, 512, 'M224 80c0-26.5-21.5-48-48-48L80 32C53.5 32 32 53.5 32 80l0 96c0 26.5 21.5 48 48 48l96 0c26.5 0 48-21.5 48-48l0-96zm0 256c0-26.5-21.5-48-48-48l-96 0c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l96 0c26.5 0 48-21.5 48-48l0-96zM288 80l0 96c0 26.5 21.5 48 48 48l96 0c26.5 0 48-21.5 48-48l0-96c0-26.5-21.5-48-48-48l-96 0c-26.5 0-48 21.5-48 48zM480 336c0-26.5-21.5-48-48-48l-96 0c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l96 0c26.5 0 48-21.5 48-48l0-96z'];
  /* far list (path from the app's own render in reference/snapshots/partners-list.html) */
  window.XB_ICONS['xbp-list'] = [512, 512, 'M40 48C26.7 48 16 58.7 16 72l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24L40 48zM184 72c-13.3 0-24 10.7-24 24s10.7 24 24 24l304 0c13.3 0 24-10.7 24-24s-10.7-24-24-24L184 72zm0 160c-13.3 0-24 10.7-24 24s10.7 24 24 24l304 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-304 0zm0 160c-13.3 0-24 10.7-24 24s10.7 24 24 24l304 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-304 0zM16 232l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0z'];
  /* fas xmark (path from the app's own render in reference/snapshots/partner-invite-adcore-search.html) */
  window.XB_ICONS['xbp-xmark'] = [384, 512, 'M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z'];
  /* fad buildings (offline partner avatar placeholder; paths from the app's own render in reference/snapshots/tag-add-to-partners-dd.html) */
  window.XB_ICONS['xbp-buildings'] = [512, 512, ['M0 192L0 448c0 35.3 28.7 64 64 64l192 0 192 0c35.3 0 64-28.7 64-64l0-256 0-128c0-35.3-28.7-64-64-64L256 0c-35.3 0-64 28.7-64 64l0 64L64 128c-35.3 0-64 28.7-64 64zm64 16c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zM256 80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zM384 80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm0 96c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32z', 'M256 80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zM80 192l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zM272 320c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0zM80 288l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zm304 16l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16zM400 64l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zM256 208l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16zm144 16c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0z']];

  /* ---------- logos (downloaded from the snapshot image URLs into assets/app/logos/) ---------- */
  var LG = ROOT + 'assets/app/logos/';
  var LOGOS = {
    crowdblossom: LG + 'crowdblossom.svg', bozala: LG + 'bozala.svg', holver: LG + 'holver.svg',
    surfzer: LG + 'surfzer.svg', yaarde: LG + 'yaarde.svg', acmeco: LG + 'acmeco.offline.com.jpg',
    aws: LG + 'frostmere.svg', microsoft: LG + 'northgale.svg', salesforce: LG + 'tidewell.svg',
    adcore: LG + 'adcore.com.jpg', adcorelocal: LG + 'adcorelocal.com.jpg', 'adcore-ua': LG + 'adcore.ua.jpg',
    'adcore-be': LG + 'adcore.be.jpg', 'adcore-es': LG + 'adcore.es.jpg', capitalone: LG + 'capitalone.com.jpg',
    'capitalone-shopping': LG + 'capitaloneshopping.com.jpg', 'capitalone-travel': LG + 'capitalonetravel.com.jpg',
    'capitalone-uk': LG + 'capitalone.co.uk.jpg', 'capitalone-re': LG + 'capitaloneqa.com.jpg',
    pam: LG + 'pam-face.svg'
  };
  function src(k){ return LOGOS[k] || A.LOGO[k] || k; }
  function slug(s){ return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  /* Avatar with optional pip: size 'sm' 16 (r2), 'md' 32 (r8), 'lg' 64 (r12).
     pip: null | 'offline' (grey, offline-partner) | 'managed' (teal, managed-offline-partner) | 'partner' (green, invite). */
  var PIP = { offline: ['offline-partner', 'off'], managed: ['managed-offline-partner', 'managed'], partner: ['partner', 'ok'] };
  function avatar(logo, size, pip){
    var p = pip && PIP[pip];
    return '<span class="xb-pt-av xb-pt-av--'+(size || 'md')+'"><span class="xb-pt-av__img"><img src="'+src(logo)+'" alt=""></span>' +
      (p ? '<span class="xb-pt-av__pip xb-pt-av__pip--'+p[1]+'">'+I(p[0])+'</span>' : '') + '</span>';
  }

  /* Partner Score tag: 'high' | 'medium' | 'none' */
  function scoreTag(level){
    level = level || 'none';
    var label = { high: 'High', medium: 'Medium', low: 'Low', none: 'None' }[level];
    return '<span class="xb-pt-score xb-pt-score--'+level+'">'+(level === 'none' ? '' : I('partner-score'))+'<b>'+label+'</b></span>';
  }

  /* ============================================================
     1. MY PARTNERS LIST
     ============================================================ */
  /* Partners as listed in the live org (partners-list snapshot, Oct 2026).
     kind: 'connected' | 'offline' | 'managed' (managed offline partner).
     tags: visible tag chips; more: the "+N" count the app shows (null = none). */
  var PARTNERS = [
    { name: 'AcmeCo', domain: 'acmeco.offline.com', logo: 'acmeco', kind: 'offline', pops: 4, greenfield: true, score: 'none', overlaps: '629', revenue: '$14,621,000', tags: [], dateLabel: 'Created', date: '19 Jan 2024' },
    { name: 'Frostmere', domain: 'frostmere.com', logo: 'aws', kind: 'managed', pops: 1, score: 'none', overlaps: '681', revenue: '$9,422,500', tags: [] },
    { name: 'Bozala', domain: 'bozala.io', logo: 'bozala', kind: 'connected', pops: 7, greenfield: true, score: 'high', overlaps: '707', revenue: '$10,563,500', more: 3, tags: ['Tech Partner', 'High Lead Conversion', 'LATAM', 'PAM: Adam Brenner', 'Q3'], dateLabel: 'Partnered', date: '22 Sept 2021' },
    { name: 'Holver', domain: 'holver.com', logo: 'holver', kind: 'connected', pops: 6, greenfield: true, score: 'high', overlaps: '609', revenue: '$10,310,500', more: 3, tags: ['Tech Partner', 'High Lead Conversion', 'ISV', 'PAM: Taylor Smith', 'Premium Partner', 'Tier 1'], dateLabel: 'Partnered', date: '22 Sept 2021' },
    { name: 'Northgale', domain: 'northgale.com', logo: 'microsoft', kind: 'managed', pops: 1, score: 'none', overlaps: '287', revenue: '$6,100,500', tags: [] },
    { name: 'Tidewell', domain: 'tidewell.com', logo: 'salesforce', kind: 'managed', pops: 1, score: 'none', overlaps: '397', revenue: '$6,960,500', tags: [] },
    { name: 'Surfzer', domain: 'surfzer.com', logo: 'surfzer', kind: 'connected', pops: 3, greenfield: true, score: 'medium', overlaps: '341', revenue: '$7,308,500', tags: ['PAM: Taylor Smith', 'SI', 'Tier 2'], dateLabel: 'Partnered', date: '22 Sept 2021' },
    { name: 'Yaarde', domain: 'yaarde.com', logo: 'yaarde', kind: 'connected', pops: 3, greenfield: true, score: 'medium', overlaps: '381', revenue: '$8,083,000', more: 2, tags: ['Channel Partner', 'PAM: Jake', 'PAM: John Smith', 'Strong Referrals', 'Tier 2'], dateLabel: 'Partnered', date: '22 Sept 2021' }
  ];

  /* Sort options in app order (partners-sort-menu snapshot). icon names are kit icons. */
  var SORTS = [
    ['Partner Name (A-Z)', 'arrow-down'], ['Partner Name (Z-A)', 'arrow-up'],
    ['Partnered Date (Newest)', 'arrow-down'], ['Partnered Date (Oldest)', 'arrow-up'],
    ['Shared Populations', 'sort-descending', 'pops-desc'], ['Shared Populations', 'sort-ascending', 'pops-asc'],
    ['Potential Revenue', 'sort-descending', 'revenue-desc'], ['Potential Revenue', 'sort-ascending', 'revenue-asc'],
    ['Partner Score', 'arrow-down', 'score-desc'], ['Partner Score', 'arrow-up', 'score-asc'],
    ['Overlaps', 'sort-descending', 'overlaps-desc'], ['Overlaps', 'sort-ascending', 'overlaps-asc']
  ];
  function sortId(s){ return s[2] || slug(s[0]); }

  /* One partner row (list view card). p: an entry like PARTNERS[i]; p.t overrides the row's data-t
     (default 'partner-<slug>'). */
  /* How many tag chips fit the card's tag box (c-partner-card__tags__tag-list: 200px wide, max-height 52px =
     two 24px rows + 4px gap) after the 24px edit button and the "+N" chip, the way the app picks N.
     Chip = text (Inter 600 12px) + 16px padding. Returns the number of hidden tags. */
  var MEASURE;
  function textW(s){
    MEASURE = MEASURE || document.createElement('canvas').getContext('2d');
    MEASURE.font = '600 12px Inter, sans-serif';
    return MEASURE.measureText(s).width;
  }
  function fits(widths){
    var row = 0, x = 0;
    for(var i = 0; i < widths.length; i++){
      var w = widths[i];
      if(x && x + 4 + w > 200){ row++; x = 0; }
      if(row > 1) return false;
      x += (x ? 4 : 0) + w;
    }
    return true;
  }
  function hiddenTags(tags){
    for(var k = 0; k <= tags.length; k++){
      var shown = tags.slice(0, tags.length - k).map(function(x){ return Math.ceil(textW(x)) + 16; });
      var lead = [24].concat(k ? [Math.ceil(textW('+' + k)) + 16] : []);
      if(fits(lead.concat(shown))) return k;
    }
    return tags.length;
  }

  /* p.more: a number (the "+N" the app shows; all tags are rendered and the box clips the rest),
     or 'auto' (N computed with hiddenTags, only the visible chips rendered).
     p.on: tag names drawn in the filtered (selected) state. Tag chip data-t: 'card-tag-<partner>-<tag>';
     the edit button also carries 'edit-tags-<partner>' (inner span), Add Tags 'add-tags-<partner>'. */
  function partnerRow(p){
    var id = p.t || ('partner-' + slug(p.name));
    var ps = slug(p.name);
    var pip = p.kind === 'offline' ? 'offline' : p.kind === 'managed' ? 'managed' : null;
    var popTxt = '\u2022 ' + p.pops + ' Shared Population' + (p.pops === 1 ? '' : 's');
    var on = p.on || [];
    var more = p.more, list = p.tags || [];
    if(more === 'auto'){ more = hiddenTags(list); list = list.slice(0, list.length - more); }
    var tags = p.tags && p.tags.length
      ? '<button class="xb-pt-tag xb-pt-tag--icon"'+t(id + '-edit-tags')+'><span class="xb-pt-tag__hit"'+t('edit-tags-' + ps)+'>'+I('edit')+'</span></button>' +
        (more ? '<button class="xb-pt-tag"'+t('card-tags-more-' + ps)+'><span>+'+more+'</span></button>' : '') +
        list.map(function(x){ return '<button class="xb-pt-tag'+(on.indexOf(x) > -1 ? ' is-on' : '')+'"'+t('card-tag-' + ps + '-' + slug(x))+'><span>'+x+'</span></button>'; }).join('')
      : '<button class="xb-pt-tag xb-pt-tag--add"'+t(id + '-add-tags')+'><span class="xb-pt-tag__hit"'+t('add-tags-' + ps)+'>'+I('add')+'<span>Add Tags</span></span></button>';
    /* managed offline partners keep the (empty) date and settings slots, as the app does */
    var end = p.date
      ? '<div class="xb-pc__date"><div>'+p.dateLabel+'</div><div>'+p.date+'</div></div>' +
        '<div class="xb-pc__gear"><button class="xb-pt-gear"'+t(id + '-settings')+'>'+I('settings')+'</button></div>'
      : '<div class="xb-pc__date"><div></div></div><div class="xb-pc__gear"></div>';
    return '<div class="xb-pc"'+t(id)+'><div class="xb-pc__in">' +
      '<div class="xb-pc__logo">'+avatar(p.logo, 'md', pip)+'</div>' +
      '<div class="xb-pc__main">' +
        '<div class="xb-pc__name"><span class="xb-pc__star">'+I('favorite')+'</span><a'+t(id + '-name')+'>'+p.name+'</a></div>' +
        '<div class="xb-pc__co"><span>'+p.domain+'</span><span class="xb-pc__pops">'+popTxt+(p.greenfield ? ' '+I('greenfield') : '')+'</span></div>' +
      '</div>' +
      '<div class="xb-pc__sec">' +
        '<div class="xb-pc__stats">' +
          '<div class="xb-pc__stat xb-pc__stat--score"'+t(id + '-score')+'><div class="xb-pc__sh">Partner Score</div>'+scoreTag(p.score)+'</div>' +
          '<div class="xb-pc__stat"'+t(id + '-overlaps')+'><div class="xb-pc__sh">Overlaps</div><div class="xb-pc__v">'+p.overlaps+'</div></div>' +
          '<div class="xb-pc__stat xb-pc__stat--rev"'+t(id + '-revenue')+'><div class="xb-pc__sh">Potential Revenue</div><div class="xb-pc__v xb-pc__v--rev">'+p.revenue+'</div></div>' +
        '</div>' +
        '<div class="xb-pc__tags"><div class="xb-pc__taglist">'+tags+'</div></div>' +
        end +
      '</div>' +
    '</div></div>';
  }

  /* Sort dropdown menu (open state). o.value: selected sort id (default 'partner-name-a-z'). */
  function sortMenu(o){
    o = o || {};
    var cur = o.value || 'partner-name-a-z';
    return '<div class="xb-pt-dd xb-pt-dd--sort xb-anim-fade"'+t('sort-menu')+'><div class="xb-pt-dd__list">' + SORTS.map(function(s){
      var id = sortId(s);
      return '<div class="xb-pt-dd__opt'+(id === cur ? ' is-on' : '')+'"'+t('sort-' + id)+'>'+I(s[1], 'xb-pt-dd__ico')+'<span>'+s[0]+'</span>'+(id === cur ? I('check', 'xb-pt-dd__chk') : '')+'</div>';
    }).join('') + '</div></div>';
  }

  /* My Partners page (main area only; the caller adds A.sidebar).
     o.partners  rows (default PARTNERS)
     o.tab       'all' | 'favorites' | 'connected' | 'offline'
     o.counts    { all, favorites, connected, offline } (default 8/0/4/4)
     o.sort      selected sort id (see SORTS; default 'partner-name-a-z')
     o.sortOpen  true: the sort select is focused with its menu open
     o.view      'list' | 'grid' (which toggle is active; the rows are always the list layout)
     o.search    text typed in the search box (empty: placeholder)
     o.tagFilter Partner Tags filter: { open, op, checked, tags, search, scrollTo, edit, apply } (see tagFilter).
                 checked tags filter the rows (unless apply: false), recount the tabs (unless o.counts),
                 highlight the matching card chips and put the count on the button
     o.activeTags tags drawn selected on the cards (default tagFilter.checked)
     o.footer    false hides "Showing 1-N of N" + pager; no rows renders the No results empty state
     o.toast     toast text (e.g. 'Successfully updated tags for Bozala') */
  function partnersPage(o){
    o = o || {};
    var rows = o.partners || PARTNERS;
    var tf = o.tagFilter || null;
    var checked = (tf && tf.checked) || [];
    var filtering = checked.length && tf.apply !== false;
    if(filtering) rows = filterByTags(rows, checked, tf.op);
    var on = o.activeTags || checked;
    if(on.length) rows = rows.map(function(r){ var x = {}, k; for(k in r) x[k] = r[k]; x.on = on; return x; });
    var c = o.counts || (filtering ? countsFor(rows) : { all: 8, favorites: 0, connected: 4, offline: 4 });
    var tab = o.tab || 'all';
    var seg = [['all', 'All'], ['favorites', 'Favorites'], ['connected', 'Connected'], ['offline', 'Offline']].map(function(x){
      var n = c[x[0]], on = x[0] === tab, off = !n;
      return '<button class="xb-pt-segtab'+(on ? ' is-on' : '')+(off ? ' is-off' : '')+'"'+t('tab-' + x[0])+'><span>'+x[1]+'</span><i class="xb-pt-cnt'+(on && n ? ' is-on' : '')+'">'+n+'</i></button>';
    }).join('');
    var curSort = SORTS.filter(function(s){ return sortId(s) === (o.sort || 'partner-name-a-z'); })[0] || SORTS[0];
    var view = o.view || 'list';
    var tagOpen = !!(tf && tf.open);
    var body = rows.length
      ? '<div class="xb-pl__rows">' + rows.map(partnerRow).join('') + '</div>' +
        (o.footer === false ? '' : '<div class="xb-pl__foot"><span>Showing 1-'+rows.length+' of '+rows.length+'</span>' +
          '<nav class="xb-pager"><button class="xb-pager__l is-off">'+I('chevron-left')+'</button><button class="xb-pager__n"><i>1</i></button><button class="xb-pager__r is-off">'+I('chevron-right')+'</button></nav></div>')
      : emptyState({ t: 'partners-empty' });
    return '' +
      '<main class="xb-main xb-pl">' +
        '<div class="xb-pl__title"><div><h1 class="xb-h1">My Partners</h1><p class="xb-pl__sub">Discover the latest partnership opportunities across your partner ecosystem</p></div>' +
          '<div class="xb-pt-split"><button class="xb-pt-split__main"'+t('add-partner')+'><span>Add Partner</span></button><i></i><button class="xb-pt-split__more"'+t('add-partner-menu')+'>'+I('chevron-down')+'</button></div>' +
        '</div>' +
        '<div class="xb-pl__bar">' +
          '<div class="xb-pt-seg">'+seg+'</div>' +
          '<div class="xb-pl__filters">' +
            '<div class="xb-pl__search"'+t('partner-search')+'>'+I('search')+(o.search ? '<span class="is-val">'+o.search+'</span>' : '<span>Search for partners</span>')+'</div>' +
            '<div class="xb-pl__sortwrap"><div class="xb-pl__sort'+(o.sortOpen ? ' is-focus' : '')+'"'+t('sort-select')+'>'+I(curSort[1], 'xb-pl__sortico')+'<span>'+curSort[0]+'</span>'+I(o.sortOpen ? 'chevron-up' : 'chevron-down', 'xb-pl__chev')+'</div>' +
              (o.sortOpen ? sortMenu({ value: o.sort }) : '') + '</div>' +
            '<div class="xb-pl__tagswrap"><button class="xb-pl__tagsbtn'+(tagOpen || checked.length ? ' is-on' : '')+'"'+t('partner-tags')+'><span class="xb-pl__taghit"'+t('tag-filter')+'>'+I('tag')+'<span>Partner Tags</span>' +
              (checked.length ? '<i class="xb-pl__tagcnt">'+checked.length+'</i>' : '') + '</span></button>' +
              (tagOpen ? tagFilter(tf) : '') + '</div>' +
            '<div class="xb-pt-seg xb-pt-seg--icons"><button class="xb-pt-segtab'+(view === 'list' ? ' is-on' : '')+'"'+t('view-list')+'>'+I('xbp-list')+'</button><button class="xb-pt-segtab'+(view === 'grid' ? ' is-on' : '')+'"'+t('view-grid')+'>'+I('xbp-grid-2')+'</button></div>' +
          '</div>' +
        '</div>' +
        body +
        (o.toast ? A.toast(o.toast, true) : '') +
      '</main>';
  }

  /* ============================================================
     1b. PARTNER TAGS: filter popover, inline tag edit, tag modals
     ============================================================ */
  /* Tags in the org, in the app's order (Tech Partner pinned first, then A-Z, case-insensitive): the Navattic
     tag-demo org list (June 2025) plus the live tags the partner rows use (PAM: Adam Brenner, PAM: John Smith, Q3). */
  var TAGS = ['Tech Partner', 'APAC', 'Authorized Partner', 'Channel Partner', 'EMEA', 'Exploring Integration', 'Gold Tier',
    'High Lead Conversion', 'ISV', 'LATAM', 'NA', 'New Relationship', 'Offline Mapping', 'PAM: Amanda', 'PAM: Adam Brenner',
    'PAM: Chris Smith', 'PAM: Jake', 'PAM: John Smith', 'PAM: Kerry Drew', 'PAM: Taylor Smith', 'Phone', 'Premium Partner', 'Q3',
    'QNTM Group', 'Reseller', 'SI', 'SMB', 'Strong Referrals', 'Sub-account', 'Tech', 'Tier 1', 'Tier 2'];
  /* order a tag list the way the app lists them (TAGS order; unknown tags after, A-Z) */
  function sortTags(list, order){
    order = order || TAGS;
    return list.slice().sort(function(a, b){
      var i = order.indexOf(a), j = order.indexOf(b);
      if(i < 0 && j < 0) return a.toLowerCase() < b.toLowerCase() ? -1 : 1;
      if(i < 0) return 1; if(j < 0) return -1; return i - j;
    });
  }
  /* The live partner rows with the Navattic tag-demo tags (June 2025 scripts): Bozala has 4 tags,
     Surfzer is EMEA, Yaarde is Channel Partner, Bozala + Holver are Tech Partners. more: 'auto'. */
  var TAG_PARTNERS = PARTNERS.map(function(p){
    var x = {}, k; for(k in p) x[k] = p[k];
    var tags = { Bozala: ['Tech Partner', 'High Lead Conversion', 'PAM: Taylor Smith', 'Tier 1'],
      Holver: ['Tech Partner', 'High Lead Conversion', 'ISV', 'PAM: Taylor Smith', 'Premium Partner', 'Tier 1'],
      Surfzer: ['EMEA', 'PAM: Taylor Smith', 'SI', 'Tier 2'],
      Yaarde: ['Channel Partner', 'PAM: Jake', 'PAM: John Smith', 'Strong Referrals', 'Tier 2'] }[p.name];
    x.tags = tags || []; x.more = 'auto';
    return x;
  });
  /* rows whose tags match: op 'or' (default, any tag) | 'and' (every tag) */
  function filterByTags(rows, tags, op){
    return rows.filter(function(r){
      var has = function(x){ return (r.tags || []).indexOf(x) > -1; };
      return op === 'and' ? tags.every(has) : tags.some(has);
    });
  }
  /* segmented-tab counts for a set of rows (favorites: none are starred in the demo org) */
  function countsFor(rows){
    var con = rows.filter(function(r){ return r.kind === 'connected'; }).length;
    return { all: rows.length, favorites: 0, connected: con, offline: rows.length - con };
  }
  /* before / after helpers: a tag list with one tag renamed; rows with a tag added to (or removed from) named partners */
  function renameTag(list, from, to){ return list.map(function(x){ return x === from ? to : x; }); }
  function withTag(rows, tag, names, remove){
    return rows.map(function(r){
      var x = {}, k; for(k in r) x[k] = r[k];
      var hit = !names || names.indexOf(r.name) > -1;
      if(hit){
        var tags = (r.tags || []).filter(function(y){ return y !== tag; });
        x.tags = remove ? tags : sortTags(tags.concat([tag]));
      }
      return x;
    });
  }

  /* Bitts large empty state as the partner list shows it when no partner matches (Navattic filter-tags-9). */
  function emptyState(o){
    o = o || {};
    return '<div class="xb-pl__empty"'+t(o.t)+'><span class="xb-pl__emptyico">'+I('search')+'</span>' +
      '<b>'+(o.title || 'No results')+'</b><p>'+(o.text || 'Try a different search term to find your partner')+'</p></div>';
  }

  /* Partner Tags filter popover (opens under the Partner Tags button; partnersPage o.tagFilter.open).
     o.op       'or' (default) | 'and'
     o.checked  [tag names] ticked
     o.tags     the org's tags (default TAGS)
     o.search   text typed in Search tags
     o.scrollTo tag name scrolled into view (the list shows 8 rows)
     o.edit     { tag, value, focus } the tag's three-dots popover: rename input (value: text typed,
                default the tag name), Delete / Save / Add to Partners
     data-t: 'tag-and', 'tag-or', 'tag-search', 'tag-<slug>' (row), 'tag-check-<slug>', 'tag-dots-<slug>',
     'tag-reset', 'tag-edit', 'tag-edit-input', 'tag-delete', 'tag-save', 'tag-add-to-partners' */
  function tagFilter(o){
    o = o || {};
    var all = o.tags || TAGS;
    var q = (o.search || '').toLowerCase();
    var list = q ? all.filter(function(x){ return x.toLowerCase().indexOf(q) > -1; }) : all;
    var checked = o.checked || [];
    var start = 0;
    if(o.scrollTo){
      var i = list.indexOf(o.scrollTo);
      start = Math.max(0, Math.min(i - 3, list.length - 8));
    }
    var op = o.op === 'and' ? 'and' : 'or';
    var rows = list.map(function(x){
      var s = slug(x), on = checked.indexOf(x) > -1;
      return '<div class="xb-tf__item"'+t('tag-' + s)+'><span class="xb-tf__cb'+(on ? ' is-on' : '')+'"'+t('tag-check-' + s)+'></span>' +
        '<span class="xb-tf__lbl">'+x+'</span><span class="xb-tf__dots'+(o.edit && o.edit.tag === x ? ' is-open' : '')+'"'+t('tag-dots-' + s)+'>'+I('menu')+'</span></div>';
    }).join('');
    var edit = '';
    if(o.edit){
      var k = list.indexOf(o.edit.tag) - start;
      var val = o.edit.value != null ? o.edit.value : o.edit.tag;
      edit = '<div class="xb-tf__edit xb-anim-fade" style="top:'+(109 + k * 30)+'px"'+t('tag-edit')+'>' +
        '<div class="xb-tf__input'+(o.edit.focus ? ' is-focus' : '')+'"'+t('tag-edit-input')+'><span>'+val+'</span></div>' +
        '<div class="xb-tf__btns"><button class="xb-tf__btn xb-tf__btn--del"'+t('tag-delete')+'>'+I('delete')+'<span>Delete</span></button>' +
          '<button class="xb-tf__btn xb-tf__btn--save"'+t('tag-save')+'><span>Save</span></button>' +
          '<button class="xb-tf__btn"'+t('tag-add-to-partners')+'>'+I('add')+'<span>Add to Partners</span></button></div></div>';
    }
    return '<div class="xb-tf xb-anim-fade"'+t('tag-filter-menu')+'>' +
      '<div class="xb-tf__in">' +
        '<div class="xb-tf__top">' +
          '<div class="xb-tf__op"><button class="'+(op === 'and' ? 'is-on' : '')+'"'+t('tag-and')+'>AND</button><button class="'+(op === 'or' ? 'is-on' : '')+'"'+t('tag-or')+'>OR</button></div>' +
          '<div class="xb-tf__search"'+t('tag-search')+'>'+I('search')+(o.search ? '<span class="is-val">'+o.search+'</span>' : '<span>Search tags</span>')+'</div>' +
        '</div>' +
        '<div class="xb-tf__list"><div class="xb-tf__scroll" style="transform:translateY(-'+(start * 30)+'px)">'+rows+'</div></div>' +
        '<div class="xb-tf__foot"><button class="xb-tf__reset"'+t('tag-reset')+'><span>Reset</span></button></div>' +
      '</div>' + edit +
    '</div>';
  }

  /* chip inside a Bitts tags select (ant-select-multiple tag); logo: partner avatar key (16px) */
  function selChip(label, logo, id){
    return '<span class="xb-ts__chip"'+t(id)+'>' + (logo ? '<span class="xb-ts__av">'+chipAv(logo)+'</span>' : '') +
      '<span>'+label+'</span><span class="xb-ts__x"'+t(id ? id + '-x' : null)+'>'+I('x-circle')+'</span></span>';
  }
  function chipAv(logo){ return logo === 'acmeco' ? '<i class="xb-ts__ph">'+I('xbp-buildings')+'</i>' : '<img src="'+src(logo)+'" alt="">'; }
  /* Bitts modal frame (o-bitts-modal, primary): 500px card centred on the canvas, gradient header,
     ruled footer with Cancel / Save. o.head: header HTML, o.body, o.save (enabled), o.ids { modal, close, cancel, save } */
  function tagModal(o){
    var id = o.ids;
    return '<div class="xb-overlay'+(o.anim ? ' xb-anim-fade' : '')+'"></div>' +
      '<div class="xb-tm'+(o.anim ? ' xb-anim' : '')+'"'+t(id.modal)+'>' +
        '<button class="xb-iv__x"'+t(id.close)+'>'+I('xbp-xmark')+'</button>' +
        '<div class="xb-tm__head">'+o.head+'</div>' +
        '<div class="xb-tm__body">'+o.body+'</div>' +
        '<div class="xb-tm__foot"><button class="xb-iv__cancel"'+t(id.cancel)+'><span>Cancel</span></button>' +
          '<button class="xb-iv__send'+(o.save ? '' : ' is-off')+'"'+t(id.save)+'><span>Save</span></button></div>' +
      '</div>';
  }

  /* A partner's Tags modal (pencil on a partner card, c-partners-table-edit-modal).
     o.partner  { name, logo } (default Bozala)
     o.tags     chips in the field (default Bozala's 4 tag-demo tags)
     o.focus    field focused (blue ring)
     o.open     suggestions open (all org tags; chosen ones bold with a check)
     o.typed    text typed in the field: the list filters to matches and offers + Add "<typed>"
     o.options  the org's tags (default TAGS)
     o.active   highlighted option (default the first)
     o.save     Save enabled (default: false, as before any change)
     data-t: 'tags-modal', 'tags-field', 'tags-chip-<slug>' (+ '-x'), 'tags-option-<slug>', 'tags-add-new',
     'tags-close', 'tags-cancel', 'tags-save' */
  function partnerTagsModal(o){
    o = o || {};
    var p = o.partner || { name: 'Bozala', logo: 'bozala' };
    var chips = o.tags || TAG_PARTNERS[2].tags;
    var opts = o.options || TAGS;
    var typed = o.typed || '';
    var dd = '';
    if(o.open || typed){
      var list = typed ? opts.filter(function(x){ return x.toLowerCase().indexOf(typed.toLowerCase()) > -1; }) : opts;
      var exact = list.some(function(x){ return x.toLowerCase() === typed.toLowerCase(); });
      var act = o.active || (typed && !exact ? '+' : list[0]);
      var rows = (typed && !exact ? '<div class="xb-ts__opt xb-ts__opt--add'+(act === '+' ? ' is-active' : '')+'"'+t('tags-add-new')+'>+ Add "'+typed+'"Or hit Enter</div>' : '') +
        list.slice(0, 8).map(function(x){
          var sel = chips.indexOf(x) > -1;
          return '<div class="xb-ts__opt'+(sel ? ' is-sel' : '')+(x === act ? ' is-active' : '')+'"'+t('tags-option-' + slug(x))+'><span>'+x+'</span>'+(sel ? I('check') : '')+'</div>';
        }).join('');
      dd = '<div class="xb-ts__dd xb-anim-fade"'+t('tags-menu')+'>'+rows+'</div>';
    }
    var field = '<div class="xb-ts xb-ts--tall'+(o.focus || o.open || typed ? ' is-focus' : '')+'"'+t('tags-field')+'><div class="xb-ts__chips">' +
      chips.map(function(x){ return selChip(x, null, 'tags-chip-' + slug(x)); }).join('') +
      (typed ? '<span class="xb-ts__typed">'+typed+'</span>' : '') + '</div></div>';
    return tagModal({ anim: o.anim, save: o.save,
      ids: { modal: 'tags-modal', close: 'tags-close', cancel: 'tags-cancel', save: 'tags-save' },
      head: '<div class="xb-tm__title"><span class="xb-tm__av"><img src="'+src(p.logo)+'" alt=""></span><h1>'+p.name+' Tags</h1></div>',
      body: '<div class="xb-ts__wrap">' + field + dd + '</div>' });
  }

  /* "Add to Partners" modal for one tag (tag three-dots > Add to Partners, add_partners_to_tag).
     o.tag       tag name (title)
     o.selected  [partner names] chips (default none: "Select Partners" placeholder)
     o.open      partner dropdown open (logos; chosen ones bold with a check)
     o.active    highlighted partner (default the first)
     o.partners  dropdown partners (default PARTNERS)
     o.save      Save enabled (default: true once a partner is chosen)
     data-t: 'atp-modal', 'atp-field', 'atp-chip-<slug>' (+ '-x'), 'atp-option-<slug>', 'atp-close', 'atp-cancel', 'atp-save' */
  function addToPartnersModal(o){
    o = o || {};
    var all = o.partners || PARTNERS;
    var sel = o.selected || [];
    var logoOf = function(n){ var m = all.filter(function(p){ return p.name === n; })[0]; return m ? m.logo : slug(n); };
    var dd = '';
    if(o.open){
      var act = o.active || all[0].name;
      dd = '<div class="xb-ts__dd xb-ts__dd--logos xb-anim-fade"'+t('atp-menu')+'>' + all.slice(0, 8).map(function(p){
        var on = sel.indexOf(p.name) > -1;
        return '<div class="xb-ts__opt'+(on ? ' is-sel' : '')+(p.name === act ? ' is-active' : '')+'"'+t('atp-option-' + slug(p.name))+'>' +
          '<span class="xb-ts__oav'+(p.logo === 'acmeco' ? ' is-ph' : '')+'">'+(p.logo === 'acmeco' ? I('xbp-buildings') : '<img src="'+src(p.logo)+'" alt="">')+'</span><span>'+p.name+'</span>'+(on ? I('check') : '')+'</div>';
      }).join('') + '</div>';
    }
    var field = '<div class="xb-ts'+(o.open ? ' is-focus' : '')+'"'+t('atp-field')+'><div class="xb-ts__chips">' +
      (sel.length ? sel.map(function(n){ return selChip(n, logoOf(n), 'atp-chip-' + slug(n)); }).join('') : '<span class="xb-ts__ph-txt">Select Partners</span>') +
      '</div></div>';
    return tagModal({ anim: o.anim, save: o.save != null ? o.save : sel.length > 0,
      ids: { modal: 'atp-modal', close: 'atp-close', cancel: 'atp-cancel', save: 'atp-save' },
      head: '<div class="xb-tm__title"><h1>'+(o.tag || 'PAM: Amanda')+'</h1></div>',
      body: '<p class="xb-tm__lbl">Which partners do you want to tag?</p><div class="xb-ts__wrap">' + field + dd + '</div>' });
  }

  /* Delete Tag? confirmation (tag three-dots > Delete). Bitts confirm modal: 400px, centred title,
     equal-width Cancel / Save (danger). Copy from the Navattic edit-delete-tags capture (June 2025).
     data-t: 'delete-tag-modal', 'delete-tag-close', 'delete-tag-cancel', 'delete-tag-confirm' */
  function deleteTagModal(o){
    o = o || {};
    return '<div class="xb-overlay'+(o.anim ? ' xb-anim-fade' : '')+'"></div>' +
      '<div class="xb-tm xb-tm--confirm'+(o.anim ? ' xb-anim' : '')+'"'+t('delete-tag-modal')+'>' +
        '<button class="xb-iv__x"'+t('delete-tag-close')+'>'+I('xbp-xmark')+'</button>' +
        '<div class="xb-tm__head"><h1>Delete Tag?</h1><p>Are you sure? Deleting this tag from the partner list will also delete any reports created using this tag.</p></div>' +
        '<div class="xb-tm__foot"><button class="xb-iv__cancel"'+t('delete-tag-cancel')+'><span>Cancel</span></button>' +
          '<button class="xb-tm__danger"'+t('delete-tag-confirm')+'><span>Save</span></button></div>' +
      '</div>';
  }

  /* ============================================================
     2. PARTNER PAGE HEADER + TABS
     ============================================================ */
  var HEADERS = {
    bozala: { name: 'Bozala', logo: 'bozala', greenfield: true, tags: ['PAM: Adam Brenner', 'Q3', 'Tech Partner', 'High Lead Conversion', 'LATAM'], score: 'high', overlaps: '707', revenue: '$10,563,500', attributed: '$1,667,500' },
    acmeco: { name: 'AcmeCo', logo: 'acmeco', offline: true, greenfield: true, tags: [], score: 'none', overlaps: '629', revenue: '$14,621,000', attributed: '$225,000' },
    /* Yaarde: tags, score, overlaps and revenue from the partners-list snapshot (Oct 2026); Total Attributed
       from the Navattic forecasting-revenue capture (June 2026), the only source for it */
    yaarde: { name: 'Yaarde', logo: 'yaarde', greenfield: true, tags: ['Channel Partner', 'PAM: Jake', 'PAM: John Smith', 'Strong Referrals', 'Tier 2'], score: 'medium', overlaps: '381', revenue: '$8,083,000', attributed: '$807,200' }
  };

  /* Partner page header, tabs and (optional) info alert.
     o.partner  object like HEADERS.bozala (or a key of HEADERS). offline: true gives the
                offline variant (pip on the logo, "Offline Partner" tag, Overview/Partner Data tabs)
     o.tab      'overview' | 'lists' | 'data'
     o.alert    true: show the dismissible matrix info alert under the tabs (Overview only) */
  function partnerHeader(o){
    o = o || {};
    var p = typeof o.partner === 'string' ? HEADERS[o.partner] : (o.partner || HEADERS.bozala);
    var tab = o.tab || 'overview';
    var tags = p.tags && p.tags.length
      ? '<div class="xb-ph__chips">' + p.tags.map(function(x){ return '<span class="xb-ph__chip">'+x+'</span>'; }).join('') +
        '<button class="xb-ph__tagsbtn"'+t('edit-tags')+'>'+I('edit')+'<span>Edit Tags</span></button></div>'
      : '<button class="xb-ph__tagsbtn"'+t('add-tags')+'>'+I('add')+'<span>Add Tags</span></button>';
    var info = function(label, val, tip, id){
      return '<div class="xb-ph__cell"'+t(id)+'><div class="xb-ph__ct"><p>'+label+'</p>'+(tip ? I('information-circle') : '')+'</div>'+val+'</div>';
    };
    var tabs = p.offline ? [['overview', 'Overview', 'team'], ['data', 'Partner Data', 'data-source']] : [['overview', 'Overview', 'partner'], ['lists', 'Lists', 'list']];
    return '' +
      '<div class="xb-ph">' +
        '<div class="xb-ph__l">' +
          avatar(p.logo, 'lg', p.offline ? 'offline' : null) +
          '<div class="xb-ph__name"><span class="xb-ph__star">'+I('favorite')+'</span><h2>'+p.name+'</h2>'+(p.greenfield ? '<span class="xb-ph__gf">'+I('greenfield')+'</span>' : '') +
            (p.offline ? '<span class="xb-ph__off">Offline Partner</span>' : '') + '</div>' +
          '<div class="xb-ph__tags">'+tags+'</div>' +
        '</div>' +
        '<div class="xb-ph__r">' +
          '<div class="xb-ph__actions"><span class="xb-ph__lock"'+t('partner-access')+'>'+I('lock')+'</span>' +
            '<button class="xb-ph__btn xb-ph__btn--settings"'+t('partner-settings')+'>'+I('settings')+'<span>Settings</span></button>' +
            '<button class="xb-ph__btn xb-ph__btn--map"'+t('account-mapping')+'>'+I('mapping')+'<span>Account Mapping</span></button></div>' +
          '<div class="xb-ph__stats">' +
            info('Partner Score', scoreTag(p.score), false, 'stat-score') +
            info('Overlaps', '<div class="xb-ph__v">'+p.overlaps+'</div>', false, 'stat-overlaps') +
            info('Potential Revenue', '<div class="xb-ph__v">'+p.revenue+'</div>', true, 'stat-revenue') +
            info('Total Attributed', '<div class="xb-ph__v">'+p.attributed+'</div>', true, 'stat-attributed') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="xb-ptabs">' + tabs.map(function(x){
        return '<button class="xb-ptabs__i'+(x[0] === tab ? ' is-on' : '')+'"'+t('tab-' + x[0])+'>'+I(x[2])+'<span>'+x[1]+'</span></button>';
      }).join('') + '</div>' +
      (o.alert ? '<div class="xb-ph-alert"'+t('matrix-alert')+'>'+I('information-circle')+'<p>Clicking a cell in the matrix loads all accounts across every population in that category. To drill into a single population, use the expand icon '+I('xbp-expand', 'xb-ph-alert__ex')+' on any row or column header.</p><button'+t('matrix-alert-close')+'>'+I('x')+'</button></div>' : '');
  }

  /* ============================================================
     3. ACCOUNT MAPPING MATRIX
     ============================================================ */
  /* Bozala matrix as in the live org (partner-bozala* snapshots, Oct 2026).
     rows: your populations; cols: the partner's. subs: sub-populations shown when expanded.
     off: the partner does not share account details for this column (white cells, lock on hover).
     notCalculated (row): revenue mode shows "Not calculated".
     overlaps / revenue: values keyed 'rowId|colId' (sub ids allowed on either side). */
  var BOZALA_MATRIX = {
    partnerLogo: 'bozala',
    rows: [
      { id: 'customers', name: 'Customers', pops: 5, subs: [
        { id: 'customers-std', name: 'Customers', standard: true }, { id: 'customers-amer', name: 'AMER Customers' },
        { id: 'customers-emea', name: 'EMEA Customers' }, { id: 'customers-apac', name: 'APAC Customers' }, { id: 'customers-latam', name: 'LATAM Customers' } ] },
      { id: 'open-opps', name: 'Open Opportunities', pops: 5, subs: [
        { id: 'open-opps-std', name: 'Open Opportunities', standard: true }, { id: 'open-opps-expansion', name: 'Expansion Opportunities' },
        { id: 'open-opps-nb-emea', name: 'New Business Open Opps - EMEA' }, { id: 'open-opps-emea', name: 'Open Opps - EMEA' },
        { id: 'open-opps-whitespace', name: 'Whitespace Opportunities' } ] },
      { id: 'prospects', name: 'Prospects', pops: 2 },
      { id: 'other', name: 'Other', pops: 10, notCalculated: true }
    ],
    cols: [
      { id: 'customers', name: 'Customers', pops: 3, subs: [
        { id: 'customers-std', name: 'Customers', standard: true }, { id: 'customers-msa', name: 'Customers with Active MSA' },
        { id: 'customers-engaged', name: 'Customers Engaged Within Past 18 Months' } ] },
      { id: 'open-opps', name: 'Open Opportunities', pops: 1 },
      { id: 'prospects', name: 'Prospects', pops: 1 },
      { id: 'other', name: 'Other', pops: 2, off: true }
    ],
    overlaps: {
      'customers|customers': 55, 'customers|open-opps': 27, 'customers|prospects': 15, 'customers|other': 39,
      'open-opps|customers': 101, 'open-opps|open-opps': 17, 'open-opps|prospects': 11, 'open-opps|other': 73,
      'prospects|customers': 83, 'prospects|open-opps': 3, 'prospects|prospects': 6, 'prospects|other': 56,
      'other|customers': 473, 'other|open-opps': 105, 'other|prospects': 70, 'other|other': 327,
      'customers-std|customers': 14, 'customers-std|open-opps': 25, 'customers-std|prospects': 13, 'customers-std|other': 14,
      'customers-amer|customers': 2, 'customers-amer|open-opps': 10, 'customers-amer|prospects': 3, 'customers-amer|other': 2,
      'customers-emea|customers': 3, 'customers-emea|open-opps': 11, 'customers-emea|prospects': 3, 'customers-emea|other': 3,
      'customers-apac|customers': 27, 'customers-apac|open-opps': 5, 'customers-apac|prospects': 2, 'customers-apac|other': 16,
      'customers-latam|customers': 23, 'customers-latam|open-opps': 1, 'customers-latam|prospects': 7, 'customers-latam|other': 18,
      'customers|customers-std': 55, 'customers|customers-msa': 28, 'customers|customers-engaged': 16,
      'open-opps|customers-std': 101, 'open-opps|customers-msa': 51, 'open-opps|customers-engaged': 26,
      'prospects|customers-std': 83, 'prospects|customers-msa': 43, 'prospects|customers-engaged': 21,
      'other|customers-std': 473, 'other|customers-msa': 242, 'other|customers-engaged': 134,
      'customers-std|customers-std': 14, 'customers-std|customers-msa': 7, 'customers-std|customers-engaged': 7,
      'customers-amer|customers-std': 2, 'customers-amer|customers-msa': 2, 'customers-amer|customers-engaged': 2,
      'customers-emea|customers-std': 3, 'customers-emea|customers-msa': 1, 'customers-emea|customers-engaged': 1,
      'customers-apac|customers-std': 27, 'customers-apac|customers-msa': 13, 'customers-apac|customers-engaged': 6,
      'customers-latam|customers-std': 23, 'customers-latam|customers-msa': 12, 'customers-latam|customers-engaged': 7
    },
    revenue: {
      'customers|customers': ['$815,000', 18], 'customers|open-opps': ['$1,005,500', 26], 'customers|prospects': ['$197,500', 8],
      'open-opps|customers': ['$1,100,000', 20], 'open-opps|open-opps': ['$502,000', 15], 'open-opps|prospects': ['$232,500', 9],
      'prospects|customers': ['$75,000', 2], 'prospects|open-opps': ['$0', 0], 'prospects|prospects': ['$0', 0],
      'open-opps-std|customers': ['$625,000'], 'open-opps-std|open-opps': ['$85,000'], 'open-opps-std|prospects': ['$57,500'],
      'open-opps-expansion|customers': ['$475,000'], 'open-opps-expansion|open-opps': ['$402,000'], 'open-opps-expansion|prospects': ['$175,000'],
      'open-opps-nb-emea|customers': ['$0'], 'open-opps-nb-emea|open-opps': ['$0'], 'open-opps-nb-emea|prospects': ['$0'],
      'open-opps-emea|customers': ['$0'], 'open-opps-emea|open-opps': ['$15,000'], 'open-opps-emea|prospects': ['$0'],
      'open-opps-whitespace|customers': ['$425,000'], 'open-opps-whitespace|open-opps': ['$85,000'], 'open-opps-whitespace|prospects': ['$22,500']
    }
  };
  /* AcmeCo (offline partner) matrix, partner-acmeco snapshot. */
  var ACMECO_MATRIX = {
    partnerLogo: 'acmeco',
    rows: [ { id: 'customers', name: 'Customers', pops: 4 }, { id: 'open-opps', name: 'Open Opportunities', pops: 5 },
      { id: 'prospects', name: 'Prospects', pops: 2 }, { id: 'other', name: 'Other', pops: 6, notCalculated: true } ],
    cols: [ { id: 'customers', name: 'Customers', pops: 2 }, { id: 'open-opps', name: 'Open Opportunities', pops: 1 }, { id: 'prospects', name: 'Prospects', pops: 1 } ],
    overlaps: {
      'customers|customers': 32, 'customers|open-opps': 46, 'customers|prospects': 68,
      'open-opps|customers': 12, 'open-opps|open-opps': 99, 'open-opps|prospects': 61,
      'prospects|customers': 11, 'prospects|open-opps': 82, 'prospects|prospects': 36,
      'other|customers': 64, 'other|open-opps': 313, 'other|prospects': 252
    },
    revenue: {}
  };

  /* Yaarde matrix from the Navattic forecasting-revenue capture (June 2026, steps 5-6). */
  var YAARDE_MATRIX = {
    partnerLogo: 'yaarde',
    rows: [ { id: 'customers', name: 'Customers', pops: 4 }, { id: 'open-opps', name: 'Open Opportunities', pops: 3 },
      { id: 'prospects', name: 'Prospects', pops: 2 }, { id: 'other', name: 'Other', pops: 5, notCalculated: true } ],
    cols: [ { id: 'customers', name: 'Customers', pops: 2 }, { id: 'open-opps', name: 'Open Opportunities', pops: 1 },
      { id: 'prospects', name: 'Prospects', pops: 1 }, { id: 'other', name: 'Other', pops: 1 } ],
    overlaps: {
      'customers|customers': 45, 'customers|open-opps': 38, 'customers|prospects': 24, 'customers|other': 78,
      'open-opps|customers': 54, 'open-opps|open-opps': 30, 'open-opps|prospects': 12, 'open-opps|other': 70,
      'prospects|customers': 37, 'prospects|open-opps': 7, 'prospects|prospects': 10, 'prospects|other': 50,
      'other|customers': 210, 'other|open-opps': 136, 'other|prospects': 83, 'other|other': 313
    },
    revenue: {
      'customers|customers': ['$880,000', 21], 'customers|open-opps': ['$1,370,500', 31], 'customers|prospects': ['$557,500', 13], 'customers|other': ['$1,828,000', 43],
      'open-opps|customers': ['$962,500', 23], 'open-opps|open-opps': ['$1,019,500', 24], 'open-opps|prospects': ['$412,500', 10], 'open-opps|other': ['$1,527,000', 36],
      'prospects|customers': ['$75,000', 2], 'prospects|open-opps': ['$105,000', 3], 'prospects|prospects': ['$80,000', 2], 'prospects|other': ['$155,000', 4]
    }
  };

  function pl(n){ return n + ' Population' + (n === 1 ? '' : 's'); }

  /* One matrix data cell. big: 80px total cell; otherwise the 32px compact sub cell. */
  function mxCell(d, r, c, big, rowObj, colObj){
    var key = r + '|' + c, mode = d.mode, n, label, kind;
    var counts = d.counts && d.counts.indexOf(key) > -1;
    if(mode === 'revenue'){
      var v = d.revenue[key];
      if(colObj.off){ n = '-'; label = '-- Opportunities'; kind = 'off'; }
      else if(rowObj.notCalculated){ n = '-'; label = 'Not calculated'; kind = 'empty'; }
      else { n = v ? v[0] : '-'; label = v && v[1] != null ? v[1] + ' Opportunit' + (v[1] === 1 ? 'y' : 'ies') : '-- Opportunities'; kind = 'click'; }
    } else {
      var x = d.overlaps[key];
      n = x == null ? '-' : x; label = 'Total Overlaps'; kind = colObj.off ? 'off' : 'click';
    }
    if(counts) kind = 'counts';
    return '<div class="xb-mx__cell xb-mx__cell--'+kind+(big ? '' : ' xb-mx__cell--sm')+'"'+t('cell-' + r + '-' + c)+'>' +
      '<b>'+n+'</b>' + (big ? '<span>'+label+'</span>' : '') +
      '<i class="xb-mx__hov">'+I(kind === 'off' ? 'lock' : kind === 'empty' ? 'information-circle' : 'chevron-right')+'</i></div>';
  }

  /* Account Mapping Matrix (the table only).
     o.data         matrix data (default BOZALA_MATRIX); see BOZALA_MATRIX for the shape
     o.mode         'overlaps' | 'revenue'
     o.viewOpen     true: the view select is focused with its menu open
     o.hideEmpty    switch state
     o.expandRows   [row ids] expanded (shows sub-population rows)
     o.expandCols   [col ids] expanded (shows sub-population columns)
     o.counts       ['rowId|colId', ...] cells the partner shares as counts only (yellow)
     o.overlaps / o.revenue  value overrides merged over the data (e.g. { 'prospects|customers': 91 })
     o.rowPops / o.colPops   { id: n } population-count overrides
     data-t ids: 'cell-<row>-<col>', 'row-expand-<row>', 'col-expand-<col>', 'row-<row>', 'col-<col>',
     'view-select', 'view-overlaps', 'view-revenue', 'hide-empty'. */
  function matrix(o){
    o = o || {};
    var base = o.data || BOZALA_MATRIX;
    var d = { mode: o.mode || 'overlaps', counts: o.counts || [], overlaps: {}, revenue: {} };
    var k;
    for(k in base.overlaps) d.overlaps[k] = base.overlaps[k];
    for(k in (o.overlaps || {})) d.overlaps[k] = o.overlaps[k];
    for(k in base.revenue) d.revenue[k] = base.revenue[k];
    for(k in (o.revenue || {})) d.revenue[k] = o.revenue[k];
    var exR = o.expandRows || [], exC = o.expandCols || [];
    var rowPops = o.rowPops || {}, colPops = o.colPops || {};
    var revenue = d.mode === 'revenue';
    var plogo = base.partnerLogo || 'bozala';

    var head = function(g, isRow){
      var open = (isRow ? exR : exC).indexOf(g.id) > -1;
      var n = (isRow ? rowPops : colPops)[g.id] || g.pops;
      var canExpand = n > 1;
      var subs = open && g.subs ? g.subs : [];
      var wrap = subs.length ? '<div class="xb-mx__pops'+(isRow ? '' : ' xb-mx__pops--row')+'">' + subs.map(function(s, i){
        return (i ? '<i class="xb-mx__div'+(isRow ? '' : ' xb-mx__div--v')+'"></i>' : '') +
          '<div class="xb-mx__pop"'+t((isRow ? 'row-' : 'col-') + s.id)+'><span class="xb-mx__popname"><span class="xb-mx__crm"><img src="'+A.LOGO.salesforce+'" alt=""></span><span>'+s.name+'</span></span>' +
          (s.standard ? '<span class="xb-mx__std">Standard</span>' : '') + '</div>';
      }).join('') + '</div>' : '';
      return '<div class="xb-mx__hc'+(subs.length ? ' is-open' : '')+'"'+t((isRow ? 'row-' : 'col-') + g.id)+'>' +
        '<div class="xb-mx__hi">' +
          '<div class="xb-mx__hl"><span class="xb-mx__logo"><img src="'+src(isRow ? 'crowdblossom' : plogo)+'" alt=""></span>' +
            (canExpand ? '<span class="xb-mx__ex"'+t((isRow ? 'row-expand-' : 'col-expand-') + g.id)+'>'+I(open ? 'xbp-collapse' : 'xbp-expand')+'</span>' : '') + '</div>' +
          '<p class="xb-mx__hn">'+g.name+'</p><p class="xb-mx__hp">'+pl(n)+'</p>' +
        '</div>' + wrap + '</div>';
    };

    var colKeys = function(c){ return exC.indexOf(c.id) > -1 && c.subs ? c.subs.map(function(s){ return s.id; }) : [c.id]; };
    var rowKeys = function(r){ return exR.indexOf(r.id) > -1 && r.subs ? [r.id].concat(r.subs.map(function(s){ return s.id; })) : [r.id]; };

    var thead = '<tr><th class="xb-mx__corner"><div class="xb-mx__actions">' +
        '<div class="xb-mx__switch"'+t('hide-empty')+'><span>Hide Empty Populations</span><button class="xb-pt-switch'+(o.hideEmpty ? ' is-on' : '')+'"><i></i><em>'+(o.hideEmpty ? 'ON' : 'OFF')+'</em></button></div>' +
        '<div class="xb-mx__viewwrap"><div class="xb-mx__view'+(o.viewOpen ? ' is-focus' : '')+'"'+t('view-select')+'><span>'+(revenue ? 'Potential Revenue' : 'Total Overlaps')+'</span>'+I(o.viewOpen ? 'chevron-up' : 'chevron-down')+'</div>' +
          (o.viewOpen ? '<div class="xb-pt-dd xb-pt-dd--view xb-anim-fade"'+t('view-menu')+'><div class="xb-pt-dd__list">' +
            '<div class="xb-pt-dd__opt'+(revenue ? '' : ' is-on')+'"'+t('view-overlaps')+'><span>Total Overlaps</span>'+(revenue ? '' : I('check', 'xb-pt-dd__chk'))+'</div>' +
            '<div class="xb-pt-dd__opt'+(revenue ? ' is-on' : '')+'"'+t('view-revenue')+'><span>Potential Revenue</span>'+(revenue ? I('check', 'xb-pt-dd__chk') : '')+'</div>' +
          '</div></div>' : '') + '</div>' +
      '</div></th>' +
      base.cols.map(function(c){ return '<th>'+head(c, false)+'</th>'; }).join('') + '</tr>';

    var body = base.rows.map(function(r){
      var rk = rowKeys(r);
      return '<tr><th class="xb-mx__rowh">'+head(r, true)+'</th>' + base.cols.map(function(c){
        var ck = colKeys(c);
        var cols = ck.map(function(cid, ci){
          var cells = rk.map(function(rid, ri){
            return (ri ? '<i class="xb-mx__div"></i>' : '') + mxCell(d, rid, cid, ri === 0, r, c);
          }).join('');
          return (ci ? '<i class="xb-mx__div xb-mx__div--v"></i>' : '') + '<div class="xb-mx__col">'+cells+'</div>';
        }).join('');
        return '<td><div class="xb-mx__seg">'+cols+'</div></td>';
      }).join('') + '</tr>';
    }).join('');

    return '<div class="xb-mx"'+t('matrix')+'><table class="xb-mx__t"><thead>'+thead+'</thead><tbody>'+body+'</tbody></table></div>';
  }

  /* Full partner page (main area): header + tabs + alert + Overview matrix or Partner Data.
     o: partnerHeader options, o.matrix (matrix options) or o.dataTab (partnerData options),
     o.scroll: px the page is scrolled down (the app scrolls the whole page, header included).
     o.impact: true or partnerImpact options: the Partner Impact cards above the matrix (Overview). */
  function partnerPage(o){
    o = o || {};
    var tab = o.tab || 'overview';
    var content = tab === 'data' ? '<div class="xb-pd__pad">' + partnerData(o.dataTab || {}) + '</div>'
      : tab === 'overview' ? (o.impact ? '<div class="xb-pd__pad">' + partnerImpact(o.impact === true ? {} : o.impact) + '</div>' : '') +
        '<div class="xb-pd__mx">' + matrix(o.matrix || {}) + '</div>' : '';
    var inner = partnerHeader(o) + content;
    return '<main class="xb-main xb-pd">' + (o.scroll ? '<div class="xb-pd__scroll" style="transform:translateY(-'+o.scroll+'px)">' + inner + '</div>' : inner) + '</main>';
  }

  /* ============================================================
     3b. PARTNER IMPACT (core tour: win rate, deal size, deal cycle)
     ============================================================ */
  /* The live partner page no longer has the Navattic-era "Partner Impact" panel (core-tour-06); the app shows
     these three metrics as Performance Dashboard cards (c-performance-dashboard-card, measure-closed snapshot,
     Oct 2026). This is that card set, scoped to one partner, placed above the matrix by partnerPage({ impact }).
     o.partner   partner name (default 'Bozala')
     o.title / o.text   section heading and description
     o.cards     [{ id, label, sub, icon, value, base, baseText }] (default: opportunity size, time-to-close, win rate
                 with the CrowdBlossom values: $80K vs $65K, 45 days vs 60 days, 55% vs 20%)
     data-t: 'impact', 'impact-<id>' (opp-size | time-to-close | win-rate), 'impact-link' */
  function partnerImpact(o){
    o = o || {};
    var name = o.partner || 'Bozala';
    var cards = o.cards || [
      { id: 'opp-size', label: 'Average opportunity size', sub: 'Amount', icon: 'opportunity', value: '$80K', base: '$65K' },
      { id: 'time-to-close', label: 'Average time-to-close', sub: 'Time', icon: 'time', value: '45 days', base: '60 days' },
      { id: 'win-rate', label: 'Average win rate', sub: 'Rate', icon: 'trophy', value: '55%', base: '20%' }
    ];
    return '<section class="xb-pi"'+t('impact')+'>' +
      '<div class="xb-pi__title"><h2>'+(o.title || 'Partner Impact')+'</h2><p>'+(o.text || 'A top-line summary of all closed opportunities with '+name+'.') +
        ' <a'+t('impact-link')+'>How we calculate it'+I('open-link')+'</a></p></div>' +
      '<div class="xb-pi__cards">' + cards.map(function(c){
        return '<div class="xb-pi__card"'+t('impact-' + c.id)+'><b class="xb-pi__lbl">'+c.label+'</b>' +
          '<span class="xb-pi__sub">'+c.sub+' <u>with '+name+' customers</u></span>' +
          '<div class="xb-pi__val">'+I(c.icon)+'<span>'+c.value+'</span></div>' +
          '<div class="xb-pi__base"><b>'+c.base+'</b><span> without </span><span>'+(c.baseText || name)+'</span></div></div>';
      }).join('') + '</div>' +
    '</section>';
  }

  /* Core tour (Navattic core-tour, steps 7-13): the Bozala matrix numbers the tour quotes
     (77 Bozala customers that are your prospects), for matrix({ overlaps, revenue }). */
  var CORE_TOUR = {
    overlaps: { 'customers|customers': 14, 'customers|open-opps': 26, 'customers|prospects': 15,
      'open-opps|customers': 15, 'open-opps|open-opps': 4, 'open-opps|prospects': 4,
      'prospects|customers': 77, 'prospects|open-opps': 0, 'prospects|prospects': 0 },
    revenue: { 'customers|customers': ['$670,000', 15], 'customers|open-opps': ['$985,500', 27], 'customers|prospects': ['$0', 0],
      'open-opps|customers': ['$550,000', 11], 'open-opps|open-opps': ['$75,000', 2], 'open-opps|prospects': ['$0', 0],
      'prospects|customers': ['$0', 0], 'prospects|open-opps': ['$0', 0], 'prospects|prospects': ['$0', 0] }
  };

  /* ============================================================
     4. ADD A PARTNER MODAL
     ============================================================ */
  var SEARCH = {
    adcore: [ { name: 'Adcore', domain: 'adcore.com', logo: 'adcore', onCb: true }, { name: 'AdCore Local', domain: 'adcorelocal.com', logo: 'adcorelocal' },
      { name: 'AdCore Digital Agency', domain: 'adcore.ua', logo: 'adcore-ua' }, { name: 'AdCore', domain: 'adcore.be', logo: 'adcore-be' }, { name: 'Adcore', domain: 'adcore.es', logo: 'adcore-es' } ],
    capitalone: [ { name: 'Capital One', domain: 'capitalone.com', logo: 'capitalone' }, { name: 'Capital One Shopping', domain: 'capitaloneshopping.com', logo: 'capitalone-shopping' },
      { name: 'Capital One Travel', domain: 'capitalonetravel.com', logo: 'capitalone-travel' }, { name: 'Capital One UK', domain: 'capitalone.co.uk', logo: 'capitalone-uk' },
      { name: 'Capital One Real Estate', domain: 'capitaloneqa.com', logo: 'capitalone-re' } ]
  };

  /* Add a Partner modal.
     o.query     text typed in Select Partner (search state) e.g. 'Adcore'
     o.results   dropdown rows [{ name, domain, logo, onCb }] (default SEARCH[slug(query)]); shown when o.query and not o.selected
     o.selected  { name, logo, onCb } the chosen company (onCb: discoverable on Crossbeam)
     o.email / o.message  typed values (empty: placeholders)
     o.cc        activation toggle on
     o.anim      animate in */
  function inviteModal(o){
    o = o || {};
    var sel = o.selected;
    var searching = !!o.query && !sel;
    var results = o.results || SEARCH[slug(o.query || '').replace(/-/g, '')] || [];
    var field = sel
      ? '<div class="xb-iv__sel"'+t('partner-select')+'><span class="xb-iv__av"><img src="'+src(sel.logo)+'" alt=""></span><span class="xb-iv__val">'+sel.name+'</span>' +
          (sel.onCb ? '<span class="xb-iv__oncb">on Crossbeam</span>' : '') + I('chevron-down', 'xb-iv__chev') + '</div>'
      : '<div class="xb-iv__sel'+(searching || o.focus ? ' is-focus' : '')+'"'+t('partner-select')+'>' +
          (o.query ? '<span class="xb-iv__val">'+o.query+'</span>' : '<span class="xb-iv__ph">Search for a partner</span>') + I(searching ? 'chevron-up' : 'chevron-down', 'xb-iv__chev') + '</div>';
    var dd = searching ? '<div class="xb-pt-dd xb-pt-dd--search xb-anim-fade"'+t('partner-results')+'><div class="xb-pt-dd__list">' + results.map(function(r, i){
        return '<div class="xb-pt-dd__opt'+(i === 0 ? ' is-active' : '')+'"'+t('result-' + i)+'><span class="xb-iv__av"><img src="'+src(r.logo)+'" alt=""></span><span class="xb-pt-dd__lbl">'+r.name+'</span>' +
          '<span class="xb-iv__dom"> ('+r.domain+') </span>' + (r.onCb ? '<span class="xb-iv__oncb">on Crossbeam</span>' : '') + '</div>';
      }).join('') + '</div><div class="xb-iv__ddfoot"><button class="xb-iv__invite"'+t('invite-new')+'>'+I('add')+'<span>Invite "'+o.query+'" to Crossbeam</span></button></div></div>' : '';
    var section = sel
      ? '<section class="xb-iv__sec">' +
          '<div class="xb-iv__card">' +
            '<div class="xb-iv__head">'+avatar(sel.logo, 'md', 'partner')+'<div><p class="xb-iv__ht">Connect with '+sel.name+'</p><p class="xb-iv__hs">Invite this partner to securely share data and map accounts together.</p></div></div>' +
            '<div class="xb-iv__form">' +
              '<div><div class="xb-iv__ct"><p>Partner Contact</p>'+(sel.onCb ? '<span class="xb-iv__tag">Optional</span>' : '<span class="xb-iv__tag xb-iv__tag--req">Required</span>')+'</div>' +
                '<p class="xb-iv__cs">'+(sel.onCb ? 'Add an email to reach the right person. Leave empty to notify the company admin.' : 'This email will receive the invitation to join Crossbeam.')+'</p></div>' +
              '<div class="xb-iv__inputs">' +
                '<div class="xb-iv__in'+(o.email ? ' has-val' : '')+'"'+t('contact-email')+'>'+(o.email || (sel.onCb ? 'Contact email (optional)' : 'Contact email'))+'</div>' +
                '<div class="xb-iv__ta'+(o.message ? ' has-val' : '')+'"'+t('contact-message')+'>'+(o.message || 'Message (optional)')+'</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="xb-iv__cc"'+t('activation-cc')+'>'+I('team')+'<div><p class="xb-iv__cct">Help your partner get started faster</p><p class="xb-iv__ccs">CC our Partner Activation team to provide personalized support</p></div>' +
            '<button class="xb-pt-switch'+(o.cc ? ' is-on' : '')+'"><i></i><em>'+(o.cc ? 'ON' : 'OFF')+'</em></button></div>' +
        '</section>'
      : '';
    var ready = sel && (sel.onCb || !!o.email);
    return '<div class="xb-overlay'+(o.anim ? ' xb-anim-fade' : '')+'"></div>' +
      '<div class="xb-iv'+(sel ? ' is-tall' : '')+(o.anim ? ' xb-anim' : '')+'"'+t('invite-modal')+'>' +
        '<button class="xb-iv__x"'+t('invite-close')+'>'+I('xbp-xmark')+'</button>' +
        '<div class="xb-iv__top"><div><h3>Add a Partner</h3><p>Invite a partner to start sharing data on Crossbeam.</p></div></div>' +
        '<div class="xb-iv__body">' +
          '<div class="xb-iv__field"><label>Select Partner</label><div class="xb-iv__fw">'+field+dd+'</div></div>' +
          section +
        '</div>' +
        '<div class="xb-iv__foot">' +
          '<button class="xb-iv__copy"'+t('copy-invite-link')+'>'+I('link')+'<span>Copy Invite Link</span></button>' +
          '<button class="xb-iv__cancel"'+t('invite-cancel')+'><span>Cancel</span></button>' +
          '<button class="xb-iv__send'+(ready ? '' : ' is-off')+'"'+t('send-invitation')+'><span>Send Invitation</span></button>' +
        '</div>' +
      '</div>';
  }

  /* ============================================================
     5. OFFLINE PARTNER: PARTNER DATA TAB
     ============================================================ */
  /* o.standard  [{ name, count } | { name, empty: true }] (default AcmeCo: Customers 25, Open Opportunities 99, Prospects 100)
     o.custom    [{ name, tag, count }]
     o.alert     show the "You fully control..." callout (default true)
     data-t: 'pop-<slug>', 'delete-<slug>', 'create-<slug>', 'od-create-population', 'watch-video' */
  function odRow(p, last){
    var id = slug(p.name);
    if(p.empty){
      return '<div class="xb-od__row'+(last ? ' is-last' : '')+'"'+t('pop-' + id)+'><div class="xb-od__name"><b>'+p.name+'</b><span class="xb-od__rec">Recommended</span></div>' +
        '<div class="xb-od__end xb-od__end--create">'+A.btn('Create', { size: 'sm', icon: 'add', t: 'create-' + id })+'</div></div>';
    }
    return '<div class="xb-od__row'+(last ? ' is-last' : '')+'"'+t('pop-' + id)+'><div class="xb-od__name"><b>'+p.name+'</b>'+(p.tag ? '<span class="xb-od__tag">'+p.tag+'</span>' : '')+'</div>' +
      '<div class="xb-od__end"><span class="xb-od__count">'+p.count+'</span><button class="xb-od__del"'+t('delete-' + id)+'><span>Delete</span></button></div></div>';
  }
  function odTable(rows){
    return '<div class="xb-od__table"><div class="xb-od__th"><span>Population Name</span><span>Records Count</span></div>' +
      rows.map(function(r, i){ return (i ? '<i class="xb-od__hr"></i>' : '') + odRow(r, i === rows.length - 1); }).join('') + '</div>';
  }
  function partnerData(o){
    o = o || {};
    var std = o.standard || [{ name: 'Customers', count: 25 }, { name: 'Open Opportunities', count: 99 }, { name: 'Prospects', count: 100 }];
    var custom = o.custom || [{ name: 'Custom pop test', tag: 'Customers', count: 8 }];
    return '<div class="xb-od">' +
      (o.alert === false ? '' : '<div class="xb-od__alert"'+t('offline-alert')+'><img src="'+src('pam')+'" alt=""><div><p class="xb-od__at">You fully control the data for offline partners</p><p class="xb-od__as">Upload data on your partners behalf, it will only be shared with members of your team</p></div>' +
        '<button class="xb-od__video"'+t('watch-video')+'>'+I('play')+'<span>Watch a video</span></button><button class="xb-od__x">'+I('x')+'</button></div>') +
      '<div class="xb-od__sec"><div><h2>Standard Populations</h2><p>For an optimal use of Crossbeam, define your Customers, your Prospects, and your Open Opportunities</p></div></div>' +
      odTable(std) +
      '<div class="xb-od__sec xb-od__sec--custom"><div><h2>Custom Populations</h2><p>Create custom populations for specific segments of your Customers, Prospects, Open Opportunities, or for other groups, and share them with partners when needed</p></div>' +
        '<button class="xb-od__create"'+t('od-create-population')+'>'+I('add')+'<span>Create Population</span></button></div>' +
      '<div class="xb-od__tools"><div class="xb-pt-seg"><button class="xb-pt-segtab is-on"><span>All</span></button><button class="xb-pt-segtab"><span>Customers</span></button>' +
        '<button class="xb-pt-segtab is-off"><span>Open Opportunities</span></button><button class="xb-pt-segtab is-off"><span>Prospects</span></button><button class="xb-pt-segtab is-off"><span>Other</span></button></div>' +
        '<div class="xb-pl__search xb-od__search">'+I('search')+'<span>Search for populations</span></div></div>' +
      odTable(custom) +
    '</div>';
  }

  A.partners = {
    PARTNERS: PARTNERS, SORTS: SORTS, HEADERS: HEADERS, BOZALA_MATRIX: BOZALA_MATRIX, ACMECO_MATRIX: ACMECO_MATRIX, YAARDE_MATRIX: YAARDE_MATRIX, SEARCH: SEARCH, LOGOS: LOGOS,
    avatar: avatar, scoreTag: scoreTag, partnerRow: partnerRow, sortMenu: sortMenu, partnersPage: partnersPage,
    partnerHeader: partnerHeader, matrix: matrix, partnerPage: partnerPage, inviteModal: inviteModal, partnerData: partnerData,
    TAGS: TAGS, TAG_PARTNERS: TAG_PARTNERS, CORE_TOUR: CORE_TOUR, sortTags: sortTags, filterByTags: filterByTags, countsFor: countsFor,
    renameTag: renameTag, withTag: withTag, hiddenTags: hiddenTags, emptyState: emptyState, tagFilter: tagFilter,
    partnerTagsModal: partnerTagsModal, addToPartnersModal: addToPartnersModal, deleteTagModal: deleteTagModal, partnerImpact: partnerImpact
  };

  /* ---------- gallery ---------- */
  var FULL = { w: 1280, h: 800 };
  var shell = function(main){ return A.sidebar({ group: 'partners', active: 'Partner List' }) + main; };
  A.gallery('Partners', 'My Partners list (All tab, list view)', function(){ return shell(partnersPage({})); }, FULL);
  A.gallery('Partners', 'My Partners: sort menu open (Partner Name A-Z selected)', function(){ return shell(partnersPage({ sortOpen: true })); }, FULL);
  A.gallery('Partners', 'My Partners: sorted by Potential Revenue (descending)', function(){
    var rows = PARTNERS.slice().sort(function(a, b){ return parseInt(b.revenue.replace(/\D/g, ''), 10) - parseInt(a.revenue.replace(/\D/g, ''), 10); });
    return shell(partnersPage({ partners: rows, sort: 'revenue-desc' }));
  }, FULL);
  A.gallery('Partners', 'My Partners: Offline tab, grid toggle active, search typed', function(){
    return shell(partnersPage({ tab: 'offline', view: 'grid', search: 'Acme', partners: PARTNERS.filter(function(p){ return p.kind !== 'connected'; }) }));
  }, FULL);
  A.gallery('Partners', 'Partner row states: offline, managed, connected High, connected Medium', function(){
    return '<div class="xb-pl__rows" style="padding:16px">' + [PARTNERS[0], PARTNERS[1], PARTNERS[2], PARTNERS[7]].map(partnerRow).join('') + '</div>';
  }, { w: 1064, h: 640 });
  A.gallery('Partners', 'Partner page: Bozala, Overview, alert, Total Overlaps', function(){ return shell(partnerPage({ partner: 'bozala', alert: true })); }, FULL);
  A.gallery('Partners', 'Partner page: Bozala, view menu open', function(){ return shell(partnerPage({ partner: 'bozala', alert: true, matrix: { viewOpen: true } })); }, FULL);
  A.gallery('Partners', 'Partner page: Bozala, Potential Revenue', function(){ return shell(partnerPage({ partner: 'bozala', alert: true, matrix: { mode: 'revenue' } })); }, FULL);
  A.gallery('Partners', 'Partner page: Bozala, Potential Revenue, Open Opportunities row expanded', function(){ return shell(partnerPage({ partner: 'bozala', alert: true, matrix: { mode: 'revenue', expandRows: ['open-opps'] } })); }, FULL);
  A.gallery('Partners', 'Partner page: Bozala, Customers row expanded', function(){ return shell(partnerPage({ partner: 'bozala', alert: true, matrix: { expandRows: ['customers'] } })); }, FULL);
  A.gallery('Partners', 'Partner page: Bozala, Customers row and column expanded', function(){ return shell(partnerPage({ partner: 'bozala', alert: true, matrix: { expandRows: ['customers'], expandCols: ['customers'] } })); }, FULL);
  A.gallery('Partners', 'Matrix: counts-only (yellow) cells and quiz values (Prospects x Customers = 91)', function(){
    return '<div style="padding:16px 0 0 16px">' + matrix({ counts: ['customers|prospects', 'open-opps|prospects', 'prospects|prospects', 'other|prospects'], overlaps: { 'prospects|customers': 91 } }) + '</div>';
  }, { w: 1064, h: 560 });
  A.gallery('Partners', 'Partner page: Yaarde, view menu open', function(){ return shell(partnerPage({ partner: 'yaarde', alert: true, matrix: { data: YAARDE_MATRIX, viewOpen: true } })); }, FULL);
  A.gallery('Partners', 'Partner page: Yaarde, Potential Revenue', function(){ return shell(partnerPage({ partner: 'yaarde', alert: true, matrix: { data: YAARDE_MATRIX, mode: 'revenue' } })); }, FULL);
  A.gallery('Partners', 'Partner page: Bozala, Potential Revenue, Open Opportunities expanded, scrolled 120px', function(){ return shell(partnerPage({ partner: 'bozala', alert: true, scroll: 120, matrix: { mode: 'revenue', expandRows: ['open-opps'] } })); }, FULL);
  A.gallery('Partners', 'Partner page: AcmeCo (offline), Overview', function(){ return shell(partnerPage({ partner: 'acmeco', matrix: { data: ACMECO_MATRIX } })); }, FULL);
  A.gallery('Partners', 'Partner page: AcmeCo (offline), Partner Data', function(){ return shell(partnerPage({ partner: 'acmeco', tab: 'data' })); }, FULL);
  A.gallery('Partners', 'Partner page: AcmeCo, Partner Data with Prospects missing (Create)', function(){
    return shell(partnerPage({ partner: 'acmeco', tab: 'data', dataTab: { standard: [{ name: 'Customers', count: 25 }, { name: 'Open Opportunities', count: 99 }, { name: 'Prospects', empty: true }] } }));
  }, FULL);
  A.gallery('Partners', 'Partner header: Bozala, Lists tab, no alert', function(){ return '<div class="xb-pd" style="position:relative">' + partnerHeader({ partner: 'bozala', tab: 'lists' }) + '</div>'; }, { w: 1064, h: 240 });
  var LIST_BG = function(){ return shell(partnersPage({})); };
  A.gallery('Partners', 'Add a Partner: empty', function(){ return LIST_BG() + inviteModal({}); }, { modal: true });
  A.gallery('Partners', 'Add a Partner: searching "Adcore" (results)', function(){ return LIST_BG() + inviteModal({ query: 'Adcore' }); }, { modal: true });
  A.gallery('Partners', 'Add a Partner: Adcore selected (discoverable, Send enabled)', function(){ return LIST_BG() + inviteModal({ selected: SEARCH.adcore[0] }); }, { modal: true });
  A.gallery('Partners', 'Add a Partner: searching "Capital One" (results)', function(){ return LIST_BG() + inviteModal({ query: 'Capital One' }); }, { modal: true });
  A.gallery('Partners', 'Add a Partner: Capital One selected (contact required, Send disabled)', function(){ return LIST_BG() + inviteModal({ selected: SEARCH.capitalone[0] }); }, { modal: true });
  A.gallery('Partners', 'Add a Partner: Capital One with email + message, activation on (Send enabled)', function(){
    return LIST_BG() + inviteModal({ selected: SEARCH.capitalone[0], email: 'alex.morgan@example.com', message: 'Hi Alex, let\u2019s map our accounts together on Crossbeam. Matt Brewer, CrowdBlossom', cc: true });
  }, { modal: true });

  /* ---------- gallery: partner tags (bulk-add-tags, edit-delete-tags, filter-tags, add-partner-tags) ---------- */
  var TP = TAG_PARTNERS;
  var tagsPage = function(o){ o.partners = o.partners || TP; return shell(partnersPage(o)); };
  A.gallery('Partners', 'Tags: partner list with tag-demo tags (Bozala 4 tags)', function(){ return tagsPage({}); }, FULL);
  A.gallery('Partners', 'Tags: Partner Tags filter open (OR)', function(){ return tagsPage({ tagFilter: { open: true } }); }, FULL);
  A.gallery('Partners', 'Tags: filter EMEA ticked (OR), list filtered', function(){ return tagsPage({ tagFilter: { open: true, checked: ['EMEA'] } }); }, FULL);
  A.gallery('Partners', 'Tags: filter EMEA + Channel Partner (OR), list filtered', function(){ return tagsPage({ tagFilter: { open: true, checked: ['Channel Partner', 'EMEA'] } }); }, FULL);
  A.gallery('Partners', 'Tags: EMEA + Channel Partner (OR), filter closed', function(){ return tagsPage({ tagFilter: { checked: ['Channel Partner', 'EMEA'] } }); }, FULL);
  A.gallery('Partners', 'Tags: EMEA + Channel Partner with AND, no results', function(){ return tagsPage({ tagFilter: { open: true, op: 'and', checked: ['Channel Partner', 'EMEA'] } }); }, FULL);
  A.gallery('Partners', 'Tags: filtered by clicking the Tech Partner chip', function(){ return tagsPage({ tagFilter: { checked: ['Tech Partner'] } }); }, FULL);
  var EDT = TAGS;
  A.gallery('Partners', 'Tags: Phone three-dots open (rename row)', function(){ return tagsPage({ tagFilter: { open: true, scrollTo: 'Phone', edit: { tag: 'Phone' } } }); }, FULL);
  A.gallery('Partners', 'Tags: Phone renamed to "Phone Tech Partner" (typed)', function(){ return tagsPage({ tagFilter: { open: true, scrollTo: 'Phone', edit: { tag: 'Phone', value: 'Phone Tech Partner', focus: true } } }); }, FULL);
  var RENAMED = renameTag(EDT, 'Phone', 'Phone Tech Partner');
  var PHONE_ROWS = withTag(TP, 'Phone Tech Partner', ['Bozala']);
  A.gallery('Partners', 'Tags: "Phone Tech Partner" saved (list + card)', function(){ return tagsPage({ partners: PHONE_ROWS, tagFilter: { open: true, tags: RENAMED, scrollTo: 'Phone Tech Partner', edit: { tag: 'Phone Tech Partner' } } }); }, FULL);
  A.gallery('Partners', 'Tags: Delete Tag? confirmation', function(){
    return tagsPage({ partners: PHONE_ROWS, tagFilter: { open: true, tags: RENAMED, scrollTo: 'Phone Tech Partner', edit: { tag: 'Phone Tech Partner' } } }) + deleteTagModal({});
  }, { modal: true });
  A.gallery('Partners', 'Tags: tag deleted (toast)', function(){ return tagsPage({ toast: '"Phone Tech Partner" tag successfully deleted' }); }, FULL);
  A.gallery('Partners', 'Tags: PAM: Amanda three-dots open', function(){ return tagsPage({ tagFilter: { open: true, scrollTo: 'PAM: Amanda', edit: { tag: 'PAM: Amanda' } } }); }, FULL);
  var AMANDA_BG = function(){ return tagsPage({ tagFilter: { open: true, scrollTo: 'PAM: Amanda', edit: { tag: 'PAM: Amanda' } } }); };
  A.gallery('Partners', 'Tags: Add to Partners modal, empty', function(){ return AMANDA_BG() + addToPartnersModal({ tag: 'PAM: Amanda' }); }, { modal: true });
  A.gallery('Partners', 'Tags: Add to Partners, partner dropdown open', function(){ return AMANDA_BG() + addToPartnersModal({ tag: 'PAM: Amanda', open: true }); }, { modal: true });
  A.gallery('Partners', 'Tags: Add to Partners, Bozala picked (dropdown open)', function(){ return AMANDA_BG() + addToPartnersModal({ tag: 'PAM: Amanda', open: true, selected: ['Bozala'], active: 'Bozala' }); }, { modal: true });
  A.gallery('Partners', 'Tags: Add to Partners, Bozala + Holver selected', function(){ return AMANDA_BG() + addToPartnersModal({ tag: 'PAM: Amanda', selected: ['Bozala', 'Holver'] }); }, { modal: true });
  A.gallery('Partners', 'Tags: PAM: Amanda added to Bozala + Holver (toast)', function(){
    return tagsPage({ partners: withTag(TP, 'PAM: Amanda', ['Bozala', 'Holver']), toast: 'Successfully updated tag "PAM: Amanda"' });
  }, FULL);
  var NO_PHONE = EDT.filter(function(x){ return x !== 'Phone'; });
  var BOZ4 = TP[2].tags;
  A.gallery('Partners', 'Tags: Bozala Tags modal, 4 tags', function(){ return tagsPage({}) + partnerTagsModal({ options: NO_PHONE }); }, { modal: true });
  A.gallery('Partners', 'Tags: Bozala Tags modal, suggestions open', function(){ return tagsPage({}) + partnerTagsModal({ options: NO_PHONE, open: true }); }, { modal: true });
  A.gallery('Partners', 'Tags: Bozala Tags modal, APAC added', function(){ return tagsPage({}) + partnerTagsModal({ options: NO_PHONE, tags: BOZ4.concat(['APAC']), focus: true, save: true }); }, { modal: true });
  A.gallery('Partners', 'Tags: Bozala Tags modal, "Phone" typed (+ Add)', function(){ return tagsPage({}) + partnerTagsModal({ options: NO_PHONE, tags: BOZ4.concat(['APAC']), typed: 'Phone', save: true }); }, { modal: true });
  A.gallery('Partners', 'Tags: Bozala Tags modal, 6 tags', function(){ return tagsPage({}) + partnerTagsModal({ options: NO_PHONE, tags: BOZ4.concat(['APAC', 'Phone']), save: true }); }, { modal: true });
  A.gallery('Partners', 'Tags: Bozala saved with 6 tags (toast)', function(){
    return tagsPage({ partners: withTag(withTag(TP, 'APAC', ['Bozala']), 'Phone', ['Bozala']), toast: 'Successfully updated tags for Bozala' });
  }, FULL);
  A.gallery('Partners', 'Core tour: Bozala page with Partner Impact', function(){ return shell(partnerPage({ partner: 'bozala', impact: true, matrix: { overlaps: CORE_TOUR.overlaps, revenue: CORE_TOUR.revenue } })); }, FULL);
  A.gallery('Partners', 'Core tour: matrix, 77 Bozala customers that are your prospects', function(){ return shell(partnerPage({ partner: 'bozala', alert: true, matrix: { overlaps: CORE_TOUR.overlaps, revenue: CORE_TOUR.revenue } })); }, FULL);
  A.gallery('Partners', 'Core tour: matrix, Potential Revenue', function(){ return shell(partnerPage({ partner: 'bozala', alert: true, matrix: { mode: 'revenue', overlaps: CORE_TOUR.overlaps, revenue: CORE_TOUR.revenue } })); }, FULL);
})();

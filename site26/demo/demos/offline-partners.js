/* ============================================================
   WEBSITE COPY of the Academy demo "offline-partners" for the redesign
   /what-is-crossbeam/offline-partners page (Dec 14, 2026). The live page
   embeds the Navattic tour this demo remakes, and the redesign keeps the
   live copy exactly, draft 1 kept the Navattic copy. Draft 2 (Dec 14) rewrote every tip in
   capability voice, no quiz (feedback: web demos are not lessons). Also:
   the CSV preview rows were real companies (Navattic capture); they are
   fictional here (redesign rule: every company in demo data is fake).
   ============================================================ */
/* ============================================================
   DEMO: Offline partners (partners not on Crossbeam)
   Remake of the Navattic "Offline Partners: Partners Not On Crossbeam
   (2026)", rebuilt on the current app UI (Oct 2026). Copy is the
   Navattic copy, edited only where noted:
     - step 10: "Save Population" is now "Create population" (the
       current Create Population modal's save button label)
     - step 2: "Your Offline Partner (AcmeCo)" kept; the click target is
       the AcmeCo name in the My Partners list
     - steps 8 and 11: stray spaces inside the bold text removed
       ("Continue " and "Congratulations! ")
     - step 11: the Navattic "To Start Over, Click Here" button is
       replaced by the player's own Start over
     - quiz (step 4): the wrong-answer explanations are new (the
       Navattic had none); they only point at what the screen shows
   Sample data: the CrowdBlossom demo org (AcmeCo offline partner,
   Customers 25, Open Opportunities 99, Prospects 100 records as in
   the Navattic capture). CSV file names from the Navattic capture.
   ============================================================ */
(function(){
  'use strict';
  var A = window.XBApp;
  /* first rows of the AcmeCo prospects CSV preview, from the Navattic capture (offline-partners shot 9) */
  var PREVIEW = [
    ['Adwell Media', 'adwellmedia.com', 'Singapore'], ['Akerford', 'akerfordlabs.com', 'Spain'], ['Alderline', 'alderline.com', 'Australia'],
    ['Allmere', 'allmere.io', 'United Kingdom'], ['Amberfield Power', 'amberfieldpower.com', 'Canada'], ['Amesbury Financial', 'amesburyfinancial.com', 'United Kingdom'],
    ['Apexvale Chat', 'apexvalechat.com', 'Finland'], ['Arclume', 'arclume.com', 'Singapore'], ['Arkwell', 'arkwell.com', 'USA'], ['Ascott Resources', 'ascottresources.com', 'Spain']
  ];

  var FILES = ['Acmecoprospects', 'Offlinepartneracmecocustomers2', 'Offlinepartneracmecoopptys2'];

  function render(s, prev){
    var P = A.partners, page;
    if(s.page === 'list'){
      page = P.partnersPage({});
    } else {
      page = P.partnerPage({
        partner: 'acmeco', tab: s.tab,
        matrix: { data: P.ACMECO_MATRIX },
        dataTab: { standard: [
          { name: 'Customers', count: 25 },
          { name: 'Open Opportunities', count: 99 },
          s.prospects ? { name: 'Prospects', count: 100 } : { name: 'Prospects', empty: true }
        ] }
      });
    }
    var c = s.create;
    var m = s.modal === 'create'
      ? A.populations.createModal({ type: 'Prospects', mode: 'csv', tab: c.tab, file: c.file, files: FILES, menu: c.menu,
          /* the CSV filters view as captured by Navattic: Status is Prospect, 100 matching records */
          filters: { object: 'AcmeCoProspects', field: 'Status', values: ['Prospect'] },
          previewCols: ['Company Name', 'Company Website', 'Country'], previewCount: 100, preview: PREVIEW,
          anim: !prev || prev.modal !== s.modal })
      : '';
    var toast = s.toast ? A.toast(s.toast, !prev || prev.toast !== s.toast) : '';
    return '<div class="xb">' + A.sidebar({ group: 'partners', active: 'Partner List' }) + page + m + toast + '</div>';
  }

  var steps = [
    { kind: 'modal',
      state: { page: 'list', tab: 'overview', prospects: false, modal: null, toast: null, create: { tab: 'details', file: null, menu: null } },
      body: '<p><strong>Offline account mapping</strong></p><p>AcmeCo isn\u2019t on Crossbeam. Its accounts come from CSVs uploaded on its behalf, and two of its three standard Populations are already built.</p>' },
    { kind: 'tip', target: 'partner-acmeco-name', place: 'right', advance: 'click',
      body: '<p><strong>Partner list.</strong> Offline partners sit next to connected partners. Open AcmeCo.</p>' },
    { kind: 'tip', target: 'tab-data', place: 'bottom', advance: 'click', state: { page: 'partner', tab: 'overview' },
      body: '<p><strong>Partner Data</strong> holds the files and Populations you manage for an offline partner.</p>' },
    { kind: 'tip', target: 'pop-customers', place: 'top', advance: 'next', state: { tab: 'data' },
      body: '<p>Customers and Open Opportunities have records. Prospects is still empty.</p>' },
    { kind: 'tip', target: 'create-prospects', place: 'left', advance: 'click',
      body: '<p><strong>Create</strong> builds the Prospects Population from AcmeCo\u2019s data.</p>' },
    { kind: 'tip', target: 'file-select', place: 'right', advance: 'click', state: { modal: 'create' },
      body: '<p><strong>Select file</strong> picks which uploaded CSV the Population uses.</p>' },
    { kind: 'modal', state: { create: { menu: 'file' } },
      body: '<p>AcmeCo\u2019s prospects file is the source for this Population.</p>' },
    { kind: 'tip', target: 'continue', place: 'top', advance: 'click', state: { create: { menu: null, file: 'Acmecoprospects' } },
      body: '<p><strong>Continue</strong> to preview the records and add filters.</p>' },
    { kind: 'modal', state: { create: { tab: 'filters' } },
      body: '<p><strong>Filters</strong> narrow the file to the records you want. Here, Status is Prospect: 100 records.</p>' },
    { kind: 'tip', target: 'create-population', place: 'top', advance: 'click',
      body: '<p><strong>Create population</strong> adds it to AcmeCo\u2019s Partner Data.</p>' },
    { kind: 'modal', state: { modal: null, prospects: true, toast: '\u201cProspects\u201d population has been created successfully' },
      body: '<p>AcmeCo now has all three standard Populations, and its overlaps show in the Account Mapping matrix like any partner\u2019s.</p>' }
  ];

  window.AcademyDemo.register('offline-partners', {
    title: 'Offline partners: partners not on Crossbeam',
    summary: 'Open your offline partner AcmeCo, find the missing standard Population, and create its Prospects Population from an uploaded CSV.',
    source: 'Remake of the Navattic demo "Offline Partners: Partners Not On Crossbeam (2026)" on the current app.',
    render: render,
    steps: steps
  });
})();

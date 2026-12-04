(function () {
  'use strict';
  var KEY = 'contractcraft_lite_v1';
  var CURR = { USD: '$', EUR: '€', GBP: '£', VND: '₫' };
  function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function todayISO() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function def() {
    return {
      ref: 'SOW-' + new Date().getFullYear() + '-001',
      date: todayISO(),
      title: 'Website Design & Frontend Build Statement of Work',
      currency: 'USD',
      fee: 2400,
      prov: 'Studio Meridian',
      provEmail: 'hello@studiomeridian.example',
      cliComp: 'Acme Creative Co.',
      cliName: 'Jordan Taylor',
      scope: 'Design and build a responsive 5-section product website with contact form, mobile QA, and deployment support within 14 business days.',
      terms: '1. Compensation: 50% deposit upon signature; 50% upon launch.\n2. Intellectual Property: Full ownership transfers to Client upon 100% final payment.\n3. Revisions: Includes 2 consolidated revision rounds prior to final delivery.',
      sigImg: '',
      typedSig: 'Alex Mercer'
    };
  }
  function load() { try { var r = localStorage.getItem(KEY); return r ? JSON.parse(r) : def(); } catch (e) { return def(); } }
  var d = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function fmtMoney(v, c) {
    if (c === 'VND') return (Number(v) || 0).toLocaleString('vi-VN') + ' ₫';
    return (CURR[c] || '$') + (Number(v) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function renderSheet() {
    var sheet = document.getElementById('contract-sheet');
    var sigHtml = d.sigImg ? '<img src="' + esc(d.sigImg) + '" alt="Signature">' : (d.typedSig ? '<span class="sig-typed">' + esc(d.typedSig) + '</span>' : '');
    sheet.innerHTML =
      '<div>' +
        '<div class="sheet-top-rule"></div>' +
        '<div class="sheet-header"><div><div class="sheet-title">STATEMENT OF WORK</div><div class="sheet-sub">' + esc(d.title) + '</div></div><div class="sheet-ref"><strong>' + esc(d.ref) + '</strong><br>' + esc(d.date) + '</div></div>' +
        '<div class="sheet-parties"><div><div class="sheet-label">Service Provider</div><strong>' + esc(d.prov) + '</strong><br>' + esc(d.provEmail) + '</div><div><div class="sheet-label">Client</div><strong>' + esc(d.cliComp) + '</strong><br>Attn: ' + esc(d.cliName) + '</div></div>' +
        '<div class="sheet-clause"><h3>1. Scope &amp; Deliverables</h3><p>' + esc(d.scope) + '</p></div>' +
        '<div class="sheet-clause"><h3>2. Agreed Project Fee</h3><p>Total Fee: <strong>' + esc(fmtMoney(d.fee, d.currency)) + '</strong> (' + esc(d.currency) + ')</p></div>' +
        '<div class="sheet-clause"><h3>3. Payment, IP &amp; Revision Terms</h3><p>' + esc(d.terms) + '</p></div>' +
      '</div>' +
      '<div>' +
        '<div class="sheet-signatures">' +
          '<div><div class="sheet-label">Provider Signature</div><div class="sig-box-img">' + sigHtml + '</div><div class="sig-meta">' + esc(d.prov) + ' · ' + esc(d.date) + '</div></div>' +
          '<div><div class="sheet-label">Client Acceptance</div><div class="sig-box-img"></div><div class="sig-meta">' + esc(d.cliName) + ' · ' + esc(d.cliComp) + '</div></div>' +
        '</div>' +
        '<div class="sheet-footer"><span>' + esc(d.prov) + '</span><span class="mono">' + esc(d.ref) + '</span></div>' +
      '</div>';
    fit();
  }
  function fit() {
    var st = document.getElementById('paper-stage'), sh = document.getElementById('contract-sheet');
    if (!st || !sh) return;
    var sc = Math.min(1, Math.max(300, st.clientWidth - 48) / (sh.offsetWidth || 794));
    if (sc < 0.99) { sh.style.transform = 'scale(' + sc.toFixed(3) + ')'; sh.style.transformOrigin = 'top center'; sh.style.marginBottom = '-' + Math.round((sh.offsetHeight || 1123) * (1 - sc)) + 'px'; }
    else { sh.style.transform = ''; sh.style.marginBottom = ''; }
  }
  function populate() {
    var m = { 'in-ref': 'ref', 'in-date': 'date', 'in-title': 'title', 'in-currency': 'currency', 'in-fee': 'fee', 'in-prov': 'prov', 'in-prov-email': 'provEmail', 'in-cli-comp': 'cliComp', 'in-cli-name': 'cliName', 'in-scope': 'scope', 'in-terms': 'terms', 'in-typed-sig': 'typedSig' };
    Object.keys(m).forEach(function (id) { document.getElementById(id).value = d[m[id]] !== undefined ? d[m[id]] : ''; });
    var c = document.getElementById('sig-canvas'), ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    if (d.sigImg) { var i = new Image(); i.onload = function () { ctx.drawImage(i, 0, 0, c.width, c.height); }; i.src = d.sigImg; }
    renderSheet();
  }
  function bind() {
    var m = { 'in-ref': 'ref', 'in-date': 'date', 'in-title': 'title', 'in-currency': 'currency', 'in-fee': 'fee', 'in-prov': 'prov', 'in-prov-email': 'provEmail', 'in-cli-comp': 'cliComp', 'in-cli-name': 'cliName', 'in-scope': 'scope', 'in-terms': 'terms', 'in-typed-sig': 'typedSig' };
    Object.keys(m).forEach(function (id) {
      var el = document.getElementById(id);
      var fn = function () { d[m[id]] = el.type === 'number' ? Number(el.value || 0) : el.value; save(); renderSheet(); };
      el.addEventListener('input', fn); el.addEventListener('change', fn);
    });
    var c = document.getElementById('sig-canvas'), ctx = c.getContext('2d'), drawing = false;
    function pt(e) { var r = c.getBoundingClientRect(); var cx = e.touches ? e.touches[0].clientX : e.clientX; var cy = e.touches ? e.touches[0].clientY : e.clientY; return { x: (cx - r.left) * (c.width / r.width), y: (cy - r.top) * (c.height / r.height) }; }
    c.addEventListener('mousedown', function (e) { drawing = true; var p = pt(e); ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p.x, p.y); });
    c.addEventListener('mousemove', function (e) { if (!drawing) return; var p = pt(e); ctx.lineTo(p.x, p.y); ctx.stroke(); });
    window.addEventListener('mouseup', function () { if (!drawing) return; drawing = false; d.sigImg = c.toDataURL('image/png'); save(); renderSheet(); });
    document.getElementById('btn-clear-sig').addEventListener('click', function () { d.sigImg = ''; ctx.clearRect(0, 0, c.width, c.height); save(); renderSheet(); });
    document.getElementById('btn-reset').addEventListener('click', function () { d = def(); save(); populate(); });
    document.getElementById('btn-export-json').addEventListener('click', function () {
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' })); a.download = (d.ref || 'SOW') + '.json'; a.click();
    });
    document.getElementById('btn-export-pdf').addEventListener('click', function () {
      var prev = document.title; document.title = (d.ref || 'SOW') + '_' + (d.cliComp || 'Client').replace(/[^a-zA-Z0-9_-]+/g, '_');
      var sh = document.getElementById('contract-sheet'); sh.style.transform = ''; sh.style.marginBottom = '';
      var done = false; function r() { if (done) return; done = true; document.title = prev; fit(); }
      window.addEventListener('afterprint', r, { once: true }); window.print(); setTimeout(r, 1200);
    });
    window.addEventListener('resize', fit);
  }
  bind(); populate();
})();

/* Dr Ibrahim El Dabah — clinic site behaviour
   Language switch, service rendering, Egyptian mobile validation,
   and the WhatsApp booking message. No build step, no dependencies. */
(function () {
  'use strict';

  var C = SITE.clinic;
  var D = SITE.i18n;
  var LANG_KEY = 'dib_lang';
  var lang = 'ar';
  var lastMessage = '';

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function t(k) { return (D[lang] && D[lang][k]) || (D.ar && D.ar[k]) || ''; }
  function txt(node, v) { if (node) node.textContent = v; }

  /* ---------- language ---------- */
  function initLang() {
    var q = '';
    try { q = new URLSearchParams(location.search).get('lang') || ''; } catch (e) {}
    var saved = '';
    try { saved = localStorage.getItem(LANG_KEY) || ''; } catch (e) {}
    if (q === 'en' || q === 'ar') lang = q;
    else if (saved === 'en' || saved === 'ar') lang = saved;
  }

  function setLang(l, remember) {
    lang = (l === 'en') ? 'en' : 'ar';
    if (remember) { try { localStorage.setItem(LANG_KEY, lang); } catch (e) {} }
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    apply();
  }

  function apply() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    document.title = t('page_title');
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', t('page_desc'));
    var a = $('#langAr'), b = $('#langEn');
    if (a) { a.classList.toggle('on', lang === 'ar'); a.setAttribute('aria-pressed', String(lang === 'ar')); }
    if (b) { b.classList.toggle('on', lang === 'en'); b.setAttribute('aria-pressed', String(lang === 'en')); }

    renderCreds();
    renderServices();
    fillServiceSelect();
    renderClinic();
    refreshVisibleErrors();
  }

  /* ---------- content ---------- */
  function renderCreds() {
    var row = $('#credsRow');
    if (!row) return;
    row.innerHTML = SITE.credentials.map(function (c) {
      return '<span class="cred"><i class="dot"></i>' + esc(c[lang] || c.ar) + '</span>';
    }).join('');
  }

  function renderServices() {
    var grid = $('#svcGrid');
    if (!grid) return;
    grid.innerHTML = SITE.services.map(function (s) {
      var c = s[lang] || s.ar;
      return '<article class="svc">' +
        '<span class="svc-ico"><svg class="i" aria-hidden="true"><use href="#i-' + s.icon + '"></use></svg></span>' +
        '<div><h3>' + esc(c.t) + '</h3><p>' + esc(c.d) + '</p></div>' +
        '</article>';
    }).join('');
  }

  function serviceOptions() {
    var opts = [{ id: SITE.exam.id, label: SITE.exam[lang] || SITE.exam.ar }];
    SITE.services.forEach(function (s) { opts.push({ id: s.id, label: (s[lang] || s.ar).t }); });
    return opts;
  }

  function fillServiceSelect() {
    var sel = $('#f-service');
    if (!sel) return;
    var keep = sel.value;
    sel.innerHTML = '<option value="" disabled>' + esc(t('f_service_pick')) + '</option>' +
      serviceOptions().map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(o.label) + '</option>'; }).join('');
    if (keep) sel.value = keep;
    else sel.selectedIndex = 0;
  }

  function renderClinic() {
    var addr = $('#ctAddr'), note = $('#ctAddrNote'), hours = $('#ctHours'), hnote = $('#ctHoursNote');
    txt(addr, lang === 'ar' ? C.addressAr : C.addressEn);
    txt(note, lang === 'ar' ? C.addressNoteAr : C.addressNoteEn);
    txt(hours, lang === 'ar' ? C.hoursAr : C.hoursEn);
    txt(hnote, lang === 'ar' ? C.hoursNoteAr : C.hoursNoteEn);

    var tel = C.phone ? 'tel:' + C.phone : '';
    var wa = C.whatsapp ? 'https://wa.me/' + intlDigits(C.whatsapp) : '';
    var map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.mapQuery);

    setLink('#stripTel', tel, C.phone);
    setLink('#heroCall', tel, null);
    setLink('#callIco', tel, null);
    setLink('#botCall', tel, null);
    setLink('#ftCall', tel, null);
    setLink('#ctPhone', tel, null);
    setLink('#ctWa', wa, null);
    setLink('#ctMap', map, null);
    setLink('#fbLink', C.facebook, null);
    var num = $('#stripNum'); if (num) txt(num, C.phone || '—');
  }

  function setLink(sel, href, label) {
    var el = $(sel);
    if (!el) return;
    el.setAttribute('href', href || '#');
    if (!href) { el.setAttribute('data-dead', '1'); el.setAttribute('aria-disabled', 'true'); }
    else { el.removeAttribute('data-dead'); el.removeAttribute('aria-disabled'); }
    if (label !== null && label !== undefined) txt(el.querySelector('span') || el, label);
  }

  /* ---------- phone helpers ---------- */
  function asciiDigits(v) {
    return String(v || '')
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
  }
  /* Accepts 01224847000, 0100 000 0000, +20 122 484 7000, 0020..., ٠١٢... */
  function digitsOf(v) {
    var d = asciiDigits(v).replace(/[\s\-()\u2013\u2014.\u00A0]/g, '');
    if (d.indexOf('+') === 0) d = d.slice(1);
    if (d.indexOf('00') === 0) d = d.slice(2);          /* 00 20 ... -> 20 ... */
    if (d.indexOf('20') === 0 && d.length >= 11) d = d.slice(2);  /* country code, no trunk 0 */
    if (d.length === 10 && d.charAt(0) === '1') d = '0' + d;      /* 1xxxxxxxxx -> 01xxxxxxxxx */
    return d;
  }
  /* Egyptian mobile: 11 digits, starting 010 / 011 / 012 / 015 */
  function egMobile(v) {
    var d = digitsOf(v);
    return /^01[0125][0-9]{8}$/.test(d) ? d : '';
  }
  function intlDigits(v) {
    var d = digitsOf(v);
    if (/^01[0125][0-9]{8}$/.test(d)) return '20' + d.slice(1);
    return d;
  }

  /* ---------- dates ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function shiftISO(days) {
    var d = new Date();
    d.setDate(d.getDate() + days);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function dateLabel(iso) {
    if (!iso) return '';
    var p = iso.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    if (isNaN(d.getTime())) return iso;
    try {
      return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB',
        { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch (e) { return iso; }
  }
  function timeLabel(hm) {
    if (!hm) return '';
    var p = hm.split(':');
    var d = new Date(2000, 0, 1, +p[0] || 0, +p[1] || 0);
    try {
      return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB',
        { hour: 'numeric', minute: '2-digit' }).format(d);
    } catch (e) { return hm; }
  }

  /* ---------- validation ---------- */
  var FIELDS = [
    { id: 'f-name', err: 'e-name', key: 'err_name', check: function (v) { return v.trim().length >= 3; } },
    { id: 'f-phone', err: 'e-phone', key: 'err_phone', check: function (v) { return !!egMobile(v); } },
    { id: 'f-service', err: 'e-service', key: 'err_service', check: function (v) { return !!v; } },
    { id: 'f-day', err: 'e-day', key: 'err_day', check: function (v) { return !!v && v >= todayISO(); } },
    { id: 'f-time', err: 'e-time', key: 'err_time', check: function (v) { return !!v; } }
  ];

  function setErr(f, bad) {
    var input = document.getElementById(f.id);
    var box = document.getElementById(f.err);
    if (input) { input.classList.toggle('bad', bad); input.setAttribute('aria-invalid', bad ? 'true' : 'false'); }
    if (box) {
      var key = f.key;
      if (f.id === 'f-day' && input && input.value && input.value < todayISO()) key = 'err_day_past';
      box.textContent = bad ? t(key) : '';
      box.classList.toggle('on', bad);
    }
  }

  function refreshVisibleErrors() {
    FIELDS.forEach(function (f) {
      var box = document.getElementById(f.err);
      if (box && box.classList.contains('on')) setErr(f, true);
    });
  }

  function validate() {
    var firstBad = null;
    FIELDS.forEach(function (f) {
      var el = document.getElementById(f.id);
      var v = el ? el.value : '';
      var bad = !f.check(v);
      setErr(f, bad);
      if (bad && !firstBad) firstBad = el;
    });
    if (firstBad) {
      firstBad.focus({ preventScroll: false });
      try { firstBad.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
      return false;
    }
    return true;
  }

  /* ---------- message ---------- */
  function buildMessage() {
    var name = document.getElementById('f-name').value.trim();
    var phone = egMobile(document.getElementById('f-phone').value) || document.getElementById('f-phone').value.trim();
    var sid = document.getElementById('f-service').value;
    var day = document.getElementById('f-day').value;
    var time = document.getElementById('f-time').value;
    var opt = serviceOptions().filter(function (o) { return o.id === sid; })[0];
    var svc = opt ? opt.label : sid;

    if (lang === 'ar') {
      return [
        'طلب حجز موعد',
        'عيادة ' + C.nameAr + ' — الإسكندرية',
        '',
        'الاسم: ' + name,
        'الموبايل: ' + phone,
        'اليوم المفضل: ' + dateLabel(day),
        'الوقت المفضل: ' + timeLabel(time),
        'الخدمة: ' + svc,
        '',
        '— من موقع العيادة'
      ].join('\n');
    }
    return [
      'Appointment request',
      C.nameEn + ' — Dental Clinic, Alexandria',
      '',
      'Name: ' + name,
      'Mobile: ' + phone,
      'Preferred day: ' + dateLabel(day),
      'Preferred time: ' + timeLabel(time),
      'Service: ' + svc,
      '',
      '— Sent from the clinic website'
    ].join('\n');
  }

  /* ---------- sheet ---------- */
  var sheet, sheetBg, waBtn, msgBox, noWa, copyBtn, lastFocus = null;

  function openSheet() {
    lastMessage = buildMessage();
    if (msgBox) txt(msgBox, lastMessage);
    var href = C.whatsapp ? 'https://wa.me/' + intlDigits(C.whatsapp) + '?text=' + encodeURIComponent(lastMessage) : '';
    if (waBtn) {
      if (href) { waBtn.setAttribute('href', href); waBtn.removeAttribute('hidden'); }
      else { waBtn.setAttribute('href', '#'); waBtn.setAttribute('hidden', 'hidden'); }
    }
    if (noWa) { if (href) noWa.setAttribute('hidden', 'hidden'); else noWa.removeAttribute('hidden'); }
    if (copyBtn) txt(copyBtn, t('sheet_copy'));

    lastFocus = document.activeElement;
    sheetBg.removeAttribute('hidden');
    sheet.removeAttribute('hidden');
    /* reflow so the transition runs */
    void sheet.offsetHeight;
    sheetBg.classList.add('on');
    sheet.classList.add('on');
    document.body.style.overflow = 'hidden';
    var close = $('#sheetClose');
    if (close) setTimeout(function () { close.focus(); }, 60);
  }

  function closeSheet() {
    sheet.classList.remove('on');
    sheetBg.classList.remove('on');
    document.body.style.overflow = '';
    setTimeout(function () {
      sheet.setAttribute('hidden', 'hidden');
      sheetBg.setAttribute('hidden', 'hidden');
    }, 300);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function copyMessage() {
    var done = function () {
      if (copyBtn) txt(copyBtn, t('sheet_copied'));
      toast(t('sheet_copied'));
      setTimeout(function () { if (copyBtn) txt(copyBtn, t('sheet_copy')); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lastMessage).then(done).catch(fallbackCopy);
    } else fallbackCopy();

    function fallbackCopy() {
      try {
        var r = document.createRange();
        r.selectNodeContents(msgBox);
        var s = window.getSelection();
        s.removeAllRanges();
        s.addRange(r);
        if (document.execCommand('copy')) done();
        else toast(t('toast_copy_fail'));
      } catch (e) { toast(t('toast_copy_fail')); }
    }
  }

  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    txt(toastEl, msg);
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2800);
  }

  function deadLinkNotice(e) {
    var el = e.currentTarget;
    if (el && el.getAttribute('data-dead') === '1') {
      e.preventDefault();
      toast(t('toast_call'));
    }
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- wire up ---------- */
  function init() {
    sheet = $('#sheet');
    sheetBg = $('#sheetBg');
    waBtn = $('#waBtn');
    msgBox = $('#msgBox');
    noWa = $('#noWa');
    copyBtn = $('#copyBtn');
    toastEl = $('#toast');

    initLang();
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    apply();

    var dayEl = $('#f-day');
    if (dayEl) dayEl.setAttribute('min', todayISO());

    $('#langAr').addEventListener('click', function () { setLang('ar', true); });
    $('#langEn').addEventListener('click', function () { setLang('en', true); });

    $$('.chip[data-days]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var d = shiftISO(parseInt(btn.getAttribute('data-days'), 10));
        dayEl.value = d;
        $$('.chip[data-days]').forEach(function (b) { b.classList.toggle('on', b === btn); });
        setErr(FIELDS[3], false);
      });
    });
    if (dayEl) dayEl.addEventListener('input', function () {
      $$('.chip[data-days]').forEach(function (b) { b.classList.remove('on'); });
    });

    FIELDS.forEach(function (f) {
      var el = document.getElementById(f.id);
      if (!el) return;
      el.addEventListener('input', function () {
        var box = document.getElementById(f.err);
        if (box && box.classList.contains('on')) setErr(f, !f.check(el.value));
      });
      el.addEventListener('change', function () {
        var box = document.getElementById(f.err);
        if (box && box.classList.contains('on')) setErr(f, !f.check(el.value));
      });
      el.addEventListener('blur', function () {
        if (el.value && !f.check(el.value)) setErr(f, true);
      });
    });

    var form = $('#bkForm');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (validate()) openSheet();
    });

    $('#sheetClose').addEventListener('click', closeSheet);
    sheetBg.addEventListener('click', closeSheet);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sheet.classList.contains('on')) closeSheet();
    });
    if (copyBtn) copyBtn.addEventListener('click', copyMessage);

    ['#stripTel', '#heroCall', '#callIco', '#botCall', '#ftCall', '#ctPhone'].forEach(function (s) {
      var el = $(s);
      if (el) el.addEventListener('click', deadLinkNotice);
    });

    var yr = $('#yr');
    if (yr) txt(yr, String(new Date().getFullYear()));

    /* the sticky bar repeats the booking CTA, so it steps aside while the form is on screen */
    if ('IntersectionObserver' in window) {
      var bar = $('#botbar'), booking = $('#booking');
      if (bar && booking) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { bar.classList.toggle('is-hidden', en.isIntersecting); });
        }, { threshold: 0.18 }).observe(booking);
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

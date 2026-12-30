/* НЕЙРОЧЕЛЛЕНДЖ · НАПОМИНАНИЕ В КАЛЕНДАРЕ
   Карточка на главной под заданием дня. Человек выбирает время, и в его календаре
   появляется ежедневное напоминание до конца челленджа. Сервер не нужен.
   Тексты и время можно менять в блоке T ниже. */
(function () {

  var T = {
    card:     'Напоминание о задании',
    cardSub:  'Каждый день в твоё время',
    cardBtn:  'Включить',
    title:    'Когда напоминать?',
    text:     'Календарь будет напоминать о задании дня, пока не закончится челлендж. Потом напоминания исчезнут сами.',
    other:    'Своё',
    apple:    'Календарь iPhone',
    google:   'Google Календарь',
    note:     'Убрать напоминание можно в самом календаре.',
    safariT:  'Последний шаг',
    safariX:  'Нажми кнопку, затем «Добавить все» в окне календаря.',
    safariB:  'Добавить в календарь',
    doneT:    'Напоминание включено',
    later:    'Не сейчас',
    askT:     'Напоминание появилось в календаре?',
    askYes:   'Да',
    askNo:    'Нет, повторить',
    event:    'Нейрочеллендж: задание дня',
    eventTxt: 'Открой приложение и выполни задание. Это 5 минут.',
    close:    'Закрыть'
  };
  var TIMES = ['08:00', '12:00', '19:00', '21:00'];
  var REPEAT = 3;   // сколько раз само предложить включить напоминание (первый раз и ещё 2), не чаще раза в день; само появляется только после первого выполненного дня

  /* ===== дальше ничего менять не нужно ===== */
  var D = document, KEY = 'nc_remind', PAGE = location.origin + location.pathname;
  var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  function tg() { var w = window.Telegram && Telegram.WebApp; return w && w.initData ? w : null; }
  function left() {   // сколько дней осталось
    try { var p = JSON.parse(localStorage.getItem('nc_goals_v2')) || {}; return Math.max(1, 28 - Object.keys(p.done || {}).length); } catch (e) { return 28; }
  }
  // состояние: '' — не включал, 'asked' — нажал кнопку календаря, ждём подтверждения, '1' — подтвердил
  function st() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function set(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} }
  function isOn() { return st() === '1'; }
  function setOn() { set('asked'); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function shown() { try { return JSON.parse(localStorage.getItem(KEY + '_auto')) || { n: 0, d: '' }; } catch (e) { return { n: 0, d: '' }; } }
  function markShown() { var a = shown(); try { localStorage.setItem(KEY + '_auto', JSON.stringify({ n: a.n + 1, d: today() })); } catch (e) {} }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function start(hm) {   // ближайший день с этим временем
    var p = hm.split(':'), d = new Date(); d.setHours(+p[0], +p[1], 0, 0);
    if (d < new Date()) d.setDate(d.getDate() + 1);
    return d;
  }
  function stamp(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00'; }

  function googleUrl(hm, n) {
    var s = start(hm), e = new Date(s.getTime() + 10 * 60000), tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (x) {}
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE'
      + '&text=' + encodeURIComponent(T.event)
      + '&details=' + encodeURIComponent(T.eventTxt + '\n' + PAGE)
      + '&dates=' + stamp(s) + '/' + stamp(e)
      + (tz ? '&ctz=' + encodeURIComponent(tz) : '')
      + '&recur=' + encodeURIComponent('RRULE:FREQ=DAILY;COUNT=' + n);
  }
  function ics(hm, n) {
    var s = start(hm), now = new Date();
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//humanpotential.pro//neirochallenge//RU', 'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT', 'UID:nc-' + now.getTime() + '@humanpotential.pro',
      'DTSTAMP:' + now.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''),
      'DTSTART:' + stamp(s), 'DURATION:PT10M', 'RRULE:FREQ=DAILY;COUNT=' + n,
      'SUMMARY:' + T.event, 'DESCRIPTION:' + T.eventTxt, 'URL:' + PAGE,
      'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:' + T.event, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }
  function saveIcs(hm, n) {
    var a = D.createElement('a');
    a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics(hm, n));
    a.download = 'napominanie.ics'; D.body.appendChild(a); a.click(); a.remove();
  }
  function openOut(url, browser) {
    var w = tg();
    if (w && w.openLink) w.openLink(url, browser ? { try_browser: browser } : undefined);
    else window.open(url, '_blank', 'noopener');
  }

  var bell = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M12 13v3l2 1.2"/></svg>';
  var go = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';

  var css = D.createElement('style');
  css.textContent = '.rmd{display:flex;align-items:center;gap:14px;width:100%;margin-top:12px;padding:14px 14px 14px 16px;border-radius:8px;text-align:left;color:var(--ink,#141414);background:linear-gradient(135deg,#ffffffd9,#ffffff8c);box-shadow:inset 0 0 0 1px #fffffff2,0 12px 30px -20px #14162873}'
    + '.rmd .ri0{width:44px;height:44px;border-radius:8px;display:grid;place-items:center;flex:none;background:var(--olive,#afad6e);color:#141414}'
    + '.rmd .rt1{flex:1;font-size:16px;line-height:1.1}.rmd .rt1 small{display:block;margin-top:5px;font-size:13px;color:var(--mute,#8a8b91)}'
    + '.rmd .rb0{display:flex;align-items:center;gap:6px;padding:10px 12px;border-radius:8px;background:var(--navy,#232a47);color:#fff;font-size:14px;flex:none}'
    + '.rmd.ask{flex-wrap:wrap;row-gap:12px}.rmd.ask .rt1{flex:1 1 calc(100% - 58px)}.rmd.ask .rb0{flex:1;justify-content:center;min-height:44px;cursor:pointer}.rmd.ask .rb0:first-of-type{margin-left:58px}'
    + '.rms h3{margin:0 0 8px}.rms .rx{margin:0 0 18px;color:var(--mute,#8a8b91);font-size:14px;line-height:1.35}'
    + '.rms .tm{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-bottom:18px}'
    + '.rms .tm button,.rms .tm label{position:relative;min-height:48px;border-radius:10px;background:#efefed;font-size:15px;display:grid;place-items:center;cursor:pointer}'
    + '.rms .tm .on{background:var(--navy,#232a47);color:#fff}'
    + '.rms .tm input{position:absolute;inset:0;opacity:0;width:100%;height:100%;border:0;cursor:pointer}'
    + '.rms .cb{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:56px;padding:0 9px 0 18px;border-radius:10px;font-size:16px;margin-bottom:8px}'
    + '.rms .cb .go{width:40px;height:40px;border-radius:8px;display:grid;place-items:center}'
    + '.rms .c1{background:var(--navy,#232a47);color:#fff}.rms .c1 .go{background:var(--olive,#afad6e);color:#141414}'
    + '.rms .c2{background:#fff;box-shadow:inset 0 0 0 1.5px #1416282e}.rms .c2 .go{background:#efefed}'
    + '.rms .rn{margin:10px 0 0;text-align:center;font-size:12px;color:var(--mute,#8a8b91)}'
    + '.rms .hx{position:absolute;top:14px;right:14px;width:40px;height:40px;border-radius:8px;background:#efefed;font-size:16px;display:grid;place-items:center}.rms{position:relative}.rms h3{padding-right:52px}';
  css.textContent += ''   // цвета: тёмно-синий фон, оранжевый акцент
    + '.sheet.rms{background:linear-gradient(160deg,#2a3150,#1f2540 55%,#151a2e);color:#fff;box-shadow:inset 0 5px 0 #f0561d}'
    + '.rms h3{color:#fff}.rms .rx,.rms .rn{color:#ffffffa6}.rms .hx{background:#ffffff1f;color:#fff}'
    + '.rms .tm button,.rms .tm label{background:#ffffff1a;color:#fff;box-shadow:inset 0 0 0 1px #ffffff26}.rms .tm .on{background:#f0561d;color:#fff;box-shadow:none}'
    + '.rms .c1{background:#f0561d;color:#fff}.rms .c1 .go{background:#ffffff33;color:#fff}'
    + '.rms .c2{background:#ffffff1a;color:#fff;box-shadow:inset 0 0 0 1px #ffffff26}.rms .c2 .go{background:#ffffff1f;color:#fff}'
    + '.rms .later{display:block;width:100%;min-height:44px;margin-top:2px;background:none;color:#ffffffa6;font-size:15px}'
    + '.rmd,.rmd.ask{background:linear-gradient(150deg,#2a3150,#1f2540 55%,#151a2e);color:#fff;box-shadow:inset 4px 0 0 #f0561d,0 12px 30px -20px #14162873}'
    + '.rmd .rt1 small{color:#ffffffa6}.rmd .ri0{background:#f0561d33;color:#ff8a5c}.rmd .rb0{background:#f0561d;color:#fff}'
    + '.rmd.ask .rb0[data-a=no]{background:#ffffff1f!important;color:#fff!important}'
  ;
  D.head.appendChild(css);

  function toast(t) { var a = D.createElement('div'); a.className = 'toast'; a.textContent = t; D.body.appendChild(a); setTimeout(function () { a.remove(); }, 2200); }

  function sheet(onlySafari, hmIn, nIn) {
    var hm = hmIn || '19:00', m = D.createElement('div');
    m.className = 'modal';
    function draw() {
      var body;
      if (onlySafari) {
        body = '<h3>' + T.safariT + '</h3><p class="rx">' + T.safariX + '</p>'
          + '<button class="cb c1" data-r="ics">' + T.safariB + '<span class="go">' + go + '</span></button>';
      } else {
        var custom = TIMES.indexOf(hm) < 0;
        body = '<h3>' + T.title + '</h3><p class="rx">' + T.text + '</p><div class="tm">'
          + TIMES.map(function (t) { return '<button class="' + (t === hm ? 'on' : '') + '" data-t="' + t + '">' + t + '</button>'; }).join('')
          + '<label class="' + (custom ? 'on' : '') + '">' + (custom ? hm : T.other) + '<input type="time" value="' + hm + '" data-r="own"></label></div>'
          + '<button class="cb c1" data-r="apple">' + T.apple + '<span class="go">' + go + '</span></button>'
          + '<button class="cb c2" data-r="google">' + T.google + '<span class="go">' + go + '</span></button>'
          + '<button class="later" data-r="x">' + T.later + '</button>'
          + '<p class="rn">' + T.note + '</p>';
      }
      m.innerHTML = '<div class="sheet rms"><button class="hx" data-r="x" aria-label="' + T.close + '">✕</button>' + body + '</div>';
      var own = m.querySelector('input[data-r="own"]');
      if (own) own.onchange = function () { if (own.value) { hm = own.value; draw(); } };
    }
    draw();
    m.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t],[data-r]'); if (e.target === m) { m.remove(); return; } if (!b) return;
      if (b.dataset.t) { hm = b.dataset.t; draw(); return; }
      var r = b.dataset.r, n = nIn || left();
      if (r === 'x') { m.remove(); return; }
      if (r === 'google') { openOut(googleUrl(hm, n)); finish(m); }
      if (r === 'apple') {
        if (tg()) openOut(PAGE + '?remind=' + hm.replace(':', '') + '&rn=' + n, 'safari');   // календарь iPhone принимает файл только из Safari
        else saveIcs(hm, n);
        finish(m);
      }
      if (r === 'ics') { saveIcs(hm, n); set('1'); m.remove(); toast(T.doneT); }
    });
    D.body.appendChild(m);
  }
  function finish(m) { setOn(); m.remove(); var c = D.querySelector('.rmd'); if (c) c.remove(); place(); }

  // карточка на главной, сразу под заданием дня
  function place() {
    if (isOn() || D.querySelector('.rmd')) return;
    var day = D.querySelector('#app .tday'); if (!day) return;
    var c = D.createElement(st() === 'asked' ? 'div' : 'button'); c.className = 'rmd' + (st() === 'asked' ? ' ask' : '');
    if (st() === 'asked') {   // нажимал кнопку календаря — уточняем, получилось ли
      c.innerHTML = '<span class="ri0">' + bell + '</span><span class="rt1">' + T.askT + '</span>'
        + '<span class="rb0" data-a="yes">' + T.askYes + '</span><span class="rb0" data-a="no" style="background:#efefed;color:#141414">' + T.askNo + '</span>';
      c.onclick = function (e) { var a = e.target.closest('[data-a]'); if (!a) return;
        if (a.dataset.a === 'yes') { set('1'); c.remove(); } else { set(''); c.remove(); place(); sheet(false); } };
    } else {
      c.innerHTML = '<span class="ri0">' + bell + '</span><span class="rt1">' + T.card + '<small>' + T.cardSub + '</small></span><span class="rb0">' + T.cardBtn + '</span>';
      c.onclick = function () { sheet(false); };
      // само предлагает включить: первый раз и ещё 2 раза, не чаще раза в день
      var a = shown();
      if (left() < 28 && a.n < REPEAT && a.d !== today()) setTimeout(function () { var b = shown(); if (b.d !== today() && D.querySelector('.rmd') && !D.querySelector('.modal') && !D.querySelector('.nch,.ncl') && st() === '') { markShown(); sheet(false); } }, 1500);
    }
    day.parentNode.insertBefore(c, day.nextSibling);
  }
  function watch() {
    var app = D.getElementById('app'); if (!app) return setTimeout(watch, 200);
    new MutationObserver(place).observe(app, { childList: true });
    place();
    var q = location.search.match(/[?&]remind=(\d{4})/), n = location.search.match(/[?&]rn=(\d+)/);
    if (q) setTimeout(function () { sheet(true, q[1].slice(0, 2) + ':' + q[1].slice(2), n ? +n[1] : 0); }, 600);
  }
  watch();
})();

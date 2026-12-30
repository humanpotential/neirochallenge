/* ============ НЕЙРОЧЕЛЛЕНДЖ · ОПЛАТА И ПРОБНЫЕ СУТКИ ============
   PAY_ON = false — оплата выключена, приложение работает как раньше.
   PAY_ON = true  — первые 24 часа всё открыто, потом закрыто до оплаты.
   Цены и ссылки Stripe — в списке PRICES ниже.
   Время старта и оплата хранятся в Google-таблице (тот же скрипт, что статистика). */
(function () {
  var PAY_ON = true;
  var API = 'https://script.google.com/macros/s/AKfycbxSokSGcvx_fwp57zBLsvnJWfDdasLDrNtlls0zueNdM45o8NS9QTSGQaOgW3jFJFlHhg/exec';
  var LINKS = {
    19: 'https://buy.stripe.com/cNi9ATcTZ11ReOwea818c0e',
    22: 'https://buy.stripe.com/eVq9AT9HN8uj5dW9TS18c0d',
    25: 'https://buy.stripe.com/9B6cN54ntaCr5dW4zy18c0c',
    29: 'https://buy.stripe.com/5kQaEX6vBh0PcGo3vu18c0b',
    39: 'https://buy.stripe.com/3cI8wPbPV6mbfSAea818c0a'
  };
  var FULL = 39, H = 3600e3;
  // расписание: [с какого часа, до какого часа, цена, открыто ли приложение]
  var PLAN = [
    [0, 0.25, 19, true],      // первые 15 минут
    [0.25, 24, 22, true],     // до конца первых суток
    [24, 48, 39, false],      // 2-й день
    [48, 72, 25, false],      // 3-й день — предложение
    [72, 144, 39, false],     // 4–6-й день
    [144, 168, 29, false],    // 7-й день — предложение
    [168, 1e9, 39, false]     // дальше
  ];

  var NC = window.NC = window.NC || {};
  var tw = function () { var w = window.Telegram && Telegram.WebApp; return w && w.initDataUnsafe && w.initDataUnsafe.user ? w : null; };
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} }
  function cookie(k, v) {
    if (v === undefined) { var m = document.cookie.match(new RegExp('(?:^|; )' + k + '=([^;]*)')); return m ? m[1] : ''; }
    document.cookie = k + '=' + v + ';path=/;max-age=' + 3e7 + ';SameSite=Lax';
  }
  function uid() {
    var w = tw(); if (w) return String(w.initDataUnsafe.user.id);
    var id = ls('nc_tid') || cookie('nc_tid');
    if (!/^\d{4,20}$/.test(id || '')) { id = '9' + String(Date.now()).slice(-9) + String(Math.random()).slice(2, 8); }
    ls('nc_tid', id); cookie('nc_tid', id); return id;
  }
  NC.uid = uid;

  function api(params, cb) {
    var name = 'ncpay' + Date.now() + Math.floor(Math.random() * 1e4), s = document.createElement('script'), done = false;
    window[name] = function (r) { done = true; try { delete window[name]; } catch (e) {} s.remove(); cb(r || {}); };
    var q = Object.keys(params).map(function (k) { return k + '=' + encodeURIComponent(params[k]); }).join('&');
    s.src = API + '?' + q + '&cb=' + name; s.onerror = function () { if (!done) cb({ ok: false }); };
    setTimeout(function () { if (!done) cb({ ok: false }); }, 12000);
    document.head.appendChild(s);
  }
  NC.api = api;
  function hadProgress() {
    try { var p = JSON.parse(localStorage.getItem('nc_goals_v2') || '{}'); return Object.keys(p.done || {}).length > 0; } catch (e) { return false; }
  }

  var st = { start: 0, skew: 0, paid: false, ready: false };
  function now() { return Date.now() + st.skew; }
  function stage() {
    var h = (now() - st.start) / H;
    for (var i = 0; i < PLAN.length; i++) if (h >= PLAN[i][0] && h < PLAN[i][1]) return { price: PLAN[i][2], open: PLAN[i][3], ends: st.start + PLAN[i][1] * H };
    return { price: FULL, open: false, ends: 0 };
  }
  function locked() { return PAY_ON && st.ready && !st.paid && !stage().open; }
  function payUrl(price) { return LINKS[price] + '?client_reference_id=' + uid(); }
  function go(price) {
    // запоминаем, кто и сколько платит: после оплаты Stripe вернёт на goalsopen, а там этот человек откроется
    ls('nc_paying', JSON.stringify({ id: uid(), price: price, t: Date.now() }));
    if (tw()) ls('nc_tg', uid());
    location.href = payUrl(price);   // и в Телеграме, и в браузере — в этом же окне
  }
  function left(ms) {
    ms = Math.max(0, ms); var s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return (h ? h + ':' + p(m) : m) + ':' + p(x);
  }

  /* ---------- оформление (утверждённый дизайн, шрифт Manrope) ---------- */
  var WEEKS = [['#afad6e', 'Чего я хочу?', 'Таблица целей и приоритетов'], ['#94abc6', 'Как туда дойти?', 'Этапы каждой цели'],
               ['#9a95a9', 'Где взять время?', 'Аудит времени'], ['#7f9fa3', 'Как действую?', 'Календарь действий']];
  function pct(p) { return Math.round((FULL - p) / FULL * 100); }
  function css() {
    if (document.getElementById('ncpay-css')) return;
    var f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap'; document.head.appendChild(f);
    var c = document.createElement('style'); c.id = 'ncpay-css';
    c.textContent =
      '.ncp,.ncl{font-family:Manrope,Arial,sans-serif;-webkit-font-smoothing:antialiased}' +
      '.ncpb{all:unset;box-sizing:border-box;position:sticky;top:0;z-index:50;display:flex;align-items:center;justify-content:space-between;width:100%;padding:9px 16px;cursor:pointer;background:#f0561d;color:#fff;font:500 14px Manrope,Arial,sans-serif;font-variant-numeric:tabular-nums}' +
      '.ncpb b{font-weight:700}.ncpb i{font-style:normal;font-weight:600;background:#fff;color:#f0561d;border-radius:6px;padding:5px 12px}' +
      '.nc-card{position:relative;box-sizing:border-box;padding:18px;border-radius:10px;border:2px solid #f0561d;background:#fff;color:#232847;text-align:left;box-shadow:0 16px 30px -18px #f0561d80}' +
      '.nc-card .nc-hd{display:flex;justify-content:space-between;align-items:center}' +
      '.nc-card .nc-tag{background:#f0561d;color:#fff;font-size:12px;font-weight:700;letter-spacing:.12em;padding:6px 10px;border-radius:6px}' +
      '.nc-pct{font-weight:700;background:#c7a739;color:#1d2340;padding:3px 9px;border-radius:6px;font-size:16px;line-height:1.3}' +
      '.nc-card .nc-tt{font-size:20px;font-weight:600;line-height:1.2;margin-top:14px}' +
      '.nc-card .nc-price{display:flex;align-items:baseline;margin-top:8px}.nc-card .nc-price b{font-size:44px;font-weight:700;line-height:1.1}.nc-card .nc-price s{font-size:20px;color:#8a8b91;margin-left:10px}' +
      '.nc-card .nc-ph{font-size:14px;line-height:1.35;color:#5b6080;margin-top:4px}' +
      '.nc-card .nc-ct>span{color:#5b6080}.nc-card .nc-ct i{background:#efefed}.nc-card .nc-ct i b{color:#232847}.nc-card .nc-ct i small{color:#5b6080}' +
      '.nc-btn{display:flex;align-items:center;justify-content:center;width:100%;height:46px;border:0;border-radius:10px;margin-top:14px;cursor:pointer;font:600 16px Manrope,Arial,sans-serif;background:#f0561d;color:#fff;box-shadow:inset 0 1px 0 #ffffff55,0 12px 26px -10px #f0561dcc}' +
      '.nc-btn.gd{background:#c7a739;color:#1d2340;box-shadow:none}' +
      '.nc-ct{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px}.nc-ct>span{font-size:12px;color:#c9cbe0}' +
      '.nc-ct i{display:inline-flex;flex-direction:column;align-items:center;min-width:44px;padding:5px 0;border-radius:6px;background:#ffffff1a;font-style:normal}' +
      '.nc-ct i b{font-size:18px;font-weight:600;font-variant-numeric:tabular-nums;color:#fff}.nc-ct i small{font-size:9px;color:#c9cbe0}' +
      '.ncl{position:fixed;inset:0;z-index:9998;overflow-y:auto;color:#fff;background:linear-gradient(180deg,#5a6283 0%,#3d4566 40%,#2a3050 75%,#1a1e36 100%)}' +
      '.ncl .nc-in{max-width:420px;margin:0 auto;min-height:100%;box-sizing:border-box;padding:70px 18px calc(28px + env(safe-area-inset-bottom));text-align:center;display:flex;flex-direction:column}' +
      '.ncl .nc-x{position:absolute;right:16px;top:calc(14px + env(safe-area-inset-top));width:40px;height:40px;border-radius:50%;border:0;background:#f6f6f4;color:#141414;font-size:18px;cursor:pointer}' +
      '.ncl h3{margin:0 0 22px;font-size:22px;line-height:1.35;font-weight:400}.ncl p{margin:0;font-size:14px;line-height:1.5;color:#c9cbe0}' +
      '.ncl .nc-cards{display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:left}' +
      '.ncl .nc-cd{background:#ffffff1a;border:1px solid #ffffff2e;border-radius:10px;padding:12px;min-height:124px;box-sizing:border-box;transition:background .6s,border-color .6s}' +
      '.ncl .nc-cd.on{background:#ffffff33;border-color:#ffffff66}' +
      '.ncl .nc-cd span{display:flex;width:34px;height:34px;border-radius:7px;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:#141414}' +
      '.ncl .nc-cd b{display:block;font-size:15px;font-weight:600;margin-top:12px}.ncl .nc-cd small{display:block;font-size:12px;color:#b9bccb;margin-top:3px}' +
      '.ncl .nc-ex{font-size:13px;line-height:1.5;color:#d6d8e6;margin:22px 0 0}' +
      '.ncl .nc-pb{margin-top:auto;padding-top:34px}.ncl .nc-tg{display:flex;justify-content:center;align-items:center;gap:10px;font-size:18px;font-weight:600}.ncl .nc-tg .nc-pct{font-size:16px}' +
      '.ncl .nc-pr{font-size:52px;font-weight:600;letter-spacing:-.02em;line-height:1;margin-top:14px}.ncl .nc-pr s{font-size:20px;font-weight:400}' +
      '.ncl .nc-lk{display:block;margin-top:16px;color:#d6d8e6;font-size:13px;text-decoration:underline;cursor:pointer;background:none;border:0;font-family:inherit}' +
      '.ncl .nc-stripes{display:flex;justify-content:center;gap:6px;margin:60px 0 28px}.ncl .nc-stripes i{width:14px;height:44px;border-radius:2px}' +
      '.ncl.ncq{display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;background:#1a1e36b3;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}' +
      '.ncq .nc-w{position:relative;width:100%;max-width:360px;margin:auto}' +
      '.ncq .nc-w .nc-x{position:absolute;right:0;top:-52px}' +
      '.ncq .nc-no{display:block;width:100%;margin-top:14px;padding:12px;background:none;border:0;color:#fff;font:500 15px Manrope,Arial,sans-serif;cursor:pointer}' +
      '.ncl .nc-cap{font-size:11px;letter-spacing:.16em;color:#d9dbe8}';
    document.head.appendChild(c);
  }
  function counter(ms) {
    ms = Math.max(0, ms); var s = Math.floor(ms / 1000), v = [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60], l = ['ч', 'мин', 'сек'];
    return '<div class="nc-ct"><span>Действует ещё</span>' + v.map(function (n, k) { return '<i><b>' + (n < 10 ? '0' : '') + n + '</b><small>' + l[k] + '</small></i>'; }).join('') + '</div>';
  }

  /* ---------- карточка оплаты: одна и та же на главной и на закрытом экране ---------- */
  function card(g) {
    var offer = g.price < FULL;
    return '<div class="nc-card"><div class="nc-hd"><span class="nc-tag">ОПЛАТА</span>' + (offer ? '<span class="nc-pct">−' + pct(g.price) + '%</span>' : '') + '</div>' +
      '<div class="nc-tt">Доступ ко всем 28 дням</div>' +
      '<div class="nc-price"><b>' + g.price + ' €</b>' + (offer ? '<s>39 €</s>' : '') + '</div>' +
      '<div class="nc-ph">Один платёж, доступ навсегда</div>' +
      '<button class="nc-btn" data-p="' + g.price + '">Оплатить ' + g.price + ' €</button>' + (offer ? counter(g.ends - now()) : '') + '</div>';
  }

  /* ---------- окно оплаты поверх приложения ----------
     Само открывается на главной один раз на каждую цену. После закрытия сверху остаётся
     тонкая полоса с ценой: нажатие снова открывает окно. Среди заданий оплаты нет. */
  function winHTML(g) {
    return '<div class="nc-w" role="dialog" aria-label="Оплата"><button class="nc-x" data-a="close" aria-label="Закрыть">✕</button>' + card(g) + '<button class="nc-no" data-a="close">' + (g.open ? 'Продолжить бесплатно' : 'Не сейчас') + '</button></div>';
  }
  function openWin() {
    if (document.querySelector('.ncq')) return;
    css(); var g = stage(), el = document.createElement('div'); el.className = 'ncl ncq'; el.innerHTML = winHTML(g); document.body.appendChild(el);
  }
  function stageKey(g) { return g.price + '_' + Math.round((g.ends || 0) / H); }
  function banner() {
    var home = document.querySelector('#app .tday'), bar = document.querySelector('.ncpb'), win = document.querySelector('.ncq');
    if (!PAY_ON || !st.ready || st.paid) { if (bar) bar.remove(); if (win) win.remove(); return; }
    var g = stage();
    if (win) { var wh = winHTML(g); if (win.innerHTML !== wh) { var tmp = document.createElement('div'); tmp.innerHTML = wh; var c1 = win.querySelector('.nc-ct'), c2 = tmp.querySelector('.nc-ct'), b1 = win.querySelector('.nc-btn'), b2 = tmp.querySelector('.nc-btn'); if (c1 && c2 && b1 && b2 && b1.outerHTML === b2.outerHTML) c1.outerHTML = c2.outerHTML; else win.innerHTML = wh; } }
    if (!home) { if (bar) bar.remove(); return; }
    var html = '<span>' + (g.price < FULL ? 'Цена <b>' + g.price + ' €</b> ещё ' + left(g.ends - now()) : 'Все 28 дней <b>' + g.price + ' €</b>') + '</span><i>Оплатить</i>';
    if (!bar) { bar = document.createElement('button'); bar.className = 'ncpb'; bar.onclick = openWin; var app = document.getElementById('app'); app.insertBefore(bar, app.firstChild); }
    if (bar.innerHTML !== html) bar.innerHTML = html;
    if (!win && !NC.helloWait && ls('nc_payshown') !== stageKey(g) && !document.querySelector('.nch,.ncl,.nct,.modal')) { ls('nc_payshown', stageKey(g)); openWin(); }
  }

  /* ---------- экран, когда задания закрыты ---------- */
  var spin = 0;
  function lockHTML() {
    var g = stage();
    return '<div class="nc-in"><button class="nc-x" data-a="close" aria-label="Закрыть">✕</button>' +
      '<h3>Чтобы желание сбылось,<br>нужно понять:</h3><div class="nc-cards">' +
      WEEKS.map(function (w, i) { return '<div class="nc-cd' + (i === Math.floor(spin / 2) % 4 ? ' on' : '') + '"><span style="background:' + w[0] + '">0' + (i + 1) + '</span><b>' + w[1] + '</b><small>' + w[2] + '</small></div>'; }).join('') +
      '</div><div class="nc-ex">Пройди этот путь вместе с экспертом, опираясь<br>на нейробиологию и когнитивную психологию</div><div class="nc-pb">' +
      card(g) +
      '<button class="nc-lk" data-a="help">Оплата уже была, а доступ закрыт? Напиши нам</button></div></div>';
  }
  function lockSheet() {
    css(); var el = document.querySelector('.ncl.lock'); if (el) return;
    el = document.createElement('div'); el.className = 'ncl lock'; el.setAttribute('role', 'dialog'); el.innerHTML = lockHTML(); document.body.appendChild(el);
  }
  function restoreSheet() {}
  function msgSheet(title, text, btn) {
    css(); var el = document.createElement('div'); el.className = 'ncl';
    el.innerHTML = '<div class="nc-in"><h3 style="margin-top:80px">' + title + '</h3><p>' + text + '</p><div class="nc-pb"><button class="nc-btn gd" data-a="close">' + (btn || 'Продолжить') + '</button></div></div>';
    document.body.appendChild(el);
  }
  function paidSheet() {
    css(); var el = document.createElement('div'); el.className = 'ncl';
    el.innerHTML = '<div class="nc-in"><div class="nc-stripes">' + WEEKS.map(function (w) { return '<i style="background:' + w[0] + '"></i>'; }).join('') + '</div>' +
      '<div class="nc-cap">ДОСТУП ОТКРЫТ</div><h3 style="margin:12px 0 16px;font-size:26px">Спасибо!<br>Все 28 дней твои.</h3>' +
      '<p>Если челлендж был начат в Телеграме, открой приложение там: доступ уже открыт.</p>' +
      '<div class="nc-pb"><button class="nc-btn gd" data-a="close">К заданиям</button><p style="margin-top:14px;font-size:13px">Чек об оплате придёт на email</p></div></div>';
    document.body.appendChild(el);
  }
  setInterval(function () { var el = document.querySelector('.ncl.lock'); if (!el) return; spin++; var y = el.scrollTop; el.innerHTML = lockHTML(); el.scrollTop = y; }, 1000);

  document.addEventListener('click', function (e) {
    var t = e.target;
    var b = t.closest && t.closest('.ncl [data-p]');
    if (b) { e.preventDefault(); go(+b.getAttribute('data-p')); return; }
    var tt = t.closest && t.closest('[data-a="tetrad"]');
    if (tt && NC.openTetrad) { e.preventDefault(); var bx = tt.closest('.ncl'); if (bx) bx.remove(); NC.openTetrad(); return; }
    var a = t.closest && t.closest('.ncl [data-a]');
    if (a) {
      var k = a.getAttribute('data-a'), box = a.closest('.ncl');
      if (k === 'close') box.remove();
      if (k === 'restore') { box.remove(); restoreSheet(); }
      if (k === 'help') { box.remove(); var hu = (NC.CONFIG && NC.CONFIG.HELP_URL) || 'https://t.me/assistantihp'; var w = window.Telegram && Telegram.WebApp; if (tw() && w.openTelegramLink) w.openTelegramLink(hu); else window.open(hu, '_blank'); }
      if (k === 'send') {
        var em = box.querySelector('input').value.trim(), m = box.querySelector('.msg');
        if (!/.+@.+\..+/.test(em)) { m.textContent = 'Проверь email.'; return; }
        m.textContent = 'Проверяю…';
        api({ action: 'restore', email: em, id: uid() }, function (r) {
          if (r.paid) { st.paid = true; ls('nc_paid', '1'); box.remove(); banner(); msgSheet('Доступ восстановлен', 'Все 28 дней открыты.'); }
          else m.textContent = 'Оплату с таким email не нашли. Проверь адрес или напиши нам в помощь.';
        });
      }
      return;
    }
    if (!locked()) return;
    var d = t.closest && t.closest('[data-act="day"],[data-act="intro"],[data-act="finish"],[data-act="finishWeek"]');
    if (!d) return;
    var act = d.getAttribute('data-act');
    if (act === 'day') {
      var done = {}; try { done = (JSON.parse(localStorage.getItem('nc_goals_v2') || '{}').done) || {}; } catch (x) {}
      if (done[d.getAttribute('data-d')]) return;   // пройденные дни остаются открытыми
    }
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); lockSheet();
  }, true);

  /* ---------- страница после оплаты ---------- */
  function afterPay() {
    var m = location.search.match(/[?&]session_id=([^&]+)/); if (!m) return false;
    css(); msgSheet('Проверяю оплату…', 'Это займёт пару секунд.', 'Подождать');
    var pend = {}; try { pend = JSON.parse(ls('nc_paying') || '{}'); } catch (e) {}
    var who = pend.id || ls('nc_tg') || uid();
    api({ action: 'verify', ses: decodeURIComponent(m[1]), id: who, price: pend.price || '' }, function (r) {
      document.querySelectorAll('.ncl').forEach(function (x) { x.remove(); });
      if (r.paid) {
        st.paid = true; ls('nc_paid', '1'); ls('nc_paying', '');
        paidSheet();
      } else msgSheet('Не получилось проверить оплату', 'Если деньги списались, напиши нам через «Помощь», и мы откроем доступ.', 'Понятно');
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      banner();
    });
    return true;
  }

  function check() {
    var dv = NC.dev || function (cb) { cb({ fp: '', ip: '' }); };
    dv(function (d) { api({ action: 'status', id: uid(), src: tw() ? 'tg' : 'web', old: hadProgress() ? '1' : '0', fp: d.fp, ip: d.ip }, function (r) {
      if (r.ok) { st.start = r.start; st.skew = r.now - Date.now(); st.paid = !!r.paid; ls('nc_start', String(r.start)); if (r.paid) ls('nc_paid', '1'); }
      else { st.start = +ls('nc_start') || Date.now(); ls('nc_start', String(st.start)); st.paid = ls('nc_paid') === '1'; }
      st.ready = true; banner();
    }); });
  }

  // кнопка «Открыть доступ» из письма с тетрадью: ?pay=КОД → таблица решает цену (19 € в первые 24 часа, потом 39 €)
  (function fromLetter() {
    var m = location.search.match(/[?&]pay=([a-f0-9]{16})/); if (!m) return;
    css(); msgSheet('Открываю оплату…', 'Это займёт пару секунд.', 'Подождать');
    api({ action: 'go', c: m[1] }, function (r) {
      if (r && r.ok && /^https:\/\/buy\.stripe\.com\//.test(r.url)) { ls('nc_paying', JSON.stringify({ id: uid(), price: r.price, t: Date.now() })); location.replace(r.url); return; }
      document.querySelectorAll('.ncl').forEach(function (x) { x.remove(); });
      msgSheet('Ссылка не сработала', 'Напиши нам через «Помощь», и мы откроем доступ.', 'Понятно');
    });
  })();

  if (!PAY_ON) return;
  css(); uid();
  var paying = afterPay();
  check();
  new MutationObserver(function () { banner(); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  setInterval(banner, 1000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
})();

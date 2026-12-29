/* ============ НЕЙРОЧЕЛЛЕНДЖ · ОПЛАТА И ПРОБНЫЕ СУТКИ ============
   PAY_ON = false — оплата выключена, приложение работает как раньше.
   PAY_ON = true  — первые 24 часа всё открыто, потом закрыто до оплаты.
   Цены и ссылки Stripe — в списке PRICES ниже.
   Время старта и оплата хранятся в Google-таблице (тот же скрипт, что статистика). */
(function () {
  var PAY_ON = false;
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

  /* ---------- оформление ---------- */
  function css() {
    if (document.getElementById('ncpay-css')) return;
    var c = document.createElement('style'); c.id = 'ncpay-css';
    c.textContent =
      '.ncp{margin:0 0 14px;padding:16px 18px;border-radius:18px;background:linear-gradient(135deg,#232a47,#3a4370);color:#fff;box-shadow:0 10px 24px -14px #14162880}' +
      '.ncp b{display:block;font-size:19px;font-weight:500;margin-bottom:4px}.ncp small{display:block;opacity:.78;font-size:14px;line-height:1.35}' +
      '.ncp .t{font-variant-numeric:tabular-nums}.ncp .tl{display:block;margin-top:10px;text-align:center;font-size:13px;opacity:.85;text-decoration:underline;cursor:pointer}.ncp button,.ncl button{margin-top:12px;width:100%;border:0;border-radius:12px;padding:13px;font:500 16px/1 inherit;font-family:inherit;background:#f0561d;color:#fff;cursor:pointer}' +
      '.ncl{position:fixed;inset:0;z-index:9998;background:#14162899;display:flex;align-items:flex-end;justify-content:center}' +
      '.ncl .in{width:100%;max-width:520px;background:#f3f3f2;border-radius:22px 22px 0 0;padding:22px 20px calc(22px + env(safe-area-inset-bottom));color:#141414}' +
      '.ncl h3{margin:0 0 8px;font-size:22px;font-weight:500}.ncl p{margin:0 0 14px;font-size:15px;line-height:1.4;color:#3a3b40}' +
      '.ncl .pr{padding:14px 16px;border-radius:14px;background:#fff;margin-bottom:6px}.ncl .pr s{opacity:.5;margin-left:6px}.ncl .pr b{font-size:26px;font-weight:500}' +
      '.ncl .pr small{display:block;color:#8a8b91;font-size:13px;margin-top:4px}.ncl .lk{display:block;text-align:center;margin-top:14px;color:#3a3b40;font-size:14px;text-decoration:underline;cursor:pointer}' +
      '.ncl input{width:100%;box-sizing:border-box;padding:13px 14px;border-radius:12px;border:1px solid #dcdcdc;font:16px inherit;font-family:inherit;margin-bottom:4px}' +
      '.ncl .x{float:right;border:0;background:none;font-size:22px;color:#8a8b91;width:auto;margin:0;padding:0 4px;cursor:pointer}';
    document.head.appendChild(c);
  }

  /* ---------- плашка на главной ---------- */
  function banner() {
    var home = document.querySelector('#app .tday'); var old = document.querySelector('.ncp');
    if (!PAY_ON || !st.ready || st.paid || !home) { if (old) old.remove(); return; }
    var g = stage(), html;
    if (g.open && g.price === 19) html = '<b>Суперцена 19 € вместо 39 €</b><small>Действует ещё <span class="t">' + left(g.ends - now()) + '</span>. Потом такой цены не будет.</small><button data-p="19">Купить за 19 €</button>';
    else if (g.open) html = '<b>Все задания открыты ещё <span class="t">' + left(g.ends - now()) + '</span></b><small>Купи доступ сейчас за 22 € вместо 39 €.</small><button data-p="22">Купить за 22 €</button>';
    else html = '<b>Пробные сутки закончились</b><small>Прогресс сохранён. Чтобы открыть все 28 дней, оплати доступ.</small><button data-p="' + g.price + '">Оплатить ' + g.price + ' €</button>';
    html += '<span class="tl" data-a="tetrad">Пройти самостоятельно: тетрадь бесплатно</span>';
    if (!old) { old = document.createElement('div'); old.className = 'ncp'; home.parentNode.insertBefore(old, home); }
    if (old.innerHTML !== html) old.innerHTML = html;
  }

  /* ---------- окно «доступ закрыт» ---------- */
  function lockSheet() {
    css(); var g = stage(), offer = g.price < FULL;
    var el = document.createElement('div'); el.className = 'ncl';
    el.innerHTML = '<div class="in"><button class="x" data-a="close">×</button><h3>Пробные сутки закончились</h3>' +
      '<p>Твой прогресс сохранён. Чтобы продолжить и открыть все 28 дней челленджа, оплати доступ. Оплата один раз, доступ навсегда.</p>' +
      '<div class="pr"><b>' + g.price + ' €</b>' + (offer ? '<s>39 €</s><small>Только сегодня. Предложение закончится через ' + left(g.ends - now()) + '</small>' : '') + '</div>' +
      '<button data-p="' + g.price + '">Оплатить ' + g.price + ' €</button><span class="lk" data-a="tetrad">Пока не готовы? Тетрадь бесплатно</span><span class="lk" data-a="help">Оплата уже была, а доступ закрыт? Напиши нам</span></div>';
    document.body.appendChild(el);
  }
  function restoreSheet() {
    css(); var el = document.createElement('div'); el.className = 'ncl';
    el.innerHTML = '<div class="in"><button class="x" data-a="close">×</button><h3>Восстановить доступ</h3>' +
      '<p>Напиши email, который указывали при оплате в Stripe.</p><input type="email" placeholder="email" autocomplete="email">' +
      '<button data-a="send">Восстановить</button><p class="msg" style="margin:10px 0 0"></p></div>';
    document.body.appendChild(el);
  }
  function msgSheet(title, text, btn) {
    css(); var el = document.createElement('div'); el.className = 'ncl';
    el.innerHTML = '<div class="in"><h3>' + title + '</h3><p>' + text + '</p><button data-a="close">' + (btn || 'Продолжить') + '</button></div>';
    document.body.appendChild(el);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var b = t.closest && t.closest('.ncp button[data-p], .ncl button[data-p]');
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
        msgSheet('Оплата прошла', 'Спасибо! Все 28 дней челленджа открыты. Если начинали в Телеграме, просто откройте приложение там — доступ уже открыт.');
      } else msgSheet('Не получилось проверить оплату', 'Если деньги списались, напишите нам через «Помощь» — мы откроем доступ.', 'Понятно');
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
      msgSheet('Ссылка не сработала', 'Напишите нам через «Помощь», и мы откроем доступ.', 'Понятно');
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

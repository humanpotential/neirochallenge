/* ============ НЕЙРОЧЕЛЛЕНДЖ · БЕСПЛАТНАЯ РАБОЧАЯ ТЕТРАДЬ ============
   NC.openTetrad() — экран «Пройди челлендж самостоятельно и бесплатно».
   Кнопки: «Отправить на почту» (письмо уходит из Google-таблицы) и «Отправить в Телеграм» (бот выдаёт тетрадь).
   NC.dev(cb) — IP и отпечаток устройства: нужны, чтобы пробные сутки и скидка не начинались заново. */
(function () {
  var NC = window.NC = window.NC || {};
  var TG_BOT = 'https://t.me/moithelibot?start=6b3555553fe3cec40402dcfc';
  var COVER = 'https://humanpotential.github.io/neirochallenge/tetrad-cover.jpg';
  var PRIVACY = (NC.CONFIG && NC.CONFIG.PRIVACY_URL) || 'https://humanpotential.pro/privacy';

  /* ---------- отпечаток устройства и IP ---------- */
  function hash(s) { var h1 = 0xdeadbeef, h2 = 0x41c6ce57; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36); }
  function fingerprint() {
    var n = navigator, s = screen, parts = [n.userAgent, n.language, (n.languages || []).join(','), n.platform, n.hardwareConcurrency, n.deviceMemory, n.maxTouchPoints,
      s.width + 'x' + s.height + 'x' + s.colorDepth, window.devicePixelRatio, new Date().getTimezoneOffset()];
    try { parts.push(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch (e) {}
    try { var c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 220; c.height = 40; x.textBaseline = 'top'; x.font = '16px Arial'; x.fillStyle = '#f60'; x.fillRect(0, 0, 60, 20);
      x.fillStyle = '#069'; x.fillText('Мои цели 2027 ✓', 2, 4); parts.push(c.toDataURL().slice(-64)); } catch (e) {}
    return hash(parts.join('|'));
  }
  var dev = null, waiting = [];
  NC.dev = function (cb) {
    if (dev) return cb(dev);
    waiting.push(cb); if (waiting.length > 1) return;
    var fp = fingerprint(), done = false;
    function fin(ip) { if (done) return; done = true; dev = { fp: fp, ip: ip || '' }; waiting.forEach(function (f) { f(dev); }); waiting = []; }
    setTimeout(function () { fin(''); }, 3000);
    try { fetch('https://api.ipify.org?format=json').then(function (r) { return r.json(); }).then(function (j) { fin(j && j.ip); }).catch(function () { fin(''); }); } catch (e) { fin(''); }
  };

  /* ---------- оформление ---------- */
  function css() {
    if (document.getElementById('nct-css')) return;
    var f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&display=swap'; document.head.appendChild(f);
    var c = document.createElement('style'); c.id = 'nct-css';
    c.textContent =
      '.nct{position:fixed;inset:0;z-index:9999;overflow-y:auto;background:linear-gradient(180deg,#5a6283 0%,#3d4566 40%,#2a3050 75%,#1a1e36 100%);color:#fff;font-family:Manrope,Arial,sans-serif;-webkit-font-smoothing:antialiased}' +
      '.nct .in{max-width:420px;margin:0 auto;min-height:100%;padding:64px 24px calc(28px + env(safe-area-inset-bottom));box-sizing:border-box;display:flex;flex-direction:column;align-items:center;text-align:center}' +
      '.nct .x{position:absolute;right:16px;top:calc(14px + env(safe-area-inset-top));width:40px;height:40px;border-radius:50%;border:0;background:#f6f6f4;color:#141414;font-size:18px;cursor:pointer}' +
      '.nct h2{margin:0;font-size:20px;line-height:1.35;font-weight:400}' +
      '.nct .bk{position:relative;width:180px;height:254px;margin:30px 0 34px;transform:rotate(-4deg) skewY(-1deg);flex:none}' +
      '.nct .pg{position:absolute;left:2px;top:2px;width:100%;height:100%;background:#e9e6dc;border-radius:1px;box-shadow:1px 1px 0 #d2cfc4,2px 2px 0 #e9e6dc,3px 3px 0 #cfccc1,0 2px 4px #0003,0 22px 34px -12px #000b}' +
      '.nct .cv{position:absolute;inset:0;background:#30395d;overflow:hidden;border-radius:1px 3px 8px 1px/1px 3px 4px 1px}' +
      '.nct .cv:before{content:"";position:absolute;left:9px;top:0;bottom:0;width:1px;background:#00000040;box-shadow:1px 0 0 #ffffff14;z-index:1}' +
      '.nct .cv:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#00000038 0%,#0000000a 6%,#ffffff1a 22%,#ffffff08 40%,#00000000 60%,#00000026 88%,#00000040 100%)}' +
      '.nct .cv img{position:absolute;left:19px;top:34px;width:146px;display:block}' +
      '.nct .lb{position:absolute;left:9px;right:0;bottom:22px;font-size:7.5px;letter-spacing:.2em;color:#d9dbe8;font-weight:500}' +
      '.nct .t1{font-size:16px;line-height:1.5}.nct .t2{font-size:15.5px;line-height:1.5;color:#d6d8e6;margin-bottom:22px}' +
      '.nct .b{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:46px;border:0;border-radius:10px;font:500 15px Manrope,Arial,sans-serif;margin-top:10px;cursor:pointer;text-decoration:none}' +
      '.nct .gd{background:#c7a739;color:#1d2340;box-shadow:inset 0 1px 0 #ffffff55,0 10px 22px -10px #c7a739cc}.nct .wt{background:#f6f6f4;color:#141414}' +
      '.nct .b:disabled{opacity:.6}.nct input{width:100%;box-sizing:border-box;height:46px;border-radius:10px;border:1px solid #ffffff55;background:#ffffff1f;color:#fff;padding:0 14px;font:15px Manrope,Arial,sans-serif;outline:none}' +
      '.nct input::placeholder{color:#ffffffa0}.nct input:focus{border-color:#c7a739}' +
      '.nct .er{min-height:18px;font-size:13px;color:#ffb9a3;margin-top:6px}.nct .pv{font-size:12px;line-height:1.45;color:#b9bccb;margin-top:12px}.nct .pv a{color:#d6d8e6}' +
      '.nct .bkl{margin-top:14px;font-size:14px;color:#d6d8e6;background:none;border:0;text-decoration:underline;cursor:pointer;font-family:inherit}' +
      '.nct .ic{width:18px;height:18px;flex:none}';
    document.head.appendChild(c);
  }
  var IC_MAIL = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  var IC_TG = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/><path d="m9 13 8-6"/></svg>';

  function book() {
    return '<div class="bk"><div class="pg"></div><div class="cv"><img src="' + COVER + '" alt="Мои цели — нейрочеллендж целей"><div class="lb">РАБОЧАЯ ТЕТРАДЬ · 28 ДНЕЙ</div></div></div>';
  }
  function main() {
    return '<h2>Пройди челлендж<br>самостоятельно и бесплатно</h2>' + book() +
      '<div class="t1">Мини-задания на 28 дней</div><div class="t2">с опорой на нейробиологию,<br>когнитивную науку и психологию привычек</div>' +
      '<button class="b gd" data-t="mail">' + IC_MAIL + 'Отправить на почту</button>' +
      '<button class="b wt" data-t="tg">' + IC_TG + 'Отправить в Телеграм</button>';
  }
  function mailForm() {
    return '<h2>Пройди челлендж<br>самостоятельно и бесплатно</h2>' + book() +
      '<div class="t1" style="margin-bottom:14px">Куда отправить тетрадь?</div>' +
      '<label for="nct-em" style="position:absolute;left:-9999px">Email</label>' +
      '<input id="nct-em" type="email" inputmode="email" autocomplete="email" placeholder="Твой email" aria-describedby="nct-er">' +
      '<div class="er" id="nct-er" aria-live="polite"></div>' +
      '<button class="b gd" data-t="send" style="margin-top:4px">' + IC_MAIL + 'Отправить на почту</button>' +
      '<div class="pv">Нажимая кнопку, вы соглашаетесь с <a href="' + PRIVACY + '" target="_blank" rel="noopener">политикой конфиденциальности</a></div>' +
      '<button class="bkl" data-t="back">Назад</button>';
  }
  function sent(em) {
    return '<h2>Отправили!</h2>' + book() +
      '<div class="t1">Тетрадь ушла на ' + em.replace(/[<>&"]/g, '') + '</div>' +
      '<div class="t2">Письмо придёт в течение пары минут. Если его нет, загляни в папку «Спам».</div>' +
      '<button class="b gd" data-t="close">Готово</button>';
  }

  function tw() { var w = window.Telegram && Telegram.WebApp; return w && w.initDataUnsafe && w.initDataUnsafe.user ? w : null; }
  function openLink(u) { var w = tw(); if (w && u.indexOf('https://t.me/') === 0 && w.openTelegramLink) w.openTelegramLink(u); else window.open(u, '_blank', 'noopener'); }

  NC.openTetrad = function () {
    css(); var old = document.querySelector('.nct'); if (old) old.remove();
    var el = document.createElement('div'); el.className = 'nct'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Рабочая тетрадь бесплатно');
    el.innerHTML = '<button class="x" data-t="close" aria-label="Закрыть">✕</button><div class="in">' + main() + '</div>';
    var box = el.querySelector('.in');
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]'); if (!b) return; var t = b.getAttribute('data-t');
      if (t === 'close') { el.remove(); return; }
      if (t === 'tg') { openLink(TG_BOT); return; }
      if (t === 'mail') { box.innerHTML = mailForm(); NC.dev(function () {}); var i = box.querySelector('input'); i.addEventListener('input', function () { box.querySelector('.er').textContent = ''; }); setTimeout(function () { i.focus(); }, 50); return; }
      if (t === 'back') { box.innerHTML = main(); return; }
      if (t === 'send') {
        var inp = box.querySelector('input'), er = box.querySelector('.er'), em = inp.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { er.textContent = 'Проверь email: похоже, в нём ошибка.'; inp.focus(); return; }
        b.disabled = true; b.lastChild.textContent = 'Отправляем…';
        NC.dev(function (d) {
          if (!NC.api) { er.textContent = 'Не получилось отправить. Попробуй ещё раз.'; b.disabled = false; b.lastChild.textContent = 'Отправить на почту'; return; }
          NC.api({ action: 'tetrad', email: em, id: NC.uid ? NC.uid() : '', fp: d.fp, ip: d.ip }, function (r) {
            if (r && r.ok) { box.innerHTML = sent(em); return; }
            er.textContent = r && r.err === 'email' ? 'Проверь email: похоже, в нём ошибка.' : 'Не получилось отправить. Попробуй ещё раз.';
            b.disabled = false; b.lastChild.textContent = 'Отправить на почту';
          });
        });
      }
    });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { var s = box.querySelector('[data-t="send"]'); if (s) s.click(); } if (e.key === 'Escape') el.remove(); });
    document.body.appendChild(el);
  };
})();

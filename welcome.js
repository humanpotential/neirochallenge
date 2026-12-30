/* ============ НЕЙРОЧЕЛЛЕНДЖ · ПРИВЕТСТВИЕ ПРИ ПЕРВОМ ВХОДЕ ============
   Стеклянное окно поверх приложения: фото, «Привет!», текст, аудио с кнопкой «Аа» (раскрывает текст аудио)
   и кнопка «Начать день 1».
   Показывается один раз, только тем, кто ещё не прошёл ни одного дня.
   SHOW = true — окно включено, false — участники его не видят (для просмотра: добавить к адресу ?hello=1).
   Кнопка «1×» меняет скорость аудио: 1 → 1,25 → 1,5 → 2 → снова 1. */
(function () {
  var NC = window.NC = window.NC || {};
  var SHOW = true;    // true — показывать окно всем новым участникам
  var AUDIO = 'https://humanpotential.github.io/neirochallenge/hello.mp3';   // аудио Анны
  var SPEEDS = [1, 1.25, 1.5, 2];   // скорости аудио
  var PHOTO = 'https://humanpotential.github.io/neirochallenge/anna-hello.jpg';
  var SEEN = 'nc_hello_seen';
  var TRANSCRIPT = 'Почти каждый из нас знает, чего хочет. А вот какие действия к этому приведут, сказать уже гораздо труднее. Именно поэтому наши мечты годами висят в списке ожиданий: мозг не видит в них ясной задачи и откладывает их снова и снова. Кто-то читает аффирмации, рисует карты желаний и ждёт, что всё как-нибудь сложится само.<br><br>' +
    'Но мечты сбываются только тогда, когда мы начинаем иначе думать и действовать. Для этого нужны новые когнитивные навыки и привычки. И когда к ним добавляется чёткий и ясный план, мечта становится реальностью.<br><br>' +
    'Если ты уже понимаешь, что результат зависит от тебя, мы поможем выстроить этот путь за двадцать восемь дней, опираясь на нейробиологию и твои когнитивные особенности.<br><br>' +
    'Скачай рабочую тетрадь и построй этот путь самостоятельно или вместе с нашим экспертом, уделяя этому всего 5 минут в день.';

  var CSS = '' +
    '.nch{position:fixed;top:0;left:0;right:0;bottom:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;' +
      'font-family:Manrope,Arial,sans-serif;-webkit-backdrop-filter:blur(2.5px);backdrop-filter:blur(2.5px);' +
      'background:linear-gradient(180deg,#ffffff59 0%,#ffffff14 35%,#1a1e3640 65%,#1a1e36b3 100%);opacity:0;transition:opacity .3s}' +
    '.nch.on{opacity:1}' +
    '.nch *{box-sizing:border-box}' +
    '.nch button{all:unset;box-sizing:border-box;-webkit-tap-highlight-color:transparent}' +
    '.nch .nch-c{position:relative;width:100%;max-width:360px;max-height:100%;overflow:auto;border-radius:10px;text-align:center;color:#232847;padding:22px 18px;' +
      'background:linear-gradient(160deg,#ffffffeb,#ffffffd6);-webkit-backdrop-filter:blur(12px) saturate(1.4);backdrop-filter:blur(12px) saturate(1.4);' +
      'border:1px solid #ffffffcc;box-shadow:0 30px 60px -24px #23284755,inset 0 1px 0 #fff}' +
    '.nch .nch-x{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:1px solid #fff;background:#ffffffb0;color:#232847;font:20px/1 Manrope,Arial;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
    '.nch .nch-k{font-size:11px;letter-spacing:.22em;color:#5b6080;margin-top:6px}' +
    '.nch .nch-ph{width:84px;height:84px;border-radius:50%;flex:none;border:2px solid #c9a63a;background:#ccc center/cover no-repeat;box-shadow:0 8px 20px -8px #23284770}' +
    '.nch .nch-h{font-size:23px;margin-top:18px}' +
    '.nch .nch-who{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:20px}' +
    '.nch .nch-n{text-align:left;font-size:11px;line-height:1.35;color:#5b6080;border-left:1px solid #c9a63a;padding-left:12px}' +
    '.nch .nch-n b{display:block;font-size:13px;font-weight:600;color:#232847;margin-bottom:3px}' +
    '.nch .nch-t{text-wrap:balance;font-size:14px;line-height:1.2;color:#3d4263;margin-top:8px}' +
    '.nch .nch-pl{display:flex;align-items:center;gap:8px;margin-top:14px;background:#ffffffb0;border:1px solid #e6e7ee;box-shadow:0 6px 18px -12px #23284755;border-radius:10px;padding:12px}' +
    '.nch .nch-pb{flex:none;width:46px;height:46px;border-radius:50%;border:0;background:#c9a63a;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px -6px #c9a63a}' +
    '.nch .nch-wv{flex:1;display:flex;align-items:center;gap:2px;height:32px;min-width:0;cursor:pointer}' +
    '.nch .nch-wv i{flex:1;max-width:3px;border-radius:2px;background:#c4c6d0}' +
    '.nch .nch-wv i.p{background:#c9a63a}' +
    '.nch .nch-tm{flex:none;font-size:12px;color:#5b6080;min-width:30px}' +
    '.nch .nch-aa{flex:none;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;border:1px solid #d6d7de;background:#eeeef1;color:#232847;font:600 13px Manrope,Arial;cursor:pointer}' +
    '.nch .nch-sp{flex:none;display:flex;align-items:center;justify-content:center;min-width:44px;height:36px;border-radius:18px;border:1px solid #d6d7de;background:#eeeef1;color:#232847;font:600 12px Manrope,Arial;cursor:pointer}' +
    '.nch .nch-sp.on{background:#232847;border-color:#232847;color:#fff}' +
    '@media(max-width:380px){.nch .nch-wv i:nth-child(even){display:none}}' +
    '.nch .nch-aa.on{background:#232847;border-color:#232847;color:#fff}' +
    '.nch .nch-tx{display:none;text-align:left;font-size:13px;line-height:1.2;color:#3d4263;margin-top:10px;background:#ffffffb0;border:1px solid #e6e7ee;border-radius:10px;padding:14px}' +
    '.nch .nch-tx.on{display:block}' +
    '.nch .nch-go{display:block;width:100%;text-align:center;margin-top:22px;border:0;border-radius:10px;background:#232847;color:#fff;font:600 16px Manrope,Arial;padding:16px;cursor:pointer}';

  var PLAY = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
  var PAUSE = '<svg width="22" height="22" viewBox="0 0 24 24"><rect x="7" y="5.5" width="3.5" height="13" rx="1" fill="currentColor"/><rect x="13.5" y="5.5" width="3.5" height="13" rx="1" fill="currentColor"/></svg>';
  var BARS = [9,16,24,13,20,28,22,30,18,11,26,8,14,22,12,19,10,27,15,25,21,29,17,12,23,30,9];

  function fmt(s) { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function seen() { try { return !!localStorage.getItem(SEEN); } catch (e) { return false; } }
  function mark() { try { localStorage.setItem(SEEN, '1'); } catch (e) {} }
  function started() {
    try { var s = JSON.parse(localStorage.getItem((NC.CONFIG && NC.CONFIG.STORAGE_KEY) || 'nc_goals_v2') || '{}'); return s.done && Object.keys(s.done).length > 0; } catch (e) { return false; }
  }

  function openDay1() {
    var app = document.getElementById('app'); if (!app) return;
    var el = app.querySelector('[data-act="day"][data-d="1"]');
    if (!el) { el = document.createElement('button'); el.setAttribute('data-act', 'day'); el.setAttribute('data-d', '1'); el.style.display = 'none'; app.appendChild(el); setTimeout(function () { el.remove(); }, 0); }
    el.click();
  }

  NC.openWelcome = function () {
    if (document.querySelector('.nch')) return;
    if (!document.getElementById('nch-font')) { var lf = document.createElement('link'); lf.id = 'nch-font'; lf.rel = 'stylesheet'; lf.href = 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;600&display=swap'; document.head.appendChild(lf); }
    if (!document.getElementById('nch-css')) { var st = document.createElement('style'); st.id = 'nch-css'; st.textContent = CSS; document.head.appendChild(st); }
    var w = document.createElement('div'); w.className = 'nch';
    w.innerHTML = '<div class="nch-c" role="dialog" aria-label="Приветствие">' +
      '<button class="nch-x" aria-label="Закрыть">×</button>' +
      '<div class="nch-k">НЕЙРОЧЕЛЛЕНДЖ ЦЕЛЕЙ</div>' +
      '<div class="nch-who"><div class="nch-ph" style="background-image:url(' + PHOTO + ')"></div>' +
        '<div class="nch-n"><b>Анна Дёма</b>Основатель Института<br>Потенциала человека</div></div>' +
      '<div class="nch-h">Привет!</div>' +
      '<div class="nch-t">У большинства людей мечты существуют в виде склада желаний, до которых годами не доходят руки, а для их исполнения нужно всего:</div>' +
      '<div class="nch-pl"><button class="nch-pb" aria-label="Слушать">' + PLAY + '</button>' +
        '<div class="nch-wv">' + BARS.map(function (h) { return '<i style="height:' + h + 'px"></i>'; }).join('') + '</div>' +
        '<div class="nch-tm">0:00</div><button class="nch-sp" aria-label="Скорость аудио">1×</button><button class="nch-aa" aria-label="Текст аудио">Аа</button></div>' +
      '<div class="nch-tx">' + TRANSCRIPT + '</div>' +
      '<button class="nch-go">Начать день 1</button></div>';
    document.body.appendChild(w);
    function fit() { w.style.height = (window.visualViewport ? visualViewport.height : innerHeight) + 'px'; if (innerHeight > w.offsetHeight) w.style.height = innerHeight + 'px'; }
    fit(); window.addEventListener('resize', fit);
    requestAnimationFrame(function () { w.classList.add('on'); });

    var au = new Audio(); au.preload = 'metadata'; if (AUDIO) au.src = AUDIO;
    var pb = w.querySelector('.nch-pb'), tm = w.querySelector('.nch-tm'), bars = w.querySelectorAll('.nch-wv i');
    function paint() {
      var p = au.duration ? au.currentTime / au.duration : 0, n = Math.round(p * bars.length);
      for (var i = 0; i < bars.length; i++) bars[i].classList.toggle('p', i < n || (!au.currentTime && i < 9));
      tm.textContent = fmt(au.currentTime ? au.currentTime : au.duration);
    }
    au.addEventListener('loadedmetadata', paint); au.addEventListener('timeupdate', paint);
    au.addEventListener('play', function () { pb.innerHTML = PAUSE; });
    au.addEventListener('pause', function () { pb.innerHTML = PLAY; });
    au.addEventListener('ended', function () { au.currentTime = 0; paint(); });
    paint();
    pb.onclick = function () { if (!AUDIO) return; au.paused ? au.play() : au.pause(); };
    w.querySelector('.nch-wv').onclick = function (e) {
      if (!au.duration) return; var r = this.getBoundingClientRect(); au.currentTime = au.duration * Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    };
    var sp = w.querySelector('.nch-sp'), si = 0;
    sp.onclick = function () {
      si = (si + 1) % SPEEDS.length;
      au.defaultPlaybackRate = au.playbackRate = SPEEDS[si];
      sp.textContent = String(SPEEDS[si]).replace('.', ',') + '×';
      sp.classList.toggle('on', SPEEDS[si] !== 1);
    };
    var aa = w.querySelector('.nch-aa'), tx = w.querySelector('.nch-tx');
    aa.onclick = function () { aa.classList.toggle('on'); tx.classList.toggle('on'); };

    function close(go) { au.pause(); mark(); w.classList.remove('on'); window.removeEventListener('resize', fit); setTimeout(function () { w.remove(); if (go) openDay1(); NC.helloWait = false; }, 250); }
    w.querySelector('.nch-x').onclick = function () { close(false); };
    w.querySelector('.nch-go').onclick = function () { close(true); };
  };

  function boot() {
    var force = /[?&]hello=1/.test(location.search);
    var busy = /[?&](remind|session_id|pay|nc)=/.test(location.search + '&' + location.hash.slice(1));   // пришёл по служебной ссылке (оплата, календарь, перенос) — не мешаем
    if (force) setTimeout(NC.openWelcome, 400);
    else if (SHOW && AUDIO && !busy && !seen() && !started()) {
      NC.helloWait = true;   // окно оплаты ждёт, пока приветствие не закроют
      setTimeout(function () { if (!document.querySelector('.ncl')) NC.openWelcome(); else NC.helloWait = false; }, 400);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

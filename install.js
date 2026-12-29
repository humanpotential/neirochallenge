/* НЕЙРОЧЕЛЛЕНДЖ · УСТАНОВКА НА ТЕЛЕФОН
     Иконка и подпись под ней, короткая подсказка, как добавить приложение на экран телефона.
     В Telegram кнопка «Установить» сразу открывает приложение в Safari или Chrome: поставить его можно только оттуда.
     Пройденные дни переходят вместе с человеком. */
(function(){

  var ICON = 'https://static.tildacdn.net/tila3133-3730-4036-b235-393938336237/photo.png';   // ссылка на иконку 512×512
  var NAME = 'Мои цели';    // подпись под иконкой на телефоне (до 11 букв)
  var FULL = 'Нейрочеллендж целей';   // полное название

  var T = {
    bar:     'Поставь приложение на телефон',
    open:    'Установить',
    title:   'Осталось два нажатия',
    ios1:    'Нажми «Поделиться» {share}',
    ios1s:   'Не видно такой кнопки — сначала нажми «•••».',
    ios2:    'Выбери «На экран „Домой“» {plus}',
    ios2s:   'Нет в списке — нажми «Показать больше».',
    iosHelp: 'Вверху экрана крестик? Это браузер Telegram. Нажми «•••» и выбери «Открыть в Safari».',
    and1:    'Нажми три точки {dots} вверху браузера',
    and2:    'Выбери «Добавить на главный экран»',
    one:     'Осталось одно нажатие',
    inTitle: 'Открой приложение в браузере',
    inText:  'Поставить его на телефон можно только оттуда.',
    inHelp:  'Не открылось? Нажми «•••» вверху и выбери «Открыть в Safari» или «Открыть в браузере».',
    safari:  'Открыть в Safari',
    chrome:  'Открыть в Chrome',
    install: 'Установить',
    close:   'Закрыть',
    move:    'Перенести на экран телефона'
  };

  /* ===== дальше ничего менять не нужно ===== */
  var D = document, H = D.head, KEY = 'nc_goals_v2', PAGE = location.origin + location.pathname;
  function read(){ try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ return {}; } }
  // пройденные дни в адресе: nc=1.2.3_1 (дни_недели)
  function code(){ var p = read(), d = Object.keys(p.done || {}).filter(function(k){ return p.done[k]; }), w = Object.keys(p.weeksDone || {}).filter(function(k){ return p.weeksDone[k]; }); return d.length ? 'nc=' + d.join('.') + '_' + w.join('.') : ''; }
  function tgId(){ try { var u = window.Telegram && Telegram.WebApp && Telegram.WebApp.initData && Telegram.WebApp.initDataUnsafe.user; return u && u.id ? String(u.id) : ''; } catch(e){ return ''; } }
  function myTid(){ try { return tgId() || localStorage.getItem('nc_tid') || ''; } catch(e){ return tgId(); } }
  (function(){ var m = (location.search + '&' + location.hash.slice(1)).match(/[?&]tid=(\d+)/); if (m) try { localStorage.setItem('nc_tid', m[1]); } catch(e){} })();
  function tail(){ var c = code(), t = myTid(); return (c || t) ? '#' + [c, t ? 'tid=' + t : ''].filter(Boolean).join('&') : ''; }
  var WANT = /[?&]install=1/.test(location.search);   // человек уже нажал «Установить»
  (function(){
    var m = (location.search + '&' + location.hash.slice(1)).match(/[?&]nc=([\d.]+)_([\d.]*)/); if (!m) return;
    var p = read(); p.done = p.done || {}; p.weeksDone = p.weeksDone || {};
    m[1].split('.').forEach(function(d){ if (+d >= 1 && +d <= 28 && !p.done[+d]) p.done[+d] = '1'; });
    m[2].split('.').forEach(function(w){ if (+w >= 1 && +w <= 4) p.weeksDone[+w] = true; });
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch(e){}
  })();
  ICON = ICON.trim().replace('//optim.tildacdn', '//static.tildacdn').replace(/\/-\/format\/webp\//, '/').replace(/\.(png|jpe?g)\.webp$/i, '.$1');
  if (/static\.tildacdn/.test(ICON) && ICON.indexOf('/-/') < 0) ICON = ICON.replace(/\/([^\/]+)$/, '/-/resize/512x512/$1');   // Тильда сама уменьшит до 512×512
  function meta(n, c){ var m = H.querySelector('meta[name="'+n+'"]'); if(!m){ m = D.createElement('meta'); m.name = n; H.appendChild(m); } m.content = c; }
  function link(r, h, s){ var l = D.createElement('link'); l.rel = r; if(s) l.setAttribute('sizes', s); l.href = h; H.appendChild(l); }
  meta('apple-mobile-web-app-capable', 'yes'); meta('mobile-web-app-capable', 'yes');
  meta('apple-mobile-web-app-title', NAME); meta('application-name', NAME); meta('apple-mobile-web-app-status-bar-style', 'default');
  function manifest(){
    H.querySelectorAll('link[rel="manifest"]').forEach(function(l){ l.remove(); });
    link('manifest', 'data:application/manifest+json;charset=utf-8,' + encodeURIComponent(JSON.stringify({
      name: FULL, short_name: NAME, lang: 'ru', id: PAGE, start_url: PAGE + tail(), scope: location.origin + '/', display: 'standalone',
      background_color: '#1f2540', theme_color: '#1f2540', icons: [{ src: ICON, sizes: '512x512', type: 'image/png' }]
    })));
  }
  if (ICON) {
    H.querySelectorAll('link[rel="apple-touch-icon"],link[rel="icon"][sizes="192x192"],link[rel="manifest"]').forEach(function(l){ l.remove(); });
    link('apple-touch-icon', ICON, '180x180'); link('icon', ICON, '512x512');
    manifest();
  }

  var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), android = /Android/.test(ua), ask = null;
function get(){ try { return localStorage.getItem('nc_install2'); } catch(e){ return null; } }
  function put(){ try { localStorage.setItem('nc_install2', '1'); } catch(e){} }
  function mark(){ try { history.replaceState(history.state, '', location.pathname + tail()); } catch(e){} if (ICON) manifest(); }

  // настоящий Safari пишет о себе «Version/… Mobile/… Safari/604…», встроенный браузер Telegram — иначе
  var inApp = ios ? !(/Version\/[\d.]+ (Mobile\/\w+ )?Safari\/60\d/.test(ua) && !/Telegram/i.test(ua) && !window.TelegramWebviewProxy) : android && (/; wv\)/.test(ua) || /Telegram/i.test(ua) || !!window.TelegramWebviewProxy);
  var tg = null, inTg = false, bar = null, sheet = null, font = '';
  var ic = { share:'<svg viewBox="0 0 24 24" fill="none" stroke="#0a7aff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 6.5 12 2.8l4 3.7M8 10H6v11h12V10h-2"/></svg>', plus:'<svg viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/></svg>', dots:'<svg viewBox="0 0 24 24" fill="#141414"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>' };
  function rich(t){ return t.replace(/\{(\w+)\}/g, function(a, k){ return ic[k] || ''; }); }
  function far(){ var t = myTid(); return PAGE + '?install=1' + (code() ? '&' + code() : '') + (t ? '&tid=' + t : ''); }
  // открыть настоящий браузер телефона
  function out(){ return ios ? far().replace(/^https:/, 'x-safari-https:') : 'intent://' + far().replace(/^https:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(far()) + ';end'; }
  function done(){ put(); if (sheet) { sheet.remove(); sheet = null; } if (bar) { bar.remove(); bar = null; } }

  function go(){
    if (inTg) { tg.openLink(far(), { try_browser: ios ? 'safari' : 'chrome' }); return; }
    if (ask) { install(); return; }
    if (inApp) location.href = out();
    open();
  }
  function install(){ ask.prompt(); ask = null; done(); }
  function open(){
    mark(); if (sheet) sheet.remove();
    sheet = D.createElement('div'); sheet.className = 'ncb'; sheet.style.fontFamily = font;
    var h = ask ? T.one : inApp ? T.inTitle : T.title, b = '';
    if (ask) b = '<button class="nca" data-k="i">' + T.install + '</button>';
    else if (inApp) b = '<p>' + T.inText + '</p><a class="nca" href="' + out() + '">' + (ios ? T.safari : T.chrome) + '</a><p>' + T.inHelp + '</p>';
    else if (ios) b = '<ol><li>' + rich(T.ios1) + '<small>' + T.ios1s + '</small></li><li>' + rich(T.ios2) + '<small>' + T.ios2s + '</small></li></ol><p>' + T.iosHelp + '</p>';
    else b = '<ol><li>' + rich(T.and1) + '</li><li>' + T.and2 + '</li></ol>';
    sheet.innerHTML = '<div class="ncw"><img alt=""><h3>' + h + '</h3>' + b + '<button data-k="x">' + T.close + '</button></div>';
    sheet.querySelector('img').src = ICON; D.body.appendChild(sheet);
    sheet.onclick = function(e){ var k = e.target.getAttribute('data-k'); if (e.target === sheet || k === 'x') { sheet.remove(); sheet = null; } else if (k === 'i') install(); };
  }
  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); ask = e; if (sheet) open(); });
  window.addEventListener('appinstalled', done);

  function css(){ if (D.getElementById('ncicss')) return;
    var s = D.createElement('style'); s.id = 'ncicss';
    s.textContent = '.nci{position:fixed;left:12px;right:12px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:60;max-width:496px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:#1f2540;color:#fff;box-shadow:0 10px 30px rgba(20,22,40,.35);font-family:inherit;box-sizing:border-box}.nci img,.ncw img{width:48px;height:48px;border-radius:11px;flex:none}.nci div{flex:1;min-width:0;font-size:15px;line-height:1.2}.nci button,.ncw button{font:inherit;border:0;cursor:pointer}.nci .go{padding:12px 16px;border-radius:10px;background:#f0561d;color:#fff;font-size:15px;flex:none}.nci .x{width:30px;height:30px;border-radius:50%;background:#ffffff1f;color:#fff;font-size:13px;flex:none;padding:0;margin-left:-4px}.ncb{position:fixed;inset:0;z-index:9999;background:rgba(14,17,36,.6);display:flex;align-items:flex-end;justify-content:center;font-family:inherit}.ncw{background:#fff;color:#141414;width:100%;max-width:520px;box-sizing:border-box;border-radius:20px 20px 0 0;padding:24px 20px calc(24px + env(safe-area-inset-bottom));max-height:90vh;overflow:auto}.ncw h3{margin:14px 0 16px;font-size:22px;font-weight:400;line-height:1.15}.ncw ol{margin:0;padding:0;list-style:none;counter-reset:n}.ncw li{counter-increment:n;position:relative;padding:0 0 20px 46px;font-size:19px;line-height:1.3}.ncw li small{display:block;margin-top:4px;font-size:14px;color:#5d626b}.ncw svg{width:26px;height:26px;vertical-align:-7px}.ncw li:before{content:counter(n);position:absolute;left:0;top:-3px;width:28px;height:28px;border-radius:50%;background:#1f2540;color:#fff;font-size:14px;line-height:28px;text-align:center}.ncw p{margin:2px 0 18px;font-size:14px;line-height:1.35;color:#5d626b}.ncw .nca,.ncw button.nca{display:block;text-align:center;text-decoration:none;padding:16px;border-radius:12px;background:#f0561d;color:#fff;font-size:16px;margin-bottom:10px}.ncw button{display:block;width:100%;padding:16px;border-radius:12px;background:#1f2540;color:#fff;font-size:16px}';
    H.appendChild(s);
  }
  function show(){
    tg = window.Telegram && window.Telegram.WebApp; inTg = !!(tg && tg.initData && tg.openLink);
    if (!(ios || android) || !ICON || (get() && !WANT) || !D.getElementById('app')) return;
    if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) return;
    if (!inTg) mark();
    css();
    font = getComputedStyle(D.getElementById('app')).fontFamily;
    bar = D.createElement('div'); bar.className = 'nci'; bar.style.fontFamily = font;
    bar.innerHTML = '<img alt=""><div>' + T.bar + '</div><button class="go">' + T.open + '</button><button class="x" aria-label="' + T.close + '">✕</button>';
    bar.querySelector('img').src = ICON; D.body.appendChild(bar);
    bar.querySelector('.x').onclick = done; bar.querySelector('.go').onclick = go;
    if (WANT && !inTg) open();
  }
  // кнопка «Перенести на экран телефона» в окне «?»: переносит прогресс из Телеграма в иконку
  NC.moveToPhone = function(){ css(); tg = window.Telegram && window.Telegram.WebApp; inTg = !!(tg && tg.initData && tg.openLink); if (!font && D.getElementById('app')) font = getComputedStyle(D.getElementById('app')).fontFamily; go(); };
  if (ios || android) new MutationObserver(function(){
    var h = D.querySelector('.sheet.hlp'); if (!h || h.querySelector('.ncmv')) return;
    var r = D.createElement('div'); r.className = 'row2';
    r.innerHTML = '<button class="ncmv">' + T.move + '</button>';
    r.querySelector('button').onclick = function(){ var m = h.closest('.modal'); if (m) m.remove(); NC.moveToPhone(); };
    var n = h.querySelector('.hn'); h.insertBefore(r, n || null);
  }).observe(D.body, { childList: true });
  if (D.readyState === 'complete') setTimeout(show, WANT ? 300 : 2500); else window.addEventListener('load', function(){ setTimeout(show, WANT ? 300 : 2500); });
})();

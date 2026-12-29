/* НЕЙРОЧЕЛЛЕНДЖ · СТАТИСТИКА
   Отправляет в Google Таблицу Анны, на каком дне участник. Только когда приложение открыто через бота.
   Ответы и записи участников НЕ отправляются: только имя и ник в Телеграме, номер дня и включено ли напоминание.
   Вставь между кавычками адрес веб-приложения Google (заканчивается на /exec). Пусто — статистика выключена. */
(function () {

  var STATS_URL = 'https://script.google.com/macros/s/AKfycbxSokSGcvx_fwp57zBLsvnJWfDdasLDrNtlls0zueNdM45o8NS9QTSGQaOgW3jFJFlHhg/exec';

  /* ===== дальше ничего менять не нужно ===== */
  if (!STATS_URL) return;
  var last = '';
  function tw() { var w = window.Telegram && Telegram.WebApp; return w && w.initData ? w : null; }
  function send(ev) {
    var w = tw(), tid = ''; try { tid = localStorage.getItem('nc_tid') || ''; } catch (e) {}
    if (!w && !tid) return;   // вне Телеграма считаем только тех, кто поставил иконку через кнопку в Телеграме
    var where = w ? 'Телеграм' : 'Тильда';
    var ua = navigator.userAgent || '', pf = (w && w.platform) || '';
    var phone = /iPhone|iPad|iPod/.test(ua) || pf === 'ios' ? 'iPhone' : /Android/.test(ua) || pf === 'android' ? 'Android' : 'компьютер';
    var p = {}; try { p = JSON.parse(localStorage.getItem('nc_goals_v2')) || {}; } catch (e) {}
    var done = Object.keys(p.done || {}).filter(function (k) { return p.done[k]; }).map(Number);
    var weeks = Object.keys(p.weeksDone || {}).filter(function (k) { return p.weeksDone[k]; }).map(Number);
    var day = 1; while (done.indexOf(day) >= 0 && day <= 28) day++;
    var rem = ''; try { rem = localStorage.getItem('nc_remind') || ''; } catch (e) {}
    var u = (w && w.initDataUnsafe && w.initDataUnsafe.user) || {};
    var body = JSON.stringify({
      initData: w ? w.initData : '', event: ev, where: where,
      id: u.id || tid, name: [u.first_name, u.last_name].filter(Boolean).join(' '), user: u.username || '',
      day: day > 28 ? 'все 28' : day, week: day > 28 ? 4 : Math.ceil(day / 7), phone: phone,
      remind: rem === '1' ? 'да' : rem === 'asked' ? 'нажал, не подтвердил' : 'нет'
    });
    var key = ev + done.length + rem; if (key === last) return; last = key;   // не слать одно и то же дважды
    try { fetch(STATS_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: body, keepalive: true }); } catch (e) {}
  }
  // при входе (после того как подтянулся прогресс из Телеграма)
  setTimeout(function () { send('вход'); }, 4000);
  // после «Завершено», «Завершить неделю» и действий с напоминанием
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act="finish"],[data-act="finishWeek"],.rms [data-r],.rmd [data-a]');
    if (b) setTimeout(function () { send(b.matches('.rms [data-r],.rmd [data-a]') ? 'напоминание' : 'день пройден'); }, 800);
  }, true);
})();

/* НЕЙРОЧЕЛЛЕНДЖ · ЗАГРУЗЧИК
   Подключает все файлы по порядку. Тильда загружает только этот файл.

   Когда добавишь новую неделю (например week3.js), допиши её имя в список FILES
   после 'week2.js' — через запятую, в кавычках. Больше ничего менять не нужно. */
(function () {
  var FILES = [
    'common.js',
    'week1.js',
    'week2.js',
    'week3.js',
    // 'week4.js',
    'look.js',
    'install.js',   // установка на телефон: до app.js, чтобы перенос прогресса по ссылке срабатывал раньше
    'reminder.js',  // напоминание в календаре
    'stats.js',     // статистика в Google Таблицу
    'tetrad.js',    // бесплатная рабочая тетрадь
    'pay.js',       // пробные сутки и оплата (включается PAY_ON в самом файле)
    'welcome.js',   // приветствие при первом входе (показывается, когда есть аудио)
    'app.js'   // всегда последний
  ];

  var me = document.currentScript;
  var BASE = me.src.replace(/[^\/?#]*([?#].*)?$/, '');
  // Метка версии меняется раз в минуту: правки на GitHub появляются в приложении через 1–2 минуты
  var V = (me.src.match(/[?&]v=([^&]+)/) || [])[1] || Math.floor(Date.now() / 60000);

  function css(href) {
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = href;
    document.head.appendChild(l);
  }
  function js(src) {
    var s = document.createElement('script');
    s.src = src; s.async = false;   // async=false — файлы выполняются строго по порядку
    s.onerror = function () { console.error('Нейрочеллендж: не загрузился файл ' + src); };
    document.head.appendChild(s);
  }

  // Место для приложения, если его нет на странице
  if (!document.getElementById('app')) {
    var d = document.createElement('div');
    d.className = 'app'; d.id = 'app';
    me.parentNode.insertBefore(d, me);
  }

  css('https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600&display=swap');
  css(BASE + 'style.css?v=' + V);
  js('https://telegram.org/js/telegram-web-app.js');
  FILES.forEach(function (f) { js(BASE + f + '?v=' + V); });
})();

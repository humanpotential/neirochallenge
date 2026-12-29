/* КАЛЕНДАРЬ ЖИЗНИ · ЗАГРУЗЧИК. Тильда подключает только этот файл */
(function () {
  var me = document.currentScript;
  var BASE = window.LIFE_BASE = me.src.replace(/[^\/?#]*([?#].*)?$/, '');
  // Метка меняется раз в минуту: правки на GitHub видны через 1–2 минуты
  var V = Math.floor(Date.now() / 60000);

  if (!document.getElementById('life-calendar')) {
    var d = document.createElement('div');
    d.id = 'life-calendar';
    me.parentNode.insertBefore(d, me);
  }
  function js() {
    ['teksty.js', 'foto.js', 'kalendar.js'].forEach(function (f) {
      var s = document.createElement('script');
      s.src = BASE + f + '?v=' + V; s.async = false;
      s.onerror = function () { console.error('Календарь жизни: не загрузился файл ' + f); };
      document.head.appendChild(s);
    });
  }
  // Сначала оформление, потом работа: календарь измеряет экран при запуске
  var l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = BASE + 'style.css?v=' + V;
  l.onload = l.onerror = js;
  document.head.appendChild(l);
})();

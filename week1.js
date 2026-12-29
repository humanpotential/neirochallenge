/* НЕЙРОЧЕЛЛЕНДЖ · НЕДЕЛЯ 1 · ТАБЛИЦА ЦЕЛЕЙ И ПРИОРИТЕТОВ
     Всё содержание недели 1 находится только здесь: ссылки, аудио, тексты заданий, вопросы, примеры, листы тетради.
     Меняй текст между кавычками '...'. Сами кавычки, запятые и скобки не трогай. */
window.NC = window.NC || {}; NC.weeks = NC.weeks || {}; NC.sheets = NC.sheets || {};
NC.weeks[1] = {

  /* ===== ССЫЛКИ ===== */
  tetrad: 'https://www.dropbox.com/scl/fi/y5azs2c37rptht3e0jzwg/MOYTHELI_week1.pdf?rlkey=ezmv3jm42yucy87y6c6wh7owx&st=wji71zh5&dl=0',   // PDF рабочей тетради 1
  final:  '',   // <<< PDF горизонтальной таблицы для дня 7: вставить между кавычками
  audio:  'https://www.dropbox.com/scl/fi/2q8o0cwbbcisjr20g7jx3/moy2027_week1_seagirl_v2.mp3?rlkey=2aosxdmhm8phriwoktam3hdig&st=zvcxbvwk&raw=1',
  // карточки «Пример заполнения», написанные от руки: день → картинка
  cards: {
    1: 'https://www.dropbox.com/scl/fi/z2xfdo61ocost8711stkb/primer_den_1.png?rlkey=l68fkstndi3pbigf0477mxvzo&st=c10d35ak&raw=1',
    2: 'https://www.dropbox.com/scl/fi/oylo4kz0moe6k2ygted5i/primer_den_2.png?rlkey=xnqzywb9g2oywvolqwk2tfuth&st=ebck44ek&raw=1',
    3: 'https://www.dropbox.com/scl/fi/p4f2lwz6karfuq97vrhy1/primer_den_3.png?rlkey=g40ia7leyutlhqvtxpuwhi9ih&st=4osvtzjv&raw=1',
    4: 'https://www.dropbox.com/scl/fi/i5m0ez94vo32oiaemue29/primer_den_4.png?rlkey=z7ysbwfygd337pwamkpd9qmza&st=1c3cy46x&raw=1',
    5: 'https://www.dropbox.com/scl/fi/8jz7r5ytpkp2e43x7ry8x/primer_den_5.png?rlkey=3z3ayxfe3gbx0r79ifkbil0lj&st=t1r5aq8g&raw=1',
    6: 'https://www.dropbox.com/scl/fi/iro90uhxkb8mmxyzfturz/primer_den_6.png?rlkey=nf1c4sn13mw802tvcm8annhf0&st=yaglswip&raw=1',
    7: 'https://www.dropbox.com/scl/fi/ffqxaec0mnuusxggj7izv/primer_den_7.png?rlkey=v80gb79wi4vq3mce1gry8mnk6&st=z45fppb0&raw=1',
  },

  /* ===== ВСТУПЛЕНИЕ К НЕДЕЛЕ ===== */
  intro: { title:'Старт',
         lead:'Прослушай аудио, скачай и распечатай рабочую тетрадь и приступай к выполнению первого задания.',
         wbText:'Скачай её прямо сейчас, пока не потерялась.',
         how:[
           'Распечатай или заполняй прямо в PDF.',
           'Каждый день открываешь новое задание и нужную страницу тетради и заполняешь.',
           'Пиши честно: тетрадь видишь только ты.'
         ],
         result:'в конце недели у тебя на руках будет таблица целей и приоритетов на год.' },

  /* ===== ЗАДАНИЯ ПО ДНЯМ ===== */
  days: {
    1: {
      sheet:'w1d1',
      title:'Цели. Выгрузка', minutes:5,
      blocks:[
        {type:'text', text:'Открой тетрадь, выпиши всё, чего хочешь в ближайший год, сфера за сферой: работа, деньги, здоровье, отношения, развитие, отдых, дом.'},
        {type:'text', text:'Ничего не оценивай и не вычёркивай. Большое и маленькое, серьёзное и «глупое» — всё на бумагу.'},
        {type:'text', text:'Пиши без ограничений. Места в таблице не хватит — продолжай в личном блокноте, здесь нет лимита.'},
        {type:'result', text:'полный список желаний и свободная голова.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Писать только большие цели или мелочи тоже?', 'Всё подряд: от «переехать» до «купить нормальную подушку». Отбирать будем потом.'],
          ['А если желание звучит глупо или стыдно?', 'Пиши. Тетрадь видишь только ты, а «глупые» желания часто оказываются самыми честными.'],
          ['У меня в какой-то сфере пусто — это плохо?', 'Пустая строка — это информация, оставь её как есть.'],
          ['Не знаю, чего хочу. Что делать?', 'Начни с того, что раздражает или не устраивает сейчас.'],
          ['Можно писать желания, которые зависят от других людей?', 'Можно, на следующих днях разберём, что из этого в твоей власти.'],
          ['Сколько желаний должно получиться?', 'Нормы нет: у кого-то 10, у кого-то 60.'],
          ['Не могу распечатать, что делать?', 'Заполняй прямо в PDF или переписывай в блокнот.'],
          ['Нужно ли «правильно» формулировать желание?', 'Нет. Здесь ты управляешь своей реальностью, поэтому пиши просто откровенно.'],
        ]},
      ]
    },
    2: {
      sheet:'w1d2',
      title:'Цели. Определяем ценность', minutes:5,
      blocks:[
        {type:'text', text:'Перепиши кратко желания и напротив каждого отметь, почему ты его хочешь:'},
        {type:'steps', opts:true, items:[
          'Мне интересно и важно.',
          'Так надо.',
          'Чтобы одобрили близкие.',
          'Иначе будет стыдно за себя.'
        ]},
        {type:'text', text:'Не расписывай детали, отвечай чётко и просто.'},
        {type:'result', text:'если сомневаешься, представь, что о результате никто никогда не узнает. Хочется всё ещё? Тогда это твоё.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Желание подходит под две колонки. Что ставить?', 'Ту, что сильнее. Если сомневаешься — честнее та, что неприятнее признать.'],
          ['Почти всё вышло «так надо». Это плохо?', 'Нет, это честно. Значит, этот день сработал.'],
          ['Ничего не попало в «интересно и важно».', 'Вернись ко дню 1 и допиши желания для себя, а не для других.'],
          ['«Так надо» — значит, вычёркиваю?', 'Нет, пока просто откладываешь. Решать будем на пятый день.'],
          ['Как понять, что желание моё?', 'Представь, что о результате никто не узнает. Хочется всё ещё — твоё.'],
          ['А если желание и моё, и чтобы одобрили?', 'Ставь «интересно и важно», если без одобрения оно всё равно нужно тебе.'],
          ['Стыдно признаться даже себе.', 'Тетрадь видишь только ты. Честность здесь — главный инструмент.'],
          ['Можно менять отметки потом?', 'Да. Со временем понимаешь себя лучше — это нормально.'],
          ['Переносить все желания из дня 1?', 'Да, все. Отсев начинается здесь.'],
        ]},
      ]
    },
    3: {
      sheet:'w1d3',
      title:'Цели. Проверяем важность', minutes:5,
      blocks:[
        {type:'text', text:'Возьми только желания с отметкой «мне интересно и важно» и для каждого заполни строку в тетради:'},
        {type:'steps', items:[
          'Результат одной фразой: что будет, когда получится.',
          'Главное внутреннее препятствие: привычка, страх, усталость.',
          'Насколько хочешь это с учётом препятствия, от 1 до 10.'
        ]},
        {type:'text', text:'Препятствие ищи в себе, а не снаружи. «Нет денег» и «нет времени» не считаются. Спроси себя: что во мне мешает это найти?'},
        {type:'result', text:'дальше идут желания с оценкой 6 и выше.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Не могу найти внутреннее препятствие, всё упирается в деньги.', 'Спроси себя, почему эти деньги не нашлись за прошлый год. Ответ и будет внутренним препятствием.'],
          ['Моё препятствие — лень.', 'Запиши вместо «лени» то, что останавливает в первую минуту: «не знаю, с чего начать», «вечером нет сил» или «боюсь снова бросить». Это и есть причина.'],
          ['Препятствий несколько. Какое писать?', 'Почти всегда есть одно главное, из-за которого ты бросаешь всё остальное. Его и пиши.'],
          ['Препятствие — другой человек. Например, близкие против.', 'Напиши, что мешает в тебе: «боюсь спорить с близкими». Это твоё, и с этим можно работать.'],
          ['Чем сегодняшняя оценка отличается от вчерашней отметки?', 'Вчера был вопрос, чьё это желание. Сегодня проверяешь, хватит ли сил с учётом того, что будет мешать.'],
          ['У желания оценка 5. Его выбросить?', 'Всё индивидуально. Какие оставить, станет понятно к концу недели.'],
          ['Ни одно желание не набрало 6.', 'Значит, в списке много желаний для других. Вернись ко дню 2 и посмотри отметки ещё раз либо ещё раз пройдись по первому списку всех желаний.'],
          ['Страшно честно написать препятствие.', 'Тетрадь видишь только ты. Когда ты пропишешь препятствие, ты перестанешь его бояться и начнёшь от него избавляться.'],
        ]},
      ]
    },
    4: {
      sheet:'w1d4',
      title:'Цели. Ищем конфликт', minutes:5,
      blocks:[
        {type:'text', text:'Открой таблицу в тетради. Впиши приоритетные цели, которые остались после вчерашнего дня: слева и сверху одни и те же, в одном порядке.'},
        {type:'text', text:'Дальше проставь отметки, как взаимодействуют цели друг с другом:'},
        {type:'steps', marks:['+','−','0'], items:[
          'Помогают друг другу.',
          'Мешают: спорят за время, деньги, силы.',
          'Не влияют друг на друга.'
        ]},
        {type:'text', text:'Серые клетки не заполняй.'},
        {type:'text', text:'Под таблицей выпиши себе пары со знаком «−» и коротко опиши, что именно мешает.'},
        {type:'result', text:'видно, где ты ставишь себе подножку.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Что писать слева, а что сверху?', 'Одни и те же цели в одном и том же порядке.'],
          ['Чем «−» отличается от «0»?', '«−»: одна цель забирает время, деньги или силы у другой. «0»: цели друг на друга не влияют.'],
          ['Сомневаюсь между «0» и «−».', 'Ставь «−»: лучше заметить конфликт сейчас, чем весной, и упустить время.'],
          ['Целей больше шести.', 'Дорисуй строки и столбцы на полях.'],
          ['Везде получились нули.', 'Проверь время: цели часто занимают одни и те же вечера.'],
          ['Минусов много. Это плохо?', 'Нет, но завтра будет легче выбирать.'],
          ['Можно ведь всё успеть, если хорошо организоваться.', 'Всё равно ставь «−»: как успевать, разберём на неделе аудита времени.'],
          ['Что делать с минусами сегодня?', 'Только выписать, решать будем на 5-й день.'],
        ]},
      ]
    },
    5: {
      sheet:'w1d5',
      title:'Цели. Отказываемся от мусора', minutes:5,
      blocks:[
        {type:'text', text:'Разложи цели на три группы:'},
        {type:'steps', opts:true, items:[
          'Главные: беру в ближайший год, не больше четырёх.',
          'Второстепенные: если останутся силы.',
          'Отпускаю: рядом допиши «не сейчас, потому что…».'
        ]},
        {type:'text', text:'Посмотри на минусы из дня 4: из двух целей, которые мешают друг другу, в главные идёт только одна.'},
        {type:'text', text:'Отпустить не значит отказаться навсегда. Цель можно передать близким или вернуться к ней через полгода.'},
        {type:'result', text:'приоритеты расставлены, ресурс освобождён.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Хочу оставить пять главных целей.', 'Оценивай количество по временным затратам.'],
          ['Две цели мешают друг другу, и обе важные.', 'Выбери ту, у которой выше оценка в дне 3.'],
          ['Чем второстепенные отличаются от отпущенных?', 'Второстепенными занимаешься, если остаются силы. Отпущенными сейчас не занимаешься совсем.'],
          ['Отпустить — значит забыть про цель?', 'Нет. Можно передать её близким или вернуться к ней через полгода.'],
          ['Что писать после «не сейчас, потому что…»?', 'Напиши настоящую причину, например «все деньги — в запуск дела». Мозгу нужно дать объяснение, чтобы не было чувства вины.'],
          ['Осталось всего одна-две главные цели.', 'Это нормально: чем меньше целей, тем больше сил на каждую.'],
          ['Отпущенная цель не выходит из головы.', 'Возможно, она и есть главная. Поменяй её в голове местами с одной из главных. Что больше хочется оставить?'],
          ['А если потом передумаю?', 'Можно, но меняй решение письменно и с причиной. И пройди все шаги челленджа.'],
        ]},
      ]
    },
    6: {
      sheet:'w1d6',
      title:'Цели. Фокусируемся', minutes:5,
      blocks:[
        {type:'text', text:'Напиши каждую главную цель в четыре колонки:'},
        {type:'steps', items:[
          'Как она звучит у тебя.',
          'Что именно делаешь.',
          'Как поймёшь, что цель достигнута: число или факт, который можно проверить.',
          'Срок.'
        ]},
                {type:'result', text:'цели сформулированы на языке, который понимает мозг.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Чем «что именно» отличается от «как пойму»?', '«Что именно» — это твои действия, а «как пойму» — результат, который можно проверить.'],
          ['Цель на весь год. Какой ставить срок?', 'Дату старта и дату проверки: «с февраля, проверяю каждый месяц».'],
          ['Цель зависит не только от меня. Например, повышение.', 'Пиши свою часть: «подать заявку на позицию до марта».'],
          ['Цель слишком большая.', 'Сегодня нужна только формулировка, на шаги разложим её на второй неделе.'],
        ]},
      ]
    },
    7: {
      sheet:'w1d7',
      title:'Мои желания — реальные цели', minutes:5,
      blocks:[
        {type:'text', text:'Сегодня главный день недели. Помнишь, с чего мы начинали? С длинного списка «хочу всё». За неделю лишнее ушло, то, на что сейчас нет сил, отложено, а остальное расписано так, что понятно, что делать. Сегодня собираем всё на одну страницу.'},
        {type:'text', text:'Перенеси в итоговую таблицу свои главные цели. У каждой цели запиши:'},
        {type:'steps', opts:true, items:[
          'Как поймёшь, что цель достигнута.',
          'Срок.',
          'Оценку энергии.',
          'С чем она спорит.'
        ]},
        {type:'text', text:'Потом пройдись по чек-листу. Готовую страницу распечатай и повесь там, где будешь видеть её каждый день.'},
        {type:'result', text:'у тебя на руках твой год. На следующей неделе разложим цели на шаги.'},
      ]
    }
  },
};
/* ===== ЛИСТЫ ТЕТРАДИ (рисунок кодом, меняет Claude) ===== */
NC.sheets.w1d1='<rect x="53" y="54" width="41.5" height="42" rx="8" fill="#afad6e"/><text x="73.7" y="81" style="font-size:16px" text-anchor="middle">1</text><text x="109.6" y="59" class="b">ДЕНЬ 1 / 7</text><text x="109.6" y="95" style="font-size:32px;letter-spacing:-.02em">Цели. Выгрузка</text><use href="#l" y="76"/><g transform="translate(53 127)"><rect width="688" height="911" rx="8" fill="#fff"/><rect x="0" y="34" width="136" height="877" fill="#fafaf9"/><path d="M0 33h688v1h-688z" class="i"/><path d="M0 143h688v1h-688z" class="i"/><path d="M0 252h688v1h-688z" class="i"/><path d="M0 362h688v1h-688z" class="i"/><path d="M0 471h688v1h-688z" class="i"/><path d="M0 581h688v1h-688z" class="i"/><path d="M0 691h688v1h-688z" class="i"/><path d="M0 800h688v1h-688z" class="i"/><path d="M136 0h1v911h-1z" class="i"/><text x="9.3" y="21" class="c">СФЕРА</text><text x="146.4" y="21" class="c">МОИ ЖЕЛАНИЯ НА БЛИЖАЙШИЙ ГОД</text></g><text x="62.3" y="220.1" style="font-size:12px">Работа и дело</text><text x="62.3" y="329.7" style="font-size:12px">Деньги</text><text x="62.3" y="439.4" style="font-size:12px">Здоровье и тело</text><text x="62.3" y="549" style="font-size:12px">Отношения и семья</text><text x="62.3" y="650.6" style="font-size:12px">Развитие и</text><text x="62.3" y="666.6" style="font-size:12px">обучение</text><text x="62.3" y="768.2" style="font-size:12px">Отдых и радости</text><text x="62.3" y="877.9" style="font-size:12px">Дом и быт</text><text x="62.3" y="987.5" style="font-size:12px">Другое</text><text x="741" y="1086" style="font-size:10.66px" text-anchor="end">02</text>';
NC.sheets.w1d2='<rect x="53" y="54" width="41.5" height="42" rx="8" fill="#afad6e"/><text x="73.7" y="81" style="font-size:16px" text-anchor="middle">2</text><text x="109.6" y="59" class="b">ДЕНЬ 2 / 7</text><text x="109.6" y="95" style="font-size:32px;letter-spacing:-.02em">Цели. Определяем ценность</text><use href="#l" y="76"/><g transform="translate(53 127)"><rect width="688" height="911" rx="8" fill="#fff"/><path d="M0 58h688v1h-688z" class="i"/><path d="M0 101h688v1h-688z" class="i"/><path d="M0 143h688v1h-688z" class="i"/><path d="M0 186h688v1h-688z" class="i"/><path d="M0 228h688v1h-688z" class="i"/><path d="M0 271h688v1h-688z" class="i"/><path d="M0 314h688v1h-688z" class="i"/><path d="M0 356h688v1h-688z" class="i"/><path d="M0 399h688v1h-688z" class="i"/><path d="M0 441h688v1h-688z" class="i"/><path d="M0 484h688v1h-688z" class="i"/><path d="M0 527h688v1h-688z" class="i"/><path d="M0 569h688v1h-688z" class="i"/><path d="M0 612h688v1h-688z" class="i"/><path d="M0 654h688v1h-688z" class="i"/><path d="M0 697h688v1h-688z" class="i"/><path d="M0 740h688v1h-688z" class="i"/><path d="M0 782h688v1h-688z" class="i"/><path d="M0 825h688v1h-688z" class="i"/><path d="M0 867h688v1h-688z" class="i"/><path d="M377 0h1v911h-1z" class="i"/><path d="M468 0h1v911h-1z" class="i"/><path d="M532 0h1v911h-1z" class="i"/><path d="M618 0h1v911h-1z" class="i"/><text x="9.3" y="46" class="c">ЖЕЛАНИЕ</text><text x="387.4" y="46" class="c">И ВАЖНО</text><text x="387.4" y="34" class="c">ИНТЕРЕСНО</text><text x="387.4" y="22" class="c">МНЕ</text><text x="478.4" y="46" class="c">НАДО</text><text x="478.4" y="34" class="c">ТАК</text><text x="542.4" y="46" class="c">ОДОБРИЛИ</text><text x="542.4" y="34" class="c">ЧТОБЫ</text><text x="628.4" y="46" class="c">СТЫДНО</text><text x="628.4" y="34" class="c">ИНАЧЕ</text></g><text x="741" y="1086" style="font-size:10.66px" text-anchor="end">03</text>';
NC.sheets.w1d3='<rect x="53" y="54" width="41.5" height="42" rx="8" fill="#afad6e"/><text x="73.7" y="81" style="font-size:16px" text-anchor="middle">3</text><text x="109.6" y="59" class="b">ДЕНЬ 3 / 7</text><text x="109.6" y="95" style="font-size:32px;letter-spacing:-.02em">Цели. Проверяем важность</text><use href="#l" y="76"/><g transform="translate(53 127)"><rect width="688" height="911" rx="8" fill="#fff"/><path d="M0 70h688v1h-688z" class="i"/><path d="M0 123h688v1h-688z" class="i"/><path d="M0 175h688v1h-688z" class="i"/><path d="M0 227h688v1h-688z" class="i"/><path d="M0 280h688v1h-688z" class="i"/><path d="M0 333h688v1h-688z" class="i"/><path d="M0 385h688v1h-688z" class="i"/><path d="M0 437h688v1h-688z" class="i"/><path d="M0 490h688v1h-688z" class="i"/><path d="M0 543h688v1h-688z" class="i"/><path d="M0 595h688v1h-688z" class="i"/><path d="M0 647h688v1h-688z" class="i"/><path d="M0 700h688v1h-688z" class="i"/><path d="M0 753h688v1h-688z" class="i"/><path d="M0 805h688v1h-688z" class="i"/><path d="M0 857h688v1h-688z" class="i"/><path d="M159 0h1v911h-1z" class="i"/><path d="M405 0h1v911h-1z" class="i"/><path d="M579 0h1v911h-1z" class="i"/><text x="9.3" y="58" class="c">ЖЕЛАНИЕ</text><text x="169.4" y="58" class="c">РЕЗУЛЬТАТ ОДНОЙ ФРАЗОЙ</text><text x="415.4" y="58" class="c">ПРЕПЯТСТВИЕ</text><text x="415.4" y="46" class="c">ГЛАВНОЕ ВНУТРЕННЕЕ</text><text x="589.4" y="58" class="c">1–10</text><text x="589.4" y="46" class="c">ПРЕПЯТСТВИЯ,</text><text x="589.4" y="34" class="c">УЧЁТОМ</text><text x="589.4" y="22" class="c">ХОЧУ С</text></g><text x="741" y="1086" style="font-size:10.66px" text-anchor="end">04</text>';
NC.sheets.w1d4='<rect x="53" y="54" width="41.5" height="42" rx="8" fill="#afad6e"/><text x="73.7" y="81" style="font-size:16px" text-anchor="middle">4</text><text x="109.6" y="59" class="b">ДЕНЬ 4 / 7</text><text x="109.6" y="95" style="font-size:32px;letter-spacing:-.02em">Цели. Ищем конфликт</text><use href="#l" y="76"/><g transform="translate(53 127)"><rect width="382" height="481" rx="8" fill="#fff"/><rect x="41" y="37" width="57" height="74" fill="#e8e8e6"/><rect x="41" y="111" width="114" height="74" fill="#e8e8e6"/><rect x="41" y="185" width="171" height="74" fill="#e8e8e6"/><rect x="41" y="259" width="227" height="74" fill="#e8e8e6"/><rect x="41" y="333" width="284" height="74" fill="#e8e8e6"/><rect x="41" y="407" width="341" height="74" fill="#e8e8e6"/><path d="M0 36h382v1h-382z" class="i"/><path d="M0 110h382v1h-382z" class="i"/><path d="M0 184h382v1h-382z" class="i"/><path d="M0 258h382v1h-382z" class="i"/><path d="M0 332h382v1h-382z" class="i"/><path d="M0 406h382v1h-382z" class="i"/><path d="M41 0h1v481h-1z" class="i"/><path d="M98 0h1v481h-1z" class="i"/><path d="M155 0h1v481h-1z" class="i"/><path d="M212 0h1v481h-1z" class="i"/><path d="M268 0h1v481h-1z" class="i"/><path d="M325 0h1v481h-1z" class="i"/><text x="69.5" y="22.8" style="font-size:12px;font-weight:500" text-anchor="middle">А</text><text x="20.5" y="78.3" style="font-size:12px;font-weight:400" text-anchor="middle">А</text><text x="126.5" y="22.8" style="font-size:12px;font-weight:500" text-anchor="middle">Б</text><text x="20.5" y="152.3" style="font-size:12px;font-weight:400" text-anchor="middle">Б</text><text x="183.5" y="22.8" style="font-size:12px;font-weight:500" text-anchor="middle">В</text><text x="20.5" y="226.3" style="font-size:12px;font-weight:400" text-anchor="middle">В</text><text x="240" y="22.8" style="font-size:12px;font-weight:500" text-anchor="middle">Г</text><text x="20.5" y="300.3" style="font-size:12px;font-weight:400" text-anchor="middle">Г</text><text x="296.5" y="22.8" style="font-size:12px;font-weight:500" text-anchor="middle">Д</text><text x="20.5" y="374.3" style="font-size:12px;font-weight:400" text-anchor="middle">Д</text><text x="353.5" y="22.8" style="font-size:12px;font-weight:500" text-anchor="middle">Е</text><text x="20.5" y="448.3" style="font-size:12px;font-weight:400" text-anchor="middle">Е</text></g><text x="449.7" y="138" class="a">ЦЕЛИ</text><g transform="translate(450 151)"><rect width="291" height="361" rx="8" fill="#fff"/><rect x="15" y="17.8" width="24.5" height="24.5" rx="6" fill="#dcdcdc"/><text x="27.2" y="34.2" style="font-size:11.33px" text-anchor="middle">А</text><path d="M15 60h261v1h-261z" class="i"/><rect x="15" y="78" width="24.5" height="24.5" rx="6" fill="#dcdcdc"/><text x="27.2" y="94.3" style="font-size:11.33px" text-anchor="middle">Б</text><path d="M15 120h261v1h-261z" class="i"/><rect x="15" y="138.2" width="24.5" height="24.5" rx="6" fill="#dcdcdc"/><text x="27.2" y="154.5" style="font-size:11.33px" text-anchor="middle">В</text><path d="M15 180h261v1h-261z" class="i"/><rect x="15" y="198.3" width="24.5" height="24.5" rx="6" fill="#dcdcdc"/><text x="27.2" y="214.7" style="font-size:11.33px" text-anchor="middle">Г</text><path d="M15 241h261v1h-261z" class="i"/><rect x="15" y="258.5" width="24.5" height="24.5" rx="6" fill="#dcdcdc"/><text x="27.2" y="274.8" style="font-size:11.33px" text-anchor="middle">Д</text><path d="M15 301h261v1h-261z" class="i"/><rect x="15" y="318.7" width="24.5" height="24.5" rx="6" fill="#dcdcdc"/><text x="27.2" y="335" style="font-size:11.33px" text-anchor="middle">Е</text></g><g transform="translate(450 524)"><rect width="291" height="84" rx="8" fill="#fff"/><text x="15" y="26" style="font-size:12px;font-weight:500">+</text><text x="29" y="26" style="font-size:12px">помогают друг другу</text><text x="15" y="45" style="font-size:12px;font-weight:500">−</text><text x="29" y="45" style="font-size:12px">мешают: спорят за время, деньги, силы</text><text x="15" y="64" style="font-size:12px;font-weight:500">0</text><text x="29" y="64" style="font-size:12px">не связаны</text></g><text x="52.9" y="642" class="a">ПАРЫ СО ЗНАКОМ «−» И ЧТО ИМЕННО МЕШАЕТ</text><g transform="translate(53 655)"><rect width="688" height="383" rx="8" fill="#fff"/><path d="M15 48h658v1h-658z" class="i"/><path d="M15 96h658v1h-658z" class="i"/><path d="M15 144h658v1h-658z" class="i"/><path d="M15 192h658v1h-658z" class="i"/><path d="M15 239h658v1h-658z" class="i"/><path d="M15 287h658v1h-658z" class="i"/><path d="M15 335h658v1h-658z" class="i"/></g><text x="741" y="1086" style="font-size:10.66px" text-anchor="end">05</text>';
NC.sheets.w1d5='<rect x="53" y="54" width="41.5" height="42" rx="8" fill="#afad6e"/><text x="73.7" y="81" style="font-size:16px" text-anchor="middle">5</text><text x="109.6" y="59" class="b">ДЕНЬ 5 / 7</text><text x="109.6" y="95" style="font-size:32px;letter-spacing:-.02em">Цели. Отказываемся от мусора</text><use href="#l" y="76"/><text x="52.9" y="138" class="a">ГЛАВНЫЕ — БЕРУ В БЛИЖАЙШИЙ ГОД · НЕ БОЛЬШЕ ЧЕТЫРЁХ</text><g transform="translate(53 151)"><rect width="688" height="260" rx="8" fill="#fff"/><rect x="15" y="20.2" width="24.5" height="24.5" rx="6" fill="#afad6e"/><text x="27.2" y="36.6" style="font-size:11.33px" text-anchor="middle">1</text><path d="M15 65h658v1h-658z" class="i"/><rect x="15" y="85.2" width="24.5" height="24.5" rx="6" fill="#afad6e"/><text x="27.2" y="101.6" style="font-size:11.33px" text-anchor="middle">2</text><path d="M15 130h658v1h-658z" class="i"/><rect x="15" y="150.2" width="24.5" height="24.5" rx="6" fill="#afad6e"/><text x="27.2" y="166.6" style="font-size:11.33px" text-anchor="middle">3</text><path d="M15 195h658v1h-658z" class="i"/><rect x="15" y="215.2" width="24.5" height="24.5" rx="6" fill="#afad6e"/><text x="27.2" y="231.6" style="font-size:11.33px" text-anchor="middle">4</text></g><text x="52.9" y="445" class="a">ВТОРОСТЕПЕННЫЕ — ЕСЛИ ОСТАНУТСЯ СИЛЫ</text><g transform="translate(53 458)"><rect width="688" height="165" rx="8" fill="#fff"/><path d="M15 55h658v1h-658z" class="i"/><path d="M15 110h658v1h-658z" class="i"/></g><text x="52.9" y="657" class="a">ОТПУСКАЮ</text><g transform="translate(53 670)"><rect width="688" height="368" rx="8" fill="#fff"/><path d="M0 33h688v1h-688z" class="i"/><path d="M0 100h688v1h-688z" class="i"/><path d="M0 167h688v1h-688z" class="i"/><path d="M0 233h688v1h-688z" class="i"/><path d="M0 300h688v1h-688z" class="i"/><path d="M234 0h1v368h-1z" class="i"/><text x="9.3" y="21" class="c">ЦЕЛЬ</text><text x="244.4" y="21" class="c">НЕ СЕЙЧАС, ПОТОМУ ЧТО…</text></g><text x="741" y="1086" style="font-size:10.66px" text-anchor="end">06</text>';
NC.sheets.w1d6='<rect x="53" y="54" width="41.5" height="42" rx="8" fill="#afad6e"/><text x="73.7" y="81" style="font-size:16px" text-anchor="middle">6</text><text x="109.6" y="59" class="b">ДЕНЬ 6 / 7</text><text x="109.6" y="95" style="font-size:32px;letter-spacing:-.02em">Цели. Фокусируемся</text><use href="#l" y="76"/><g transform="translate(53 127)"><rect width="688" height="911" rx="8" fill="#fff"/><path d="M0 45h688v1h-688z" class="i"/><path d="M0 261h688v1h-688z" class="i"/><path d="M0 477h688v1h-688z" class="i"/><path d="M0 694h688v1h-688z" class="i"/><path d="M151 0h1v911h-1z" class="i"/><path d="M401 0h1v911h-1z" class="i"/><path d="M590 0h1v911h-1z" class="i"/><text x="9.3" y="33" class="c">КАК ЗВУЧИТ У МЕНЯ</text><text x="161.4" y="33" class="c">ЧТО ИМЕННО ДЕЛАЮ</text><text x="411.4" y="33" class="c">ЦЕЛЬ ДОСТИГНУТА</text><text x="411.4" y="21" class="c">КАК ПОЙМУ, ЧТО</text><text x="600.4" y="33" class="c">СРОК</text></g><text x="741" y="1086" style="font-size:10.66px" text-anchor="end">07</text>';
NC.sheets.w1d7='<rect x="53" y="54" width="41.5" height="42" rx="8" fill="#afad6e"/><text x="73.7" y="81" style="font-size:16px" text-anchor="middle">7</text><text x="109.6" y="59" class="b">ДЕНЬ 7 / 7</text><text x="109.6" y="95" style="font-size:32px;letter-spacing:-.02em">Мои желания — реальные цели</text><use href="#l" y="76"/><text x="52.9" y="138" class="a">МОЯ ТАБЛИЦА ЦЕЛЕЙ И ПРИОРИТЕТОВ НА БЛИЖАЙШИЙ ГОД</text><g transform="translate(53 151)"><rect width="688" height="651" rx="8" fill="#fff"/><path d="M0 45h688v1h-688z" class="i"/><path d="M0 196h688v1h-688z" class="i"/><path d="M0 347h688v1h-688z" class="i"/><path d="M0 499h688v1h-688z" class="i"/><path d="M43 0h1v651h-1z" class="i"/><path d="M273 0h1v651h-1z" class="i"/><path d="M432 0h1v651h-1z" class="i"/><path d="M507 0h1v651h-1z" class="i"/><path d="M582 0h1v651h-1z" class="i"/><text x="9.3" y="33" class="c">№</text><text x="53.4" y="33" class="c">ЦЕЛЬ</text><text x="283.4" y="33" class="c">ЦЕЛЬ ДОСТИГНУТА</text><text x="283.4" y="21" class="c">КАК ПОЙМУ, ЧТО</text><text x="442.4" y="33" class="c">СРОК</text><text x="517.4" y="33" class="c">1–10</text><text x="517.4" y="21" class="c">ЭНЕРГИЯ</text><text x="592.4" y="33" class="c">КОНФЛИКТУЕТ</text><text x="592.4" y="21" class="c">С ЧЕМ</text><rect x="9.3" y="109.4" width="24.5" height="24.5" rx="6" fill="#afad6e"/><text x="21.6" y="125.7" style="font-size:11.33px" text-anchor="middle">1</text><rect x="9.3" y="260.6" width="24.5" height="24.5" rx="6" fill="#afad6e"/><text x="21.6" y="277" style="font-size:11.33px" text-anchor="middle">2</text><rect x="9.3" y="411.9" width="24.5" height="24.5" rx="6" fill="#afad6e"/><text x="21.6" y="428.2" style="font-size:11.33px" text-anchor="middle">3</text><rect x="9.3" y="563.1" width="24.5" height="24.5" rx="6" fill="#afad6e"/><text x="21.6" y="579.5" style="font-size:11.33px" text-anchor="middle">4</text></g><text x="52.9" y="836" class="a">ЧЕК-ЛИСТ ПЕРЕД ВТОРОЙ НЕДЕЛЕЙ</text><g transform="translate(53 849)"><rect width="688" height="189" rx="8" fill="#fff"/><rect x="15.8" y="11.8" width="13.5" height="13.5" rx="3" fill="none" stroke="#2b2c30" stroke-width="1.5"/><text x="41.5" y="23" style="font-size:13.33px">Каждая цель — моя, а не «так надо»</text><path d="M15 37h658v1h-658z" class="i"/><rect x="15.8" y="49.8" width="13.5" height="13.5" rx="3" fill="none" stroke="#2b2c30" stroke-width="1.5"/><text x="41.5" y="61" style="font-size:13.33px">В каждой есть энергия с учётом препятствия</text><path d="M15 75h658v1h-658z" class="i"/><rect x="15.8" y="87.8" width="13.5" height="13.5" rx="3" fill="none" stroke="#2b2c30" stroke-width="1.5"/><text x="41.5" y="99" style="font-size:13.33px">Главные цели не мешают друг другу</text><path d="M15 113h658v1h-658z" class="i"/><rect x="15.8" y="125.8" width="13.5" height="13.5" rx="3" fill="none" stroke="#2b2c30" stroke-width="1.5"/><text x="41.5" y="137" style="font-size:13.33px">Каждая сформулирована конкретно, с критерием и сроком</text><path d="M15 151h658v1h-658z" class="i"/><rect x="15.8" y="163.8" width="13.5" height="13.5" rx="3" fill="none" stroke="#2b2c30" stroke-width="1.5"/><text x="41.5" y="175" style="font-size:13.33px">Я знаю, от чего отказываюсь и почему</text></g><text x="741" y="1086" style="font-size:10.66px" text-anchor="end">08</text>';

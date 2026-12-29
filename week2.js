/* НЕЙРОЧЕЛЛЕНДЖ · НЕДЕЛЯ 2 · ДЕКОМПОЗИЦИЯ ЦЕЛЕЙ
     Всё содержание недели 2 находится только здесь: ссылки, аудио, тексты заданий, вопросы, примеры, листы тетради.
     Меняй текст между кавычками '...'. Сами кавычки, запятые и скобки не трогай. */
window.NC = window.NC || {}; NC.weeks = NC.weeks || {}; NC.sheets = NC.sheets || {};
NC.weeks[2] = {

  /* ===== ССЫЛКИ ===== */
  tetrad: 'https://www.dropbox.com/scl/fi/sirs255ox8c8eqcv0z6uu/MOYTHELI_week2.pdf?rlkey=yi7d02uaf11ud67dhr0mvvxi4&st=px476s52&dl=0',   // <<< PDF рабочей тетради 2: вставить между кавычками
  final:  'https://www.dropbox.com/scl/fi/5gv79akk05fg8en4tt4cs/MOYTHELI_tablica_week2.pdf?rlkey=55anvzy6ry60rek3x1tn68xli&st=lccs4t33&dl=0',   // <<< PDF таблицы недели 2 для дня 14: вставить между кавычками
  audio:  'https://www.dropbox.com/scl/fi/w4bm5ouu8slrsttuklr9l/2.mp3?rlkey=7498v1bs15m4ibw0m2r02c98w&st=u4q8d7t3&raw=1',
  // карточки «Пример заполнения», написанные от руки: день → картинка (вставить ссылки Dropbox между кавычками)
  cards: {
    8: 'https://www.dropbox.com/scl/fi/kybudvagjein1krbbyv3f/primer_den_8.png?rlkey=my2miv9vkm7i9biij6gtq461f&st=z6l1ecyl&dl=0',
    9: 'https://www.dropbox.com/scl/fi/klik6sh095jqgam7o2fh6/primer_den_9.png?rlkey=3weusmashb1e6s3b330146bwg&st=e56pyp53&dl=0',
    10: 'https://www.dropbox.com/scl/fi/qtoi0brwf2moljennb2ka/primer_den_10.png?rlkey=1sxotb5rz0g571sikw3z3ou6g&st=rvn3wy15&dl=0',
    11: 'https://www.dropbox.com/scl/fi/e4kug2eyxq69m6q4lle6x/primer_den_11.png?rlkey=mtelqu4aamq12t00h086l8p9z&st=kdobphre&dl=0',
    12: 'https://www.dropbox.com/scl/fi/9bvwcswb3sww66j30mken/primer_den_12.png?rlkey=hgjncxon1i5pnf59dg7lebecn&st=txalxgze&dl=0',
    13: 'https://www.dropbox.com/scl/fi/w7to88bs6yhhzhhhryn5m/primer_den_13.png?rlkey=rkoubf04kr6x7pj2qsq4xctzn&st=p1piy1wa&dl=0',
    14: 'https://www.dropbox.com/scl/fi/gyjveoydzk0b1mvrvp3up/primer_den_14.png?rlkey=c42c40oare35zfs851nsmo0bd&st=wu8a9y4t&dl=0',
  },

  /* ===== ВСТУПЛЕНИЕ К НЕДЕЛЕ ===== */
  intro: { title:'Старт',
         lead:'Прослушай аудио, скачай и распечатай рабочую тетрадь и приступай к выполнению первого задания.',
         about:'Тебя ждёт самая сложная и ключевая неделя челленджа. Именно здесь цели превратятся в план, по которому ты будешь действовать.',
         will:['Определишь, что должно быть готово и к какому сроку.','Распишешь этап в конкретные действия.','Найдёшь, где взять то, чего не хватает: деньги, знания, время.'],
         wbText:'Скачай её прямо сейчас, пока не потерялась.',
         how:[
           'Распечатай или заполняй прямо в PDF.',
           'Каждый день открываешь новое задание и нужную страницу тетради и заполняешь.',
           'Пиши честно: тетрадь видишь только ты.'
         ],
         result:'в конце недели у тебя на руках будет весь план достижения твоих целей на год.' },

  /* ===== ЗАДАНИЯ ПО ДНЯМ ===== */
  days: {
    8: {
      sheet:'w2p2',
      title:'Маршрут. Первый этап', minutes:5,
      blocks:[
        {type:'steps', items:[
          'В поле «Цель» перепиши каждую из своих целей.',
          'В поле «Первый этап» запиши первую часть работы по цели, которую можно закончить за 2–12 недель.',
          'В поле «Как пойму, что этап пройден» запиши один конкретный факт, который можно проверить: число, документ, готовый продукт.',
          'В поле «Срок этапа» поставь дату.'
        ]},
        {type:'text', text:'Поле «Что примерно дальше» заполняй, только если уже знаешь следующий этап. Если не знаешь, оставь пустым.'},
        {type:'result', text:'у каждой цели записан первый этап, факт его завершения и дата.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Что такое этап?', 'Это часть работы по цели, у которой есть свой результат. Цель «запустить курс» состоит из этапов: подготовить курс, найти первых учеников, провести первый поток.'],
          ['Чем этап отличается от цели?', 'Цель — то, к чему ты идёшь весь срок. Этап — первая часть пути, которую можно закончить за 2–12 недель. Этапов может быть много, цель всегда одна.'],
          ['Какой срок у этапа?', 'От 2 до 12 недель. Если получается больше 12 недель, раздели этап на два и запиши первый. Если этап можно сделать за день — это действие. Объедини его с другими действиями в один этап.'],
          ['Что значит «факт, который можно проверить»?', '«Подписан договор», «получить 5 оплат», «сайт открывается». Внимание: «стало лучше» — не факт.'],
          ['Как выбрать дату для срока?', 'Посчитай, сколько недель нужно на этап, и прибавь к сегодняшней дате. Запиши число и месяц.'],
          ['Не знаю, с чего начать цель.', 'Запиши первым этапом «собрать информацию»: например, «поговорить с 3 людьми, которые это уже сделали».'],
          ['Не знаю второй этап.', 'Оставь поле «Что примерно дальше» пустым. Второй этап распишешь, когда закончишь первый.'],
        ]},
      ]
    },
    9: {
      sheet:'w2p3',
      title:'Маршрут. Результаты этапа', minutes:5,
      blocks:[
        {type:'steps', items:[
          'В колонке «Результаты этапа» для каждой цели запиши 3–5 результатов: что должно быть готово, чтобы первый этап был пройден.',
          'Пиши результат как готовый факт.',
          'Колонку «Действия» пока оставь пустой, её заполним в день 10.'
        ]},
        {type:'contrast', items:[
          ['Учить английский','Школа английского выбрана'],
          ['Практикуюсь в путешествии','Выучено 300 слов'],
          ['Смотрю фильмы на английском','Говорю 2 минуты о себе на английском'],
        ]},
        {type:'result', text:'у первого этапа каждой цели записаны 3–5 результатов.'},
        {type:'text', text:'Дни 9 и 10 заполняются на одном листе.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Сколько писать?', '3–5 пунктов на цель. Если больше пяти — этап слишком большой, раздели его.'],
          ['Чем результат отличается от действия?', 'Результат — что уже готово: «выучено 300 слов». Действие — что для этого делаешь: «учить 10 слов в день». Действия запишешь завтра.'],
          ['У цели получился один пункт.', 'Это нормально. Запиши его и переходи к следующей цели.'],
          ['Не знаю, что писать.', 'Представь, что этап уже пройден. Что ты видишь готовым? Это и пиши.'],
          ['Первый этап из дня 8 получился неудачным.', 'Поправь его сейчас. Лучше уточнить этап сегодня, чем раскладывать то, что не подходит.'],
          ['Результат может быть «стало лучше»?', 'Нет. Результат — то, что можно проверить: «выучено 300 слов», а не «говорю лучше».'],
          ['Можно писать результаты, которые зависят от других?', 'Пиши свою часть: «резюме отправлено в 5 компаний», а не «меня взяли на работу».'],
          ['Зачем два листа «Разложи первый этап»?', 'На первом — цели 1 и 2, на втором — цели 3 и 4.'],
        ]},
      ]
    },
    10: {
      sheet:'w2p3',
      title:'Маршрут. Действия с глаголом', minutes:5,
      blocks:[
        {type:'steps', items:[
          'Открой тот же лист «Разложи первый этап», что вчера.',
          'В колонке «Действия» напротив каждого результата запиши 2–4 действия, которые к нему приведут.',
          'Начинай каждое действие с глагола.',
          'Если действие занимает больше одного дня, раздели его на несколько.'
        ]},
        {type:'contrast', items:[
          ['Школа','Выбрать 3 школы английского'],
          ['Английский каждый день','Учить 10 слов в день в приложении'],
          ['Разобраться с репетитором','Записаться на пробный урок'],
        ]},
        {type:'result', text:'каждый результат разложен на конкретные действия.'},
        {type:'text', text:'Дни 9 и 10 заполняются на одном листе.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Действия кажутся огромными, страшно начинать.', 'Значит, действие ещё слишком большое. Дроби его, пока первое не станет делом на 15 минут: не «найти школу», а «открыть сайт и выписать 3 школы».'],
          ['У меня всё время получается «подумать» и «решить».', '«Подумать» — не действие, его нельзя отметить галочкой. Замени на то, что сделаешь руками: «выписать плюсы и минусы», «сравнить 3 варианта».'],
          ['Опыта в этом нет, не знаю, с чего начать.', 'Первым действием запиши «спросить у…» или «найти человека, который это уже сделал». Это нормальный первый шаг.'],
          ['Действий получилось очень много, я в шоке.', 'Это хорошо: теперь виден реальный объём работы. Лучше узнать его сейчас, чем на середине пути.'],
          ['Часть действий зависит от мужа или начальника.', 'Пиши свою часть: не «муж даст деньги», а «поговорить с мужем о бюджете в субботу».'],
          ['Я уже что-то из этого делаю. Писать?', 'Пиши, если продолжаешь. Регулярное дело запиши один раз и укажи, как часто: «тренировка — 3 раза в неделю».'],
          ['А если напишу, а потом не сделаю?', 'Список — не обещание, а карта. Завтра расставим порядок, и станет понятно, что реально.'],
          ['Нет сил расписывать все цели.', 'Распиши сегодня главную цель полностью, остальные — хотя бы по 2 действия. Вернёшься к ним завтра.'],
        ]},
      ]
    },
    11: {
      sheet:'w2p5',
      title:'Маршрут. Порядок действий', minutes:5,
      blocks:[
        {type:'text', text:'В дне 10 действия записаны кусками — отдельно под каждым результатом. Сегодня собираешь их в одну очередь: что за чем делаешь по каждой цели.'},
        {type:'steps', items:[
          'Возьми все действия одной цели из дня 10 и перепиши их в колонку «Действия по порядку» одним списком.',
          'Расставь так, чтобы каждое следующее действие можно было сделать после предыдущего. Первым — то, без чего не начать остальное.',
          'Галочкой справа отметь первые 3 шага — с них начнёшь.'
        ]},
        {type:'contrast', items:[
          ['Оплатить курс','Найти 3 школы рядом'],
          ['Учить 10 слов в день','Сходить на пробные уроки'],
          ['Найти школу','Выбрать школу и оплатить'],
        ]},
        {type:'info', title:'Зачем так подробно', text:'Большая цель пугает, и мозг её откладывает: непонятно, с чего начать. Маленькое конкретное действие не пугает — его просто делаешь. Чем подробнее расписан путь, тем меньше сил уходит на сомнения и тем больше — на дело. А порядок снимает ежедневный вопрос «что делать?»: открываешь список — делаешь следующий пункт. Первые 3 шага — твой старт уже завтра.'},
        {type:'result', text:'у каждой цели есть порядок действий и первые 3 шага.'},
        {type:'info', title:'Что дальше', text:'В день 12 решишь, какие действия делаешь лично, а какие передаёшь, упрощаешь или убираешь. В день 13 найдёшь, где взять то, чего не хватает. В день 14 перенесёшь всё в карту первого этапа и назначишь день первого шага. Дальше идёшь по списку и отмечаешь сделанное.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Как понять, что первое?', 'Спроси себя: без чего не получится сделать остальное? Это и есть первое.'],
          ['Дела можно делать одновременно.', 'Тогда первым поставь самое простое. Быстрый успех даёт силы на остальное.'],
          ['Не помещается 12 дел.', 'Запиши первые 12. Остальные добавишь потом.'],
          ['Зачем отмечать первые 3 шага?', 'Чтобы точно знать, с чего начать, и не думать каждый раз заново.'],
          ['Первый шаг кажется сложным.', 'Сделай его меньше: не «выбрать школу», а «найти 3 школы в интернете».'],
          ['Порядок можно менять?', 'Да. Это твой план, а не закон. Если что-то изменилось — переставь.'],
          ['Писать порядок для всех целей?', 'Да, для каждой цели свой столбик.'],
          ['Есть дела, которые не зависят друг от друга.', 'Ставь их в любом порядке. Главное — чтобы было понятно, что делать первым.'],
        ]},
      ]
    },
    12: {
      sheet:'w2p6',
      title:'Маршрут. Как распределить задачи', minutes:5,
      blocks:[
        {type:'text', text:'Про каждое действие спроси себя: «Обязательно ли это делать именно мне?»'},
        {type:'steps', items:[
          'В поле «Цель» напиши номер цели (Ц1–Ц4), в поле «Действие» — действие из дня 11.',
          'Отметь один вариант: «Делаю лично», «Передаю», «Упрощаю» или «Убираю».',
          'Если передаёшь, в поле «Кому / как» напиши, кому и что должно получиться.'
        ]},
        {type:'result', text:'у каждого действия есть решение: делаю лично, передаю, упрощаю или убираю.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Мне проще всё делать лично.', 'Проще — не значит быстрее. Каждое переданное дело освобождает тебе время.'],
          ['Некому передать.', 'Подумай шире: семья, коллеги, помощники, сервисы, AI.'],
          ['Чем «проще» отличается от «убираю»?', '«Проще» — дело остаётся, но делается быстрее: например, по шаблону. «Убираю» — дело вообще не нужно.'],
          ['Боюсь, что сделают плохо.', 'Напиши, что должно получиться в итоге. Чёткое задание — половина хорошего результата.'],
          ['Что значит «упрощаю»?', 'Дело остаётся, но делается быстрее: готовый шаблон, электронная версия, доставка вместо поездки.'],
          ['Когда можно «убрать» дело?', 'Если без него результат всё равно будет готов.'],
          ['Передать можно за деньги?', 'Да. Иногда заплатить дешевле, чем потратить свои вечера.'],
          ['Не знаю, что выбрать.', 'Ставь «делаю лично». К этому решению можно вернуться позже.'],
        ]},
      ]
    },
    13: {
      sheet:'w2p7',
      title:'Маршрут. Состояние ресурсов', minutes:5,
      blocks:[
        {type:'text', text:'Про каждое действие спроси себя: «Чего мне не хватает, чтобы это сделать?»'},
        {type:'steps', items:[
          'В поле «Цель» напиши номер цели, в поле «Действие» — действие, для которого чего-то не хватает.',
          'Отметь, чего не хватает: «Деньги», «Знания» или «Время». Можно несколько.',
          'В поле «Где взять» запиши конкретно: у кого спросить, где найти, от чего отказаться.'
        ]},
        {type:'result', text:'для каждого действия, где чего-то не хватает, записано, где это взять.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Мне всего хватает.', 'Отлично. Тогда проверь время: обычно его не хватает первым.'],
          ['Не хватает денег.', 'Подумай: на чём сэкономить, что сделать бесплатно, кто может помочь.'],
          ['Где взять знания?', 'Книга, курс, видео или человек, который это уже сделал. Запиши конкретно.'],
          ['Не хватает времени.', 'Запиши, от чего можешь отказаться. Время подробно разберём на следующей неделе.'],
          ['Можно отметить несколько вариантов?', 'Да. Если не хватает и денег, и времени — отметь оба.'],
          ['Не знаю, где взять.', 'Запиши «спросить у…» и назови человека, который может знать.'],
          ['Не хватает почти на всё.', 'Это нормально на старте. Начни с действий, где всего хватает, остальное найдёшь по ходу.'],
          ['Ресурс так и не находится.', 'Вернись в день 12: может, это действие можно упростить или убрать.'],
        ]},
      ]
    },
    14: {
      sheet:'w2p8',
      title:'Маршрут. Карта первого этапа', minutes:5,
      blocks:[
        {type:'steps', items:[
          'В поле «Первый этап · результат · срок» перенеси этап, результаты и срок из дней 8 и 9.',
          'В поле «Действия по порядку · кто делает» запиши первые 4 действия из дня 11 и кто их делает из дня 12.',
          'В поле «Не хватает → где взять» перенеси записи из дня 13.',
          'В поле «Первый шаг» запиши первое действие и в «Когда» — день, когда его сделаешь.',
          'В поле «Точка пересмотра» поставь дату или признак, когда будешь раскладывать следующий этап.',
          'Отметь чек-лист внизу страницы.'
        ]},
        {type:'text', text:'Готовую карту распечатай и держи на виду.'},
        {type:'result', text:'у каждой цели есть план первого этапа на одной странице.'},
        {type:'faq', title:'Основные вопросы', items:[
          ['Зачем карта, если всё уже записано?', 'Листы — черновики. Карта — весь план на одной странице.'],
          ['Что писать в «Точка пересмотра»?', 'Дату, когда вернёшься к цели и распишешь второй этап. Обычно это конец срока первого этапа.'],
          ['В чек-листе отмечено не всё.', 'Вернись к нужному дню и допиши.'],
          ['Сколько действий переносить?', 'Первые 4 из дня 11 — их хватит, чтобы начать.'],
          ['Что писать в «Первый шаг»?', 'Самое первое действие. В «Когда» запиши конкретный день.'],
          ['Можно не распечатывать карту?', 'Можно, но на виду она работает лучше: каждый день напоминает о плане.'],
          ['Срок этапа кажется нереальным.', 'Поправь его сейчас. Лучше честный срок, чем красивый.'],
          ['Что будет на следующей неделе?', 'Найдём время на твой план: разберём, куда уходят часы в течение дня.'],
        ]},
      ]
    }
  },

  /* ===== ПРИМЕР ЗАПОЛНЕНИЯ (виден, пока не вставлены ссылки на карточки) ===== */
  example: [
           {type:'slides', items:[
             {kicker:'День 8', title:'Первый этап цели',
              example:{kind:'table', label:'ПРИМЕР', columns:['Поле','Что пишем'], rows:[
                ['Цель','Запустить онлайн-курс по йоге'],['Первый этап','Подготовить курс к продаже'],['Как пойму, что этап пройден','На сайте открыта страница курса с кнопкой оплаты'],['Срок этапа','15 марта']]}},
             {kicker:'Дни 9–10', title:'Результаты и действия',
              example:{kind:'table', label:'ЦЕЛЬ: ЗАГОВОРИТЬ НА АНГЛИЙСКОМ', columns:['Результат','Действия'], rows:[
                ['Запись на курс оформлена','Выбрать 3 школы, сходить на пробный урок, оплатить'],['Выучено 300 слов','Скачать приложение, учить 10 слов в день'],['Могу рассказать о себе','Написать рассказ о себе, выучить, рассказать подруге']]}},
             {kicker:'День 11', title:'Порядок действий',
              example:{kind:'table', label:'ПРИМЕР', columns:['№','Действие'], rows:[
                ['1','Выбрать 3 школы'],['2','Сходить на пробный урок'],['3','Оплатить курс'],['4','Скачать приложение для слов']]}},
             {kicker:'День 12', title:'Как распределить задачи',
              example:{kind:'table', label:'ПРИМЕР', columns:['Действие','Решение'], rows:[
                ['Учить слова','Делаю сама'],['Найти школы','Передаю: спрошу у подруги, где она учится'],['Учебник','Упрощаю: беру электронный'],['Бумажный словарь','Убираю']]}},
             {kicker:'День 13', title:'Где взять ресурсы',
              example:{kind:'table', label:'ПРИМЕР', columns:['Действие','Не хватает','Где взять'], rows:[
                ['Оплатить курс','Деньги','Меньше кафе в этом месяце'],['Учить слова','Время','15 минут в дороге на работу'],['Выбрать школу','Знания','Спросить у подруги']]}},
             {kicker:'День 14', title:'Карта первого этапа',
              example:{kind:'table', label:'ПРИМЕР', columns:['Поле','Что пишем'], rows:[
                ['Первый этап · срок','Базовый английский — к 1 апреля'],['Действия · кто делает','Выбрать школу — подруга подскажет; оплатить и учить слова — я'],['Не хватает → где взять','Деньги → меньше кафе'],['Первый шаг · когда','Записаться на пробный урок — в понедельник'],['Точка пересмотра','1 апреля']]}},
           ]},
         ],
};
(function(W){ Object.keys(W.cards).forEach(function(d){ if(!W.cards[d]) delete W.cards[d]; }); if(Object.keys(W.cards).length===7) delete W.example; })(NC.weeks[2]);
/* ===== ЛИСТЫ ТЕТРАДИ (рисунок кодом, меняет Claude) ===== */
(function(S){ var H='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 779" width="1100" height="779"><style>@font-face{font-family:O;src:url(data:font/woff2;base64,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)}text{font-family:O,Arial,sans-serif;fill:#141414}.k{font-size:10.5px;letter-spacing:.14em;fill:#2b2c30}.f{font-size:10px;letter-spacing:.14em;fill:#2b2c30}.s,.t,.w{letter-spacing:.1em;font-size:9.4px;fill:#2b2c30}.t{letter-spacing:.08em;font-size:9.6px}.w{fill:#fff;font-size:8.7px;letter-spacing:.08em}.m{font-size:8.4px;letter-spacing:.06em;fill:#7c8087}.l{stroke:#cfcfcb;fill:none}.q{fill:#fff;stroke:#2b2c30;stroke-width:1.3}.ic{fill:none;stroke:#141414;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}</style><defs><image id="l" href="@LOGO" width="125" height="18.7" style="filter:brightness(0)"/><rect id="q" width="12.5" height="12.5" rx="3.5" class="q"/></defs><rect width="1100" height="779" fill="#f3f3f2"/>', P={
w2p2:'<rect x="44" y="37.5" width="1012" height="94" fill="#94abc6" rx="10"/><rect x="70.5" y="62" width="45" height="45" fill="#fff" rx="8"/><text x="93" y="90.5" style="font-size:18px" text-anchor="middle">8</text><text x="130" y="68.5" class="k">ДЕНЬ 8</text><text x="130" y="104" style="font-size:31.5px;letter-spacing:-.02em">Цели. Первый этап</text><use href="#l" x="906" y="84"/><text x="44" y="748" class="f">НЕЙРОЧЕЛЛЕНДЖ ЦЕЛЕЙ · НЕДЕЛЯ 2 · ДЕКОМПОЗИЦИЯ ЦЕЛЕЙ</text><text x="1056" y="748" class="f" text-anchor="end">02</text><g transform="translate(44 150)"><g id="c"><rect x="0" y="0" width="499.5" height="280.5" fill="#fff" rx="9"/><rect x="14.5" y="12.5" width="470.5" height="37.5" fill="#5d7d9f" rx="8"/><text x="67" y="38" class="s" style="fill:#fff">ЦЕЛЬ</text><path class="l" d="M110 41.5h363" style="stroke:#c9d5e3"/><rect x="14.5" y="61" width="470.5" height="150" fill="#dfe7f1" rx="7"/><text x="26" y="78.5" class="s">ПЕРВЫЙ ЭТАП</text><text x="26" y="133.5" class="s">КАК ПОЙМУ, ЧТО ЭТАП ПРОЙДЕН</text><text x="26" y="181" class="s">СРОК ЭТАПА</text><path class="l" d="M26 119h448M26 166h448M26 203h448" style="stroke:#b3bdca"/><rect x="14.8" y="221.5" width="470" height="46" rx="8" fill="none" stroke="#8b8f98" stroke-dasharray="4 3"/><text x="27" y="239" class="s">ЧТО ПРИМЕРНО ДАЛЬШЕ</text></g></g><rect x="70.5" y="168.5" width="26" height="26" fill="#dfe7f1" rx="7"/><text x="83.5" y="186.2" style="font-size:13px;fill:#141414" text-anchor="middle">Ц1</text><use href="#c" x="556.5" y="150"/><rect x="583" y="168.5" width="26" height="26" fill="#dfe7f1" rx="7"/><text x="596" y="186.2" style="font-size:13px;fill:#141414" text-anchor="middle">Ц2</text><use href="#c" x="44" y="444"/><rect x="70.5" y="462.5" width="26" height="26" fill="#dfe7f1" rx="7"/><text x="83.5" y="480.2" style="font-size:13px;fill:#141414" text-anchor="middle">Ц3</text><use href="#c" x="556.5" y="444"/><rect x="583" y="462.5" width="26" height="26" fill="#dfe7f1" rx="7"/><text x="596" y="480.2" style="font-size:13px;fill:#141414" text-anchor="middle">Ц4</text>',
w2p3:'<rect x="44" y="37.5" width="1012" height="94" fill="#94abc6" rx="10"/><rect x="70.5" y="62" width="56" height="45" fill="#fff" rx="8"/><text x="98.5" y="90.5" style="font-size:18px" text-anchor="middle">9–10</text><text x="141" y="68.5" class="k">ДНИ 9–10</text><text x="141" y="104" style="font-size:31.5px;letter-spacing:-.02em">Цели. Разложи первый этап</text><use href="#l" x="906" y="84"/><text x="44" y="748" class="f">НЕЙРОЧЕЛЛЕНДЖ ЦЕЛЕЙ · НЕДЕЛЯ 2 · ДЕКОМПОЗИЦИЯ ЦЕЛЕЙ</text><text x="1056" y="748" class="f" text-anchor="end">03</text><g transform="translate(44 150)"><g id="c"><rect x="0" y="0" width="499.5" height="574.5" fill="#fff" rx="9"/><rect x="14.5" y="56" width="178.5" height="26" fill="#dfe7f1" rx="6"/><rect x="219" y="56" width="266" height="26" fill="#eef2f8" rx="6"/><rect x="22" y="61" width="46" height="16" fill="#3d5878" rx="4"/><text x="45" y="72.5" style="font-size:9px;font-weight:500;letter-spacing:.06em;fill:#fff" text-anchor="middle">ДЕНЬ 9</text><text x="76" y="72.7" class="s">РЕЗУЛЬТАТЫ ЭТАПА</text><rect x="226.5" y="61" width="50" height="16" fill="#7d9abc" rx="4"/><text x="251.5" y="72.5" style="font-size:9px;font-weight:500;letter-spacing:.06em;fill:#fff" text-anchor="middle">ДЕНЬ 10</text><text x="284" y="72.7" class="s">ДЕЙСТВИЯ С ГЛАГОЛОМ</text><rect x="14.5" y="90" width="178.5" height="87.5" fill="#f5f7fc" rx="6"/><rect x="14.5" y="184.5" width="178.5" height="87.5" fill="#f5f7fc" rx="6"/><rect x="14.5" y="279" width="178.5" height="87.5" fill="#f5f7fc" rx="6"/><rect x="14.5" y="373.5" width="178.5" height="87.5" fill="#f5f7fc" rx="6"/><rect x="14.5" y="468" width="178.5" height="87.5" fill="#f5f7fc" rx="6"/><path class="l" d="M22 172.5h163M219 111.9h266M219 133.8h266M219 155.6h266M219 177.5h266M22 267h163M219 206.4h266M219 228.2h266M219 250.1h266M219 272h266M22 361.5h163M219 300.9h266M219 322.8h266M219 344.6h266M219 366.5h266M22 456h163M219 395.4h266M219 417.2h266M219 439.1h266M219 461h266M22 550.5h163M219 489.9h266M219 511.8h266M219 533.6h266M219 555.5h266"/><use href="#q" x="219.5" y="95.9"/><use href="#q" x="219.5" y="117.8"/><use href="#q" x="219.5" y="139.6"/><use href="#q" x="219.5" y="161.5"/><use href="#q" x="219.5" y="190.4"/><use href="#q" x="219.5" y="212.2"/><use href="#q" x="219.5" y="234.1"/><use href="#q" x="219.5" y="256"/><use href="#q" x="219.5" y="284.9"/><use href="#q" x="219.5" y="306.8"/><use href="#q" x="219.5" y="328.6"/><use href="#q" x="219.5" y="350.5"/><use href="#q" x="219.5" y="379.4"/><use href="#q" x="219.5" y="401.2"/><use href="#q" x="219.5" y="423.1"/><use href="#q" x="219.5" y="445"/><use href="#q" x="219.5" y="473.9"/><use href="#q" x="219.5" y="495.8"/><use href="#q" x="219.5" y="517.6"/><use href="#q" x="219.5" y="539.5"/><path d="M197.5 134.2h17m-6-6l6 6l-6 6M197.5 228.8h17m-6-6l6 6l-6 6M197.5 323.2h17m-6-6l6 6l-6 6M197.5 417.8h17m-6-6l6 6l-6 6M197.5 512.2h17m-6-6l6 6l-6 6" fill="none" stroke="#5d7d9f" stroke-width="1.6"/></g></g><use href="#c" x="556.5" y="150"/><rect x="58.5" y="162" width="33" height="33" fill="#5d7d9f" rx="7"/><text x="75" y="183.9" style="font-size:15px;fill:#fff" text-anchor="middle">Ц1</text><rect x="571" y="162" width="33" height="33" fill="#5d7d9f" rx="7"/><text x="587.5" y="183.9" style="font-size:15px;fill:#fff" text-anchor="middle">Ц2</text>',
w2p5:'<rect x="44" y="37.5" width="1012" height="94" fill="#94abc6" rx="10"/><rect x="70.5" y="62" width="45" height="45" fill="#fff" rx="8"/><text x="93" y="90.5" style="font-size:18px" text-anchor="middle">11</text><text x="130" y="68.5" class="k">ДЕНЬ 11</text><text x="130" y="104" style="font-size:31.5px;letter-spacing:-.02em">Цели. Порядок действий</text><use href="#l" x="906" y="84"/><text x="44" y="748" class="f">НЕЙРОЧЕЛЛЕНДЖ ЦЕЛЕЙ · НЕДЕЛЯ 2 · ДЕКОМПОЗИЦИЯ ЦЕЛЕЙ</text><text x="1056" y="748" class="f" text-anchor="end">05</text><use href="#q" x="44.5" y="146.5"/><text x="64" y="157.5" style="font-size:11.5px">отметь галочкой первые 3 шага</text><g transform="translate(44 173.5)"><g id="c"><rect x="0" y="0" width="243" height="551" fill="#fff" rx="9"/><text x="55.5" y="32.5" class="s">ДЕЙСТВИЯ ПО ПОРЯДКУ</text><path class="l" d="M15 91h213M15 131.6h213M15 172.1h213M15 212.6h213M15 253.2h213M15 293.8h213M15 334.3h213M15 374.8h213M15 415.4h213M15 455.9h213M15 496.5h213"/><use href="#q" x="214.5" y="68"/><use href="#q" x="214.5" y="108.5"/><use href="#q" x="214.5" y="149.1"/><use href="#q" x="214.5" y="189.6"/><use href="#q" x="214.5" y="230.2"/><use href="#q" x="214.5" y="270.8"/><use href="#q" x="214.5" y="311.3"/><use href="#q" x="214.5" y="351.8"/><use href="#q" x="214.5" y="392.4"/><use href="#q" x="214.5" y="432.9"/><use href="#q" x="214.5" y="473.5"/><use href="#q" x="214.5" y="514"/><circle cx="26.5" cy="74" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="77.4" style="font-size:9.6px" text-anchor="middle">1</text><circle cx="26.5" cy="114.5" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="118" style="font-size:9.6px" text-anchor="middle">2</text><circle cx="26.5" cy="155.1" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="158.5" style="font-size:9.6px" text-anchor="middle">3</text><circle cx="26.5" cy="195.6" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="199.1" style="font-size:9.6px" text-anchor="middle">4</text><circle cx="26.5" cy="236.2" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="239.6" style="font-size:9.6px" text-anchor="middle">5</text><circle cx="26.5" cy="276.8" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="280.1" style="font-size:9.6px" text-anchor="middle">6</text><circle cx="26.5" cy="317.3" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="320.7" style="font-size:9.6px" text-anchor="middle">7</text><circle cx="26.5" cy="357.8" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="361.2" style="font-size:9.6px" text-anchor="middle">8</text><circle cx="26.5" cy="398.4" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="401.8" style="font-size:9.6px" text-anchor="middle">9</text><circle cx="26.5" cy="438.9" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="442.4" style="font-size:9.6px" text-anchor="middle">10</text><circle cx="26.5" cy="479.5" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="482.9" style="font-size:9.6px" text-anchor="middle">11</text><circle cx="26.5" cy="520" r="11.6" fill="#fff" stroke="#5d7d9f" stroke-width="1.3"/><text x="26.5" y="523.4" style="font-size:9.6px" text-anchor="middle">12</text></g></g><rect x="58.5" y="186" width="33" height="33" fill="#5d7d9f" rx="7"/><text x="75" y="207.9" style="font-size:15px;fill:#fff" text-anchor="middle">Ц1</text><use href="#c" x="300.3" y="173.5"/><rect x="314.8" y="186" width="33" height="33" fill="#5d7d9f" rx="7"/><text x="331.3" y="207.9" style="font-size:15px;fill:#fff" text-anchor="middle">Ц2</text><use href="#c" x="556.6" y="173.5"/><rect x="571.1" y="186" width="33" height="33" fill="#5d7d9f" rx="7"/><text x="587.6" y="207.9" style="font-size:15px;fill:#fff" text-anchor="middle">Ц3</text><use href="#c" x="812.9" y="173.5"/><rect x="827.4" y="186" width="33" height="33" fill="#5d7d9f" rx="7"/><text x="843.9" y="207.9" style="font-size:15px;fill:#fff" text-anchor="middle">Ц4</text>',
w2p6:'<rect x="44" y="37.5" width="1012" height="125" fill="#94abc6" rx="10"/><rect x="70.5" y="77.5" width="45" height="45" fill="#fff" rx="8"/><text x="93" y="106" style="font-size:18px" text-anchor="middle">12</text><text x="130" y="68.5" class="k">ДЕНЬ 12</text><text x="130" y="104" style="font-size:31.5px;letter-spacing:-.02em">Цели. Как распределить задачи</text><use href="#l" x="906" y="84"/><circle cx="141" cy="128.5" r="11.5" fill="#3d5878"/><text x="141" y="132.8" style="font-size:12px;fill:#fff" text-anchor="middle">?</text><text x="160" y="134.5" style="font-size:17px">Обязательно ли это делать именно мне?</text><text x="44" y="748" class="f">НЕЙРОЧЕЛЛЕНДЖ ЦЕЛЕЙ · НЕДЕЛЯ 2 · ДЕКОМПОЗИЦИЯ ЦЕЛЕЙ</text><text x="1056" y="748" class="f" text-anchor="end">06</text><rect x="44" y="180.5" width="1012" height="543.5" fill="#fff" rx="9"/><path d="M44 252.5v-63a9 9 0 0 1 9-9h994a9 9 0 0 1 9 9v63z" fill="#dfe7f1"/><path class="l" d="M44 252.5h1012M44 295.4h1012M44 338.2h1012M44 381.1h1012M44 424h1012M44 466.8h1012M44 509.7h1012M44 552.5h1012M44 595.4h1012M44 638.3h1012M44 681.1h1012M93.5 180.5v543.5M510 180.5v543.5M576.5 180.5v543.5M651 180.5v543.5M730.5 180.5v543.5M797 180.5v543.5"/><use href="#q" x="536.5" y="267.4"/><use href="#q" x="607" y="267.4"/><use href="#q" x="684" y="267.4"/><use href="#q" x="757" y="267.4"/><use href="#q" x="536.5" y="310.3"/><use href="#q" x="607" y="310.3"/><use href="#q" x="684" y="310.3"/><use href="#q" x="757" y="310.3"/><use href="#q" x="536.5" y="353.2"/><use href="#q" x="607" y="353.2"/><use href="#q" x="684" y="353.2"/><use href="#q" x="757" y="353.2"/><use href="#q" x="536.5" y="396"/><use href="#q" x="607" y="396"/><use href="#q" x="684" y="396"/><use href="#q" x="757" y="396"/><use href="#q" x="536.5" y="438.9"/><use href="#q" x="607" y="438.9"/><use href="#q" x="684" y="438.9"/><use href="#q" x="757" y="438.9"/><use href="#q" x="536.5" y="481.8"/><use href="#q" x="607" y="481.8"/><use href="#q" x="684" y="481.8"/><use href="#q" x="757" y="481.8"/><use href="#q" x="536.5" y="524.6"/><use href="#q" x="607" y="524.6"/><use href="#q" x="684" y="524.6"/><use href="#q" x="757" y="524.6"/><use href="#q" x="536.5" y="567.5"/><use href="#q" x="607" y="567.5"/><use href="#q" x="684" y="567.5"/><use href="#q" x="757" y="567.5"/><use href="#q" x="536.5" y="610.3"/><use href="#q" x="607" y="610.3"/><use href="#q" x="684" y="610.3"/><use href="#q" x="757" y="610.3"/><use href="#q" x="536.5" y="653.2"/><use href="#q" x="607" y="653.2"/><use href="#q" x="684" y="653.2"/><use href="#q" x="757" y="653.2"/><use href="#q" x="536.5" y="696.1"/><use href="#q" x="607" y="696.1"/><use href="#q" x="684" y="696.1"/><use href="#q" x="757" y="696.1"/><text x="53.5" y="240" class="t">ЦЕЛЬ</text><text x="102.5" y="240" class="t">ДЕЙСТВИЕ</text><text x="543.5" y="228.5" class="t" text-anchor="middle">ДЕЛАЮ</text><text x="543.5" y="240" class="t" text-anchor="middle">ЛИЧНО</text><text x="613.8" y="240" class="t" text-anchor="middle">ПЕРЕДАЮ</text><text x="690.8" y="240" class="t" text-anchor="middle">УПРОЩАЮ</text><text x="763.8" y="240" class="t" text-anchor="middle">УБИРАЮ</text><text x="806.5" y="240" class="t">КОМУ / КАК</text><path d="M536 203.5l5 5l10-11M606 214.0h15m-5.5-5.5l5.5 5.5l-5.5 5.5M682.5 208.5h16M685.5 214.0h10M688.5 219.5h4M758 208.5l11 11M769 208.5l-11 11" class="ic"/>',
w2p7:'<rect x="44" y="37.5" width="1012" height="125" fill="#94abc6" rx="10"/><rect x="70.5" y="77.5" width="45" height="45" fill="#fff" rx="8"/><text x="93" y="106" style="font-size:18px" text-anchor="middle">13</text><text x="130" y="68.5" class="k">ДЕНЬ 13</text><text x="130" y="104" style="font-size:31.5px;letter-spacing:-.02em">Цели. Где взять ресурсы</text><use href="#l" x="906" y="84"/><circle cx="141" cy="128.5" r="11.5" fill="#3d5878"/><text x="141" y="132.8" style="font-size:12px;fill:#fff" text-anchor="middle">?</text><text x="160" y="134.5" style="font-size:17px">Чего мне не хватает, чтобы это сделать?</text><text x="44" y="748" class="f">НЕЙРОЧЕЛЛЕНДЖ ЦЕЛЕЙ · НЕДЕЛЯ 2 · ДЕКОМПОЗИЦИЯ ЦЕЛЕЙ</text><text x="1056" y="748" class="f" text-anchor="end">07</text><rect x="44" y="180.5" width="1012" height="543.5" fill="#fff" rx="9"/><path d="M44 240.5v-51a9 9 0 0 1 9-9h994a9 9 0 0 1 9 9v51z" fill="#dfe7f1"/><path class="l" d="M44 240.5h1012M44 284.5h1012M44 328.4h1012M44 372.4h1012M44 416.3h1012M44 460.3h1012M44 504.2h1012M44 548.2h1012M44 592.1h1012M44 636.1h1012M44 680h1012M93.5 180.5v543.5M560 180.5v543.5M626.5 180.5v543.5M693.5 180.5v543.5M759.5 180.5v543.5"/><use href="#q" x="586.5" y="256"/><use href="#q" x="653" y="256"/><use href="#q" x="720" y="256"/><use href="#q" x="586.5" y="299.9"/><use href="#q" x="653" y="299.9"/><use href="#q" x="720" y="299.9"/><use href="#q" x="586.5" y="343.9"/><use href="#q" x="653" y="343.9"/><use href="#q" x="720" y="343.9"/><use href="#q" x="586.5" y="387.8"/><use href="#q" x="653" y="387.8"/><use href="#q" x="720" y="387.8"/><use href="#q" x="586.5" y="431.8"/><use href="#q" x="653" y="431.8"/><use href="#q" x="720" y="431.8"/><use href="#q" x="586.5" y="475.8"/><use href="#q" x="653" y="475.8"/><use href="#q" x="720" y="475.8"/><use href="#q" x="586.5" y="519.7"/><use href="#q" x="653" y="519.7"/><use href="#q" x="720" y="519.7"/><use href="#q" x="586.5" y="563.7"/><use href="#q" x="653" y="563.7"/><use href="#q" x="720" y="563.7"/><use href="#q" x="586.5" y="607.6"/><use href="#q" x="653" y="607.6"/><use href="#q" x="720" y="607.6"/><use href="#q" x="586.5" y="651.6"/><use href="#q" x="653" y="651.6"/><use href="#q" x="720" y="651.6"/><use href="#q" x="586.5" y="695.5"/><use href="#q" x="653" y="695.5"/><use href="#q" x="720" y="695.5"/><text x="53.5" y="228" class="t">ЦЕЛЬ</text><text x="102.5" y="228" class="t">ДЕЙСТВИЕ</text><text x="593.3" y="228" class="t" text-anchor="middle">ДЕНЬГИ</text><text x="660" y="228" class="t" text-anchor="middle">ЗНАНИЯ</text><text x="726.8" y="228" class="t" text-anchor="middle">ВРЕМЯ</text><text x="769" y="228" class="t">ГДЕ ВЗЯТЬ</text><circle cx="593" cy="201.5" r="9" class="ic"/><circle cx="726.5" cy="201.5" r="9" class="ic"/><path d="M726.5 196.0v6h4M659.5 196.5v13M659.5 196.5c-2-2-5-2.5-8.5-2.5v13c3.5 0 6.5.5 8.5 2.5c2-2 5-2.5 8.5-2.5v-13c-3.5 0-6.5.5-8.5 2.5" class="ic"/><text x="593" y="206" style="font-size:12.5px;font-weight:500" text-anchor="middle">$</text>',
w2p8:'<rect x="44" y="37.5" width="1012" height="94" fill="#94abc6" rx="10"/><rect x="70.5" y="62" width="45" height="45" fill="#fff" rx="8"/><text x="93" y="90.5" style="font-size:18px" text-anchor="middle">14</text><text x="130" y="68.5" class="k">ДЕНЬ 14</text><text x="130" y="104" style="font-size:31.5px;letter-spacing:-.02em">Цели. Карта первого этапа</text><use href="#l" x="906" y="84"/><text x="44" y="748" class="f">НЕЙРОЧЕЛЛЕНДЖ ЦЕЛЕЙ · НЕДЕЛЯ 2 · ДЕКОМПОЗИЦИЯ ЦЕЛЕЙ</text><text x="1056" y="748" class="f" text-anchor="end">08</text><rect x="44" y="150" width="1012" height="507" fill="#fff" rx="9"/><path d="M44 198.5h56v458.5h-47a9 9 0 0 1-9-9z" fill="#dfe7f1"/><rect x="729.5" y="198.5" width="163" height="458.5" fill="#f5f7fc"/><path d="M892.5 198.5h163.5v449.5a9 9 0 0 1-9 9h-154.5z" fill="#eaf0f7"/><path d="M44 198.5v-39.5a9 9 0 0 1 9-9h994a9 9 0 0 1 9 9v39.5z" fill="#5d7d9f"/><path d="M892.5 150h154.5a9 9 0 0 1 9 9v39.5h-163.5z" fill="#3d5878"/><text x="52" y="188" class="w">ЦЕЛЬ</text><text x="107" y="177.7" class="w">ПЕРВЫЙ ЭТАП</text><text x="107" y="188" class="w">РЕЗУЛЬТАТ · СРОК</text><text x="270" y="188" class="w">ДЕЙСТВИЯ ПО ПОРЯДКУ · КТО ДЕЛАЕТ</text><text x="574" y="177.7" class="w">НЕ ХВАТАЕТ →</text><text x="574" y="188" class="w">ГДЕ ВЗЯТЬ</text><text x="737" y="188" class="w">ПЕРВЫЙ ШАГ</text><text x="900" y="167.4" class="w">ТОЧКА ПЕРЕСМОТРА:</text><text x="900" y="177.7" class="w">КОГДА РАСКЛАДЫВАЮ</text><text x="900" y="188" class="w">СЛЕДУЮЩИЙ ЭТАП</text><g transform="translate(0 198.5)"><g id="c"><path class="l" d="M108 29h148M108 56h148M108 96h148M738 29h147M738 56h147M738 96h147M901 29h147M901 56h147M901 96h147M271 27h288M271 50h288M271 73h288M271 96h288M575 29h147M575 56h147M575 83h147"/><text x="108" y="67" class="m">СРОК</text><text x="738" y="67" class="m">КОГДА</text><text x="901" y="67" class="m">ДАТА ИЛИ ПРИЗНАК</text><text x="271" y="23.5" class="m">1.</text><text x="271" y="46.5" class="m">2.</text><text x="271" y="69.5" class="m">3.</text><text x="271" y="92.5" class="m">4.</text></g></g><rect x="52" y="235.8" width="40" height="40" fill="#5d7d9f" rx="7"/><text x="72" y="262.3" style="font-size:18px;fill:#fff" text-anchor="middle">Ц1</text><use href="#c" y="313.1"/><rect x="52" y="350.4" width="40" height="40" fill="#5d7d9f" rx="7"/><text x="72" y="376.9" style="font-size:18px;fill:#fff" text-anchor="middle">Ц2</text><use href="#c" y="427.8"/><rect x="52" y="465.1" width="40" height="40" fill="#5d7d9f" rx="7"/><text x="72" y="491.5" style="font-size:18px;fill:#fff" text-anchor="middle">Ц3</text><use href="#c" y="542.4"/><rect x="52" y="579.7" width="40" height="40" fill="#5d7d9f" rx="7"/><text x="72" y="606.2" style="font-size:18px;fill:#fff" text-anchor="middle">Ц4</text><path class="l" d="M44 313.1h1012M44 427.8h1012M44 542.4h1012" style="stroke:#94abc6;stroke-width:1.3"/><path class="l" d="M100 198.5v458.5M263 198.5v458.5M567 198.5v458.5M729.5 198.5v458.5M892.5 198.5v458.5"/><rect x="44" y="668.5" width="1012" height="56" fill="#fff" rx="9"/><use href="#q" x="59" y="679"/><use href="#q" x="409" y="679"/><use href="#q" x="719" y="679"/><use href="#q" x="59" y="700.5"/><use href="#q" x="409" y="700.5"/><use href="#q" x="719" y="700.5"/><text x="80.5" y="689.7" style="font-size:11.5px">У каждой цели есть первый этап с результатом и сроком</text><text x="430.5" y="689.7" style="font-size:11.5px">Каждая задача расписана в конкретные действия</text><text x="740.5" y="689.7" style="font-size:11.5px">Знаю порядок действий и первый шаг</text><text x="80.5" y="711.2" style="font-size:11.5px">Знаю, что делаю лично, а что передаю</text><text x="430.5" y="711.2" style="font-size:11.5px">Знаю, где взять то, чего не хватает</text><text x="740.5" y="711.2" style="font-size:11.5px">Знаю, когда раскладываю следующий этап</text>'};
Object.keys(P).forEach(function(k){ Object.defineProperty(S,k,{configurable:true,enumerable:true,get:function(){ return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(H.replace('@LOGO',(NC.look||{}).LOGO||'')+P[k]+'</svg>'); }}); }); })(NC.sheets);

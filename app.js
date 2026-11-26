'use strict';

const memories = {
  childhood: {label:'Детство', question:'Какой день из детства\nвы помните особенно ясно?', note:'Иногда целая эпоха возвращается через одну маленькую деталь: голос, запах, свет в окне.'},
  choice: {label:'Выбор', question:'Как понять, что идёшь\nсвоей дорогой?', note:'О решении, которое меняет жизнь, и о смелости услышать себя. Вопрос для разговора о собственном пути.'},
  love: {label:'Любовь', question:'Меняется ли любовь\nвместе с нами?', note:'О близости, доверии и чувствах, о которых Ксения сама захочет рассказать.'},
  family: {label:'Семья', question:'Когда история семьи\nстала вашей историей?', note:'О людях, вещах и семейных рассказах, которые помогают понять, откуда мы родом.'},
  home: {label:'Дом', question:'Что помогает чувствовать себя\nдома в другой стране?', note:'О языке, привычках и людях. О том, что можно взять с собой, уезжая далеко.'},
  future: {label:'Завтра', question:'Что вам хочется узнать\nили попробовать сейчас?', note:'О любопытстве, новых замыслах и о будущем, которое продолжается каждый день.'}
};

const episodes = {
  childhood: {
    number: '01',
    title: 'Детство, которое с нами',
    intro: 'Восстановим детство из простых деталей: любимого места, знакомого голоса, маленького открытия. Поговорим о людях и привычках, которые остаются с нами, даже когда мы давно выросли.',
    opening: 'Ксения, если мысленно открыть дверь в ваше детство, какую картину вы увидите первой?',
    chapters: [
      {title:'Дом и маленькие привычки', questions:[
        'Как выглядело ваше любимое место в доме?',
        'Какой звук из детства вы узнали бы и сегодня?',
        'Что вы особенно любили делать в обычный свободный день?'
      ]},
      {title:'Люди, которых мы помним', questions:[
        'Кто из взрослых умел слушать вас по-настоящему?',
        'Какую семейную фразу вы помните дословно?',
        'Было ли что-то в разговорах старших, что стало понятно вам только спустя годы?'
      ]},
      {title:'Первые открытия', questions:[
        'Какую детскую затею вы до сих пор вспоминаете с улыбкой?',
        'На какую маленькую смелость вы решились тогда впервые?',
        'Какую вещь из детства вы взяли бы с собой в сегодняшний день?'
      ]}
    ],
    audience: 'Что из вашего детства вы хотели бы сохранить для сегодняшних детей?',
    endingLabel: 'Дальше — молодость',
    ending: 'Когда вы впервые захотели жить по собственным правилам?'
  },
  youth: {
    number: '02',
    title: 'Если бы мне снова было 25',
    intro: 'Поговорим о времени, когда многое происходит впервые: самостоятельные решения, выбор дела, дружба и большие планы. Попробуем увидеть молодую Ксению через её обычный день и поступки, которые определили дальнейшую жизнь.',
    opening: 'Если представить вас в двадцать пять лет, как проходил ваш обычный день?',
    chapters: [
      {title:'Первое чувство свободы', questions:[
        'Какое важное решение вы впервые приняли самостоятельно?',
        'На что вы потратили первые заработанные деньги?',
        'Кто тогда помогал вам поверить в собственные силы?'
      ]},
      {title:'Найти своё дело', questions:[
        'Как вы пришли к выбору профессии?',
        'Был ли момент, когда вы всерьёз думали пойти другой дорогой?',
        'Какой случай из первых лет работы вы вспоминаете чаще всего?'
      ]},
      {title:'Люди и мечты', questions:[
        'Где вы любили собираться с друзьями?',
        'Какая песня или мелодия сразу возвращает вас в молодость?',
        'Что из того, о чём вы тогда мечтали, оказалось важным на всю жизнь?'
      ]}
    ],
    audience: 'Как молодому человеку отличить собственное желание от ожиданий окружающих?',
    endingLabel: 'Дальше — любовь',
    ending: 'Какое место в ваших представлениях о будущем тогда занимала любовь?'
  },
  love: {
    number: '03',
    title: 'Касаясь любви',
    intro: 'Любовь узнаётся в словах, поступках и внимании друг к другу. Поговорим о том, как меняется понимание близости с годами, какие проявления заботы запоминаются и о чём стоит говорить с любимыми людьми.',
    opening: 'По какому маленькому поступку вы понимаете, что вас любят?',
    chapters: [
      {title:'Первое узнавание', questions:[
        'Помните ли вы момент, когда впервые поняли, что влюбились?',
        'Что вас особенно привлекало в человеке в молодости?',
        'Как тогда показывали симпатию без больших слов?'
      ]},
      {title:'Любовь в повседневности', questions:[
        'Какой жест заботы запомнился вам особенно сильно?',
        'Как вы сами любите показывать человеку, что он вам дорог?',
        'Был ли разговор, после которого вы стали лучше понимать близкого человека?'
      ]},
      {title:'Чувства со временем', questions:[
        'Что в вашем понимании любви изменилось с годами?',
        'Есть ли слова, которые близким вам теперь легче говорить вслух?',
        'Как вы сегодня понимаете, что рядом с человеком вам хорошо?'
      ]}
    ],
    audience: 'Как оставаться собой, когда сильно любишь другого человека?',
    endingLabel: 'Дальше — история семьи',
    ending: 'Есть ли в вашем отношении к любви что-то, что вы узнаёте в старших поколениях своей семьи?'
  },
  surname:{title:'Женщина с известной фамилией',intro:'Как семейная история входит в собственную жизнь и как со временем меняется отношение к своим корням.',questions:['Когда вы впервые узнали историю семьи Гончаровых?','Кто в семье больше всего рассказывал о прошлом?','Что из семейных рассказов вам удалось подтвердить документами?','Что вы хотели бы уточнить в привычном рассказе о вашей семье?']},
  mountains:{title:'Выше облаков',intro:'География, исследовательская работа и горы Кавказа. История призвания через конкретные воспоминания.',questions:['Как начался ваш интерес к географии?','Какую первую экспедицию вы особенно хорошо помните?','Как выглядел обычный день исследователя в горах?','Чему научная работа научила вас за пределами профессии?']},
  countries:{title:'Между двумя мирами',intro:'Россия и Норвегия. О языке, привычках и людях, с которыми появляется чувство дома.',questions:['Как Норвегия вошла в вашу жизнь?','Что в повседневной жизни оказалось самым непривычным?','Что помогало сохранять связь с русской культурой?','Как менялось ваше ощущение дома?']},
  heritage:{title:'Наследство, которое не измерить деньгами',intro:'Фотография, письмо, семейный предмет. О памяти, которую можно передать другому человеку.',questions:['Какую семейную вещь вам особенно хочется показать?','Как вы узнали её историю?','Что оказалось труднее всего сохранить: предметы, документы или рассказы?','Как вы хотели бы передать эту память следующим поколениям?']},
  life:{title:'Что я поняла за свою жизнь',intro:'О сегодняшних интересах, изменившихся взглядах и разговоре, который хочется продолжать.',questions:['На что вы теперь смотрите иначе, чем в молодости?','Что помогает сохранять интерес к людям?','О чём вам самой интересно спросить современную молодёжь?','Что вам хочется узнать или попробовать сейчас?']},
  newyear:{title:'Новый год. Связь столетий',intro:'Замысел специальной главы о праздничных привычках, семейной памяти и ожидании нового. Дата выхода ещё не назначена.',questions:['Какой Новый год вспоминается вам первым?','Какая ёлочная игрушка особенно запомнилась — и почему?','Как менялись праздничные привычки вашей семьи?','Чего вам хочется пожелать людям, которые встретят новый год вместе с вами?']}
};

const $ = selector => document.querySelector(selector);
let selectedMemory = 'childhood';

document.querySelectorAll('[data-memory]').forEach(button => {
  button.addEventListener('click', () => {
    selectedMemory = button.dataset.memory;
    const item = memories[selectedMemory];
    document.querySelectorAll('[data-memory]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    $('#memory-label').textContent = item.label + ' · Вопрос для будущей беседы';
    $('#memory-question').textContent = item.question;
    $('#memory-note').textContent = item.note;
  });
});

const dialog = $('#episode-dialog');
let dialogOpener = null;
let dialogTopic = '';

function openEpisode(key, opener) {
  const episode = episodes[key];
  if (!episode) return;
  dialogOpener = opener;
  dialogTopic = episode.title;
  $('#dialog-kicker').textContent = episode.number
    ? 'Серия ' + episode.number + ' · Замысел беседы'
    : key === 'newyear' ? 'Новогодняя глава · В разработке' : 'Первый сезон · В разработке';
  $('#dialog-title').textContent = episode.title;
  $('#dialog-intro').textContent = episode.intro;
  const hasChapters = Boolean(episode.chapters);
  $('#dialog-story').hidden = !hasChapters;
  $('#dialog-basic').hidden = hasChapters;
  $('#dialog-questions').replaceChildren(...(episode.questions || []).map(question => {
    const li = document.createElement('li');
    li.textContent = question;
    return li;
  }));
  $('#dialog-chapters').replaceChildren();
  if (hasChapters) {
    $('#dialog-opening-question').textContent = episode.opening;
    $('#dialog-audience-question').textContent = episode.audience;
    $('#dialog-ending-label').textContent = episode.endingLabel;
    $('#dialog-ending-question').textContent = episode.ending;
    let questionNumber = 1;
    episode.chapters.forEach((chapter, index) => {
      const section = document.createElement('section');
      section.className = 'dialog-chapter';
      const label = document.createElement('p');
      label.className = 'dialog-block-label';
      label.textContent = 'Глава ' + (index + 1);
      const heading = document.createElement('h3');
      heading.textContent = chapter.title;
      const list = document.createElement('ol');
      list.start = questionNumber;
      chapter.questions.forEach(question => {
        const item = document.createElement('li');
        item.textContent = question;
        list.append(item);
        questionNumber += 1;
      });
      section.append(label, heading, list);
      $('#dialog-chapters').append(section);
    });
  }
  dialog.showModal();
  document.body.classList.add('dialog-open');
  $('#dialog-title').focus({preventScroll:true});
  dialog.scrollTop = 0;
}

function closeDialog() {dialog.close();}
document.querySelectorAll('[data-episode]').forEach(button => button.addEventListener('click', () => openEpisode(button.dataset.episode, button)));
document.querySelectorAll('.dialog-close,.dialog-close-text').forEach(button => button.addEventListener('click', closeDialog));
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  if (dialogOpener) dialogOpener.focus({preventScroll:true});
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeDialog();
});

const menuButton = $('.menu-button');
const mobileNav = $('#mobile-nav');
function closeMenu() {
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Открыть меню');
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  mobileNav.hidden = expanded;
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Открыть меню' : 'Закрыть меню');
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(max-width:700px)').addEventListener('change', event => {
  if (!event.matches) closeMenu();
});

const question = $('#visitor-question');
const status = $('#question-status');
const storageKey = 'ksenia-promo-question-v1';
const clearButton = $('#clear-question');
const saveButton = $('#save-question');

function countQuestion(){ $('#question-count').textContent = question.value.length + ' / 600'; }
question.addEventListener('input', () => {countQuestion(); status.textContent = '';});
try {
  const saved = localStorage.getItem(storageKey);
  if (saved) {
    question.value = saved.slice(0, 600);
    status.textContent = 'Ваш сохранённый вопрос. Редактируйте его, когда захотите.';
    clearButton.hidden = false;
  }
} catch (_) { /* The form remains usable when browser storage is unavailable. */ }
countQuestion();

saveButton.addEventListener('click', () => {
  if (!question.reportValidity()) return;
  const text = question.value.trim();
  if (text.length < 5) {
    status.textContent = 'Напишите вопрос чуть подробнее: минимум 5 символов.';
    question.focus();
    return;
  }
  try {
    localStorage.setItem(storageKey, text);
    question.value = text;
    countQuestion();
    clearButton.hidden = false;
    status.textContent = 'Вопрос сохранён на этом устройстве. В редакцию он ещё не отправлен.';
  } catch (_) {
    status.textContent = 'Браузер не разрешил сохранить вопрос. Вы можете скопировать его.';
  }
});

$('#copy-question').addEventListener('click', async () => {
  if (!question.reportValidity()) return;
  const text = question.value.trim();
  if (text.length < 5) {status.textContent = 'Сначала напишите свой вопрос.';return;}
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Вопрос скопирован. Выберите, с кем им поделиться.';
  } catch (_) {
    question.focus();
    question.select();
    status.textContent = 'Текст выделен. Используйте команду «Копировать» на своём устройстве.';
  }
});

clearButton.addEventListener('click', () => {
  try { localStorage.removeItem(storageKey); } catch (_) { }
  question.value = '';
  countQuestion();
  clearButton.hidden = true;
  status.textContent = 'Сохранённый вопрос удалён с этого устройства.';
  question.focus({preventScroll:true});
});

function goToQuestion(suggestion) {
  if (suggestion && !question.value.trim()) question.value = suggestion.replace(/\n/g,' ');
  countQuestion();
  $('#question').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  question.focus({preventScroll:true});
}
$('#use-question').addEventListener('click', () => goToQuestion(memories[selectedMemory].question));
$('#dialog-question').addEventListener('click', () => {
  closeDialog();
  requestAnimationFrame(() => goToQuestion('Ксения, в разговоре «' + dialogTopic + '» мне хотелось бы спросить: '));
});

// Enable local actions only after their handlers have initialized successfully.
saveButton.disabled = false;
$('#copy-question').disabled = false;

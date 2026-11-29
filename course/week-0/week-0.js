// Week 0: the Russian alphabet. Each letter shows its sound compared with the page's own language
// (English on the English page, Spanish on the Spanish page), and one whole Russian word with a play button. The play buttons play recorded clips from /course/week-0/audio/
// (one MP3 per word). If a clip cannot load, the browser's own Russian voice is used instead.
(function () {
  'use strict';

  var language = document.documentElement.lang === 'es' ? 'es' : 'en';

  var text = {
    en: {
      letter: 'Letter',
      comparison: 'Sounds like (English)',
      word: 'Word (tap to listen)',
      play: 'Listen: ',
      noMatch: 'no exact match',
      noAudio: 'Audio is not available in this browser, so the words are shown without play buttons.'
    },
    es: {
      letter: 'Letra',
      comparison: 'Letra equivalente (español)',
      word: 'Palabra (toca para escuchar)',
      play: 'Escuchar: ',
      noMatch: 'no hay equivalente',
      noAudio: 'El audio no está disponible en este navegador, así que las palabras se muestran sin botones para escuchar.'
    }
  }[language];

  // The 33 letters in alphabet order. "en" is the English sound (shown on the English page only);
  // "es" is the closest Spanish letter with an example word (shown on the Spanish page only).
  // "word" is one common Russian word for the letter (for ъ and ь, a word that contains them, since they have no sound alone).
  var letters = [
    { upper: 'А', lower: 'а', en: 'a as in father', es: 'a (casa)', word: 'арбуз', meaning: { en: 'watermelon', es: 'sandía' } },
    { upper: 'Б', lower: 'б', en: 'b as in boy', es: 'b (bien)', word: 'банан', meaning: { en: 'banana', es: 'plátano' } },
    { upper: 'В', lower: 'в', en: 'v as in very', es: 'b (vaca)', word: 'вода', meaning: { en: 'water', es: 'agua' } },
    { upper: 'Г', lower: 'г', en: 'g as in go', es: 'g (gato)', word: 'гитара', meaning: { en: 'guitar', es: 'guitarra' } },
    { upper: 'Д', lower: 'д', en: 'd as in dog, with the tongue against the teeth', es: 'd (dado)', word: 'дом', meaning: { en: 'house', es: 'casa' } },
    { upper: 'Е', lower: 'е', en: 'ye as in yes at the start of a word; e as in bed after a consonant', es: 'ye (yerno); e (mesa)', word: 'еда', meaning: { en: 'food', es: 'comida' } },
    { upper: 'Ё', lower: 'ё', en: 'yo as in yoga', es: 'yo', word: 'ёлка', meaning: { en: 'fir tree, Christmas tree', es: 'abeto, árbol de Navidad' } },
    { upper: 'Ж', lower: 'ж', en: 's as in pleasure', es: null, word: 'жук', meaning: { en: 'beetle', es: 'escarabajo' } },
    { upper: 'З', lower: 'з', en: 'z as in zoo', es: 's (casa)', word: 'зонт', meaning: { en: 'umbrella', es: 'paraguas' } },
    { upper: 'И', lower: 'и', en: 'ee as in see', es: 'i (sí)', word: 'игра', meaning: { en: 'game', es: 'juego' } },
    { upper: 'Й', lower: 'й', en: 'y as in boy', es: 'y (hoy)', word: 'йогурт', meaning: { en: 'yogurt', es: 'yogur' } },
    { upper: 'К', lower: 'к', en: 'k as in key', es: 'c, k (casa)', word: 'кофе', meaning: { en: 'coffee', es: 'café' } },
    { upper: 'Л', lower: 'л', en: 'l as in ball (hard) or light (soft)', es: 'l (luz)', word: 'лампа', meaning: { en: 'lamp', es: 'lámpara' } },
    { upper: 'М', lower: 'м', en: 'm as in man', es: 'm (mamá)', word: 'мама', meaning: { en: 'mom', es: 'mamá' } },
    { upper: 'Н', lower: 'н', en: 'n as in no', es: 'n (nada)', word: 'нос', meaning: { en: 'nose', es: 'nariz' } },
    { upper: 'О', lower: 'о', en: 'o as in more when stressed; a as in about when not', es: 'o (no)', word: 'окно', meaning: { en: 'window', es: 'ventana' } },
    { upper: 'П', lower: 'п', en: 'p as in spin', es: 'p (papá)', word: 'папа', meaning: { en: 'dad', es: 'papá' } },
    { upper: 'Р', lower: 'р', en: 'a rolled r, no English equivalent', es: 'rr (perro)', word: 'рыба', meaning: { en: 'fish', es: 'pescado' } },
    { upper: 'С', lower: 'с', en: 's as in sun', es: 's (sol)', word: 'суп', meaning: { en: 'soup', es: 'sopa' } },
    { upper: 'Т', lower: 'т', en: 't as in stop', es: 't (taza)', word: 'тигр', meaning: { en: 'tiger', es: 'tigre' } },
    { upper: 'У', lower: 'у', en: 'oo as in food', es: 'u (uno)', word: 'утка', meaning: { en: 'duck', es: 'pato' } },
    { upper: 'Ф', lower: 'ф', en: 'f as in fish', es: 'f (foto)', word: 'фрукт', meaning: { en: 'fruit', es: 'fruta' } },
    { upper: 'Х', lower: 'х', en: 'ch as in Scottish loch', es: 'j (jamón)', word: 'хлеб', meaning: { en: 'bread', es: 'pan' } },
    { upper: 'Ц', lower: 'ц', en: 'ts as in cats', es: null, word: 'цирк', meaning: { en: 'circus', es: 'circo' } },
    { upper: 'Ч', lower: 'ч', en: 'ch as in church', es: 'ch (chico)', word: 'чай', meaning: { en: 'tea', es: 'té' } },
    { upper: 'Ш', lower: 'ш', en: 'sh as in ship', es: null, word: 'шапка', meaning: { en: 'hat', es: 'gorro' } },
    { upper: 'Щ', lower: 'щ', en: 'a long sh, like "sh" and "ch" together', es: null, word: 'щи', meaning: { en: 'cabbage soup', es: 'sopa de col' } },
    { upper: 'Ъ', lower: 'ъ', en: 'hard sign: no sound; it separates a consonant from the vowel after it', es: null, word: 'подъезд', meaning: { en: 'building entrance', es: 'portal, entrada' } },
    { upper: 'Ы', lower: 'ы', en: 'no English equivalent; like i in bit, said further back in the mouth', es: null, word: 'мыло', meaning: { en: 'soap', es: 'jabón' } },
    { upper: 'Ь', lower: 'ь', en: 'soft sign: no sound; it softens the consonant before it, like ny in canyon', es: 'ñ (año)', word: 'мать', meaning: { en: 'mother', es: 'madre' } },
    { upper: 'Э', lower: 'э', en: 'e as in bed', es: 'e (mesa)', word: 'это', meaning: { en: 'this', es: 'esto' } },
    { upper: 'Ю', lower: 'ю', en: 'you (u as in use)', es: 'yu (yuca)', word: 'юбка', meaning: { en: 'skirt', es: 'falda' } },
    { upper: 'Я', lower: 'я', en: 'ya as in yard', es: 'ya (yate)', word: 'яблоко', meaning: { en: 'apple', es: 'manzana' } }
  ];

  var root = document.querySelector('[data-role="alphabet"]');
  if (!root) return;

  var canSpeak = 'Audio' in window;

  // Romanized letters used for the clip file names (for example ё -> yo, ж -> zh, щ -> shch).
  var LATIN = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'ye', 'ё': 'yo', 'ж': 'zh', 'з': 'z',
    'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r',
    'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch',
    'ы': 'y', 'э': 'e', 'ю': 'yu', 'я': 'ya', 'ь': '', 'ъ': ''
  };

  function clipUrl(word) {
    var name = word.split('').map(function (c) { return c in LATIN ? LATIN[c] : c; }).join('');
    return '/course/week-0/audio/' + name + '.mp3';
  }

  function el(tag, className, content) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  // Fallback only: the browser's Russian voice, used if a clip cannot be played.
  function speakWithBrowser(word) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return;
    window.speechSynthesis.cancel();
    var utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'ru-RU';
    utterance.rate = 0.8;
    var voices = window.speechSynthesis.getVoices();
    for (var i = 0; i < voices.length; i++) {
      if (/^ru/i.test(voices[i].lang)) { utterance.voice = voices[i]; break; }
    }
    window.speechSynthesis.speak(utterance);
  }

  var currentClip = null;

  function speak(word) {
    if (currentClip) currentClip.pause();
    var clip = new Audio(clipUrl(word));
    currentClip = clip;
    var played = clip.play();
    if (played && played.catch) {
      played.catch(function () { speakWithBrowser(word); });
    }
  }

  function wordCell(letter) {
    var cell = el('td');
    if (canSpeak) {
      var button = el('button', 'say', letter.word);
      button.type = 'button';
      button.setAttribute('aria-label', text.play + letter.word);
      button.addEventListener('click', function () { speak(letter.word); });
      cell.appendChild(button);
    } else {
      cell.appendChild(el('span', '', letter.word));
    }
    cell.appendChild(document.createTextNode(' '));
    cell.appendChild(el('small', '', '(' + letter.meaning[language] + ')'));
    return cell;
  }

  if (!canSpeak) root.appendChild(el('p', '', text.noAudio));

  var table = el('table', 'sched plain');
  var headRow = el('tr');
  [text.letter, text.comparison, text.word].forEach(function (label) {
    var th = el('th', '', label);
    th.setAttribute('scope', 'col');
    headRow.appendChild(th);
  });
  var thead = el('thead');
  thead.appendChild(headRow);
  table.appendChild(thead);

  var tbody = el('tbody');
  letters.forEach(function (letter) {
    var row = el('tr');
    var name = el('td');
    name.appendChild(el('span', 'alpha__letter', letter.upper + ' ' + letter.lower));
    row.appendChild(name);
    if (language === 'es') {
      row.appendChild(el('td', '', letter.es || text.noMatch));
    } else {
      row.appendChild(el('td', '', letter.en));
    }
    row.appendChild(wordCell(letter));
    tbody.appendChild(row);
  });
  table.appendChild(tbody);
  root.appendChild(table);

  // Word buttons in the grammar text (for example the hard and soft verb pairs). Each plays its own clip.
  document.querySelectorAll('[data-say]').forEach(function (button) {
    button.addEventListener('click', function () { speak(button.getAttribute('data-say')); });
  });
})();

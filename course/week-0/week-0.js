// Week 0: the Russian alphabet. Each letter shows the English sound and the closest Spanish letter,
// and each syllable has a play button. The play buttons play recorded clips from /course/week-0/audio/
// (one MP3 per syllable). If a clip cannot load, the browser's own Russian voice is used instead.
(function () {
  'use strict';

  var language = document.documentElement.lang === 'es' ? 'es' : 'en';

  var text = {
    en: {
      letter: 'Letter',
      english: 'Sounds like (English)',
      spanish: 'Spanish letter',
      listen: 'Listen to the syllables',
      play: 'Listen: ',
      noMatch: 'no exact match',
      soundless: 'no sound on its own',
      noAudio: 'Audio is not available in this browser, so the syllables are shown without play buttons.'
    },
    es: {
      letter: 'Letra',
      english: 'Suena como (inglés)',
      spanish: 'Letra equivalente (español)',
      listen: 'Escucha las sílabas',
      play: 'Escuchar: ',
      noMatch: 'no hay equivalente',
      soundless: 'no tiene sonido por sí sola',
      noAudio: 'El audio no está disponible en este navegador, así que las sílabas se muestran sin botones para escuchar.'
    }
  }[language];

  // The 33 letters in alphabet order. "en" is the English sound; "es" is the closest Spanish letter with an example word.
  var letters = [
    { upper: 'А', lower: 'а', en: 'a as in father', es: 'a (casa)', syllables: ['а', 'ма', 'са'] },
    { upper: 'Б', lower: 'б', en: 'b as in boy', es: 'b (bien)', syllables: ['ба', 'бо', 'бу'] },
    { upper: 'В', lower: 'в', en: 'v as in very', es: 'b (vaca)', syllables: ['ва', 'во', 'ву'] },
    { upper: 'Г', lower: 'г', en: 'g as in go', es: 'g (gato)', syllables: ['га', 'го', 'гу'] },
    { upper: 'Д', lower: 'д', en: 'd as in dog, with the tongue against the teeth', es: 'd (dado)', syllables: ['да', 'до', 'ду'] },
    { upper: 'Е', lower: 'е', en: 'ye as in yes at the start of a word; e as in bed after a consonant', es: 'ye (yerno); e (mesa)', syllables: ['е', 'ме', 'не'] },
    { upper: 'Ё', lower: 'ё', en: 'yo as in yoga', es: 'yo', syllables: ['ё', 'ёж'] },
    { upper: 'Ж', lower: 'ж', en: 's as in pleasure', es: null, syllables: ['жа', 'жо', 'жу'] },
    { upper: 'З', lower: 'з', en: 'z as in zoo', es: 's (casa)', syllables: ['за', 'зо', 'зу'] },
    { upper: 'И', lower: 'и', en: 'ee as in see', es: 'i (sí)', syllables: ['и', 'ми', 'ни'] },
    { upper: 'Й', lower: 'й', en: 'y as in boy', es: 'y (hoy)', syllables: ['ай', 'ой'] },
    { upper: 'К', lower: 'к', en: 'k as in key', es: 'c, k (casa)', syllables: ['ка', 'ко', 'ку'] },
    { upper: 'Л', lower: 'л', en: 'l as in ball (hard) or light (soft)', es: 'l (luz)', syllables: ['ла', 'ло', 'лу'] },
    { upper: 'М', lower: 'м', en: 'm as in man', es: 'm (mamá)', syllables: ['ма', 'мо', 'му'] },
    { upper: 'Н', lower: 'н', en: 'n as in no', es: 'n (nada)', syllables: ['на', 'но', 'ну'] },
    { upper: 'О', lower: 'о', en: 'o as in more when stressed; a as in about when not', es: 'o (no)', syllables: ['о', 'мо', 'со'] },
    { upper: 'П', lower: 'п', en: 'p as in spin', es: 'p (papá)', syllables: ['па', 'по', 'пу'] },
    { upper: 'Р', lower: 'р', en: 'a rolled r, no English equivalent', es: 'rr (perro)', syllables: ['ра', 'ро', 'ру'] },
    { upper: 'С', lower: 'с', en: 's as in sun', es: 's (sol)', syllables: ['са', 'со', 'су'] },
    { upper: 'Т', lower: 'т', en: 't as in stop', es: 't (taza)', syllables: ['та', 'то', 'ту'] },
    { upper: 'У', lower: 'у', en: 'oo as in food', es: 'u (uno)', syllables: ['у', 'му', 'су'] },
    { upper: 'Ф', lower: 'ф', en: 'f as in fish', es: 'f (foto)', syllables: ['фа', 'фо', 'фу'] },
    { upper: 'Х', lower: 'х', en: 'ch as in Scottish loch', es: 'j (jamón)', syllables: ['ха', 'хо', 'ху'] },
    { upper: 'Ц', lower: 'ц', en: 'ts as in cats', es: null, syllables: ['ца', 'цо', 'цу'] },
    { upper: 'Ч', lower: 'ч', en: 'ch as in church', es: 'ch (chico)', syllables: ['ча', 'чо', 'чу'] },
    { upper: 'Ш', lower: 'ш', en: 'sh as in ship', es: null, syllables: ['ша', 'шо', 'шу'] },
    { upper: 'Щ', lower: 'щ', en: 'a long sh, like "sh" and "ch" together', es: null, syllables: ['ща', 'що', 'щу'] },
    { upper: 'Ъ', lower: 'ъ', en: 'hard sign: no sound; it separates a consonant from the vowel after it', es: null, syllables: [] },
    { upper: 'Ы', lower: 'ы', en: 'no English equivalent; like i in bit, said further back in the mouth', es: null, syllables: ['ы', 'мы', 'бы'] },
    { upper: 'Ь', lower: 'ь', en: 'soft sign: no sound; it softens the consonant before it, like ny in canyon', es: 'ñ (año)', syllables: [] },
    { upper: 'Э', lower: 'э', en: 'e as in bed', es: 'e (mesa)', syllables: ['э', 'мэ'] },
    { upper: 'Ю', lower: 'ю', en: 'you (u as in use)', es: 'yu (yuca)', syllables: ['ю', 'лю'] },
    { upper: 'Я', lower: 'я', en: 'ya as in yard', es: 'ya (yate)', syllables: ['я', 'ля'] }
  ];

  var root = document.querySelector('[data-role="alphabet"]');
  if (!root) return;

  var canSpeak = 'Audio' in window;

  // Romanized letters used for the clip file names (for example ё -> yo, ж -> zh, щ -> shch).
  var LATIN = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'ye', 'ё': 'yo', 'ж': 'zh', 'з': 'z',
    'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r',
    'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch',
    'ы': 'y', 'э': 'e', 'ю': 'yu', 'я': 'ya', 'ь': ''
  };

  function clipUrl(syllable) {
    var name = syllable.split('').map(function (c) { return c in LATIN ? LATIN[c] : c; }).join('');
    return '/course/week-0/audio/' + name + '.mp3';
  }

  function el(tag, className, content) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  // Fallback only: the browser's Russian voice, used if a clip cannot be played.
  function speakWithBrowser(syllable) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return;
    window.speechSynthesis.cancel();
    var utterance = new SpeechSynthesisUtterance(syllable);
    utterance.lang = 'ru-RU';
    utterance.rate = 0.8;
    var voices = window.speechSynthesis.getVoices();
    for (var i = 0; i < voices.length; i++) {
      if (/^ru/i.test(voices[i].lang)) { utterance.voice = voices[i]; break; }
    }
    window.speechSynthesis.speak(utterance);
  }

  var currentClip = null;

  function speak(syllable) {
    if (currentClip) currentClip.pause();
    var clip = new Audio(clipUrl(syllable));
    currentClip = clip;
    var played = clip.play();
    if (played && played.catch) {
      played.catch(function () { speakWithBrowser(syllable); });
    }
  }

  function syllableCell(letter) {
    var cell = el('td');
    if (!letter.syllables.length) {
      cell.appendChild(el('small', '', text.soundless));
      return cell;
    }
    letter.syllables.forEach(function (syllable) {
      if (canSpeak) {
        var button = el('button', 'say', syllable);
        button.type = 'button';
        button.setAttribute('aria-label', text.play + syllable);
        button.addEventListener('click', function () { speak(syllable); });
        cell.appendChild(button);
      } else {
        cell.appendChild(el('span', '', syllable + ' '));
      }
    });
    return cell;
  }

  if (!canSpeak) root.appendChild(el('p', '', text.noAudio));

  var table = el('table', 'sched plain');
  var headRow = el('tr');
  [text.letter, text.english, text.spanish, text.listen].forEach(function (label) {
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
    row.appendChild(el('td', '', letter.en));
    row.appendChild(el('td', '', letter.es || text.noMatch));
    row.appendChild(syllableCell(letter));
    tbody.appendChild(row);
  });
  table.appendChild(tbody);
  root.appendChild(table);

  // Word buttons in the grammar text (for example the hard and soft verb pairs). Each plays its own clip.
  document.querySelectorAll('[data-say]').forEach(function (button) {
    button.addEventListener('click', function () { speak(button.getAttribute('data-say')); });
  });
})();

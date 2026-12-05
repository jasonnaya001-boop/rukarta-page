// Placing & holding recall exam: type the infinitive from meaning and a blanked sentence.
// The lemma stays hidden until you check. Opened from #placing-exam; progress is saved in localStorage.
(function () {
  'use strict';

  var items = window.RUKARTA_PLACING_EXAM || [];
  var root = document.querySelector('[data-placing-exam]');
  if (!root || !items.length) return;

  var language = document.documentElement.lang === 'es' ? 'es' : 'en';
  var STORAGE_KEY = 'rukarta-placing-recall-v1';
  var REVIEW_KEY = 'rukarta-placing-recall-review-v1';

  var text = {
    en: {
      title: 'Placing & holding · recall exam',
      intro: 'Each question shows the English meaning and a Russian sentence with the verb blanked out. Type the infinitive. The Russian lemma stays hidden until you check. Misses land on your review list.',
      count: function (n) { return n + ' verbs'; },
      start: 'Start full exam',
      startReview: function (n) { return 'Review missed only (' + n + ')'; },
      tip: 'Press Enter to check, then Enter again for the next question. Your review list is saved in this browser.',
      question: function (i, n) { return 'Question ' + i + ' of ' + n; },
      right: function (n) { return n + ' right'; },
      toReview: function (n) { return n + ' to review'; },
      meaning: 'Meaning',
      answer: 'Russian infinitive',
      placeholder: 'type the verb…',
      check: 'Check',
      next: 'Next',
      endEarly: 'End early',
      correct: 'Correct.',
      closePartner: 'Close — that is the aspect partner.',
      needed: 'Needed',
      notQuite: 'Not quite.',
      answerWas: 'Answer',
      partner: 'partner',
      finished: 'Exam finished',
      score: function (ok, bad, pct) { return ok + ' correct · ' + bad + ' to review · ' + pct + '%'; },
      reviewTitle: 'Review these',
      reviewEmpty: 'Nothing to review — every infinitive landed.',
      drillReview: 'Drill the review list',
      again: 'Full exam again',
      clearReview: 'Clear saved review',
      cleared: 'Saved review list cleared.',
      back: '\u2190 Placing & holding',
      impf: 'imperfective',
      perf: 'perfective'
    },
    es: {
      title: 'Colocar y sostener · examen de recuerdo',
      intro: 'Cada pregunta muestra el significado en inglés y una oración rusa con el verbo en blanco. Escribe el infinitivo. El lema ruso permanece oculto hasta que compruebes. Los fallos van a tu lista de repaso.',
      count: function (n) { return n + ' verbos'; },
      start: 'Empezar el examen completo',
      startReview: function (n) { return 'Solo los fallados (' + n + ')'; },
      tip: 'Pulsa Intro para comprobar y otra vez para la siguiente. La lista de repaso se guarda en este navegador.',
      question: function (i, n) { return 'Pregunta ' + i + ' de ' + n; },
      right: function (n) { return n + ' bien'; },
      toReview: function (n) { return n + ' a repasar'; },
      meaning: 'Significado',
      answer: 'Infinitivo ruso',
      placeholder: 'escribe el verbo…',
      check: 'Comprobar',
      next: 'Siguiente',
      endEarly: 'Terminar ya',
      correct: 'Correcto.',
      closePartner: 'Casi — esa es la pareja de aspecto.',
      needed: 'Hacía falta',
      notQuite: 'No del todo.',
      answerWas: 'Respuesta',
      partner: 'pareja',
      finished: 'Examen terminado',
      score: function (ok, bad, pct) { return ok + ' correctas · ' + bad + ' a repasar · ' + pct + '%'; },
      reviewTitle: 'Repasa estos',
      reviewEmpty: 'Nada que repasar: acertaste todos los infinitivos.',
      drillReview: 'Repasar la lista',
      again: 'Examen completo otra vez',
      clearReview: 'Borrar repaso guardado',
      cleared: 'Lista de repaso borrada.',
      back: '\u2190 Colocar y sostener',
      impf: 'imperfectivo',
      perf: 'perfectivo'
    }
  }[language];

  var state = null; // { deck, index, ok, bad, missed, awaitingNext }

  function el(tag, className, content) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function ru(tag, className, content) {
    var node = el(tag, className, content);
    node.lang = 'ru';
    return node;
  }

  function norm(value) {
    return String(value || '')
      .trim()
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/\s+/g, '');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function loadReview() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(REVIEW_KEY) || '[]');
      return Array.isArray(raw) ? raw.filter(function (x) { return typeof x === 'string'; }) : [];
    } catch (e) {
      return [];
    }
  }

  function saveReview(lemmas) {
    try {
      var unique = [];
      var seen = {};
      lemmas.forEach(function (lemma) {
        if (seen[lemma]) return;
        seen[lemma] = true;
        unique.push(lemma);
      });
      window.localStorage.setItem(REVIEW_KEY, JSON.stringify(unique));
    } catch (e) { /* keep in memory only */ }
  }

  function aspectLabel(aspect) {
    if (aspect === 'impf') return text.impf;
    if (aspect === 'perf') return text.perf;
    return aspect || '';
  }

  function show(node) {
    root.textContent = '';
    root.appendChild(node);
    var focus = node.querySelector('[data-focus]');
    if (focus) focus.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function header() {
    var wrap = el('div');
    var back = el('a', 'back', text.back);
    back.href = '#placing';
    wrap.appendChild(back);
    var h = el('h1', '', text.title);
    h.tabIndex = -1;
    h.dataset.focus = '1';
    wrap.appendChild(h);
    return wrap;
  }

  function itemsByLemmas(lemmas) {
    var set = {};
    lemmas.forEach(function (lemma) { set[lemma] = true; });
    return items.filter(function (item) { return set[item.lemma]; });
  }

  function renderIntro() {
    var page = el('div');
    page.appendChild(header());
    page.appendChild(el('p', '', text.intro));
    page.appendChild(el('p', 'exam-meta', text.count(items.length)));
    var row = el('div', 'exam-actions');
    var start = el('button', 'btn btn--mint', text.start);
    start.type = 'button';
    start.addEventListener('click', function () { startDeck(items); });
    row.appendChild(start);
    var saved = loadReview();
    if (saved.length) {
      var review = el('button', 'btn btn--line', text.startReview(saved.length));
      review.type = 'button';
      review.addEventListener('click', function () {
        var deck = itemsByLemmas(saved);
        if (deck.length) startDeck(deck);
      });
      row.appendChild(review);
    }
    page.appendChild(row);
    page.appendChild(el('p', 'exam-note', text.tip));
    show(page);
  }

  function startDeck(deckItems) {
    state = {
      deck: shuffle(deckItems),
      index: 0,
      ok: 0,
      bad: 0,
      missed: [],
      awaitingNext: false
    };
    try { window.localStorage.setItem(STORAGE_KEY, '1'); } catch (e) { /* ignore */ }
    renderQuestion();
  }

  function clozeNode(promptRu) {
    var p = ru('p', 'exam-stem');
    var parts = String(promptRu || '').split('___');
    parts.forEach(function (part, i) {
      if (i) p.appendChild(el('span', 'exam-blank', '\u2003'));
      if (part) p.appendChild(document.createTextNode(part));
    });
    if (parts.length === 1 && !promptRu) p.appendChild(el('span', 'exam-blank', '\u2003'));
    return p;
  }

  function renderQuestion() {
    var item = state.deck[state.index];
    var page = el('div', 'exam-q');
    page.appendChild(header());

    var meta = el('p', 'exam-count', text.question(state.index + 1, state.deck.length)
      + ' · ' + text.right(state.ok)
      + ' · ' + text.toReview(state.bad)
      + (item.aspect ? ' · ' + aspectLabel(item.aspect) : ''));
    page.appendChild(meta);

    var bar = el('div', 'exam-progress');
    var fill = el('span');
    fill.style.width = Math.round((state.index / state.deck.length) * 100) + '%';
    bar.appendChild(fill);
    page.appendChild(bar);

    page.appendChild(el('p', 'exam-label', text.meaning));
    page.appendChild(el('p', 'exam-meaning', item.meaning || '—'));
    page.appendChild(clozeNode(item.promptRu));
    if (item.promptEn) page.appendChild(el('p', 'exam-trans', item.promptEn));

    var answerLabel = el('label', 'exam-label', text.answer);
    answerLabel.setAttribute('for', 'placing-answer');
    page.appendChild(answerLabel);
    var answerRow = el('div', 'exam-answer-row');
    var input = el('input', 'exam-input');
    input.id = 'placing-answer';
    input.type = 'text';
    input.lang = 'ru';
    input.autocomplete = 'off';
    input.autocapitalize = 'off';
    input.spellcheck = false;
    input.placeholder = text.placeholder;
    input.dataset.focus = '1';
    var check = el('button', 'btn btn--mint', text.check);
    check.type = 'button';
    var next = el('button', 'btn btn--mint hidden', text.next);
    next.type = 'button';
    var feedback = el('p', 'exam-feedback');

    function goNext() {
      if (state.index + 1 >= state.deck.length) {
        finish();
        return;
      }
      state.index += 1;
      state.awaitingNext = false;
      renderQuestion();
    }

    function checkAnswer() {
      if (state.awaitingNext) {
        goNext();
        return;
      }
      var guess = norm(input.value);
      if (!guess) {
        input.focus();
        return;
      }
      var correct = norm(item.lemma);
      var partnerOk = item.partner && guess === norm(item.partner);
      input.disabled = true;
      check.classList.add('hidden');
      next.classList.remove('hidden');
      state.awaitingNext = true;

      if (guess === correct) {
        state.ok += 1;
        input.classList.add('is-ok');
        feedback.className = 'exam-feedback is-ok';
        feedback.textContent = text.correct;
      } else if (partnerOk) {
        state.bad += 1;
        state.missed.push(item);
        input.classList.add('is-bad');
        feedback.className = 'exam-feedback is-bad';
        feedback.textContent = text.closePartner + ' ' + text.needed + ': ' + item.lemma
          + (item.aspect ? ' (' + aspectLabel(item.aspect) + ')' : '');
      } else {
        state.bad += 1;
        state.missed.push(item);
        input.classList.add('is-bad');
        feedback.className = 'exam-feedback is-bad';
        feedback.textContent = text.notQuite + ' ' + text.answerWas + ': ' + item.lemma
          + (item.partner ? ' · ' + text.partner + ' ' + item.partner : '');
      }
      next.focus();
    }

    check.addEventListener('click', checkAnswer);
    next.addEventListener('click', goNext);
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        checkAnswer();
      }
    });

    answerRow.appendChild(input);
    answerRow.appendChild(check);
    answerRow.appendChild(next);
    page.appendChild(answerRow);
    page.appendChild(feedback);

    var actions = el('div', 'exam-actions');
    var end = el('button', 'btn btn--line', text.endEarly);
    end.type = 'button';
    end.addEventListener('click', finish);
    actions.appendChild(end);
    page.appendChild(actions);
    show(page);
  }

  function finish() {
    var unique = [];
    var seen = {};
    state.missed.forEach(function (item) {
      if (seen[item.lemma]) return;
      seen[item.lemma] = true;
      unique.push(item);
    });
    saveReview(unique.map(function (item) { return item.lemma; }));

    var total = state.ok + state.bad;
    var pct = total ? Math.round((state.ok / total) * 100) : 0;
    var page = el('div');
    page.appendChild(header());
    page.appendChild(el('h2', 'exam-score', text.finished));
    page.appendChild(el('p', 'exam-meta', text.score(state.ok, state.bad, pct)));

    page.appendChild(el('h2', 'exam-review-h', text.reviewTitle));
    if (!unique.length) {
      page.appendChild(el('p', '', text.reviewEmpty));
    } else {
      unique.forEach(function (item) {
        var card = el('div', 'exam-review');
        card.appendChild(ru('p', 'exam-count', item.lemma + (item.aspect ? ' · ' + aspectLabel(item.aspect) : '')));
        if (item.meaning) card.appendChild(el('p', 'exam-note', item.meaning));
        page.appendChild(card);
      });
    }

    var row = el('div', 'exam-actions');
    var drill = el('button', 'btn btn--mint', text.drillReview);
    drill.type = 'button';
    drill.addEventListener('click', function () {
      var deck = itemsByLemmas(loadReview());
      startDeck(deck.length ? deck : items);
    });
    row.appendChild(drill);
    var again = el('button', 'btn btn--line', text.again);
    again.type = 'button';
    again.addEventListener('click', function () { startDeck(items); });
    row.appendChild(again);
    var clear = el('button', 'btn btn--line', text.clearReview);
    clear.type = 'button';
    clear.addEventListener('click', function () {
      try { window.localStorage.removeItem(REVIEW_KEY); } catch (e) { /* ignore */ }
      unique.length = 0;
      renderIntro();
    });
    row.appendChild(clear);
    page.appendChild(row);
    show(page);
  }

  function route() {
    var id = decodeURIComponent(window.location.hash.slice(1));
    var open = id === 'placing-exam';
    root.hidden = !open;
    if (!open) return;
    document.title = text.title;
    renderIntro();
  }

  window.addEventListener('hashchange', route);
  route();
})();

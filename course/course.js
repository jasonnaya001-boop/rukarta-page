// The course page: pick a category, see its base verbs laid out as a day-by-day schedule.
// Data comes from course-data.js (generated from the app's verb wheels). The category lives in the URL hash,
// so the browser's Back button and a refresh both work.
(function () {
  'use strict';

  var categories = window.RUKARTA_COURSE || [];  var language = document.documentElement.lang === 'es' ? 'es' : 'en';

  var text = {
    en: {
      verbs: function (n) { return n + ' base verbs'; },
      day: function (n) { return 'Day ' + n; },
      prefixes: function (n) { return n + (n === 1 ? ' prefix' : ' prefixes'); },
      imperfective: 'Imperfective',
      perfective: 'Perfective',
      oneDirection: 'One direction',
      manyDirections: 'Many directions',
      baseTitle: 'Base verbs',
      baseText: 'Read the sentences for each verb in Rukarta. Three verb pairs a day (imperfective and perfective), no prefixes yet.',
      partNames: ['Part 1', 'Part 2'],
      week: function (n) { return 'Week ' + n; },
      whatLearn: 'What you will learn',
      continued: '(continued)',
      sentencesLabel: 'Sentences you will understand',
      prefixTitle: 'Prefixes',
      review: 'Review',
      prefixText: function () {
        return 'Learn the prefix combinations for each verb, up to 5 a day. Words marked Review have no prefix or only one, so you just review them.';
      },
      quizTitle: function (n) { return 'Day ' + n + ': quiz'; },
      quizRecallTitle: function (n) { return 'Day ' + n + ': quiz and recall exercise'; },
      quizLabel: 'Quiz',
      quizText: 'Take the quiz several times today, in sets of 10 sentences. Review the verbs you miss between attempts.',
      placingQuizText: 'Take the quiz in Rukarta several times today, in sets of 10 sentences. Review the verbs you miss between attempts.',
      recallText: 'Type each infinitive from the meaning and a blanked sentence. The Russian word stays hidden until you check. Misses go on a review list.',
      recallStart: 'Start the recall exam',
      title: function (name) { return 'Rukarta: ' + name; },
      examTitle: function (n) { return 'Rukarta Russian Verbs Exam \u00b7 Part ' + n; },
      examNote: '80 questions, entirely in Russian.',
      examSoon: 'Coming soon',
      home: 'Rukarta Official Course'
    },
    es: {
      verbs: function (n) { return n + ' verbos base'; },
      day: function (n) { return 'D\u00eda ' + n; },
      prefixes: function (n) { return n + (n === 1 ? ' prefijo' : ' prefijos'); },
      imperfective: 'Imperfectivo',
      perfective: 'Perfectivo',
      oneDirection: 'Una dirección',
      manyDirections: 'Varias direcciones',
      baseTitle: 'Verbos base',
      baseText: 'Lee las oraciones de cada verbo en Rukarta. Tres pares de verbos al d\u00eda (imperfectivo y perfectivo), sin prefijos todav\u00eda.',
      partNames: ['Parte 1', 'Parte 2'],
      week: function (n) { return 'Semana ' + n; },
      whatLearn: 'Lo que aprender\u00e1s',
      continued: '(contin\u00faa)',
      sentencesLabel: 'Oraciones que entender\u00e1s',
      prefixTitle: 'Prefijos',
      review: 'Repaso',
      prefixText: function () {
        return 'Aprende las combinaciones de prefijos de cada verbo, hasta 5 al d\u00eda. Las palabras marcadas Repaso no tienen prefijo o solo tienen uno, as\u00ed que solo las repasas.';
      },
      quizTitle: function (n) { return 'D\u00eda ' + n + ': examen'; },
      quizRecallTitle: function (n) { return 'D\u00eda ' + n + ': examen y ejercicio de recuerdo'; },
      quizLabel: 'Examen',
      quizText: 'Haz el examen varias veces hoy, en series de 10 oraciones. Repasa los verbos que fallaste entre intentos.',
      placingQuizText: 'Haz el examen en Rukarta varias veces hoy, en series de 10 oraciones. Repasa los verbos que fallaste entre intentos.',
      recallText: 'Escribe cada infinitivo a partir del significado y una oraci\u00f3n con el verbo en blanco. La palabra rusa permanece oculta hasta que compruebes. Los fallos van a una lista de repaso.',
      recallStart: 'Empezar el examen de recuerdo',
      title: function (name) { return 'Rukarta: ' + name; },
      examTitle: function (n) { return 'Examen Rukarta de verbos rusos \u00b7 Parte ' + n; },
      examNote: '80 preguntas, totalmente en ruso.',
      examSoon: 'Pr\u00f3ximamente',
      home: 'Curso oficial de Rukarta'
    }
  }[language];

  var home = document.querySelector('[data-course-home]');
  var view = document.querySelector('[data-course-cat]');
  var grid = document.querySelector('[data-role="cats"]');
  var heading = document.querySelector('[data-role="cat-title"]');
  var schedule = document.querySelector('[data-role="schedule"]');
  if (!home || !view || !grid || !schedule) return;

  function el(tag, className, content) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  // Base verbs: a fixed number of new verbs per day, in the app's order.
  var BASE_PER_DAY = 3;
  // Prefix combinations: up to this many per day. A verb with more than fits in a day continues on the next day.
  var PREFIXES_PER_DAY = 5;
  // Categories per part of the course, in the list's order (fewest base verbs first).
  var SEMESTER_SIZES = [7, 5];

  function chunk(items, size) {
    var out = [];
    for (var at = 0; at < items.length; at += size) out.push(items.slice(at, at + size));
    return out;
  }

  // Packs each verb's prefix combinations into days. Each item is { verb, count } for the combinations studied that day.
  // Review words (no prefix, or one) add no prefix combinations, so they are spread over the prefix days, not added as days.
  function addReviews(days, reviews) {
    if (!reviews.length) return days;
    var out = days.length ? days : chunk(reviews, BASE_PER_DAY).map(function () { return []; });
    reviews.forEach(function (verb, index) {
      out[index % out.length].push({ verb: verb, count: 0 });
    });
    return out;
  }

  function packPrefixes(verbs, cap) {
    var days = [];
    var day = [];
    var room = cap;
    verbs.forEach(function (verb) {
      var left = verb.prefixes;
      while (left > 0) {
        if (room === 0) {
          days.push(day);
          day = [];
          room = cap;
        }
        var take = Math.min(left, room);
        // "from" is where this day's prefixes start in the verb's list, so each day gets its own part of it.
        day.push({ verb: verb, count: take, from: verb.prefixes - left });
        left -= take;
        room -= take;
      }
    });
    if (day.length) days.push(day);
    return days;
  }

  function ruWord(lemma) {
    var node = el('b', '', lemma);
    node.lang = 'ru';
    return node;
  }

  // The aspect partners, so each word is learned with its pair: the imperfective and the perfective.
  function pairLine(verb) {
    var line = el('span', 'pair');
    // A motion word's imperfective is already on its direction line (идти: one direction), so it is not repeated.
    var motionWords = verb.motion ? [verb.motion.oneDirection, verb.motion.manyDirections] : [];
    var showImperfective = verb.imperfective && motionWords.indexOf(verb.imperfective) === -1;
    if (showImperfective) {
      line.appendChild(el('span', '', text.imperfective + ': '));
      line.appendChild(ruWord(verb.imperfective));
    }
    if (showImperfective && verb.perfective) line.appendChild(el('span', 'pair__sep', ' \u00b7 '));
    if (verb.perfective) {
      line.appendChild(el('span', '', text.perfective + ': '));
      line.appendChild(ruWord(verb.perfective));
    }
    return line;
  }

  // Motion verbs come as two words: one direction (идти) and many directions (ходить).
  function motionLine(verb) {
    var line = el('span', 'pair');
    line.appendChild(el('span', '', text.oneDirection + ': '));
    line.appendChild(ruWord(verb.motion.oneDirection));
    line.appendChild(el('span', 'pair__sep', ' \u00b7 '));
    line.appendChild(el('span', '', text.manyDirections + ': '));
    line.appendChild(ruWord(verb.motion.manyDirections));
    return line;
  }

  // The prefixed forms studied on a day: each prefix with its imperfective and perfective.
  function prefixLine(verb, from, count) {
    var line = el('span', 'prefixes-line');
    verb.prefixList.slice(from, from + count).forEach(function (entry, index) {
      if (index) line.appendChild(el('span', 'pair__sep', ' \u00b7 '));
      line.appendChild(ruWord(entry.imperfective || entry.perfective));
      if (entry.imperfective && entry.perfective) {
        line.appendChild(el('span', '', ' / '));
        line.appendChild(ruWord(entry.perfective));
      }
    });
    return line;
  }

  // A single prefix is the same as no prefix, so no count is shown for it.
  function word(verb, withPrefixes, count, from) {
    var item = el('span', 'w');
    item.appendChild(ruWord(verb.lemma));
    // A word with no prefix or only one is a review: it needs no new prefix study.
    if (withPrefixes && verb.prefixes <= 1) item.appendChild(el('span', 'badge', text.review));
    // A split day with a single combination still shows "1 prefix" when the verb has more in total.
    var showCount = count > 1 || (count === 1 && verb.prefixes > 1);
    var note = withPrefixes ? (showCount ? text.prefixes(count) : null) : verb.gloss;
    if (note) item.appendChild(el('small', '', note));
    if (withPrefixes && count > 0 && verb.prefixList) item.appendChild(prefixLine(verb, from, count));
    if (verb.motion) item.appendChild(motionLine(verb));
    if (verb.imperfective || verb.perfective) item.appendChild(pairLine(verb));
    return item;
  }

  function stage(title, intro, days, firstDay, withPrefixes) {
    var block = el('section', 'stage');
    block.appendChild(el('h2', '', title));
    block.appendChild(el('p', '', intro));
    var list = el('ol', 'days');
    days.forEach(function (verbs, index) {
      var row = el('li');
      row.appendChild(el('span', 'day', text.day(firstDay + index)));
      var words = el('span', 'words');
      verbs.forEach(function (item) { words.appendChild(word(item.verb, withPrefixes, item.count, item.from)); });
      row.appendChild(words);
      list.appendChild(row);
    });
    block.appendChild(list);
    return block;
  }

  // The days a category takes: base days, prefix days, and the quiz day comes after them.
  function plan(category) {
    var verbs = category.verbs;
    var prefixed = verbs.filter(function (verb) { return verb.prefixes > 0; });
    var reviews = verbs.filter(function (verb) { return verb.prefixes === 0; });
    var baseDays = chunk(verbs, BASE_PER_DAY).map(function (group) {
      return group.map(function (verb) { return { verb: verb, count: null }; });
    });
    var prefixDays = addReviews(packPrefixes(prefixed, PREFIXES_PER_DAY), reviews);
    return { baseDays: baseDays, prefixDays: prefixDays, studyDays: baseDays.length + prefixDays.length };
  }

  // The exam card for one part. While the exams are switched off (see exam.js) it is shown but is not a link.
  function examCard(semester) {
    var examsOpen = window.RUKARTA_EXAMS_ENABLED === true;
    var exam = el(examsOpen ? 'a' : 'div', examsOpen ? 'cat cat--exam' : 'cat cat--exam cat--soon');
    if (examsOpen) exam.href = '#exam-' + (semester + 1);
    else exam.setAttribute('aria-disabled', 'true');
    exam.appendChild(el('span', 'cat__name', text.examTitle(semester + 1)));
    exam.appendChild(el('small', '', examsOpen ? text.examNote : text.examSoon));
    return exam;
  }

  // The "What you will learn" section under a week heading: one block per category in that week.
  // A category that runs on from an earlier week shows only its name, not the description again.
  function weekNote(weekCategories, described) {
    var notes = (window.RUKARTA_WEEK_NOTES && window.RUKARTA_WEEK_NOTES.categories) || {};
    var wrap = el('section', 'week-note');
    wrap.appendChild(el('p', 'week-note__title', text.whatLearn));
    weekCategories.forEach(function (category) {
      var note = notes[category.id];
      if (!note) return;
      var block = el('div', 'week-note__cat');
      if (described[category.id]) {
        var continued = el('h4', 'week-note__name');
        var continuedLink = el('a', '', category[language] + ' ' + text.continued);
        continuedLink.href = '#' + category.id;
        continued.appendChild(continuedLink);
        block.appendChild(continued);
        wrap.appendChild(block);
        return;
      }
      described[category.id] = true;
      var name = el('h4', 'week-note__name');
      var nameLink = el('a', '', category[language]);
      nameLink.href = '#' + category.id;
      name.appendChild(nameLink);
      block.appendChild(name);
      block.appendChild(el('p', 'week-note__useful', note[language].useful));
      block.appendChild(el('p', 'week-note__label', text.sentencesLabel));
      var list = el('ul', 'week-note__sentences');
      note.sentences.forEach(function (sentence) { list.appendChild(el('li', '', sentence)); });
      block.appendChild(list);
      wrap.appendChild(block);
    });
    return wrap;
  }

  // Week 0: the alphabet and grammar before Week 1. It is not part of the schedule, so it has no category buttons.
  function week0Section() {
    var section = el('div', 'semester');
    var head = el('div', 'week-head');
    head.appendChild(el('h3', 'semester__title', text.week(0)));
    var notes = window.RUKARTA_WEEK_NOTES && window.RUKARTA_WEEK_NOTES.week0;
    var note = notes && notes[language];
    // A button like a category's, linking to the Week 0 page.
    var cards = el('div', 'cats');
    if (note) {
      var card = el('a', 'cat');
      card.href = note.link;
      card.appendChild(el('span', 'cat__num', '0'));
      card.appendChild(el('span', 'cat__name', note.name));
      cards.appendChild(card);
    }
    head.appendChild(cards);
    section.appendChild(head);
    if (!note) return section;
    var wrap = el('section', 'week-note');
    wrap.appendChild(el('p', 'week-note__title', text.whatLearn));
    var block = el('div', 'week-note__cat');
    block.appendChild(el('h4', 'week-note__name', note.name));
    block.appendChild(el('p', 'week-note__useful', note.useful));
    wrap.appendChild(block);
    section.appendChild(wrap);
    return section;
  }

  // The day-by-day words for one week. Each row is a study day (base verbs or prefixes) or a quiz day.
  function weekDays(rows) {
    var list = el('ol', 'days');
    rows.forEach(function (row) {
      var item = el('li');
      item.appendChild(el('span', 'day', text.day(row.day)));
      var body = el('div');
      var kindName = row.kind === 'base' ? text.baseTitle : row.kind === 'prefix' ? text.prefixTitle : text.quizLabel;
      var catLine = el('p', 'week-day__cat');
      var catLink = el('a', '', row.category[language]);
      catLink.href = '#' + row.category.id;
      catLine.appendChild(catLink);
      catLine.appendChild(document.createTextNode(' \u00b7 ' + kindName));
      body.appendChild(catLine);
      if (row.kind === 'quiz') {
        body.appendChild(el('p', 'week-day__quiz', text.quizText));
      } else {
        var words = el('div', 'words');
        row.verbs.forEach(function (entry) { words.appendChild(word(entry.verb, row.withPrefixes, entry.count, entry.from)); });
        body.appendChild(words);
      }
      item.appendChild(body);
      list.appendChild(item);
    });
    return list;
  }

  // One list of weeks across both parts. A category takes its study days plus its quiz day,
  // and a week lists every category that has a day in it, so two can share a week.
  function renderCategories() {
    // Fewest base verbs first; the sort is stable, so equal sizes keep the app's order.
    var ordered = categories.slice().sort(function (a, b) {
      return a.verbs.length - b.verbs.length;
    });
    var timeline = [];
    var partEnds = [];
    // Every study day and quiz day in course order, so each week can list its own days.
    var dayRows = [];
    var day = 0;
    var start = 0;
    SEMESTER_SIZES.forEach(function (size) {
      var group = ordered.slice(start, start + size);
      group.forEach(function (category, offset) {
        var planned = plan(category);
        var length = planned.studyDays + 1;
        var first = day + 1;
        timeline.push({ category: category, number: start + offset + 1, first: first, last: day + length });
        planned.baseDays.forEach(function (verbs, index) {
          dayRows.push({ day: first + index, category: category, kind: 'base', verbs: verbs, withPrefixes: false });
        });
        planned.prefixDays.forEach(function (verbs, index) {
          dayRows.push({ day: first + planned.baseDays.length + index, category: category, kind: 'prefix', verbs: verbs, withPrefixes: true });
        });
        dayRows.push({ day: first + planned.studyDays, category: category, kind: 'quiz' });
        day += length;
      });
      partEnds.push(day);
      start += group.length;
    });
    var weekCount = Math.ceil(day / 7);
    var described = {};
    grid.appendChild(week0Section());
    for (var week = 1; week <= weekCount; week++) {
      var from = (week - 1) * 7 + 1;
      var to = week * 7;
      var section = el('div', 'semester');
      // The week's title and its category buttons share one row, so the buttons sit beside the week they start in.
      var head = el('div', 'week-head');
      head.appendChild(el('h3', 'semester__title', text.week(week)));
      var starting = timeline.filter(function (entry) { return entry.first >= from && entry.first <= to; });
      if (starting.length) {
        var cards = el('div', 'cats');
        starting.forEach(function (entry) {
          var card = el('a', 'cat');
          card.href = '#' + entry.category.id;
          card.appendChild(el('span', 'cat__num', String(entry.number)));
          card.appendChild(el('span', 'cat__name', entry.category[language]));
          cards.appendChild(card);
        });
        head.appendChild(cards);
      }
      section.appendChild(head);
      var weekCategories = timeline.filter(function (entry) { return !(entry.first > to || entry.last < from); });
      section.appendChild(weekNote(weekCategories.map(function (entry) { return entry.category; }), described));
      section.appendChild(weekDays(dayRows.filter(function (row) { return row.day >= from && row.day <= to; })));
      partEnds.forEach(function (end, semester) {
        if (end >= from && end <= to) section.appendChild(examCard(semester));
      });
      grid.appendChild(section);
    }
  }

  function renderCategory(category) {
    var days = plan(category);
    var baseDays = days.baseDays;
    var prefixDays = days.prefixDays;
    var studyDays = days.studyDays;
    var quizDay = studyDays + 1;
    heading.textContent = category[language];
    schedule.textContent = '';
    schedule.appendChild(stage(text.baseTitle, text.baseText, baseDays, 1, false));
    schedule.appendChild(stage(text.prefixTitle, text.prefixText(), prefixDays, baseDays.length + 1, true));
    var quiz = el('section', 'stage');
    // Placing & holding: one Day heading for both the app quiz and the typed recall exercise.
    quiz.appendChild(el('h2', '', category.id === 'placing'
      ? text.quizRecallTitle(quizDay)
      : text.quizTitle(quizDay)));
    quiz.appendChild(el('p', '', category.id === 'placing' ? text.placingQuizText : text.quizText));
    if (category.id === 'placing') {
      quiz.appendChild(el('hr', 'stage-divider'));
      quiz.appendChild(el('p', '', text.recallText));
      var start = el('a', 'btn btn--mint');
      start.href = '#placing-exam';
      start.textContent = text.recallStart;
      quiz.appendChild(start);
    }
    schedule.appendChild(quiz);
    document.title = text.title(category[language]);
  }

  // Restarts the fade-in on a view, so it plays each time the view is shown.
  function fadeIn(node) {
    node.classList.remove('is-in');
    void node.offsetWidth;
    node.classList.add('is-in');
  }

  function route() {
    var id = decodeURIComponent(window.location.hash.slice(1));
    // The exam pages (#exam-1, #exam-2) are drawn by exam.js, which shows and hides its own section.
    if (window.RUKARTA_EXAMS_ENABLED === true && /^exam-[12]$/.test(id)) {
      home.hidden = true;
      view.hidden = true;
      return;
    }
    // The placing recall exam (#placing-exam) is drawn by placing-exam.js.
    if (id === 'placing-exam') {
      home.hidden = true;
      view.hidden = true;
      return;
    }
    var category = categories.filter(function (item) { return item.id === id; })[0];
    home.hidden = !!category;
    view.hidden = !category;
    if (category) {
      renderCategory(category);
      fadeIn(view);
      heading.focus({ preventScroll: true });
    } else {
      document.title = text.home;
      fadeIn(home);
    }
    window.scrollTo(0, 0);
  }

  renderCategories();
  window.addEventListener('hashchange', route);
  route();
})();

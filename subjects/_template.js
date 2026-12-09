// How to add a subject:
// 1. Copy this file to subjects/<id>.js (id: letters and digits only, e.g. "bio101").
// 2. Fill it in. Text may use simple HTML: <b>, <i>, <sub>, <sup>.
//    In lessons, wrap key phrases in <b>…</b>: "Fill the gap" mode quizzes on them (needs 4+ per chapter).
// 3. Add <script src="subjects/<id>.js" charset="utf-8"></script> to index.html next to the others.
// Never rename an id or reorder chapters/questions once people study it: saved progress is keyed by position.
SUBJECTS.push({
  id: 'example',
  name: 'Subject name',
  course: 'Course code · textbook · chapters covered',
  units: [ // [label, tile colour]; chapters point at these by index in "u"
    ['Unit one', '#8fe3cf'],
    ['Unit two', '#ffc48a'],
  ],
  ch: [
    {
      t: 'Chapter title', s: 'Ab', u: 0, // s = 1–2 letter tile symbol
      L: ['Lesson point with a <b>key phrase</b>.', '…'],
      T: [['Term', 'Definition'], ['…', '…']], // flashcards, Type it, Match, True or false
      Q: [['Question?', 'Correct answer', 'Wrong 1', 'Wrong 2', 'Wrong 3', 'Why the answer is right.']],
    },
  ],
});

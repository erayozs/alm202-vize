# Topic modules — how to write one

Context: a Turkish university student (A2 German, Menschen A2.2 Lektion 13–17) has a midterm in 2 days.
The website is an endless question bank per grammar topic, with mistake tracking and mastery stats.
Question styles must resemble the Menschen **Arbeitsbuch** exercises, especially the end-of-unit **TEST** pages
(word-box gap fills, "Was ist richtig? Kreuzen Sie an.", "Schreiben Sie Sätze.", "Ergänzen Sie …", "Ordnen Sie zu.").
The exam is bulk fill-in-the-blank heavy. Do **not** reuse the book's own sentences (the student has already solved them) —
write new sentences, reusing the units' vocabulary and themes.

Reference implementation: `als-wenn.js`. Shared helpers: `../lib/de.js` (determiners, adjective endings, pronouns,
contractions, a clause engine `conj()/clause.*`, a small verb lexicon `V`) and `../lib/rng.js` (seeded rng passed into every generator).
**Do not edit shared files** (`lib/*`, `render.js`, other topics). If you need more verbs/helpers, define them inside your own module
(use `verb()` from de.js for new verbs). Run code with Node ≥ 20 (ES modules; `package.json` has `"type":"module"`).

Book material per unit (vocabulary, grammar notes, descriptions of every exercise format incl. the TEST pages) is in
`/Users/erayozsaray/.t3/projects/alm-202-vize/data/extract/L13.json … L17.json` (and `M5.json`). Read the parts relevant to your topic.

## Module shape
```js
export default {
  id: 'passiv',                 // kebab-case, equals the file name without .js
  unit: 'L14',
  title: 'Passiv Präsens',      // short, shown in lists
  short: 'werden + Partizip II …',   // one Turkish line
  explanation: `<p>…</p>`,      // Turkish HTML mini-lesson: rule, table(s) (class="tbl"), 4–8 German examples, typical mistakes.
  generators: [ { id: 'mc', label: 'Seçmeli', weight: 3, make(rng) { return question; } }, … ],
};
```
Write 4–6 generators per topic, covering different skills and formats (multiple choice, single gap, bulk word-box text,
sentence building, find-the-correct-sentence, transformation …). `weight` = relative frequency.

## Question schema (exactly these kinds)
All `instruction` strings in German, book style. `hint` (optional, small, Turkish/German) and `explain` (required) in Turkish HTML.
`explain` must be specific to the generated item: name the rule that applies here and why the right answer is right
(e.g. "Dativ, maskulin → *dem*; Partizip II: ge-…-t"). Keep it 1–3 sentences.

- **mc** – `{ kind:'mc', instruction, stem?, choices:[…], answer:<index>, explain }`
  `stem` may contain `___` for the blank. 3–4 distinct choices. Choices are HTML-safe strings.
- **gaps** – `{ kind:'gaps', instruction, segments:[ 'text ', {gap:true, answers:['wird'], width?}, ' text', … ], box?:[…], explain }`
  Text segments may contain `\n` for line breaks. `answers` = all accepted strings (comparison is case-insensitive and ignores
  surrounding whitespace / final punctuation). For **word-box** exercises ("Ergänzen Sie." with a box like the book),
  put the needed words in `box` (shuffled, optionally 1–2 distractors); each gap's `answers[0]` must be in the box.
  Bulk texts (4–6 gaps in a short coherent dialogue or text) are very valuable — the exam uses them.
- **order** – `{ kind:'order', instruction, stem?, tokens:[…], accept:[[…], …], answerText?, explain }`
  The user taps tokens to build the sentence. Tokens = sentence chunks **without punctuation**; write tokens in lowercase
  except nouns, names and formal *Sie* (the UI capitalises the first word). Multi-word chunks ("in der Küche") are fine as one token.
  `accept` lists **every** grammatically correct order (each must be a permutation of `tokens`). `answerText` = the nicely
  punctuated correct sentence(s) shown after answering.
- **match** – `{ kind:'match', instruction, left:[…], right:[…], pairs:[rightIndexForLeft0, …], explain }`
- **rf** – `{ kind:'rf', instruction, title, text, items:[{ s, ok:true|false, why }], tr, explain }`: reading text + statements (richtig / falsch).
- Any kind may carry `tr`: a Turkish translation of the whole question, shown instead of the per-sentence translations.
- Longer gap texts: write them as one string and use `../lib/cloze.js` (see `final-texte.js`).

## Quality bar
- German must be 100 % correct (articles, endings, word order, plural, Perfekt auxiliary) and sentences must make sense.
  Restrict random combinations with semantic categories so nothing absurd is produced.
- Distractors must be plausible typical learner errors, never accidentally correct.
- Variety: each generator should produce ≥ 150 unique questions out of 400 (the checker reports this).
- Validate: `cd /Users/erayozsaray/.t3/projects/alm-202-vize && node tools/check_topics.mjs <id> --samples 8`
  must end with "all good". Then actually read ≥ 40 samples across generators and fix anything unnatural or wrong.

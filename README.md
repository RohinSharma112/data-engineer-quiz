# Data Engineering Quiz Hub

Open `index.html` in a browser. There is nothing to install.

## Folders

| Path | What is in it |
|---|---|
| `data/subjects/` | One file per subject: topics, study links, questions, hands-on labs |
| `data/sample-db.js` | Sample tables used by the SQL labs |
| `css/` | Styles, split by screen |
| `js/core/` | Helpers, subject registry, saved progress |
| `js/ui/` | Top bar, dialogs, animations, reusable snippets |
| `js/questions/` | One file per question type |
| `js/views/` | Home, history, subject panel, quiz, results, celebration |
| `archive/` | The earlier single-subject pages and the original files |

## Players and history

A name is asked for when none is set: on opening the page, or when starting a quiz if it was
skipped. It is then remembered. Each attempt is saved under that name, tagged with
practice or test, question types, difficulty and topics. Scores and mastery are per person,
and the 👤 button at the top switches person. Delete buttons appear only on your own attempts.

History is stored in this browser only (`localStorage`), so people share it only when they use
the same browser on the same computer. Names have no password: anyone can switch to any name.

## Adding questions

Edit the subject's file in `data/subjects/`.

Multiple choice (the first option is the correct one; options are shuffled when shown):

```js
Q('topicId',1,"Question?",null,
 ["Correct","Wrong","Wrong","Wrong"],
 "Explanation.");
```

Hands-on questions go in the `HANDS` array, using `SQLQ`, `BLANK`, `ORDER` or `BUG`
(defined in `js/core/registry.js`).

Difficulty is 1 (easy) to 3 (hard).

## Notes

- Scripts load in the order listed in `index.html`. Add a new file there.
- When you change any file in `css/`, `js/` or `data/`, raise the `?v=` number on every link in
  `index.html`, so browsers do not keep using their saved copy.
- SQL labs download SQLite (sql.js) from cdnjs on first use, so they need internet.

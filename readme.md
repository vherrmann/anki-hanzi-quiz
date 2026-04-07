# Building

```bash
npm run build
```

# Usage

Use this by adding the following to your card templates
```html
<div id="example"></div>
<script type="module" src="./anki-hanzi-quiz.js"></script>
<style type="module" src="./anki-hanzi-quiz.css"></style>
<script type="importmap">
{
  "imports": {
    "AnkiHanziQuiz": "./anki-hanzi-quiz.js",
  }
}
</script>
<script type="module">
import * as AnkiHanziQuiz from "AnkiHanziQuiz";
const exampleEl = document.getElementById("example");
const quizSize = 300;
const chinese = "2號線";
exampleEl?.appendChild(
  await AnkiHanziQuiz.createQuizzesString({
    quizSize,
    chinese,
  }),
);
</script>
```
and moving the files in `dist` to your media folder.
To prevent the files getting removed when checking media for unused files, you might want to add underscores to the files, see also [the documentation](https://docs.ankiweb.net/media.html#checking-media).

See also `index.html` and `src/example.ts` for how to use it outside of Anki.

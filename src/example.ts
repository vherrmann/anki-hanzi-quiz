import { createQuizzesString } from "../lib/quiz";

const exampleEl = document.getElementById("example");
const quizSize = 300;
const chinese = "2號線";
exampleEl?.appendChild(
  await createQuizzesString({
    quizSize,
    chinese,
  }),
);

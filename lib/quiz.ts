import HanziWriter, {
  type HanziWriterOptions,
  type QuizOptions,
} from "hanzi-writer";
import { createButton, hanziCharExistsP, removeFadeOut } from "./utils";
import "./style.css";

export async function createQuizCharacter({
  quizSize,
  char,
  extraWriterOptions = {},
  extraQuizOptions = {},
  onComplete,
  onUncomplete,
}: {
  quizSize: number;
  char: string;
  extraWriterOptions?: Partial<HanziWriterOptions>;
  extraQuizOptions?: Partial<QuizOptions>;
  onComplete?: () => void;
  onUncomplete?: () => void;
}) {
  const charTargetQuiz = document.createElement("div");
  charTargetQuiz.style.display = "flex";
  charTargetQuiz.style.justifyContent = "center";
  charTargetQuiz.style.alignItems = "center";
  charTargetQuiz.style.flexDirection = "column";

  const charTargetQuizCanvas = document.createElement("div");
  charTargetQuizCanvas.style.height = `${quizSize}px`;
  charTargetQuizCanvas.style.width = `${quizSize}px`;

  const charTargetQuizBG = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg",
  );
  const charTargetShutter = document.createElement("div");
  const charTargetQuizTrace = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg",
  );

  charTargetQuizTrace.style.position = "absolute";
  charTargetQuizTrace.style.height = `${quizSize}px`;
  charTargetQuizTrace.style.width = `${quizSize}px`;
  charTargetQuizTrace.style.pointerEvents = "none";
  charTargetQuizCanvas.appendChild(charTargetQuizTrace);

  charTargetShutter.style.position = "absolute";
  charTargetShutter.style.height = `${quizSize}px`;
  charTargetShutter.style.width = `${quizSize}px`;
  charTargetShutter.style.display = "none";
  charTargetShutter.style.zIndex = "99999";
  charTargetQuizCanvas.appendChild(charTargetShutter);

  charTargetQuizBG.style.position = "absolute";
  charTargetQuizBG.style.zIndex = "-1";
  charTargetQuizBG.setAttribute("width", quizSize.toString());
  charTargetQuizBG.setAttribute("height", quizSize.toString());
  const halfHSize = quizSize / 2;
  charTargetQuizBG.innerHTML = `
        <line x1="0"            y1="0"
              x2="${quizSize}"  y2="${quizSize}"  stroke="#DDD" />
        <line x1="${quizSize}"  y1="0"
              x2="0"            y2="${quizSize}"  stroke="#DDD" />
        <line x1="${halfHSize}" y1="0"
              x2="${halfHSize}" y2="${quizSize}"  stroke="#DDD" />
        <line x1="0"            y1="${halfHSize}"
              x2="${quizSize}"  y2="${halfHSize}" stroke="#DDD" />
        `;
  charTargetQuizCanvas.appendChild(charTargetQuizBG);

  onUncomplete && onUncomplete();
  let paths: SVGPathElement[] = [];
  const setQuizRunning = (isRunning: boolean) => {
    if (isRunning) {
      skipNextBtn.removeAttribute("disabled");
      charTargetShutter.style.display = "none";
    } else {
      skipNextBtn.setAttribute("disabled", "disabled");
      charTargetShutter.style.display = "block";
    }
  };
  const removePaths = () => {
    paths.forEach((path, _i, _arr) => removeFadeOut(path, 400));
    paths = [];
  };

  const writerQuiz = HanziWriter.create(charTargetQuizCanvas, char, {
    width: quizSize,
    height: quizSize,
    padding: 5,
    showCharacter: false,
    radicalColor: "#168F16", // green
    showOutline: false,
    strokeColor: "#555",
    ...extraWriterOptions,
  });

  const startQuiz = (options = {}) => {
    setQuizRunning(true);
    writerQuiz.quiz({
      leniency: 1,
      averageDistanceThreshold: 250,
      onComplete: (_) => {
        onComplete && onComplete();
        setQuizRunning(false);
      },
      onCorrectStroke: (data) => {
        let path = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "path",
        );
        path.setAttributeNS(null, "d", data.drawnPath.pathString);
        // style the character paths
        path.style.stroke = "#C3C";
        path.style.strokeWidth = "6";
        path.style.strokeOpacity = "0.7";
        path.style.fillOpacity = "0"; // remove filling
        paths.push(path);
        charTargetQuizTrace.appendChild(path);
      },
      ...options,
      ...extraQuizOptions,
    });
  };

  // Buttons
  const charTargetQuizButtons = document.createElement("div");
  charTargetQuizButtons.style.width = "100%";
  const restartQuizBtn = createButton({
    id: "restartQuizBtn",
    body: "↺",
    tooltip: "Restart quiz",
    onClick: () => {
      onUncomplete && onUncomplete();
      removePaths();
      startQuiz();
    },
  });
  const animateAllBtn = createButton({
    id: "animateAllBtn",
    body: "▶",
    tooltip: "Animate strokes",
    onClick: () => {
      setQuizRunning(false);
      removePaths();
      writerQuiz.animateCharacter({
        onComplete: (_) => {
          onComplete && onComplete();
        },
      });
    },
  });
  const skipNextBtn = createButton({
    id: "skipNextBtn",
    body: "›",
    tooltip: "Show next stroke",
    onClick: () => writerQuiz.skipQuizStroke(),
  });
  const skipAllBtn = createButton({
    id: "skipAllBtn",
    body: "⏭",
    tooltip: "Show character",
    onClick: () => {
      setQuizRunning(false);
      writerQuiz.showCharacter();
      onComplete && onComplete();
    },
  });
  const openDicBtn = createButton({
    id: "openDicBtn",
    body: "📕",
    tooltip: "Open dictionary",
    onClick: () => window.open("https://hanzicraft.com/character/" + char),
  });
  charTargetQuizButtons.appendChild(restartQuizBtn);
  charTargetQuizButtons.appendChild(animateAllBtn);
  charTargetQuizButtons.appendChild(skipNextBtn);
  charTargetQuizButtons.appendChild(skipAllBtn);
  charTargetQuizButtons.appendChild(openDicBtn);
  charTargetQuiz.appendChild(charTargetQuizCanvas);
  charTargetQuiz.appendChild(charTargetQuizButtons);
  startQuiz();

  return charTargetQuiz;
}

export async function createQuizzesString({
  quizSize,
  chinese,
  extraWriterOptions = {},
  extraQuizOptions = {},
  onComplete,
  onUncomplete,
}: {
  quizSize: number;
  chinese: string;
  extraWriterOptions?: Partial<HanziWriterOptions>;
  extraQuizOptions?: Partial<QuizOptions>;
  onComplete?: (c: string) => void;
  onUncomplete?: (c: string) => void;
}) {
  const charsTargetQuiz = document.createElement("div");
  charsTargetQuiz.style.display = "flex";
  charsTargetQuiz.style.justifyContent = "center";
  charsTargetQuiz.style.alignItems = "center";
  charsTargetQuiz.style.flexDirection = "column";

  for (const char of chinese) {
    const existsp = await hanziCharExistsP(
      char,
      extraWriterOptions?.charDataLoader,
    );
    if (existsp) {
      const charTargetQuiz = await createQuizCharacter({
        quizSize,
        char,
        extraWriterOptions,
        extraQuizOptions,
        onComplete: () => onComplete && onComplete(char),
        onUncomplete: () => onUncomplete && onUncomplete(char),
      });
      charsTargetQuiz.appendChild(charTargetQuiz);
    } else {
      const charView = document.createElement("div");
      charView.innerHTML = char;
      charView.style.fontSize = `${quizSize}px`;
      charsTargetQuiz.appendChild(charView);
    }
  }
  return charsTargetQuiz;
}

const screens = {
  home: document.getElementById("homeScreen"),
  range: document.getElementById("rangeScreen"),
  quiz: document.getElementById("quizScreen"),
  result: document.getElementById("resultScreen")
};

const modeNames = {
  1: "ADDITION",
  2: "SUBTRAKTION",
  3: "MULTIPLIKATION",
  4: "DIVISION",
  5: "KLEINES EINMALEINS",
  6: "GROSSES EINMALEINS"
};

let trainer = null;
let selectedMode = 1;
let selectedRange = 10;
let questionNumber = 1;
let answered = false;
let lastStats = { aufgaben: 0, richtige: 0, falsche: 0 };

function showScreen(name) {
  Object.values(screens).forEach(screen => screen.classList.add("hidden"));
  screens[name].classList.remove("hidden");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  window.setTimeout(() => toast.classList.add("hidden"), 3200);
}

function startRound(range = 10) {
  if (!trainer) {
    showToast("Der Mathe-Trainer wird noch geladen. Bitte kurz warten.");
    return;
  }
  selectedRange = range;
  questionNumber = 1;
  answered = false;
  trainer.startSession(selectedMode, selectedRange);
  document.getElementById("quizModeLabel").textContent = modeNames[selectedMode];
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const question = JSON.parse(trainer.neueAufgabe());
  document.getElementById("equation").innerHTML =
    `${question.zahl1} ${question.zeichen} ${question.zahl2} <span>=</span> ?`;
  document.getElementById("questionCounter").textContent = `AUFGABE ${questionNumber} VON 10`;
  document.getElementById("scoreLabel").textContent = `${question.richtige} PUNKTE`;
  document.getElementById("progressFill").style.width = `${(questionNumber - 1) * 10}%`;

  const input = document.getElementById("answerInput");
  input.value = "";
  input.disabled = false;
  input.focus();

  document.getElementById("feedback").className = "feedback hidden";
  document.getElementById("nextButton").classList.add("hidden");
  document.getElementById("checkButton").disabled = false;
  answered = false;
}

function finishRound() {
  lastStats = JSON.parse(trainer.auswertung());
  const percent = lastStats.aufgaben
    ? Math.round((lastStats.richtige / lastStats.aufgaben) * 100)
    : 0;

  document.getElementById("finalScore").textContent = `${lastStats.richtige}/10`;
  document.getElementById("finalCorrect").textContent = lastStats.richtige;
  document.getElementById("finalWrong").textContent = lastStats.falsche;
  document.getElementById("finalPercent").textContent = `${percent}%`;
  showScreen("result");
}

document.querySelectorAll(".mode-card").forEach(button => {
  button.addEventListener("click", () => {
    selectedMode = Number(button.dataset.mode);
    if (selectedMode <= 4) {
      document.getElementById("rangeSubtitle").textContent =
        `Wähle den Ergebnisbereich für ${modeNames[selectedMode].toLowerCase()}.`;
      showScreen("range");
    } else {
      startRound(selectedMode === 5 ? 10 : 100);
    }
  });
});

document.querySelectorAll(".range-card").forEach(button => {
  button.addEventListener("click", () => startRound(Number(button.dataset.range)));
});

document.getElementById("answerForm").addEventListener("submit", event => {
  event.preventDefault();
  if (answered) return;

  const input = document.getElementById("answerInput");
  if (input.value.trim() === "") {
    input.focus();
    return;
  }

  const answer = Number(input.value);
  if (!Number.isSafeInteger(answer)) {
    showToast("Bitte gib eine ganze Zahl ein.");
    return;
  }

  const result = JSON.parse(trainer.pruefeAntwort(answer));
  const feedback = document.getElementById("feedback");
  feedback.classList.remove("hidden", "correct", "wrong");

  if (result.korrekt) {
    feedback.textContent = "Richtig! Sehr gut – weiter so!";
    feedback.classList.add("correct");
  } else {
    feedback.textContent = `Leider nicht richtig. Die richtige Lösung ist ${result.loesung}.`;
    feedback.classList.add("wrong");
  }

  answered = true;
  input.disabled = true;
  document.getElementById("checkButton").disabled = true;
  document.getElementById("scoreLabel").textContent = `${result.richtige} PUNKTE`;
  document.getElementById("progressFill").style.width = `${questionNumber * 10}%`;

  const nextButton = document.getElementById("nextButton");
  nextButton.textContent = questionNumber === 10 ? "Auswertung ansehen →" : "Nächste Aufgabe →";
  nextButton.classList.remove("hidden");
});

document.getElementById("nextButton").addEventListener("click", () => {
  if (questionNumber >= 10) {
    finishRound();
  } else {
    questionNumber++;
    renderQuestion();
  }
});

function goHome() {
  showScreen("home");
}

document.getElementById("backToHome").addEventListener("click", goHome);
document.getElementById("quitQuiz").addEventListener("click", goHome);
document.getElementById("resultHomeButton").addEventListener("click", goHome);
document.getElementById("brandHome").addEventListener("click", event => {
  event.preventDefault();
  goHome();
});
document.getElementById("againButton").addEventListener("click", () => {
  startRound(selectedRange);
});

if (typeof createMatheTrainerModule === "function") {
  createMatheTrainerModule()
    .then(module => {
      trainer = module;
    })
    .catch(error => {
      console.error(error);
      showToast("C++-Modul konnte nicht geladen werden. Bitte die Build-Anleitung beachten.");
    });
} else {
  showToast("C++-Modul fehlt noch. Bitte zuerst calculator.cpp kompilieren.");
}

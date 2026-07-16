//DOMS

const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const startButton = document.querySelector("#start-btn");
const question = document.querySelector("#question");
const optionsContainer = document.querySelector("#options-container");
const currentQuestionSpan = document.querySelector("#current-question");
const totalQuestions = document.querySelector("#total-questions");
const score = document.querySelector("#score");
const finalScore = document.querySelector("#final-score");
const maxScore = document.querySelector("#max-score");
const resultText = document.querySelector("#result-txt");
const restartButton = document.querySelector("#restart-btn");
const progressBar = document.querySelector("#progress");

const questions = [
  {
    question: "What is the capital of France?",
    options: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    options: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    options: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    options: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

// initial variables
let currentQuestionIndex = 0;
let userScore = 0;
let optionDisabled = false;

totalQuestions.textContent = questions.length;
maxScore.textContent = questions.length;

// Event Listeners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  userScore = 0;
  optionDisabled = false;
  score.textContent = userScore;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  //   console.log(currentQuestion);
  optionDisabled = false;

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / questions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  question.textContent = currentQuestion.question;

  optionsContainer.innerHTML = "";

  currentQuestion.options.forEach((element) => {
    const button = document.createElement("button");
    button.textContent = element.text;
    button.classList.add("option-button");

    button.dataset.correct = element.correct;

    button.addEventListener("click", selectAnswer);
    optionsContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  if (optionDisabled) return;

  optionDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  Array.from(optionsContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    userScore++;
    score.textContent = userScore;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 500);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScore.textContent = userScore;

  progressPercent = (userScore / maxScore.textContent) * 100;

  if (progressPercent === 100) {
    resultText.textContent = "Perfect! You're a genius!";
  } else if (progressPercent >= 80) {
    resultText.textContent = "Great job! You know your stuff!";
  } else if (progressPercent >= 60) {
    resultText.textContent = "Good effort! Keep learning!";
  } else if (progressPercent >= 40) {
    resultText.textContent = "Not bad! Try again to improve!";
  } else {
    resultText.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
}

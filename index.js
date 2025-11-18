// Questions (same as your original list)
const myQuestions = [
  { question: "Q1. Are you responsible in your studies ? ", a: "YES", b: "NO", ans: "ans1" },
  { question: "Q2. Is your book time more than screentime ?", a: "YES", b: "NO", ans: "ans1" },
  { question: "Q3. Are you having 30 minutes of dedicated physical activity per day ?", a: "YES", b: "NO", ans: "ans1" },
  { question: "Q4. Are you eating healthy food for 5 or more days in a week ?", a: "YES", b: "NO", ans: "ans1" },
  { question: "Q5. Did you stay with and help grandparents for more than 15years in your first 20 years of life ?", a: "YES", b: "NO", ans: "ans1" },
  { question: "Q6. Are you keeping 1 hour per day towards your career goal or skill ?", a: "YES", b: "NO", ans: "ans1" },
  { question: "Q7. Are you keeping 4 hours per week to fulfill your passion ?", a: "YES", b: "NO", ans: "ans1" },
  { question: "Q8. Are you spending 3 hours per week for any creative or art work ?", a: "YES", b: "NO", ans: "ans1" },
  { question: "Q9. Are you spending 2 hours per week to develop leadership skills ?", a: "YES", b: "NO", ans: "ans1" },
  { question: "Q10. Are you spending 2 hours per week for any service activity or spending with nature ?", a: "YES", b: "NO", ans: "ans1" }
];

const resultFinal = [{
  1: "You are receiving right education and on precise track.",
  2: "You are managing well but needs an improvement.",
  3: "You need to recover a lot.",
  4: "There is something wrong and needs a big Correction."
}];

// DOM elements
const questionEl = document.querySelector(".que");
const option1El = document.querySelector("#option1");
const option2El = document.querySelector("#option2");
const submitBtn = document.querySelector("#submit");
const answers = document.querySelectorAll(".answer");
const scoreBlock = document.querySelector(".score");
const questionBlock = document.querySelector(".card");
const warningEl = document.querySelector(".warning");
const retryBtn = document.querySelector("#retryBtn");
const resetHome = document.querySelector("#resetHome");

let questionCount = 0;
let score = 0;

// Load a question onto the page
function loadQuestion() {
  const q = myQuestions[questionCount];
  questionEl.innerText = q.question;
  option1El.innerText = q.a;
  option2El.innerText = q.b;

  // Clear any selected radio and hide warning
  answers.forEach(a => a.checked = false);
  warningEl.style.display = "none";
}

// Return selected radio id (or null)
function getSelectedAnswerId() {
  let selectedId = null;
  answers.forEach(answerEl => {
    if (answerEl.checked) selectedId = answerEl.id;
  });
  return selectedId;
}

// Handle submit
submitBtn.addEventListener("click", () => {
  const selected = getSelectedAnswerId();
  if (!selected) {
    // show warning if nothing selected
    warningEl.style.display = "block";
    return;
  }

  // hide warning
  warningEl.style.display = "none";

  // check answer
  if (selected === myQuestions[questionCount].ans) {
    score++;
  }

  // move to next question or finish
  questionCount++;
  if (questionCount < myQuestions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

// Show results
function showResult() {
  questionBlock.style.display = "none";
  scoreBlock.style.display = "flex";

  const scoreH1 = document.querySelector(".score h1");
  const scoreH4 = document.querySelector(".score h4");

  scoreH1.innerText = score;

  if (score >= 8) {
    scoreH4.innerText = resultFinal[0][1];
    scoreH1.style.color = "green";
  } else if (score >= 5 && score < 8) {
    scoreH4.innerText = resultFinal[0][2];
    scoreH1.style.color = "orange";
  } else if (score >= 3 && score < 5) {
    scoreH4.innerText = resultFinal[0][3];
    scoreH1.style.color = "blue";
  } else {
    scoreH4.innerText = resultFinal[0][4];
    scoreH1.style.color = "red";
  }
}

// Retry / Reset quiz
function retry() {
  questionBlock.style.display = "block";
  scoreBlock.style.display = "none";
  questionCount = 0;
  score = 0;
  loadQuestion();
}

// hook retry button + reset link to same logic
retryBtn.addEventListener("click", retry);
resetHome.addEventListener("click", retry);

// init
loadQuestion();

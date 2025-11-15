const quizBox = document.getElementById("quiz-box");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const themeToggle = document.getElementById("theme-toggle");
const progressBar = document.getElementById("progress-bar");

let currentQuestion = 0;
let score = 0;

const quizData = [
  { type: "single", question: "Which language is primarily used for Android development?", options: ["Python", "Java", "Swift", "C#"], answer: "Java" },
  { type: "multi", question: "Which of these are frontend technologies?", options: ["HTML", "CSS", "Flask", "JavaScript"], answer: ["HTML", "CSS", "JavaScript"] },
  { type: "text", question: "Fill in the blank: CSS stands for ______.", answer: "Cascading Style Sheets" },
  { type: "single", question: "What does API stand for?", options: ["Application Programming Interface", "Advanced Program Integration", "Automated Process Input", "Applied Protocol Interface"], answer: "Application Programming Interface" },
  { type: "multi", question: "Which of these are backend frameworks?", options: ["Flask", "Django", "React", "Express"], answer: ["Flask", "Django", "Express"] },
  { type: "text", question: "Fill in the blank: Git is a ______ control system.", answer: "version" },
  { type: "single", question: "Which HTML tag is used to create a hyperlink?", options: ["link", "a", "href", "url"], answer: "<a>" },
  { type: "multi", question: "Which of these are cloud platforms?", options: ["AWS", "Azure", "Firebase", "GitHub"], answer: ["AWS", "Azure", "Firebase"] },
  { type: "text", question: "Fill in the blank: JavaScript is a ______-side scripting language.", answer: "client" },
  { type: "single", question: "Which of these is a NoSQL database?", options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"], answer: "MongoDB" }
];

function loadQuestion() {
  quizBox.innerHTML = "";
  resultBox.textContent = "";
  nextBtn.style.display = "none";

  const q = quizData[currentQuestion];
  const wrapper = document.createElement("div");
  wrapper.className = "question";

  const title = document.createElement("p");
  title.textContent = q.question;
  wrapper.appendChild(title);

  if (q.type === "single") {
    q.options.forEach(opt => {
      const label = document.createElement("label");
      label.innerHTML = `<input type="radio" name="answer" value="${opt}"> ${opt}`;
      wrapper.appendChild(label);
      wrapper.appendChild(document.createElement("br"));
    });
  } else if (q.type === "multi") {
    q.options.forEach(opt => {
      const label = document.createElement("label");
      label.innerHTML = `<input type="checkbox" name="answer" value="${opt}"> ${opt}`;
      wrapper.appendChild(label);
      wrapper.appendChild(document.createElement("br"));
    });
  } else if (q.type === "text") {
    const input = document.createElement("input");
    input.type = "text";
    input.name = "answer";
    input.placeholder = "Type your answer";
    wrapper.appendChild(input);
  }

  quizBox.appendChild(wrapper);
  updateProgress();
}

function checkAnswer() {
  const q = quizData[currentQuestion];
  let userAnswer;

  if (q.type === "single") {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) return alert("Please select an answer.");
    userAnswer = selected.value;
    if (userAnswer === q.answer) score++;
  } else if (q.type === "multi") {
    const selected = Array.from(document.querySelectorAll('input[name="answer"]:checked')).map(el => el.value);
    if (selected.length === 0) return alert("Please select at least one option.");
    if (arraysEqual(selected.sort(), q.answer.sort())) score++;
  } else if (q.type === "text") {
    const input = document.querySelector('input[name="answer"]');
    if (!input.value.trim()) return alert("Please enter your answer.");
    if (input.value.trim().toLowerCase() === q.answer.toLowerCase()) score++;
  }

  submitBtn.style.display = "none";
  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
    submitBtn.style.display = "inline-block";
  } else {
    quizBox.innerHTML = "";
    nextBtn.style.display = "none";
    resultBox.textContent = `Your score: ${score} / ${quizData.length}`;
  }
}

function arraysEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function updateProgress() {
  if (progressBar) {
    const percent = ((currentQuestion + 1) / quizData.length) * 100;
    progressBar.style.width = `${percent}%`;
  }
}

submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

loadQuestion();

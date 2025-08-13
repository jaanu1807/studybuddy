// ================= SWITCH BETWEEN SECTIONS =================
function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ================= PLANNER FEATURE =================
function generatePlan() {
  let examDate = new Date(document.getElementById("examDate").value);
  let topics = document.getElementById("topics").value.split(",");
  let daysLeft = Math.ceil((examDate - new Date()) / (1000 * 60 * 60 * 24));
  let planOutput = document.getElementById("planOutput");

  if (daysLeft <= 0 || topics.length === 0) {
    planOutput.innerHTML = "Please enter valid date and topics.";
    return;
  }

  let topicsPerDay = Math.ceil(topics.length / daysLeft);
  let planHTML = "<h3>Your Study Plan:</h3><ul>";
  let dayCount = 1;

  for (let i = 0; i < topics.length; i += topicsPerDay) {
    planHTML += `<li>Day ${dayCount}: ${topics.slice(i, i + topicsPerDay).join(", ")}</li>`;
    dayCount++;
  }

  planHTML += "</ul>";
  planOutput.innerHTML = planHTML;
}

// ================= QUIZ GENERATOR FEATURE WITH MARKS =================
let currentQuiz = [];

function generateQuiz() {
  let text = document.getElementById("quizText").value;
  let sentences = text.split(".").filter(s => s.trim().length > 0);
  let quizOutput = document.getElementById("quizOutput");
  quizOutput.innerHTML = "<h3>Quiz:</h3>";
  currentQuiz = [];

  sentences.forEach((sentence, index) => {
    let words = sentence.trim().split(" ");
    if (words.length > 3) {
      let correctWord = words[Math.floor(Math.random() * words.length)];
      let blankSentence = sentence.replace(correctWord, "_____");

      let allWords = text.replace(/[.,]/g, "").split(" ").filter(w => w.length > 2);
      let options = [correctWord];
      while (options.length < 4) {
        let randWord = allWords[Math.floor(Math.random() * allWords.length)];
        if (!options.includes(randWord)) options.push(randWord);
      }
      options.sort(() => 0.5 - Math.random());

      currentQuiz.push({ question: blankSentence, correct: correctWord, options });

      quizOutput.innerHTML += `
        <p><strong>Q${index + 1}:</strong> ${blankSentence}</p>
        ${options.map(opt => `
          <label>
            <input type="radio" name="q${index}" value="${opt}"> ${opt}
          </label><br>
        `).join("")}
        <hr>
      `;
    }
  });

  quizOutput.innerHTML += `<button onclick="checkAnswers()">Submit Quiz</button>`;
}

function checkAnswers() {
  let score = 0;
  currentQuiz.forEach((q, i) => {
    let selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && selected.value === q.correct) {
      score++;
    }
  });
  alert(`You scored ${score} / ${currentQuiz.length}`);
}

// ================= POMODORO TIMER WITH SOUND =================
// ================= POMODORO TIMER WITH SOUND =================
let timer;
let timeLeft = 25 * 60;
const timerDisplay = document.getElementById("timerDisplay");
const pomodoroSound = new Audio("rain.mp3"); // must be in same folder

// Allow sound by playing it once on any click
function enableSound() {
  pomodoroSound.play().then(() => {
    pomodoroSound.pause();
    pomodoroSound.currentTime = 0;
    console.log("Sound enabled ✅");
  }).catch(err => console.log("Sound blocked ❌", err));
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timer);
      timerDisplay.textContent = "00:00";
      pomodoroSound.play().catch(err => console.log("Sound failed:", err));
      alert("Time's up! Take a short break ☕");
    } else {
      timeLeft--;
      const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
      const seconds = String(timeLeft % 60).padStart(2, "0");
      timerDisplay.textContent = `${minutes}:${seconds}`;
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  timeLeft = 25 * 60;
  timerDisplay.textContent = "25:00";
}

function testSound() {
  pomodoroSound.play().catch(err => {
    alert("Please click 'Enable Sound' first.");
  });
}

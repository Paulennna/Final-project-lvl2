document.addEventListener("DOMContentLoaded", () => {

    const startScreen = document.getElementById("start-screen");
    const questionScreen = document.getElementById("question-screen");
    const resultScreen = document.getElementById("result-screen");
    const startBtn = document.getElementById("start-btn");
    const restartBtn = document.getElementById("restart-btn");
    const questionText = document.getElementById("question-text");
    const answersDiv = document.getElementById("answers");
    const timerDisplay = document.getElementById("timer");
    const finalScoreEl = document.getElementById("final-score");
    const resultMsgEl = document.getElementById("result-message");

      const questions = [
    {
      question: "Which keyword creates a block-scoped variable you can reassign?",
      answers: ["let", "const", "var", "I don't know 🙃"],
      correct: 0
    },
    {
      question: "Which one is the strict operator?",
      answers: ["=", "==", "===", "()"],
      correct: 2
    },
    {
      question: "Which symbol is used for comments in JavaScript?",
      answers: ["/* Comment */", "// Comment", "<!-- Comment -->", "# Comment"],
      correct: 1
    }
  ];

    let currentIndex = 0;
    let score = 0;
    let timeLeft = 10;
    let timerId;

    startBtn.addEventListener("click", startGame);
    restartBtn.addEventListener("click", startGame);

    function startGame() {
        currentIndex = 0;
        score = 0;
        swapScreen(startScreen, questionScreen);
        showQuestion();
    }
    
    function showQuestion() {
        answersDiv.innerHTML = "";
        const currentQuestion = questions[currentIndex];
        questionText.textContent = currentQuestion.question;
        currentQuestion.answers.forEach((answer, index) => {
       const btn =  document.createElement("button");
        btn.textContent = answer;
        btn.classList.add("answer-btn");
        btn.dataset.index = index;
        btn.addEventListener("click", handleAnswer);
        answersDiv.appendChild(btn);
        });
        resetTimer();
    }

    function handleAnswer(event) {
        clearInterval(timerId);
        const selectedIndex = Number(event.target.dataset.index);

        const buttons = answersDiv.querySelectorAll("button");
        buttons.forEach((btn, index) => {
            if (index === questions[currentIndex].correct) {
                btn.classList.add("correct");
            } else if (index === selectedIndex) {
                btn.classList.add("wrong");
            }
            btn.disabled = true;
        });
        if (selectedIndex === questions[currentIndex].correct) {
            score++;
        }
        currentIndex++;
        setTimeout(() => {
            if (currentIndex < questions.length) {
                showQuestion();
            }else{
                showResults();
        }
    }, 1000);
    }
    function showResults() {
    swapScreen(questionScreen, resultScreen);
    finalScoreEl.textContent = `You scored ${score} out of ${questions.length}!`;

    if (score === questions.length) {
        resultMsgEl.textContent = "✨ Supreme Wizard of JavaScript! ✨";
    } else if (score >= questions.length / 2) {
        resultMsgEl.textContent = "🧙 Apprentice Mage Keep Practicing!";
    } else {
        resultMsgEl.textContent = "💀 Novice Study the ancient scrolls again!";
    }
    }
    function resetTimer() {
    timeLeft = 10;
    timerDisplay.textContent = `⏳ ${timeLeft}s`;

    clearInterval(timerId); // prevent multiple timers

    timerId = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `⏳ ${timeLeft}s`;

        if (timeLeft <= 0) {
        clearInterval(timerId);
        // Simulate no answer selected
        handleAnswer({ target: { dataset: { index: -1 } } });
        }
    }, 1000);
    }

    function swapScreen(hideEl, showEl) {
    const allScreens = document.querySelectorAll(".screen");
    allScreens.forEach(screen => screen.classList.add("hidden"));

    showEl.classList.remove("hidden");
    }
});

const questions = [
    {
        question: "Which language is used to structure web pages?",
        answers: [
            { text: "CSS", correct: false },
            { text: "HTML", correct: true },
            { text: "Python", correct: false },
            { text: "Java", correct: false }
        ]
    },
    {
        question: "Which language is used to style web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "C++", correct: false },
            { text: "CSS", correct: true },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: [
            { text: "let", correct: true },
            { text: "print", correct: false },
            { text: "echo", correct: false },
            { text: "define", correct: false }
        ]
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            { text: "<p>", correct: false },
            { text: "<img>", correct: false },
            { text: "<a>", correct: true },
            { text: "<h1>", correct: false }
        ]
    },
    {
        question: "Which method selects an HTML element by its ID?",
        answers: [
            { text: "getElementById()", correct: true },
            { text: "getElementsByClass()", correct: false },
            { text: "queryAll()", correct: false },
            { text: "selectId()", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answerButtons");
const nextButton = document.getElementById("nextBtn");
const scoreElement = document.getElementById("score");
const questionNumber = document.getElementById("questionNumber");
const progress = document.getElementById("progress");
const feedback = document.getElementById("feedback");
const resultElement = document.getElementById("result");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultElement.innerHTML = "";
    nextButton.style.display = "none";
    showQuestion();
}

function showQuestion() {
    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    questionElement.textContent = currentQuestion.question;

    progress.style.width =
        `${(currentQuestionIndex / questions.length) * 100}%`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => selectAnswer(button, answer.correct));

        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    feedback.textContent = "";
    answerButtons.innerHTML = "";
}

function selectAnswer(selectedButton, isCorrect) {
    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (isCorrect) {
        selectedButton.classList.add("correct");
        feedback.textContent = "Correct answer! 🎉";
        feedback.style.color = "green";
        score++;
    } else {
        selectedButton.classList.add("wrong");
        feedback.textContent = "Wrong answer! ❌";
        feedback.style.color = "red";

        // Highlight the correct answer
        questions[currentQuestionIndex].answers.forEach((answer, index) => {
            if (answer.correct) {
                buttons[index].classList.add("correct");
            }
        });
    }

    scoreElement.textContent = `Score: ${score}`;
    nextButton.style.display = "block";

    if (currentQuestionIndex === questions.length - 1) {
        nextButton.textContent = "See Result";
    } else {
        nextButton.textContent = "Next Question";
    }
}

function showResult() {
    questionElement.textContent = "Quiz Completed! 🎉";
    answerButtons.innerHTML = "";
    feedback.textContent = "";
    nextButton.style.display = "none";

    progress.style.width = "100%";

    questionNumber.textContent = "Quiz Finished";

    resultElement.innerHTML = `
        <h2>Your Final Score</h2>
        <p>${score} / ${questions.length}</p>
        <p>${score === questions.length
            ? "Excellent work! 🏆"
            : "Good effort! Keep practising! 😊"}</p>
        <button id="restartBtn" class="answer-btn">Restart Quiz</button>
    `;

    document.getElementById("restartBtn").addEventListener("click", startQuiz);
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

startQuiz();

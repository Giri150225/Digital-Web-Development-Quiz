const quitBtn = document.getElementById("quit-btn");
quitBtn.addEventListener("click", quitQuiz);
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const usernameInput = document.getElementById("username");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

const currentQuestionText = document.getElementById("current-question");
const totalQuestionText = document.getElementById("total-question");

const timerText = document.getElementById("time");
const progressBar = document.getElementById("progress-bar");

const scoreText = document.getElementById("score");
const maxScoreText = document.getElementById("max-score");
const playerName = document.getElementById("player-name");
const message = document.getElementById("message");
const highScoreText = document.getElementById("high-score");

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let player = "";

totalQuestionText.innerText = questions.length;
maxScoreText.innerText = questions.length;

let highScore = localStorage.getItem("quizHighScore") || 0;
highScoreText.innerText = highScore;

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {

    player = usernameInput.value.trim();

    if (player === "") {
        alert("Please enter your name");
        return;
    }

    welcomeScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    currentQuestionIndex = 0;
    score = 0;

    loadQuestion();
}

function loadQuestion() {

    resetState();

    clearInterval(timer);

    timeLeft = 15;
    timerText.innerText = timeLeft;

    timer = setInterval(() => {

        timeLeft--;
        timerText.innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }

    }, 1000);

    currentQuestionText.innerText = currentQuestionIndex + 1;

    progressBar.style.width =
        ((currentQuestionIndex) / questions.length) * 100 + "%";

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerText = answer.text;

        button.classList.add("answer-btn");

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);

        answerButtons.appendChild(button);

    });

}

function resetState() {

    nextBtn.classList.add("hidden");

    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }

}

function selectAnswer(e) {

    clearInterval(timer);

    const selectedBtn = e.target;

    const correct = selectedBtn.dataset.correct === "true";

    if (correct) {
        score++;
        selectedBtn.classList.add("correct");
    } else {
        selectedBtn.classList.add("wrong");
    }

    Array.from(answerButtons.children).forEach(button => {

        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;

    });

    nextBtn.classList.remove("hidden");

}

function nextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }

}

function showResult() {

    clearInterval(timer);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    playerName.innerHTML = `
    🎉 Well Done!<br>
    <span>${player}</span>
    `;
    scoreText.innerText = score;

    progressBar.style.width = "100%";

    if (score >= 16) {
        message.innerText = "🏆 Excellent!";
    } else if (score >= 10) {
        message.innerText = "😊 Good Job!";
    } else {
        message.innerText = "📚 Keep Practicing!";
    }

    if (score > highScore) {
        localStorage.setItem("quizHighScore", score);
        highScoreText.innerText = score;
    }

}

function restartQuiz() {

    resultScreen.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");

    usernameInput.value = "";
    progressBar.style.width = "0%";

}
function quitQuiz(){

    if(confirm("Are you sure you want to quit the quiz?")){

        clearInterval(timer);

        currentQuestionIndex = 0;
        score = 0;

        quizScreen.classList.add("hidden");
        resultScreen.classList.add("hidden");
        welcomeScreen.classList.remove("hidden");

        usernameInput.value = "";

        progressBar.style.width = "0%";
    }

}

function setTheme(theme){

    document.body.classList.remove(
        "light-theme",
        "green-theme"
    );

    if(theme==="light"){
        document.body.classList.add("light-theme");
    }

    if(theme==="green"){
        document.body.classList.add("green-theme");
    }

    localStorage.setItem("theme",theme);

}

window.onload=function(){

    const theme=localStorage.getItem("theme");

    if(theme==="light")
        document.body.classList.add("light-theme");

    if(theme==="green")
        document.body.classList.add("green-theme");

}
function changeTheme(theme){

document.body.className="";

document.body.classList.add(theme);

localStorage.setItem("theme",theme);

}

window.onload=function(){

const savedTheme=localStorage.getItem("theme");

if(savedTheme){

document.body.classList.add(savedTheme);

}

} 

function setTheme(theme){

document.body.classList.remove(
"blue-theme",
"purple-theme",
"green-theme",
"red-theme",
"light-theme"
);

switch(theme){

case "blue":
document.body.classList.add("blue-theme");
break;

case "purple":
document.body.classList.add("purple-theme");
break;

case "green":
document.body.classList.add("green-theme");
break;

case "red":
document.body.classList.add("red-theme");
break;

case "light":
document.body.classList.add("light-theme");
break;

}

localStorage.setItem("theme",theme);

}
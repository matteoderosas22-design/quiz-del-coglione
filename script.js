const questions = [
    {
        question: "Con cosa mi hai colpito?",
        answers: ["Gamba", "Ombrello", "Sedia", "Porta"],
        correct: "Ombrello"
    },
    {
        question: "Come ti ho sempre chiamato?",
        answers: ["Coglione", "Tesoro", "Cricchetto", "Principessa"],
        correct: "Cricchetto"
    },
    {
        question: "Con quale gioco ci siamo conosciuti?",
        answers: ["Fortnite", "Stumble Guys", "COD Mobile", "Brawl Stars"],
        correct: "COD Mobile"
    },
    {
        question: "Chi hai mandato affanculo in prima?",
        answers: ["Sanna", "Pischedda", "Nardi", "Sig.ra Imma"],
        correct: "Sig.ra Imma"
    },
    {
        question: "Con quale professore abbiamo fatto più progetti?",
        answers: ["Moroso", "Nardi", "Sussarellu", "Roggio"],
        correct: "Moroso"
    }
];

let currentQuestion = 0;
let score = 0;
let wrongAnswers = 0;
let audioEnabled = true;
let audioContext = null;
let musicTimer = null;
let musicStep = 0;
let answering = false;

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");
const soundToggle = document.getElementById("soundToggle");

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("score");
const progressBar = document.getElementById("progressBar");

// AUDIO ORIGINALE

function prepareAudio() {
    if (!audioContext) {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (AudioContextClass) {
            audioContext = new AudioContextClass();
        }
    }

    if (audioContext && audioContext.state === "suspended") {
        audioContext.resume();
    }
}

function playTone(frequency, duration, type = "sine", volume = 0.08) {
    if (!audioEnabled) return;

    prepareAudio();
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(volume, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

function correctSound() {
    playTone(523, 0.2, "sine", 0.12);

    setTimeout(() => playTone(659, 0.2, "sine", 0.12), 150);
    setTimeout(() => playTone(784, 0.45, "sine", 0.12), 300);
    setTimeout(() => playTone(1047, 0.6, "sine", 0.10), 450);
}

function wrongSound() {
    playTone(180, 0.3, "sawtooth", 0.09);

    setTimeout(() => {
        playTone(130, 0.4, "sawtooth", 0.08);
    }, 180);
}

function transitionSound() {
    playTone(440, 0.12, "triangle", 0.06);
    setTimeout(() => playTone(660, 0.2, "triangle", 0.06), 120);
}

// MUSICA DI SOTTOFONDO

const melody = [
    392, 523, 659, 523,
    440, 587, 698, 587,
    392, 523, 659, 784,
    698, 659, 523, 440
];

function musicTick() {
    if (!audioEnabled || !audioContext) return;

    const note = melody[musicStep % melody.length];

    playTone(note, 0.45, "triangle", 0.025);

    if (musicStep % 4 === 0) {
        playTone(note / 2, 0.5, "sine", 0.035);
    }

    musicStep++;
}

function startMusic() {
    if (!audioEnabled) return;

    prepareAudio();

    if (musicTimer) return;

    musicStep = 0;
    musicTick();

    musicTimer = setInterval(musicTick, 420);
}

function stopMusic() {
    if (musicTimer) {
        clearInterval(musicTimer);
        musicTimer = null;
    }
}

soundToggle.addEventListener("click", () => {
    audioEnabled = !audioEnabled;

    soundToggle.textContent = audioEnabled
        ? "🔊 AUDIO ON"
        : "🔇 AUDIO OFF";

    if (audioEnabled) {
        prepareAudio();

        if (!gameScreen.classList.contains("hidden")) {
            startMusic();
        }
    } else {
        stopMusic();
    }
});

// INIZIO QUIZ

startButton.addEventListener("click", () => {
    prepareAudio();
    startScreen.classList.add("hidden");
    endScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    startMusic();
    showQuestion();
});

function showQuestion() {
    answering = false;

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `${currentQuestion + 1} / ${questions.length}`;

    questionText.textContent = q.question;
    scoreDisplay.textContent = score;

    progressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    feedback.textContent = "Scegli la tua risposta!";
    feedback.className = "feedback";

    answersContainer.innerHTML = "";

    q.answers.forEach(answer => {
        const button = document.createElement("button");

        button.className = "answer-button";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(button, answer);
        });

        answersContainer.appendChild(button);
    });
}

// CONTROLLO RISPOSTE

function checkAnswer(button, selectedAnswer) {
    if (answering) return;

    const correctAnswer = questions[currentQuestion].correct;

    if (selectedAnswer === correctAnswer) {
        answering = true;

        score += 100;
        scoreDisplay.textContent = score;

        button.classList.add("correct");

        feedback.textContent = "★ ESATTO! RISPOSTA CORRETTA! +100";
        feedback.className = "feedback correct-text";

        answersContainer.querySelectorAll("button").forEach(btn => {
            btn.disabled = true;
        });

        correctSound();

        progressBar.style.width =
            `${((currentQuestion + 1) / questions.length) * 100}%`;

        setTimeout(() => {
            currentQuestion++;

            if (currentQuestion < questions.length) {
                transitionSound();
                showQuestion();
            } else {
                finishQuiz();
            }
        }, 1600);

    } else {
        score = Math.max(0, score - 50);
        wrongAnswers++;

        scoreDisplay.textContent = score;

        button.classList.add("wrong");
        button.disabled = true;

        feedback.textContent = "✖ SBAGLIATO! -50 PUNTI. RIPROVA!";
        feedback.className = "feedback wrong-text";

        wrongSound();
    }
}

// FINE QUIZ

function finishQuiz() {
    stopMusic();

    gameScreen.classList.add("hidden");
    endScreen.classList.remove("hidden");

    document.getElementById("finalScore").textContent = score;

    let message;

    if (score === 500) {
        message = "PERFETTO! SEI UN GENIO!";
    } else if (score >= 400) {
        message = "INCREDIBILE!";
    } else if (score >= 250) {
        message = "NIENTE MALE!";
    } else if (score >= 100) {
        message = "PUOI FARE DI MEGLIO!";
    } else {
        message = "CI VUOLE UN RIPASSO!";
    }

    document.getElementById("finalMessage").textContent = message;

    document.getElementById("finalDetails").textContent =
        `Hai completato tutte le ${questions.length} domande con ${wrongAnswers} errori.`;

    if (audioEnabled) {
        correctSound();
    }
}

// RICOMINCIA

restartButton.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    wrongAnswers = 0;
    answering = false;

    endScreen.classList.add("hidden");
    gameScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");

    progressBar.style.width = "0%";
});

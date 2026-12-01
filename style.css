@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;800;900&family=Montserrat:wght@400;600;700;800&display=swap');

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    background:
        radial-gradient(ellipse at top, #25205a 0%, transparent 55%),
        linear-gradient(135deg, #080817, #11112b, #080817);
    color: white;
    font-family: 'Montserrat', Arial, sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

.quiz-container {
    width: 100%;
    max-width: 850px;
    min-height: 580px;
    background: rgba(15, 15, 39, 0.96);
    border: 2px solid #8060ff;
    border-radius: 25px;
    padding: 30px;
    box-shadow:
        0 0 30px rgba(128, 96, 255, 0.25),
        inset 0 0 35px rgba(128, 96, 255, 0.05);
    overflow: hidden;
}

.top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 35px;
}

.logo {
    font-family: 'Orbitron', sans-serif;
    color: #d3baff;
    font-size: 17px;
    font-weight: 900;
    letter-spacing: 2px;
}

.sound-button {
    background: #252044;
    border: 1px solid #8060ff;
    color: white;
    padding: 10px 14px;
    border-radius: 10px;
    cursor: pointer;
    font-size: 11px;
    font-weight: 800;
}

.screen {
    text-align: center;
    animation: appear 0.5s ease;
}

.hidden {
    display: none !important;
}

.big-star {
    font-size: 75px;
    color: #ffcf54;
    text-shadow: 0 0 30px rgba(255, 207, 84, 0.5);
    margin-bottom: 15px;
}

.eyebrow {
    color: #b69aff;
    font-family: 'Orbitron', sans-serif;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 4px;
    margin-bottom: 15px;
}

h1 {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(32px, 7vw, 55px);
    font-weight: 900;
    line-height: 1.2;
    margin-bottom: 25px;
}

h1 span {
    color: #ffcf54;
    text-shadow: 0 0 20px rgba(255, 207, 84, 0.3);
}

.intro {
    color: #c4c3df;
    font-size: 16px;
    line-height: 1.8;
    margin-bottom: 35px;
}

.main-button {
    background: linear-gradient(135deg, #a17aff, #7045e8);
    color: white;
    border: none;
    padding: 19px 35px;
    border-radius: 12px;
    font-family: 'Orbitron', sans-serif;
    font-weight: 900;
    font-size: 15px;
    letter-spacing: 2px;
    cursor: pointer;
    box-shadow: 0 0 25px rgba(128, 96, 255, 0.4);
    transition: 0.2s;
}

.main-button:hover {
    transform: translateY(-3px) scale(1.03);
    box-shadow: 0 0 35px rgba(128, 96, 255, 0.7);
}

.stats {
    display: flex;
    justify-content: space-between;
    gap: 15px;
    margin-bottom: 22px;
}

.stat-box {
    flex: 1;
    background: #222044;
    border: 1px solid #51418e;
    padding: 15px;
    border-radius: 12px;
}

.stat-label {
    display: block;
    font-size: 10px;
    letter-spacing: 2px;
    color: #aaa1d8;
    margin-bottom: 8px;
}

.stat-box strong {
    font-family: 'Orbitron', sans-serif;
    font-size: 24px;
}

.score-box strong {
    color: #ffcf54;
}

.progress-track {
    width: 100%;
    height: 8px;
    background: #292744;
    border-radius: 20px;
    overflow: hidden;
    margin-bottom: 30px;
}

.progress-bar {
    width: 0%;
    height: 100%;
    background: linear-gradient(90deg, #8b62ff, #ffcf54);
    border-radius: 20px;
    transition: width 0.4s;
}

.question-card {
    background: linear-gradient(135deg, #24214d, #17172f);
    border: 1px solid #8060ff;
    padding: 30px 20px;
    border-radius: 18px;
    margin-bottom: 25px;
}

.question-card h2 {
    font-size: clamp(20px, 4vw, 29px);
    line-height: 1.5;
}

.answers {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
}

.answer-button {
    min-height: 75px;
    background: #252344;
    color: white;
    border: 2px solid #5946a0;
    border-radius: 13px;
    padding: 15px;
    font-size: 17px;
    font-weight: 800;
    cursor: pointer;
    transition: 0.2s;
}

.answer-button:hover:not(:disabled) {
    background: #49358e;
    border-color: #b69aff;
    transform: translateY(-3px);
}

.answer-button:disabled {
    cursor: default;
    opacity: 0.65;
}

.answer-button.correct {
    background: #146b48;
    border-color: #45ed9c;
    opacity: 1;
}

.answer-button.wrong {
    background: #852d40;
    border-color: #ff6078;
    opacity: 1;
    animation: shake 0.3s;
}

.feedback {
    min-height: 45px;
    margin-top: 23px;
    font-size: 17px;
    font-weight: 800;
    color: #d1c5ff;
}

.feedback.correct-text {
    color: #45ed9c;
}

.feedback.wrong-text {
    color: #ff7589;
}

.retry-note {
    font-size: 12px;
    color: #9994bd;
    margin-top: 8px;
}

.final-score {
    display: flex;
    justify-content: center;
    align-items: baseline;
    gap: 10px;
    margin: 25px 0;
}

.final-score strong {
    font-family: 'Orbitron', sans-serif;
    font-size: 65px;
    color: #ffcf54;
}

.final-score span {
    color: #bcb4e9;
    font-size: 14px;
}

#finalMessage {
    color: #b69aff;
    font-size: 25px;
    margin-bottom: 15px;
}

#finalDetails {
    color: #c4c3df;
    margin-bottom: 30px;
    line-height: 1.7;
}

@keyframes appear {
    from {
        opacity: 0;
        transform: translateY(15px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-6px); }
    75% { transform: translateX(6px); }
}

@media (max-width: 550px) {
    .quiz-container {
        padding: 20px 15px;
        min-height: auto;
    }

    .top-bar {
        margin-bottom: 25px;
    }

    .logo {
        font-size: 13px;
    }

    .answers {
        grid-template-columns: 1fr;
        gap: 10px;
    }

    .answer-button {
        min-height: 60px;
    }

    .question-card {
        padding: 23px 15px;
    }

    .final-score strong {
        font-size: 52px;
    }
}

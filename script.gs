function checkAnswer(button) {
    const result = document.getElementById("result");
    const buttons = document.querySelectorAll(".answers button");

    buttons.forEach(btn => {
        btn.disabled = true;
    });

    result.textContent = "Risposta selezionata: " + button.textContent;

    result.style.color = "#ffcc55";

    button.style.background = "#8257ff";
    button.style.borderColor = "#ffcc55";
}

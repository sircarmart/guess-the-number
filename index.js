const form = document.getElementById('guess-form');
const resetButton = document.getElementById('reset-button');
const container = document.getElementById('game-container');
const submitButton = document.getElementById('submit-button');
let randomNumber = Math.floor(Math.random() * 100) + 1; // Generates random number 1-100 (inclusive)

function guessFormHandler(event) {
    event.preventDefault(); // prevent page refresh on form submit
    const guessInput = document.getElementById('guess-input');
    const currentScoreSpan = document.getElementById('current-score');


    let shadowBoxText;
    if (guessInput.value == randomNumber) {
        shadowBoxText = '0 0 20px rgb(65, 238, 42)';
        submitButton.disabled = true;
        resetButton.hidden = false;
        currentScoreSpan.innerText = parseInt(currentScoreSpan.innerText) + 1;
    } else {
        const difference = (Math.abs(guessInput.value - randomNumber) / 100) * 200 + 5;
        shadowBoxText = `0 0 ${difference}px rgba(221, 28, 28, 1)`;
    }
    container.style.boxShadow = shadowBoxText;
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    container.style.boxShadow = '10px 10px 20px rgba(0, 0, 0, .3)';
    resetButton.hidden = true;
    submitButton.disabled = false;
}



form.addEventListener('submit', guessFormHandler);
resetButton.addEventListener('click', resetGame);
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let bestScore = localStorage.getItem("bestScore") || "--";

document.getElementById("best-score").textContent = bestScore;

const guessInput = document.getElementById("guess");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");

document.getElementById("check-btn").addEventListener("click", checkGuess);
document.getElementById("reset-btn").addEventListener("click", resetGame);

function checkGuess() {
  const userGuess = Number(guessInput.value);
  if (!userGuess || userGuess < 1 || userGuess > 100) {
    message.textContent = "⚠️ Please enter a number between 1 and 100!";
    message.style.color = "red";
    return;
  }

  attempts++;
  attemptsDisplay.textContent = attempts;

  if (userGuess === randomNumber) {
    message.textContent = `🎉 Correct! The number was ${randomNumber}.`;
    message.style.color = "green";

    if (bestScore === "--" || attempts < bestScore) {
      localStorage.setItem("bestScore", attempts);
      document.getElementById("best-score").textContent = attempts;
    }
  } else if (userGuess > randomNumber) {
    message.textContent = "📈 Too high! Try again.";
    message.style.color = "orange";
  } else {
    message.textContent = "📉 Too low! Try again.";
    message.style.color = "orange";
  }
}

function resetGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptsDisplay.textContent = "0";
  message.textContent = "";
  guessInput.value = "";
}

const choices = ["Rock", "Paper", "Scissors"];
let playerScore = 0;
let computerScore = 0;

document.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (key === "r") playRound("Rock");
  if (key === "p") playRound("Paper");
  if (key === "s") playRound("Scissors");
});

function playRound(playerChoice) {
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  document.getElementById("player-choice").textContent = symbol(playerChoice);
  document.getElementById("computer-choice").textContent = symbol(computerChoice);

  let resultText = "";
  if (playerChoice === computerChoice) {
    resultText = "It's a tie!";
  } else if (
    (playerChoice === "Rock" && computerChoice === "Scissors") ||
    (playerChoice === "Paper" && computerChoice === "Rock") ||
    (playerChoice === "Scissors" && computerChoice === "Paper")
  ) {
    playerScore++;
    resultText = "You Win!";
  } else {
    computerScore++;
    resultText = "Computer Wins!";
  }

  document.getElementById("player-score").textContent = playerScore;
  document.getElementById("computer-score").textContent = computerScore;
  document.getElementById("result").textContent = resultText;
}

function symbol(choice) {
  if (choice === "Rock") return "🪨";
  if (choice === "Paper") return "📄";
  if (choice === "Scissors") return "✂️";
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  document.getElementById("player-score").textContent = 0;
  document.getElementById("computer-score").textContent = 0;
  document.getElementById("player-choice").textContent = "?";
  document.getElementById("computer-choice").textContent = "?";
  document.getElementById("result").textContent = "Make your move!";
}

let rockBtn = document.createElement("button");
let paperBtn = document.createElement("button");
let scissorsBtn = document.createElement("button");
let newDiv = document.createElement("div");

rockBtn.textContent = "Rock";
paperBtn.textContent = "Paper";
scissorsBtn.textContent = "Scissors";

newDiv.appendChild(rockBtn);
newDiv.appendChild(paperBtn);
newDiv.appendChild(scissorsBtn);

document.body.appendChild(newDiv);

let humanScore = 0;
let computerScore = 0;
let rounds = 0;

rockBtn.addEventListener("click", () => playGame("rock"));
paperBtn.addEventListener("click", () => playGame("paper"));
scissorsBtn.addEventListener("click", () => playGame("scissors"));



function playGame(humanChoice) {
  if (rounds >= 5) return; // Stop the game

  const computerChoice = getComputerChoice();
  playRound(humanChoice, computerChoice);

  rounds++;

  if (rounds === 5) {
    console.group("Game Over!");
    console.log(`Computer Score: ${computerScore}`);
    console.log(`Your Score: ${humanScore}`);
    console.groupEnd();
  }
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("It's a tie!");
    return;
  }

  const win =
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper");

  if (win) {
    humanScore++;
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
  } else {
    computerScore++;
    console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
  }
}

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

console.log("Hello, World");

function getComputerChoice() {
    let choice =  (Math.floor(Math.random() * 3));
    switch (choice) {
        case 0:
            return "rock";
        case 1: 
            return "paper";
        case 2:
            return "scissors";
        
    }
        
}

function getHumanChoice() {
    return prompt("Enter your choice: ").toLocaleLowerCase;
    
}

let humanScore = 0,
 computerScore = 0;

 function playRound(humanChoice, computerChoice) {
    if(humanChoice === "rock" && computerChoice === "paper") {
        

        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }
    else if(humanChoice == "rock" && computerChoice == "scissors") {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;

    }
    else if(humanChoice == "paper" && computerChoice == "rock") {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;

    }
    else if(humanChoice == "paper" && computerChoice == "scissors") {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }

    else if(humanChoice == "scissors" && computerChoice == "rock") {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }
    else if(humanChoice == "scissors" && computerChoice == "paper") {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    }
    else {
        console.log(`It's a Tie!!!`);
    }
 }
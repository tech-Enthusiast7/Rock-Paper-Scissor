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
    return prompt("Enter your choice: ");
}

let humanScore = 0,
 computerScore = 0;

 function playRound(humanchoice, computerChoice) {

 }
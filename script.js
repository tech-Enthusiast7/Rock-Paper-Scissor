console.log("Hello, World");

function getComputerChoice() {
    return (Math.floor(Math.random() * 3));
}

function getHumanChoice() {
    return prompt("Enter your choice: ");
}

let humanScore = 0,
 computerScore = 0;
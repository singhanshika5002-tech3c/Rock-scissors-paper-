let score = 0;
let computerScore = 0;

document.getElementById('rock').addEventListener('click', () => playGame('rock'));
document.getElementById('paper').addEventListener('click', () => playGame('paper'));
document.getElementById('scissors').addEventListener('click', () => playGame('scissors'));

function playGame(userChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(userChoice, computerChoice);
    updateScore(result);
    displayResult(userChoice, computerChoice, result);
}

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * 3)];
}

function determineWinner(userChoice, computerChoice) {
    if (userChoice === computerChoice) return 'tie';
    if ((userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')) {
        return 'win';
    }
    return 'lose';
}

function updateScore(result) {
    if (result === 'win') score++;
    if (result === 'lose') computerScore++;
    document.getElementById('score').innerText = 'Score: ${score} - ${computerScore}';
}

function displayResult(userChoice, computerChoice, result) {
    let message;
    if (result === 'win') message = 'You win! $ {userChoice} beats ${computerChoice}';
    if (result === 'lose') message = 'You lose! ${computerChoice} beats ${userChoice}';
    if (result === 'tie') message = "It's a tie! You both choose ${userChoice}";
    document.getElementById('result').innerText = message;
}
 
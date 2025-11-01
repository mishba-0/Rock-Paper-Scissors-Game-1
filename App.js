var userScore = 0;
var computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector('#msg');
const userscorePara = document.querySelector("#user-score");
const computerscorePara = document.querySelector("#computer-score");

// Correct function to generate computer's choice
const genComputerChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    return options[Math.floor(Math.random() * 3)];
};

const drawGame = () => {
    msg.innerText = 'Game was draw. Play again!';
    msg.style.backgroundColor = '#081b31';
};

const showWinner = (userWin, userChoice, computerChoice) => {
    if (userWin) {
        userScore++;
        userscorePara.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${computerChoice}.`;
        msg.style.backgroundColor = 'green';
    } else {
        computerScore++;
        computerscorePara.innerText = computerScore;
        msg.innerText = `You lose. ${computerChoice} beats your ${userChoice}.`;
        msg.style.backgroundColor = 'red';
    }
};

const playGame = (userChoice) => {
    const computerChoice = genComputerChoice();

    if (userChoice === computerChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === 'rock') {
            userWin = computerChoice === 'paper' ? false : true;
        } else if (userChoice === 'paper') {
            userWin = computerChoice === 'scissors' ? false : true;
        } else {
            userWin = computerChoice === 'rock' ? false : true;
        }
        showWinner(userWin, userChoice, computerChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
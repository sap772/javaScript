
function resetScore() {
    score = {
        wins: 0,
        loses: 0,
        ties: 0
    };
    localStorage.removeItem('score');
    updateScoreElement();
    document.querySelector('.result').innerText = null;
    document.querySelector('.explaination').innerText = null;
}
function result(input) {
    let answer = playGame(input);
    document.querySelector('.result').innerText = answer;
}


let score = JSON.parse(localStorage.getItem('score'));

if (score === null) {       // we can even do if(!score) 
    score = {
        wins: 0,
        loses: 0,
        ties: 0
    };
}

updateScoreElement();


function pickcomputersMove() {
    let computersMove = '';

    let number = Math.random();

    if (0 <= number && number <= 1 / 3) {
        computersMove = 'rock';
    }
    else if (number > 1 / 3 && number <= 2 / 3) {
        computersMove = 'paper';
    }
    else if (number > 2 / 3 && number <= 1) {
        computersMove = 'scissors';
    }
    return computersMove;
}

function playGame(playerMove) {
    const computerMove = pickcomputersMove();

    let result = '';

    if (computerMove === playerMove) {
        score.ties++;
        result = 'You tied';
    } else if (playerMove === 'rock') {
        if (computerMove === 'paper') {
            score.loses++;
            result = 'You lost!';
        } else if (computerMove === 'scissors') {
            score.wins++;
            result = 'You won!';
        }
    } else if (playerMove === 'paper') {
        if (computerMove === 'rock') {
            score.wins++;
            result = 'You won!';
        } else if (computerMove === 'scissors') {
            score.loses++;
            result = 'You lost!';
        }
    } else if (playerMove === 'scissors') {
        if (computerMove === 'rock') {
            score.loses++;
            result = 'You lost!';
        } else if (computerMove === 'paper') {
            score.wins++;
            result = 'You won!';

        }
    }
    document.querySelector('.result').innerText = result;

    document.querySelector('.explaination').innerHTML = `You <img class="result-image" src="${playerMove}-emoji.png">
             <img class= "result-image" src="${computerMove}-emoji.png"> computer  `;


    localStorage.setItem('score', JSON.stringify(score));
    updateScoreElement();
    return result;
}

function updateScoreElement() {
    let displayScoreString = `wins: ${score.wins}, Loses: ${score.loses}, Ties:${score.ties}`;
    document.querySelector('.score').innerText = displayScoreString;
}


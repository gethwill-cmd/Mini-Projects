const choice_buttons = document.getElementsByClassName('choice-btn');
const instruction_text = document.getElementById('instruction-text');
const result_text = document.getElementById('result');
let playerChoice = '';
let choiceChosen = false;

function sleep(){
    return new Promise(resolve => setTimeout(resolve, ms));
}

function computerChoice(){
    const arrayOfChoices = ['ROCK 🪨', 'PAPER 📜', 'SCISSORS ✂️'];

    let randomIndex = Math.floor(Math.random() * arrayOfChoices.length);
    return arrayOfChoices[randomIndex];
}

function decideWinner(player, computer){
    if (player === 'ROCK 🪨' && computer === 'SCISSORS ✂️' || 
        player === 'SCISSORS ✂️' && computer === 'PAPER 📜' ||
        player === 'PAPER 📜' && computer === 'ROCK 🪨'){
            result_text.textContent = `The player wins! ${player} beats ${computer}!`;
        } else if (player === computer){
            result_text.textContent = `No one wins! both have chosen ${player}`;
        } else {
            result_text.textContent = `The computer wins! ${player} loses to ${computer}`;
        }
}

for (let item of choice_buttons) {
    item.addEventListener('click', async function(){
        if (choiceChosen) return;
        playerChoice = item.textContent;
        instruction_text.textContent = `${playerChoice} was chosen!`;
        choiceChosen = true;
        let result = computerChoice();

        result_text.textContent = 'Computer is choosing...';
        setTimeout(() => {
           result_text.textContent = result; 
        }, 2000);

        setTimeout(() => {
            decideWinner(playerChoice, result);
            choiceChosen = false;
        }, 4000);
    });
}


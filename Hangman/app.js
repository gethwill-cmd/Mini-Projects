// Hangman parts
const head = document.getElementById('head');
const Hbody = document.getElementById('mid');
const legs = document.getElementById('legs');

// data
let running = false;
const parts = [head, Hbody, legs];
const words = ['Beautiful', 'Gorgeous', 'Fantastic',
    'Pumpkin', 'Hardworking', 'Achievement', 'Dexter',
    'Everlasting'
];

// refs. & properties
const button = document.getElementById('start');
const holdText = document.getElementById('holder');
let count = 0;
let lives = 5;
let letterSpans = [];

const createRamdomWord =()=>{
    const randomIndex = Math.floor(Math.random() * words.length);
    return words[randomIndex];
}

const sleep = (ms) => new Promise((resolve)=> setTimeout(resolve, ms));

function createLines(array){
    letterSpans = [];

    if (!running){ running = true;}

    for(let i = 0; i < array.length; i++){
        const newLine = document.createElement('span');
        newLine.innerText = '_';
        newLine.id = `line${i}`;
        newLine.className = 'word';
        holdText.appendChild(newLine);

        letterSpans.push(newLine);
    }
    tempWord = document.getElementsByClassName('word');
}

function finishGame(){
     for(let ltr of tempWord){
        ltr.classList.add('correct');
     }
}

function restartGame(){
    count = 0;
    newWord = createRamdomWord();

    const spans = document.querySelectorAll('span');

    spans.forEach(element => element.remove());
}

let newWord = createRamdomWord();

button.addEventListener('click', ()=>{
    if(!running){
        button.innerText = 'Restart';
        createLines(newWord);
    } else{
        return;
    }
})

window.addEventListener('keypress', async function(letter){
    if(running && lives !== 0){
        for(let i = 0; i < newWord.length; i++){
            if (letter.key === newWord[i].toLowerCase()){

                console.log(`${letter.key} is ${i}`);
                const line = document.getElementById(`line${i}`);

                if (line.innerText === "_"){
                    line.innerText = letter.key;
                    count++;
                }

                if (count === newWord.length){
                            finishGame();
                            await sleep(4000);
                            running = false;
                            restartGame();
                }
            }
        }
    }
})


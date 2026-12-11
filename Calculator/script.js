const buttons = document.getElementsByClassName('btn');
const equal = document.getElementById('btn-enter');
const output_text = document.getElementById('input-box');
const mouseClick = document.getElementById('mousepress');  

let currentInput = '';

function calculate(array){
    let a = 0;
    let b = 0;
    let operator = '';

    a = array[0];
    operator = array[1];
    b = array[2];

    switch (operator) {
        case '+':
            return a + b;
        break;
        case '-':
            return a - b;
        break;
        case 'x':
            return a * b;
        break;
        case '/':
            return a / b;
        break;
        case '%':
            return a % b;
        break;
        default:
            return undefined;
    }
}

function numArray(tokens){
    const newArr = [];
    
    tokens.forEach(element => {
        let int = parseInt(element);
        if(!int){int = element;} // this is the operator of the array

        newArr.push(int);
    });
    let result = calculate(newArr);

    output_text.textContent = result;
    currentInput = '';
}

for (const button of buttons){
    if(button.id === 'btn-enter')continue;
    button.addEventListener('click', onClick => {
        mouseClick.play();
        if(button.textContent === 'AC'){currentInput = ''; output_text.textContent = ''; return}
        if(button.textContent === '⌫'){
            let modifiedText = output_text.textContent.slice(0, -1);
            currentInput = modifiedText;
            output_text.textContent = modifiedText;
            return
        }
        
        currentInput += button.textContent;
        output_text.textContent = currentInput;

        let text = output_text.textContent;

        const tokens = text.match(/\d+|\+|\-|\x|\/|\%/g);
    })
}

equal.addEventListener('click', () => {
    mouseClick.play();

    let text = output_text.textContent;
    const tokens = text.match(/\d+|\+|\-|\x|\/|\%/g);
    numArray(tokens);
})
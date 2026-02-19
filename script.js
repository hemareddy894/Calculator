let display = document.getElementById('display');
let currentInput = '0';

function updateDisplay() {
    display.textContent = currentInput;
}

function append(value) {
    if (currentInput === '0' && value !== '.') currentInput = value;
    else currentInput += value;
    updateDisplay();
}

function appendFunction(func) {
    if (currentInput === '0') currentInput = func;
    else currentInput += func;
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    updateDisplay();
}

function backspace() {
    currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
    updateDisplay();
}

function calculate() {
    try {
        let result = eval(currentInput);
        currentInput = result.toString();
        updateDisplay();
    } catch (error) {
        currentInput = 'Error';
        updateDisplay();
        setTimeout(() => { currentInput = '0'; updateDisplay(); }, 1500);
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') append(e.key);
    else if (e.key === '.') append('.');
    else if (e.key === '+') append('+');
    else if (e.key === '-') append('-');
    else if (e.key === '*') append('*');
    else if (e.key === '/') append('/');
    else if (e.key === '(') append('(');
    else if (e.key === ')') append(')');
    else if (e.key === 'Enter') calculate();
    else if (e.key === 'Escape') clearDisplay();
    else if (e.key === 'Backspace') backspace();
    else if (e.key === 's') appendFunction('Math.sin(');
    else if (e.key === 'c') appendFunction('Math.cos(');
    else if (e.key === 't') appendFunction('Math.tan(');
    else if (e.key === 'l') appendFunction('Math.log(');
    else if (e.key === 'r') appendFunction('Math.sqrt(');
    else if (e.key === 'p') append('Math.PI');
});

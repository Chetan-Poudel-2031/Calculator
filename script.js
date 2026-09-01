const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.values button');

let currentInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');
        handleInput(value);
    });
});

function handleInput(value) {
    if (value === 'C') {
        currentInput = '';
    }else if (value === 'DEL') {
        currentInput = currentInput.slice(0, -1);
    } else if (value === '=') {
        calculateResult();
        return;
    } else if(value === 'sqrt'){
        currentInput += 'Math.sqrt(';
    }else if (value === 'sin') {
    currentInput += 'Math.sin(';
    } else if (value === 'cos') {
    currentInput += 'Math.cos(';
    } else if (value === 'tan') {
    currentInput += 'Math.tan(';
    } else if (value === 'log') {
    currentInput += 'Math.log10(';
    } else if (value === 'π') {
    currentInput += 'Math.PI';
    } else if (value === '^') {
    currentInput += '**';
    } else if (value === 'x') {
    currentInput += '*';
    } else if (value === '÷') {
    currentInput += '/';
    } else {
        currentInput += value;
    }
    updateDisplay(currentInput);
}

function updateDisplay(text) {
    display.textContent = text || '0';
}



function calculateResult() {
  try {
    // Replace user-friendly display symbols with valid JavaScript operators
    let formattedInput = currentInput
      .replace(/x/g, '*')
      .replace(/÷/g, '/');

    // Auto-close missing parentheses if necessary
    const openBrackets = (formattedInput.match(/\(/g) || []).length;
    const closeBrackets = (formattedInput.match(/\)/g) || []).length;
    if (openBrackets > closeBrackets) {
      formattedInput += ')'.repeat(openBrackets - closeBrackets);
    }

    let result = Function(`"use strict"; return (${formattedInput})`)();
    
    // Format decimal numbers nicely
    if (typeof result === 'number' && !Number.isInteger(result)) {
      result = parseFloat(result.toFixed(6));
    }

    currentInput = result.toString();
    updateDisplay(currentInput);
  } catch (error) {
    updateDisplay('Error');
    currentInput = '';
  }
} 


window.addEventListener('keydown', (event) => {
    const key = event.key;
    if ((key >= '0' && key <= '9')) {
        handleInput(key);
    }else if (key === '+' || key === '-' || key === '.' || key === '(' || key === ')') {
    handleInput(key);
    } else if (key === '*') {
    handleInput('x');
    } else if (key === '/') {
    event.preventDefault(); // Prevents browser quick search shortcut
    handleInput('÷');
    } else if (key === '^') {
    handleInput('^');
    } else if (key === 'Enter' || key === '=') {
    event.preventDefault();
    handleInput('=');
    } else if (key === 'Backspace') {
    handleInput('DEL');
    } else if (key === 'Escape') {
    handleInput('C');
    }
});
"use strict"
const prompt = require('prompt-sync')();


let num1, num2, operator, result;

console.log("----- Calculator -----");

// Input
num1 = Number(prompt('First number: '));
operator = prompt('Operator(+, -, *, /): ').trim();
num2 = Number(prompt('Second number: '));

// Error check
if (isNaN(num1) || isNaN(num2)){
    console.log("You must input numbers for the operands!");
} 
else if (!(operator == '+' || operator == '-' || operator == '*' || operator == '/')) {
    console.log('Only use +, -, * or / as operator!');
}
else if (operator == '/' && num2 === 0) {
    console.log('Division by 0 is not allowed!');
}

// Calculations
else {
    if (operator == '+'){
        result = num1 + num2;
    }
    else if (operator == '-'){
        result = num1 - num2;
    }
    else if (operator == '*'){
        result = num1 * num2;
    }
    else if (operator == '/'){
        result = num1 / num2;
    }

    // Result
    console.log(`${num1} ${operator} ${num2} = ${result}`);
}




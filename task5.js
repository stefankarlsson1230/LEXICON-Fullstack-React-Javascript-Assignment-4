"use strict"

const prompt = require('prompt-sync')();

let sum = 0;
let input, number, min, max;

console.log('Enter 5 numbers');

// Collecting data
for(let i = 1; i <= 5; i++) {
    input = prompt(`Number ${i}: `);
    number = Number(input);

    if(isNaN(number)) {
        console.log('Only enter numbers!');
        i--;
    }
    else {
        if (i == 1) {
            max = number;
            min = number;
        }
        else {
            if (number > max) max = number;
            if (number < min) min = number;
        }
        sum += number;
    }
}

// Results
console.log(`Sum: ${sum}  Average: ${(sum / 5).toFixed(2)}  Highest: ${max}  Smallest: ${min}`);


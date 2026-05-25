"use strict"
const prompt = require('prompt-sync')();

let input, number;

input = prompt('Enter a number: ');
number = Number(input);

if(isNaN(number)) {
    console.log(`${input} is NOT a number!`);
}
else {
    if (number > 100) {
        console.log(`${number} is greater than 100`);
    }
    else if (number >= 10 && number <= 20) {
        console.log(`${number}^2 = ${number ** 2}`);
    }

    if(number % 2 == 0){
        console.log(`${number} is an even number`);
    }
    else {
        console.log(`${number} is an odd number`);
    }
}

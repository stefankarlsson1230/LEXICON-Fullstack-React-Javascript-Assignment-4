"use strict"
const prompt = require('prompt-sync')();

// I will convert the value to an integer
let number = parseInt(prompt('Enter an integer: '));

if (isNaN(number)){
    console.log("Please enter a number!");
}
// FizzBuzz
else {
    if(number % 5 == 0 && number % 7 == 0){
        if (Math.abs(number % 10) == 5){
            console.log('Fizz fizz Buzz');
        }
        else {
            console.log('Fizz Buzz');
        }
    }
    else if (number % 5 == 0) {
        if (Math.abs(number % 10) == 5) {
            console.log('Fizz fizz');
        }
        else {
            console.log('Fizz');
        }
    }
    else if (number % 7 == 0) {
        console.log('Buzz');
    }
    else{
        console.log(number);
    }
}

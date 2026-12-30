 // My software Development 30 Day Frontend Challenge
// DAY 20: INTRODUCTION TO JAVASCRIPT

// 1. VARIABLES ABOUT MYSELF

const name = "Prince";
let age = 16;
const isStudent = true;


// 2. DISPLAY MY INFORMATION

console.log("Hello, JavaScript!");
console.log("My name is " + name);
console.log("My age is " + age);
console.log("Am I a student? " + isStudent);


// 3. STRING, NUMBER AND BOOLEAN DATA TYPES

const favouriteSport = "Football";
const numberOfGoals = 5;
const enjoysCoding = true;


// 4. CHECKING DATA TYPES USING TYPEOF

console.log(typeof favouriteSport);
console.log(typeof numberOfGoals);
console.log(typeof enjoysCoding);


// 5. TEMPLATE LITERAL

const message = `I am ${name} and I am ${age} years old.`;

console.log(message);


// 6. MATHEMATICAL OPERATIONS

let firstNumber = 20;
let secondNumber = 4;

console.log("Addition:", firstNumber + secondNumber);
console.log("Subtraction:", firstNumber - secondNumber);
console.log("Multiplication:", firstNumber * secondNumber);
console.log("Division:", firstNumber / secondNumber);
console.log("Remainder:", firstNumber % secondNumber);


// 7. CALCULATING MY BIRTH YEAR

const currentYear = 2026;
const birthYear = currentYear - age;

console.log(`My estimated birth year is ${birthYear}.`);


// 8. INCREASING MY AGE

age = age + 1;

console.log("My age next year will be:", age);


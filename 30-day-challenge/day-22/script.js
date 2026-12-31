// Creating an Array

let hobbies = ["Football", "Chess", "Coding", "Reading", "Music"];

console.log(hobbies[0]);
console.log(hobbies[2]);
console.log(hobbies.length);

//Editing an Array

hobbies.push("swimming");
console.log(hobbies);

hobbies.pop();
console.log(hobbies);

hobbies[1] = "Basketball";
console.log(hobbies);

//Printing numbers from 1 to 10

for (let i=1; i <= 10; i++) {
    console.log(i);
}

//Multiplication table
let number = 4;

for (let i = 1; i <= 12; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}

//Printing every hobby in my Array
for (let hobby of hobbies) {
    console.log(` I Love ${hobby}`);
}

// Creating the countdown
let countdown = 5;
while (countdown >= 1) {
    console.log(countdown);
    countdown--;
}
console.log("GO!");

//Calculate total
let numbers = [4, 64, 23, 90,];

let total = 0;

for (let number of numbers) {
    total += number;
}
console.log(`Total : ${total}`);
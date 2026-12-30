// Voting Eligibility Checker
let age = Number(prompt("Enter your age: "));

if(isNaN(age)) {
    console.log("Please a valid age");
}

else if (age < 0) {
    console.log("Invalid age");
}
else if (age >= 18) {
    console.log("You are eligible to vote.");
} 
else {
    console.log("You are not eligible to vote.");
}

//Grade Checker
let score = Number(prompt("Enter your score: "));

if(isNaN(score) || score < 0 || score > 100) {
    console.log("Invalid score. Enter a score between 0 and 100.");
}
else if (score >= 70) {
    console.log("Grade: A");
}
else if(score >=60) {
    console.log("Grade: B");
}
else if(score >=50) {
    console.log("Grade: c");
}
else if(score >=40) {
    console.log("Grade: E");
}
else {
    console.log("Grade: F");
}

//Login Checker

let username = prompt("Enter your username: ");
let password = prompt("Enter your password: ");

if (username === "prince" && password === "1234#") {
    console.log("Login successful. Welcome!");
} 
else {
    console.log("Invalid username or password.");
}

//Weekend Checker

let day = prompt("Enter a day of the week: ");

if (day === "Saturday" || day === "Sunday") {
    console.log("It's weekend! ");
}
else if (
    day === "Monday" ||
    day === "Tuesday" ||
    day === "Wednesday" ||
    day === "Thursday" ||
    day === "Friday" 
){
    console.log ("It's a weekday. ");
}
else {
    console.log ("Enter a valid day of the week.")
}
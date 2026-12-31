// Parameters and arguments
function greet(name) {
    console.log("Welcome " + name);
}

greet("Prince");
greet("Greatness");


// Discount calculator
function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

console.log(calculateDiscount(8000, 25));


// Function with if statement
function isAdult(age) {
    if (typeof age !== "number" || Number.isNaN(age) || age < 0) {
        return "Enter a valid age";
    }
    if (age >= 18) {
        return "True";
    } else {
        return "False";
    }
}

console.log(isAdult(20));
console.log(isAdult(15));
console.log(isAdult("twenty"));


//  Arrow function
const add = (a, b) => {
    return a + b;
};

console.log(add(4, 5));


// Default parameters
function greetUser(name = "Guest") {
    return "Hello " + name;
}

console.log(greetUser());
console.log(greetUser("Prince"));
// Click Counter

let count = 0;

const countDisplay = document.getElementById("count");

const addBtn = document.getElementById("addBtn");
const subtractBtn = document.getElementById("subtractBtn");
const resetBtn = document.getElementById("resetBtn");

// Add one to the counter
function addOne() {
    count++;
    countDisplay.textContent = count;
}

// Subtract one from the counter
function subtractOne() {
    count--;
    countDisplay.textContent = count;
}

// Reset the counter
function resetCount() {
    count = 0;
    countDisplay.textContent = count;
}

// Listening for button clicks
addBtn.addEventListener("click", addOne);

subtractBtn.addEventListener("click", subtractOne);

resetBtn.addEventListener("click", resetCount);


// Live Name Preview

const namePreview = document.getElementById("namePreview");

const previewMessage = document.getElementById("previewMessage");

function showName() {
    const name = namePreview.value.trim();

    if (name === "") {
        previewMessage.textContent = "Hello, Guest!";
    } else {
        previewMessage.textContent = `Hello, ${name}!`;
    }
}

// Listen for typing
namePreview.addEventListener("input", showName);


// Sign-up Form 

const form = document.querySelector("form");

const message = document.querySelector("#formMessage");

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = form.elements["name"].value.trim();

    const email = form.elements["email"].value.trim();

    // Check that the name is not empty
    // Check that the email contains @
    if (name === "" || /\d/.test(name) || !email.includes("@")) {

        message.textContent =
            "Please enter your name and a valid email.";

        message.className = "error";

    } else {

        message.textContent =
            `Hello, ${name}! You are signed up.`;

        message.className = "success";

        // Clear the form after successful submission
        form.reset();

    }

});


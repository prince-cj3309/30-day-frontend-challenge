// Select HTML elements
const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const button = document.querySelector("button");
const list = document.querySelector("ul");
const image = document.querySelector("img");

//Change heading text
heading.textContent = "Hello from JavaScript!";

// Change styles directly
heading.style.color = "teal";

heading.classList.add("highlight");

// Toggle a class on and off
heading.classList.toggle("highlight");
heading.classList.toggle("highlight");

// Remove a class
heading.classList.remove("highlight");

// Changing an image attribute
image.src = "https://placehold.co/300x180/0b2a6b/ffffff?text=DOM+Manipulation";
image.alt = "DOM Manipulation image";

// Create a new element
const item = document.createElement("li");
const item2 = document.createElement("li");

item.textContent = "A new list item";
item2.textContent = "Another new list item";

// Add the new element to the list
list.append(item);
list.append(item2);

document.body.style.backgroundColor = "#dbeafe";


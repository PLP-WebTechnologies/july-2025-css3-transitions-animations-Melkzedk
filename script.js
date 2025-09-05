// Part 2: Functions, scope, parameters, return values

// Global variable
let globalCount = 0;

// Function with parameters & return value
function addNumbers(a, b) {
  let result = a + b; // local scope variable
  return result;
}

// Function to show scope difference
function scopeExample() {
  let localVar = "I’m local";
  console.log(localVar); // ✅ works here
  console.log(globalCount); // ✅ can access global
}

// Reusable function to change box color
function changeBoxColor(color) {
  const box = document.querySelector(".box");
  box.style.backgroundColor = color;
}


11// Event listeners for buttons
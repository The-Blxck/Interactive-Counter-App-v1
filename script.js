console.log("JS is running");

let count = 0;

let countDisplay = document.getElementById("count");
let increaseBtn = document.getElementById("increase");
let decreaseBtn = document.getElementById("decrease");
let resetBtn = document.getElementById("reset");

function updateDisplay() {
  countDisplay.textContent = count;
}

increaseBtn.addEventListener("click", function () {
  count++;
  updateDisplay();
});

decreaseBtn.addEventListener("click", function () {
  count--;
  updateDisplay();
});

resetBtn.addEventListener("click", function () {
  count = 0;
  updateDisplay();
});

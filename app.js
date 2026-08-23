let count = 0;

// Counter
let counter = document.querySelector(".count-display");

// Decrement DOM Logic
let decrementBtn = document.querySelector(".decrement");
function displayDecrement() {
    count -= 1;
    counter.textContent = count;
    updateColor();
}

decrementBtn.addEventListener('click', displayDecrement);

// Increment DOM Logic
let incrementBtn = document.querySelector(".increment");
function displayIncrement() {
    count += 1;
    counter.textContent = count;
    updateColor();
}

incrementBtn.addEventListener('click', displayIncrement);

// Reset DOM Logic
let resetBtn = document.querySelector(".reset");
function displayReset() {
    count = 0;
    counter.textContent = count;
    updateColor();
}

resetBtn.addEventListener('click', displayReset);

// Counter Color Logic
function updateColor() {
    if(count > 0) {
        counter.classList.add("positive");
        counter.classList.remove("negative");
    } else if (count < 0) {
        counter.classList.add("negative");
        counter.classList.remove("positive");
    } else {
        counter.classList.remove("positive");
        counter.classList.remove("negative");
    }
}


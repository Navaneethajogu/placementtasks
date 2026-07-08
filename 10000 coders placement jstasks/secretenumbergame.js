// Hoisting
hello();

function hello() {
  console.log("Welcome to the Secret Number Game!");
}

// TDZ Example
// console.log(secret); // Error (TDZ)
let secret = 7;

// Closure
function game() {
  let secretNumber = secret;

  return function (guess) {
    if (guess === secretNumber) {
      console.log("Correct!");
    } else if (guess < secretNumber) {
      console.log("Too Low!");
    } else {
      console.log("Too High!");
    }
  };
}

let check = game();

// Arrow Function
const guess = (num) => check(num);

// IIFE
(() => {
  let guesses = [4, 9, 7];

  for (let i = 0; i < 3; i++) {
    console.log("Attempt", i + 1);
    guess(guesses[i]);
  }
})();
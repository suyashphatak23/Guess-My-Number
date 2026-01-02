'use strict';

// Keeping Counter
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highScore = 0;

// Getting the elements from DOM
const message = document.querySelector('.message');
const htmlBody = document.querySelector('body');
const numberBox = document.querySelector('.number');
const scoreBoard = document.querySelector('.score');
const highScoreBoard = document.querySelector('.highscore');
const guessInput = document.querySelector('.guess');

// Main function which contains logic to play the game
const playGame = () => {
  // Getting the input values
  const guessedNumber = Number(guessInput.value);
  console.log(`Checking Guess: ${guessedNumber}`);

  // Checking if number is present in input
  if (!guessedNumber) {
    message.textContent = '⛔ No Number Given!';
  }
  // Checking if number is between 1 and 20
  else if (guessedNumber < 1 || guessedNumber > 20) {
    message.textContent = '⛔ Number is between 1 and 20';
  }
  // For correct guess
  else if (guessedNumber === secretNumber) {
    message.textContent = '✌️ Correct Number!';
    htmlBody.style.backgroundColor = '#60b347';
    numberBox.style.width = '30rem';
    numberBox.textContent = secretNumber;

    // Setting the highscore
    if (highScore < score) {
      highScore = score;
      highScoreBoard.textContent = score;
    }

    // Removing the event listener for stopping the user from playing
    document.querySelector('.check').removeEventListener('click', playGame);
  }
  // if wrong guess
  else if (guessedNumber !== secretNumber) {
    if (score > 1) {
      message.textContent =
        guessedNumber > secretNumber ? '📉 Too High!' : '📈 Too Low!';
      score--;
      scoreBoard.textContent = score;
    } else {
      message.textContent = '😔 You Lost!';
      scoreBoard.textContent = 0;
      htmlBody.style.backgroundColor = 'rgba(51, 17, 17, 1)';
      numberBox.textContent = secretNumber;
      document.querySelector('.check').removeEventListener('click', playGame);
    }
  }
};

// Resetting the won/lost game
const resetGame = () => {
  // Resetting counters
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;

  // Changing the label and colors
  message.textContent = 'Start guessing...';
  scoreBoard.textContent = score;
  htmlBody.style.backgroundColor = '#222';
  numberBox.textContent = '?';
  numberBox.style.width = '15rem';
  guessInput.value = '';
  document.querySelector('.check').addEventListener('click', playGame);
};

// Event Listener for Button Click
document.querySelector('.check').addEventListener('click', playGame);
document.querySelector('.again').addEventListener('click', resetGame);

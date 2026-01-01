const cards = document.querySelectorAll(".card");
const timerEl = document.querySelector(".timer");
const resetBtn = document.querySelector(".reset-btn");
const winnerOverLay = document.getElementById("winner");
const playAgainBtn = document.getElementById("playAgain");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;
let timeLeft = 60;
let timerId;

/* ---------------- TIMER ---------------*/
function startTimer() {
  clearInterval(timerId);
  timerId = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time Left :${timeLeft}s`;

    if (timeLeft === 0) {
      clearInterval(timerId);
      lockBoard = true;
      alert("⏰ Time's Up! Try again.");
    }
  }, 1000);
}

/*----------- CARD CLICK-------------*/
function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;
  if (this.classList.contains("matched")) return;

  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkForMatch();
}

/*---------------MATCH CHECk-------------------*/
function checkForMatch() {
  const isMatch = firstCard.dataset.icon === secondCard.dataset.icon;

  isMatch ? handleMatch() : unflipCards();
}

/*-----------MATCH-------------------*/
function handleMatch() {
  firstCard.classList.add("matched");
  secondCard.classList.add("matched");

  matchedPairs++;
  resetTurn();

  if (matchedPairs === cards.length / 2) {
    clearInterval(timerId);
    setTimeout(() => {
      winnerOverLay.classList.add("show");
    }, 500);
  }
}

/*-----------NO MATCH------------*/
function unflipCards() {
  lockBoard = true;

  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    resetTurn();
  }, 800);
}

/*--------RESET TURN--------------*/
function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function shuffleCards() {
  cards.forEach((card) => {
    const randomOrder = Math.floor(Math.random() * cards.length);
    card.style.order = randomOrder;
    card.classList.remove("flipped", "matched");
  });
}

/*-----------------RESET GAME----------*/
function resetGame() {
  clearInterval(timerId);
  timeLeft = 60;
  matchedPairs = 0;
  lockBoard = false;

  timerEl.textContent = "Time Left: 60s";
  shuffleCards();
  startTimer();
}

/*----------INIT--------------------*/
cards.forEach((card) => card.addEventListener("click", flipCard));
resetBtn.addEventListener("click", resetGame);

shuffleCards();
startTimer();

/*-----------WINNER---------------*/

playAgainBtn.addEventListener("click", () => {
  winnerOverLay.classList.remove("show");
  resetGame();
});

const cards = [
  { english: "Apple", german: "Apfel" },
  { english: "House", german: "Haus" },
  { english: "Book", german: "Buch" },
  { english: "Water", german: "Wasser" },
  { english: "Dog", german: "Hund" },
  { english: "Cat", german: "Katze" },
  { english: "Friend", german: "Freund" },
  { english: "School", german: "Schule" }
];

let currentCardIndex = 0;
let isShowingEnglish = true;
let correctCount = 0;
let wrongCount = 0;

// Shows the English word on the front of the current card.
function showCurrentCard() {
  const cardWord = document.getElementById("card-word");
  const cardCounter = document.getElementById("card-counter");
  cardWord.textContent = cards[currentCardIndex].english;
  cardCounter.textContent = "Card " + (currentCardIndex + 1) + " of " + cards.length;
  isShowingEnglish = true;
}

// Flips the current card between English and German words.
function flipCard() {
  const cardWord = document.getElementById("card-word");

  if (isShowingEnglish) {
    cardWord.textContent = cards[currentCardIndex].german;
    isShowingEnglish = false;
  } else {
    cardWord.textContent = cards[currentCardIndex].english;
    isShowingEnglish = true;
  }
}

// Shows the next card, or returns to the first card at the end.
function showNextCard() {
  currentCardIndex = currentCardIndex + 1;

  if (currentCardIndex === cards.length) {
    currentCardIndex = 0;
  }

  showCurrentCard();
}

// Updates the correct score and shows the next card.
function markKnewIt() {
  correctCount = correctCount + 1;
  const score = document.getElementById("score");
  score.textContent = "Score: " + correctCount + " correct, " + wrongCount + " wrong";
  showNextCard();
}

// Updates the wrong score and shows the next card.
function markDidntKnowIt() {
  wrongCount = wrongCount + 1;
  const score = document.getElementById("score");
  score.textContent = "Score: " + correctCount + " correct, " + wrongCount + " wrong";
  showNextCard();
}

showCurrentCard();

const flashcard = document.getElementById("flashcard");
flashcard.addEventListener("click", flipCard);

const nextButton = document.getElementById("next-button");
nextButton.addEventListener("click", showNextCard);

const knewButton = document.getElementById("knew-button");
knewButton.addEventListener("click", markKnewIt);

const didntKnowButton = document.getElementById("didnt-know-button");
didntKnowButton.addEventListener("click", markDidntKnowIt);

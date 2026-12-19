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

let isShowingEnglish = true;

// Shows the English word on the front of the flashcard.
function showFirstCard() {
  const cardWord = document.getElementById("card-word");
  cardWord.textContent = cards[0].english;
}

// Flips the card between English and German words.
function flipCard() {
  const cardWord = document.getElementById("card-word");

  if (isShowingEnglish) {
    cardWord.textContent = cards[0].german;
    isShowingEnglish = false;
  } else {
    cardWord.textContent = cards[0].english;
    isShowingEnglish = true;
  }
}

showFirstCard();

const flashcard = document.getElementById("flashcard");
flashcard.addEventListener("click", flipCard);

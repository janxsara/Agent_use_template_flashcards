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

// Shows the English word on the front of the flashcard.
function showFirstCard() {
  const cardWord = document.getElementById("card-word");
  cardWord.textContent = cards[0].english;
}

showFirstCard();

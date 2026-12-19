# Spec: Vocab Flashcards

## Goal (one or two sentences)
A small website that helps me learn vocabulary with flashcards.
It shows one word at a time and reveals the translation when I click.

## Users
A single student learning English–German vocabulary on a laptop browser.

## Features (numbered, so prompts can refer to them)
1. The page shows one flashcard with the front side (English word).
2. Clicking the card flips it and shows the back side (German translation).
3. A "Next" button shows the next card; after the last card it starts again at the first.
4. A counter shows the position, e.g. "Card 2 of 8".
5. Buttons "I knew it" and "I didn't know it" count correct and wrong answers and show the score.

## Acceptance criteria (how I know a feature works)
1. When I open index.html, I see an English word and no translation.
2. When I click the card, the German translation appears; clicking again shows the English word.
3. When I click "Next" on the last card, the first card appears again.
4. The counter always matches the card that is shown.
5. After clicking "I knew it" three times, the score shows 3 correct.

## Out of scope (do NOT build)
- No login, no server, no database.
- No saving between visits.
- No adding or editing cards in the browser; the cards are a fixed array in script.js.
- No frameworks or libraries.

## Look & feel
Simple and calm: one centred card with large text, rounded corners,
light background, buttons below the card.
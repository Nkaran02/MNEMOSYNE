const greekLetters = [
    "α","β","γ","δ",
    "ε","ζ","η","θ"
];

let cards = [...greekLetters, ...greekLetters];
cards.sort(() => 0.5 - Math.random());

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let score = 100;
let matchedPairs = 0;

const board = document.getElementById("gameBoard");
const scoreDisplay = document.getElementById("score");
const statusDisplay = document.getElementById("status");

function createBoard() {
    cards.forEach(letter => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.letter = letter;
        card.innerText = "";
        card.addEventListener("click", () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) {
        return;
    }

    card.classList.add("flipped");
    card.innerText = card.dataset.letter;

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    checkMatch();
}

function checkMatch() {
    if (firstCard.dataset.letter === secondCard.dataset.letter) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        matchedPairs++;
        resetTurn();

        if (matchedPairs === greekLetters.length) {
            statusDisplay.innerText = "🎉 You Win! All cards matched!";
        }
    } else {
        lockBoard = true;
        score -= 4;
        scoreDisplay.innerText = score;

        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            firstCard.innerText = "";
            secondCard.innerText = "";
            resetTurn();

            if (score <= 0) {
                statusDisplay.innerText = "❌ Game Over! Score reached 0.";
                lockBoard = true;
            }
        }, 1000);
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

createBoard();
